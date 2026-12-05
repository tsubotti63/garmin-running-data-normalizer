"""The settings of an earlier launch of the GUI (internal; stage B4c).

The GUI remembers, in one file on this computer (decision 20261017-15): the
Snapshot Store and the folder for the output of the last run that made its
output, the outputs that runs made (the latest ten), whether the tips show,
the colors of the page when the person chose Light or Dark (stage G3a), and
the items that the view page showed and whether its item shelf was open
(stage G3b), by the names of the items only. Only the names of places are
kept, never what is in them, and never the place of an Export. The CLI
remembers nothing. From stage Y3 of v2.4.0 the settings also remember the
language that the person chose for the pages, which a launch opens in.

The file is the person's own: an owner-only folder and file, written whole
through a temporary file in the same folder, so that no half-written file is
left. It is read with care: a link, a folder, a file over 64 KiB, or a file
of another form is not used, and the next settings replace it; a file of a
newer version is not used and never written over, so that going back to an
older version leaves the newer settings as they are. Keys that this version
does not know are left out, and so is a value of another form of a key that
2.1.0 added (the colors, the items, the shelf) or of the language (2.4.0), so
that the other settings are still used; of the items, the names that this
version does not know, the names given twice, and those after the sixth are
left out. Places read from it are absolute places of this system without
control characters, and the server checks them again as it checks places that
the page sends.

The settings change one at a time: a change reads the file, adds its
value, and writes it whole under one lock, so that a run that ends while the
person switches the tips or the colors keeps both. The lock holds for the
threads of one server only; two GUIs that write at the same moment can still
keep only one of the two values.

From v2.2.0 (stage K1) the file is of format 2, which an earlier version does
not use and never writes over, so that going back to 2.1.0 keeps what 2.2.0
remembers; format 1 is still read, and written as format 2. The settings also
remember the layouts of the view page (the person's layouts, the built-in
layouts hidden, and the one used last; gui/layouts.py), its period, grouping,
and activity types, and the timezone of the last run that made its output. A
value of another form of these keys is left out alone, and of the layouts,
the one layout. Settings whose file would be over 64 KiB are not written: the
file before stays, and the page is told that they were not remembered.

From stage M1 the marks of the view page (gui/marks.py) are a file of their
own in the same folder, read and written as the settings are and under the
same lock, with one difference: a file of the marks that cannot be read, as
one of a newer version, is not used and never written over, as the marks
are the person's own record, which the file may still hold when it is read
again. Forgetting the settings removes both files, and the page tells what
was left when one of them cannot be removed. As for the settings, the lock
holds for the threads of one server only: two GUIs that change the marks at
the same moment can keep only one of the two changes (each change reads the
file again first, so that changes one after another are all kept).

From stage U2 the settings have a generation, which this launch keeps from 0
under the same lock and never in a file. Forgetting moves it on, also when a
file is left, and each change of a page names the generation that it was made
at: a change made before the settings were forgotten is not written after
them, and the page is told that it is stale, which is no error. A run that
ends remembers its places without one: the settings are not forgotten while
a run is active, and a run does not start while they are being forgotten, as
the server forgets them under the lock of the runs (that lock is taken before
this one, never after it). As the lock, the generation holds for one GUI.
"""
from __future__ import annotations

import json
import os
import re
import secrets
import stat
import threading
import time
from pathlib import Path
from typing import Any

from ..common.json_depth import check_json_depth
from ..common.private_files import PRIVATE_DIRECTORY_MODE, PRIVATE_FILE_MODE
from ..common.time import MAX_TIMEZONE_LENGTH, TimezoneDataUnavailableError, TimezoneNameInvalidError, resolve_timezone_name
from ..view.items import ITEMS_BY_KEY
from ..view.series import MAX_PANELS, MAX_TYPES, point_item, type_name_ok
from . import places
from .layouts import BUILT_IN_IDS, kept_hidden, kept_layouts
from .layouts import change_layouts as _changed_layouts
from .marks import MARKS_FORMAT, MARKS_FORMAT_PREFIX, MARKS_FORMAT_VERSION, kept_marks
from .marks import change_marks as _changed_marks
from .views import (
    compare_by_ok,
    compare_mode_ok,
    compare_month_ok,
    compare_weeks_ok,
    conditions_from,
    grain_ok,
    period_choice,
    plot_pair_ok,
)

SETTINGS_FORMAT = "garmin-running-data-normalizer-gui-settings-v2"
_FORMAT_PREFIX = "garmin-running-data-normalizer-gui-settings-v"
_FORMAT_VERSION = 2
# The formats that this version reads: format 1 of 2.0.x and 2.1.0 too.
_READ_VERSIONS = (1, 2)
MAX_SETTINGS_BYTES = 64 * 1024
MAX_RECENT_OUTPUTS = 10
MAX_PLACE_LENGTH = 4096
PLACE_KEYS = ("store", "output_parent")
# The colors that the person can choose; without one, the page follows the
# colors that the browser reports (stage G3a).
THEMES = ("light", "dark")
# The languages of the pages. The one that the person chose is remembered from
# stage Y3 of v2.4.0, and a launch opens in it; without one, a page follows
# the languages that the browser reports.
LANGUAGES = ("en", "ja")
# Whether the item shelf of the view page is open (stage G3b).
SHELF_STATES = ("open", "closed")
# One change of the settings at a time: each reads the file and writes it
# whole, so that two at once would keep only one of them.
_CHANGE_LOCK = threading.Lock()
# The temporary files that a write leaves where this app stops in the middle
# of it (stage W4 of v2.2.1): ``.<name>.<pid>.<8 hex>.tmp`` in the folder of
# the file (see _write_content), a copy of the settings or the marks.
# Forgetting removes those that are abandoned: of this process, whose writes
# are under _CHANGE_LOCK; of a process that is gone, by its pid where the
# system tells it without harm (never on Windows, where os.kill stops a
# process); or older than TEMPORARY_AGE_SECONDS, as a write takes far less.
# A newer one of another process that is alive may be in the middle of its
# write, and stays. From stage X1 of v2.3.0 one that stays is something to
# forget too, so that the button can be pressed again (on Windows, one that a
# stop left stays until it is ten minutes old).
TEMPORARY_AGE_SECONDS = 10 * 60
_CHECK_PIDS = os.name != "nt"
# The generation of the settings (stage U2 of v2.2.0), under _CHANGE_LOCK:
# forgetting moves it on.
_generation = 0


class SettingsStale(Exception):
    """A change asked at a generation of the settings other than the one now
    (stage U2 of v2.2.0): it was made before the settings were forgotten, and
    nothing is written. ``generation`` is the one now."""

    def __init__(self, generation: int) -> None:
        super().__init__("SETTINGS_STALE")
        self.generation = generation


def _check_generation(generation: int | None) -> None:
    # Under _CHANGE_LOCK, before the files are read, so that a stale change
    # is told before what the change itself could not do. None is a change
    # that names none: a run that ends, and the tests of the files.
    if generation is not None and generation != _generation:
        raise SettingsStale(_generation)

# What the settings tell the page, codes only.
SETTINGS_INVALID = "SETTINGS_INVALID"
SETTINGS_NEWER = "SETTINGS_NEWER"
SETTINGS_NOT_WRITTEN = "SETTINGS_NOT_WRITTEN"
SETTINGS_NOT_REMOVED = "SETTINGS_NOT_REMOVED"
# What to tell of the file of the marks (stage M1 of v2.2.0), apart from the
# settings.
MARKS_UNREADABLE = "MARKS_UNREADABLE"
MARKS_NEWER = "MARKS_NEWER"
MARKS_NOT_WRITTEN = "MARKS_NOT_WRITTEN"
# Forgetting removed the file of the settings, but not that of the marks.
MARKS_NOT_REMOVED = "MARKS_NOT_REMOVED"
# Forgetting removed the files, but a newer temporary file of another process
# stays (stage X1 of v2.3.0): pressing again once it is ten minutes old
# removes it.
TEMPORARY_LEFT = "TEMPORARY_LEFT"
# What reading a file of this app found.
_NO_FILE, _READ, _UNREADABLE = "none", "read", "unreadable"
# The most digits of the number of a version that is read as it is.
_MAX_VERSION_DIGITS = 9


def _place(value: Any) -> str | None:
    """A place as the file may hold it: an absolute place of this system, of
    a sensible length, without control characters; None otherwise."""
    if not isinstance(value, str) or not 0 < len(value) <= MAX_PLACE_LENGTH:
        return None
    if any(ord(character) < 32 or ord(character) == 127 for character in value):
        return None
    try:
        # A name that the system gave in bytes that are not UTF-8 cannot be
        # kept in the file.
        value.encode("utf-8")
    except UnicodeEncodeError:
        return None
    return value if Path(value).is_absolute() else None


def _version(value: Any, prefix: str = _FORMAT_PREFIX) -> int | None:
    if isinstance(value, str) and value.startswith(prefix):
        number = value[len(prefix):]
        if number.isascii() and number.isdigit():
            digits = number.lstrip("0") or "0"
            # More digits than any version of this app has is a later
            # version, which int() might not take (Codex's read of the diff
            # of X9c-2: a file within 64 KiB raised ValueError there).
            return int(digits) if len(digits) <= _MAX_VERSION_DIGITS else 10**_MAX_VERSION_DIGITS
    return None


def _known(data: Any) -> dict[str, Any] | None:
    """The values that this version knows, or None when one of them is not
    of its form; other keys are left out."""
    if not isinstance(data, dict):
        return None
    values: dict[str, Any] = {}
    for key in PLACE_KEYS:
        if data.get(key) is not None:
            place = _place(data[key])
            if place is None:
                return None
            values[key] = place
    if data.get("recent_outputs") is not None:
        outputs = data["recent_outputs"]
        if not isinstance(outputs, list) or len(outputs) > MAX_RECENT_OUTPUTS:
            return None
        found = [_place(item) for item in outputs]
        if any(place is None for place in found) or len(set(found)) != len(found):
            return None
        values["recent_outputs"] = found
    if data.get("hints") is not None:
        if not isinstance(data["hints"], bool):
            return None
        values["hints"] = data["hints"]
    # A key that 2.1.0 added is left out alone when it is of another form,
    # such as a color of a later version (stage G3a).
    if data.get("theme") in THEMES:
        values["theme"] = data["theme"]
    # The language that the person chose (stage Y3 of v2.4.0), left out alone
    # when it is not one of LANGUAGES, as the colors.
    if data.get("language") in LANGUAGES:
        values["language"] = data["language"]
    # The items that the view page showed (stage G3b): the names of the items
    # that this version knows, each once, six at most.
    if isinstance(data.get("view_items"), list):
        names = [name for name in data["view_items"] if isinstance(name, str) and name in ITEMS_BY_KEY]
        values["view_items"] = list(dict.fromkeys(names))[:MAX_PANELS]
    if data.get("view_shelf") in SHELF_STATES:
        values["view_shelf"] = data["view_shelf"]
    values.update(_view_values(data))
    timezone = timezone_kept(data.get("timezone"))
    if timezone is not None:
        values["timezone"] = timezone
    return values


def _view_values(data: dict[str, Any]) -> dict[str, Any]:
    """The values of the view page that v2.2.0 added (stage K1), each left out
    alone when it is of another form: the layouts of the person (one at a
    time), the built-in layouts hidden, the layout used last (a built-in one or
    one of the person's), the period, the grouping, the activity types (only a
    choice that is kept whole: types_kept), and how one item is compared by
    year and in which month (stage L1)."""
    values: dict[str, Any] = {}
    layouts = kept_layouts(data.get("view_layouts"))
    if layouts is not None:
        values["view_layouts"] = layouts
    hidden = kept_hidden(data.get("view_layouts_hidden"))
    if hidden is not None:
        values["view_layouts_hidden"] = hidden
    current = data.get("view_layout")
    if isinstance(current, str) and (current in BUILT_IN_IDS or any(layout["id"] == current for layout in layouts or [])):
        values["view_layout"] = current
    period = data.get("view_period")
    if period_choice(period) is not None:
        values["view_period"] = period if isinstance(period, str) else {"from": period["from"], "to": period["to"]}
    if grain_ok(data.get("view_grain")):
        values["view_grain"] = data["view_grain"]
    types = types_kept(data.get("view_types"))
    if types is not None:
        values["view_types"] = types
    if compare_mode_ok(data.get("view_compare_mode")):
        values["view_compare_mode"] = data["view_compare_mode"]
    if compare_month_ok(data.get("view_compare_month")):
        values["view_compare_month"] = data["view_compare_month"]
    # What one item is compared by, and the weeks before a race (stage M2).
    if compare_by_ok(data.get("view_compare_by")):
        values["view_compare_by"] = data["view_compare_by"]
    if compare_weeks_ok(data.get("view_compare_weeks")):
        values["view_compare_weeks"] = data["view_compare_weeks"]
    # Whether the marks show (stage M1).
    if isinstance(data.get("view_marks_shown"), bool):
        values["view_marks_shown"] = data["view_marks_shown"]
    # The two items plotted against each other, as one pair (stage O1).
    if plot_pair_ok(data.get("view_plot")):
        values["view_plot"] = {"x": data["view_plot"]["x"], "y": data["view_plot"]["y"]}
    # The item of the distribution, by the rule of an item of the points
    # (stage P1).
    if point_item(data.get("view_spread")):
        values["view_spread"] = data["view_spread"]
    # The conditions on the activities, whole or not at all (stage T1).
    conditions = conditions_kept(data.get("view_conditions"))
    if conditions is not None:
        values["view_conditions"] = conditions
    return values


def types_kept(value: Any) -> list[str] | None:
    """The activity types counted that the settings keep: the whole choice,
    or None when it cannot be kept whole (more than MAX_TYPES names, a name
    given twice, or a name that type_name_ok does not take). Such a choice is
    not remembered, so that the next opening counts the types counted at
    first, never other types than those chosen; no types counted ([]) is a
    choice of its own."""
    if (
        not isinstance(value, list)
        or len(value) > MAX_TYPES
        or any(not type_name_ok(name) for name in value)
        or len(set(value)) != len(value)
    ):
        return None
    return list(value)


def conditions_kept(value: Any) -> dict[str, Any] | None:
    """The conditions on the activities that the settings keep (stage T1 of
    v2.2.0): the whole of them in the form of a request, as the requests
    take them (views.conditions_from), or None, and then the next opening
    has no conditions, never other conditions than those chosen."""
    conditions = conditions_from(value)
    return None if conditions is None else conditions.asked()


def timezone_kept(value: Any) -> str | None:
    """A timezone that the settings keep: a name of up to MAX_TIMEZONE_LENGTH
    characters that the CLI takes for --timezone (resolve_timezone_name), so
    that the third box never takes a name that a run would refuse."""
    if not isinstance(value, str) or not 0 < len(value) <= MAX_TIMEZONE_LENGTH:
        return None
    try:
        return resolve_timezone_name(value)
    except (TimezoneNameInvalidError, TimezoneDataUnavailableError):
        return None


def _read_all(descriptor: int) -> bytes | None:
    """The bytes of an open file, or None when there are more than the limit."""
    chunks: list[bytes] = []
    size = 0
    while True:
        chunk = os.read(descriptor, MAX_SETTINGS_BYTES + 1 - size)
        if not chunk:
            return b"".join(chunks)
        chunks.append(chunk)
        size += len(chunk)
        if size > MAX_SETTINGS_BYTES:
            return None


def _read_json(path: Path) -> tuple[str, Any]:
    """The JSON of a file of this app at ``path``: (_NO_FILE, None) when there
    is none, (_READ, data) when it is read, and (_UNREADABLE, None) for a link,
    a folder, a file over 64 KiB, or one that is not UTF-8 JSON of a sensible
    depth."""
    try:
        before = os.lstat(path)
    except FileNotFoundError:
        return _NO_FILE, None
    except OSError:
        return _UNREADABLE, None
    if not stat.S_ISREG(before.st_mode) or before.st_size > MAX_SETTINGS_BYTES:
        return _UNREADABLE, None
    # Opened without waiting, and looked at as opened (Codex's read of the
    # diff of X9c-2): a pipe put in place of the file is refused, never
    # waited for, also by the reading of the laps of the view page, which
    # holds its lock meanwhile.
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0) | getattr(os, "O_BINARY", 0)
    try:
        descriptor = os.open(path, flags)
    except OSError:
        return _UNREADABLE, None
    try:
        content = _read_all(descriptor) if stat.S_ISREG(os.fstat(descriptor).st_mode) else None
    except OSError:
        content = None
    finally:
        os.close(descriptor)
    if content is None:
        return _UNREADABLE, None
    try:
        data = json.loads(content.decode("utf-8"))
        check_json_depth(data)
    except (UnicodeDecodeError, ValueError, RecursionError):
        return _UNREADABLE, None
    return _READ, data


def read_settings(path: Path) -> tuple[dict[str, Any], str | None]:
    """The settings at ``path``, and what to tell of the file: nothing when
    there is none or it is used, SETTINGS_INVALID for a file that cannot be
    read or is not of this form, and SETTINGS_NEWER for a file of a newer
    version. A file that is not used gives no settings."""
    found, data = _read_json(path)
    if found == _NO_FILE:
        return {}, None
    if found == _UNREADABLE:
        return {}, SETTINGS_INVALID
    version = _version(data.get("format")) if isinstance(data, dict) else None
    if version is not None and version > _FORMAT_VERSION:
        return {}, SETTINGS_NEWER
    values = _known(data) if version in _READ_VERSIONS else None
    return ({}, SETTINGS_INVALID) if values is None else (values, None)


def _make_folder(folder: Path, own: bool) -> None:
    """Make a missing folder, owner-only. One that is there keeps its
    permissions; this app's own folder must be a folder itself, not a link."""
    try:
        os.mkdir(folder, PRIVATE_DIRECTORY_MODE)
    except FileExistsError:
        if own and not stat.S_ISDIR(os.lstat(folder).st_mode):
            raise NotADirectoryError(str(folder)) from None
        if not own and not folder.is_dir():
            raise NotADirectoryError(str(folder)) from None
        return
    # The umask cannot widen it.
    folder.chmod(PRIVATE_DIRECTORY_MODE)


def write_settings(path: Path, values: dict[str, Any], makeable: tuple[Path, ...] = ()) -> str | None:
    """Write ``values`` as the settings at ``path``, whole, through a
    temporary file in the same folder: None when they are written, or
    SETTINGS_NOT_WRITTEN. This app's folder is made when it is missing, and
    the folders of ``makeable`` above it; no other folder is made."""
    known = _known(values)
    if known is None:
        return SETTINGS_NOT_WRITTEN
    content = (
        json.dumps({"format": SETTINGS_FORMAT, **known}, ensure_ascii=False, indent=1, sort_keys=True) + "\n"
    ).encode("utf-8")
    # A file over the limit would not be read again, and every setting in it
    # would be lost (stage K1 of v2.2.0): it is not written, and the file
    # before stays.
    if len(content) > MAX_SETTINGS_BYTES:
        return SETTINGS_NOT_WRITTEN
    return None if _write_content(path, content, makeable) else SETTINGS_NOT_WRITTEN


def _write_content(path: Path, content: bytes, makeable: tuple[Path, ...]) -> bool:
    """Write ``content`` as the file at ``path``, whole, through a temporary
    file in the same folder: True when it is written. This app's folder is
    made when it is missing, and the folders of ``makeable`` above it; no
    other folder is made."""
    folder = path.parent
    temporary = folder / f".{path.name}.{os.getpid()}.{secrets.token_hex(4)}.tmp"
    written = False
    try:
        for parent in makeable:
            _make_folder(parent, own=False)
        _make_folder(folder, own=True)
        flags = os.O_CREAT | os.O_EXCL | os.O_WRONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_BINARY", 0)
        descriptor = os.open(temporary, flags, PRIVATE_FILE_MODE)
        written = True
        try:
            if hasattr(os, "fchmod"):
                os.fchmod(descriptor, PRIVATE_FILE_MODE)
            view = memoryview(content)
            while view:
                view = view[os.write(descriptor, view):]
            os.fsync(descriptor)
        finally:
            os.close(descriptor)
        os.replace(temporary, path)
    except OSError:
        if written:
            try:
                os.unlink(temporary)
            except OSError:
                pass
        return False
    return True


def read_marks(path: Path) -> tuple[list[dict[str, Any]], str | None]:
    """The marks at ``path`` (stage M1 of v2.2.0), and what to tell of the
    file: nothing when there is none or it is used, MARKS_UNREADABLE for a
    file that cannot be read or is not of this form, and MARKS_NEWER for a
    file of a newer version. A file that is not used gives no marks, and is
    never written over."""
    found, data = _read_json(path)
    if found == _NO_FILE:
        return [], None
    if found == _UNREADABLE or not isinstance(data, dict):
        return [], MARKS_UNREADABLE
    version = _version(data.get("format"), MARKS_FORMAT_PREFIX)
    if version is not None and version > MARKS_FORMAT_VERSION:
        return [], MARKS_NEWER
    marks = kept_marks(data.get("marks")) if version == MARKS_FORMAT_VERSION else None
    return ([], MARKS_UNREADABLE) if marks is None else (marks, None)


def write_marks(path: Path, marks: list[dict[str, Any]], makeable: tuple[Path, ...] = ()) -> str | None:
    """Write ``marks`` as the file of the marks at ``path``, whole, as the
    settings are written: None when they are written, or MARKS_NOT_WRITTEN,
    also for marks whose file would be over 64 KiB (the file before stays)."""
    kept = kept_marks(marks)
    if kept is None:
        return MARKS_NOT_WRITTEN
    content = (
        json.dumps({"format": MARKS_FORMAT, "marks": kept}, ensure_ascii=False, indent=1, sort_keys=True) + "\n"
    ).encode("utf-8")
    if len(content) > MAX_SETTINGS_BYTES:
        return MARKS_NOT_WRITTEN
    return None if _write_content(path, content, makeable) else MARKS_NOT_WRITTEN


def settings_present(path: Path) -> bool:
    """Whether anything is at the place of the settings (stage C1): a file,
    a link, or something that forgetting them would report. True when the
    place cannot be looked at, so that the page lets the person try."""
    try:
        os.lstat(path)
    except FileNotFoundError:
        return False
    except OSError:
        return True
    return True


def _remove_file(path: Path) -> bool:
    """Remove the file at ``path`` (a link there is removed, not what it
    points to), without the lock: True when no file is there now."""
    try:
        status = os.lstat(path)
    except FileNotFoundError:
        return True
    except OSError:
        return False
    if stat.S_ISDIR(status.st_mode):
        return False
    try:
        os.unlink(path)
    except FileNotFoundError:
        pass
    except OSError:
        return False
    return True


def _temporary_name(path: Path) -> re.Pattern[str]:
    """The names of the temporary files of a write of ``path``, as
    _write_content makes them (stage W4 of v2.2.1)."""
    return re.compile(r"\." + re.escape(path.name) + r"\.([1-9][0-9]{0,9})\.[0-9a-f]{8}\.tmp")


def _pid_gone(pid: int) -> bool:
    """Whether the process ``pid`` is gone (stage W4 of v2.2.1): only when
    the system says so; any other answer counts as alive, and the age of
    its file decides."""
    if not _CHECK_PIDS:
        return False
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return True
    except (OSError, OverflowError, ValueError):
        return False
    return False


def _abandoned_temporaries(
    paths: tuple[Path, ...],
) -> tuple[list[tuple[int, Path, os.stat_result]], set[int], set[int]]:
    """The abandoned temporary files of the writes of ``paths`` (stage W4 of
    v2.2.1), each with the index of its path and what was looked at: a file
    or a link (never a folder) of a name that _write_content makes, of this
    process, older than TEMPORARY_AGE_SECONDS, or of a process that is gone;
    the indices of the paths with such a name that could not be looked at
    (Codex's review of the diff); and from stage X1 of v2.3.0 the indices of
    the paths with a newer one of another process, which stays (never among
    those that could not be removed). A folder that is a link is never looked
    into, as this app never writes into one (_make_folder); none is where the
    folder is not there. Raises OSError when a folder cannot be looked at.
    Under _CHANGE_LOCK."""
    found: list[tuple[int, Path, os.stat_result]] = []
    unknown: set[int] = set()
    newer: set[int] = set()
    now = time.time()
    for folder in dict.fromkeys(path.parent for path in paths):
        try:
            if not stat.S_ISDIR(os.lstat(folder).st_mode):
                continue
        except FileNotFoundError:
            continue
        names = sorted(os.listdir(folder))
        for index, path in enumerate(paths):
            if path.parent != folder:
                continue
            pattern = _temporary_name(path)
            for name in names:
                matched = pattern.fullmatch(name)
                if matched is None:
                    continue
                place = folder / name
                try:
                    status = os.lstat(place)
                except FileNotFoundError:
                    continue
                except OSError:
                    unknown.add(index)
                    continue
                if not (stat.S_ISREG(status.st_mode) or stat.S_ISLNK(status.st_mode)):
                    continue
                pid = int(matched.group(1))
                if pid == os.getpid() or now - status.st_mtime >= TEMPORARY_AGE_SECONDS or _pid_gone(pid):
                    found.append((index, place, status))
                else:
                    newer.add(index)
    return found, unknown, newer


def _to_forget(
    places: tuple[Path, ...],
) -> tuple[bool, list[tuple[int, Path, os.stat_result]], set[int], set[int]]:
    """What there is to forget at ``places`` (stage X1 of v2.3.0): whether
    anything is there (a file or a link, an abandoned temporary file, one or a
    folder that cannot be looked at, or a newer temporary file that stays),
    and the abandoned temporary files, the indices that could not be looked
    at, and those with a newer one. The status of a launch and forgetting
    count with this alike, so that every tab can press the button where one
    can (the checker's review of the plan of X1). Under _CHANGE_LOCK."""
    present = any(settings_present(place) for place in places)
    try:
        temporaries, unknown, newer = _abandoned_temporaries(places)
    except OSError:
        # A folder that cannot be looked at: what is in it is not known
        # to be gone (Codex's review of the diff of W4).
        temporaries, unknown, newer = [], {0}, set()
    return present or bool(temporaries) or bool(unknown) or bool(newer), temporaries, unknown, newer


def _remove_temporary(place: Path, seen: os.stat_result) -> bool:
    """Remove the abandoned temporary file at ``place`` while it is still the
    one that was looked at (stage W4 of v2.2.1, Codex's review of the diff):
    True when it is gone, or when another file or a newer write is there now,
    which is no copy left behind."""
    try:
        status = os.lstat(place)
    except FileNotFoundError:
        return True
    except OSError:
        return False
    if (status.st_dev, status.st_ino, status.st_mtime_ns) != (seen.st_dev, seen.st_ino, seen.st_mtime_ns):
        return True
    return _remove_file(place)


def remove_settings(path: Path, others: tuple[Path, ...] = ()) -> tuple[str | None, bool, int]:
    """Forget the settings: remove the file at ``path`` and those of
    ``others`` in the same folder (the marks, from stage M1 of v2.2.0), each
    tried even when another cannot be removed, and this app's folder when
    nothing else is in it. What to tell: None when no file is there now,
    SETTINGS_NOT_REMOVED when the file of the settings is left, and
    MARKS_NOT_REMOVED when only another is; whether there was anything to
    forget (stage C1); and from stage U2 the generation of the settings, which
    this moves on whatever it could remove, so that no change asked before is
    written after it. All under the lock, so that what it tells is of the
    files that it removed. From stage W4 of v2.2.1 it also removes the
    abandoned temporary files of those files, before the folder, and tells
    one that is left as its file would be. From stage X1 of v2.3.0 a newer
    one of another process, which stays, is told as TEMPORARY_LEFT where
    nothing else is left, and counts as something to forget."""
    global _generation
    places_to_forget = (path, *others)
    with _CHANGE_LOCK:
        present, temporaries, unknown, newer = _to_forget(places_to_forget)
        _generation += 1
        removed = [_remove_file(place) for place in places_to_forget]
        left = unknown | {index for index, place, seen in temporaries if not _remove_temporary(place, seen)}
        try:
            os.rmdir(path.parent)
        except OSError:
            pass
        if not removed[0] or 0 in left:
            return SETTINGS_NOT_REMOVED, present, _generation
        if not all(removed) or left:
            return MARKS_NOT_REMOVED, present, _generation
        return (TEMPORARY_LEFT if newer else None), present, _generation


def remember_run_at(
    path: Path,
    output: Path,
    store: Path | None,
    timezone: str | None = None,
    makeable: tuple[Path, ...] = (),
) -> str | None:
    """Remember the places of a run that made its output: the folder for the
    output, the output first in the latest ones, and the store of a Snapshot
    run (a run of this Export alone keeps the store that was remembered); and
    from v2.2.0 the timezone of the run (stage K1), which the third box takes
    at the next launch. None when they are written, or a code: SETTINGS_NEWER
    leaves the file of a newer version as it is."""
    with _CHANGE_LOCK:
        current, notice = read_settings(path)
        if notice == SETTINGS_NEWER:
            return SETTINGS_NEWER
        made = str(output)
        recent = [made, *(item for item in current.get("recent_outputs", []) if item != made)]
        values = {**current, "output_parent": str(output.parent), "recent_outputs": recent[:MAX_RECENT_OUTPUTS]}
        if store is not None:
            values["store"] = str(store)
        if timezone_kept(timezone) is not None:
            values["timezone"] = timezone
        return write_settings(path, values, makeable)


def remember_hints_at(
    path: Path, on: bool, makeable: tuple[Path, ...] = (), *, generation: int | None = None
) -> str | None:
    """Remember whether the tips show, as the person switched them. Each
    change of a page names its generation (stage U2 of v2.2.0): one of
    another raises SettingsStale, and nothing is written."""
    with _CHANGE_LOCK:
        _check_generation(generation)
        current, notice = read_settings(path)
        if notice == SETTINGS_NEWER:
            return SETTINGS_NEWER
        return write_settings(path, {**current, "hints": on}, makeable)


def remember_theme_at(
    path: Path, theme: str | None, makeable: tuple[Path, ...] = (), *, generation: int | None = None
) -> str | None:
    """Remember the colors that the person chose (stage G3a): one of THEMES,
    or None to follow the colors that the browser reports; of a generation as
    remember_hints_at."""
    with _CHANGE_LOCK:
        _check_generation(generation)
        current, notice = read_settings(path)
        if notice == SETTINGS_NEWER:
            return SETTINGS_NEWER
        values = {key: value for key, value in current.items() if key != "theme"}
        if theme is not None:
            values["theme"] = theme
        return write_settings(path, values, makeable)


def remember_language_at(
    path: Path, language: str, makeable: tuple[Path, ...] = (), *, generation: int | None = None
) -> str | None:
    """Remember the language that the person chose for the pages (stage Y3 of
    v2.4.0): one of LANGUAGES, which the next launch opens in; of a generation
    as remember_hints_at."""
    if language not in LANGUAGES:
        raise ValueError(f"not a language of the pages: {language!r}")
    with _CHANGE_LOCK:
        _check_generation(generation)
        current, notice = read_settings(path)
        if notice == SETTINGS_NEWER:
            return SETTINGS_NEWER
        return write_settings(path, {**current, "language": language}, makeable)


# The values of the view page that a request may give with its items, and
# their keys in the file (stage K1 of v2.2.0).
VIEW_KEYS = {
    "layout": "view_layout",
    "period": "view_period",
    "grain": "view_grain",
    "types": "view_types",
    # How one item is compared by year, and in which month (stage L1).
    "compare_mode": "view_compare_mode",
    "compare_month": "view_compare_month",
    # What one item is compared by, and the weeks before a race (stage M2).
    "compare_by": "view_compare_by",
    "compare_weeks": "view_compare_weeks",
    # Whether the marks show (stage M1).
    "marks_shown": "view_marks_shown",
    # The two items plotted against each other (stage O1).
    "plot": "view_plot",
    # The item of the distribution (stage P1).
    "spread": "view_spread",
    # The conditions on the activities (stage T1).
    "conditions": "view_conditions",
}


def remember_view_at(
    path: Path,
    items: list[str],
    shelf: str,
    view: dict[str, Any] | None = None,
    makeable: tuple[Path, ...] = (),
    *,
    generation: int | None = None,
) -> str | None:
    """Remember the items that the view page shows and whether its item shelf
    is open (stage G3b), by the names of the items only; and from v2.2.0 the
    values of ``view`` that are given (VIEW_KEYS): None takes a value away (no
    layout used last, or the activity types counted at first), and a value not
    given stays as it is. Of a generation as remember_hints_at."""
    with _CHANGE_LOCK:
        _check_generation(generation)
        current, notice = read_settings(path)
        if notice == SETTINGS_NEWER:
            return SETTINGS_NEWER
        values = {**current, "view_items": list(items), "view_shelf": shelf}
        for name, value in (view or {}).items():
            key = VIEW_KEYS[name]
            if value is None:
                values.pop(key, None)
            else:
                values[key] = value
        return write_settings(path, values, makeable)


def change_layouts_at(
    path: Path, change: Any, makeable: tuple[Path, ...] = (), *, generation: int | None = None
) -> tuple[dict[str, Any], str | None]:
    """Change the layouts of the person once (stage K1 of v2.2.0): read the
    file, change, and write it under one lock. The layouts after the change
    and None when they are written; otherwise the layouts as they were, and a
    code (SETTINGS_NEWER or SETTINGS_NOT_WRITTEN). A change that cannot be made
    raises layouts.LayoutChangeError, and nothing is written. Of a generation
    as remember_hints_at: a stale change is told before a layout that it
    names is looked for (stage U2)."""
    with _CHANGE_LOCK:
        _check_generation(generation)
        current, notice = read_settings(path)
        before = {
            "layouts": current.get("view_layouts", []),
            "hidden": current.get("view_layouts_hidden", []),
            "current": current.get("view_layout"),
        }
        if notice == SETTINGS_NEWER:
            return before, SETTINGS_NEWER
        after = _changed_layouts(before, change)
        values = {**current, "view_layouts": after["layouts"], "view_layouts_hidden": after["hidden"]}
        values.pop("view_layout", None)
        if after["current"] is not None:
            values["view_layout"] = after["current"]
        notice = write_settings(path, values, makeable)
        return (after, None) if notice is None else (before, notice)


def change_marks_at(
    path: Path, change: Any, makeable: tuple[Path, ...] = (), *, generation: int | None = None
) -> tuple[list[dict[str, Any]] | None, str | None]:
    """Change the marks once (stage M1 of v2.2.0): read the file, change, and
    write it under the lock of the settings. The marks after the change and
    None when they are written; the marks as they were and MARKS_NOT_WRITTEN
    when they are not; and None and MARKS_UNREADABLE or MARKS_NEWER for a file
    that is not used, which is never written over. A change that cannot be
    made raises marks.MarkChangeError, and nothing is written. Of a generation
    as remember_hints_at: a stale change is told before its file is read or a
    mark that it names is looked for (stage U2)."""
    with _CHANGE_LOCK:
        _check_generation(generation)
        before, notice = read_marks(path)
        if notice is not None:
            return None, notice
        after = _changed_marks(before, change)
        notice = write_marks(path, after, makeable)
        return (after, None) if notice is None else (before, notice)


def launch_answer(
    values: dict[str, Any],
    notice: str | None,
    *,
    present: bool,
    marks: list[dict[str, Any]] | None = None,
    marks_notice: str | None = None,
    generation: int = 0,
) -> dict[str, Any]:
    """What the page takes from the settings when it starts: a later launch
    when a place is remembered (the tips alone do not make one), the places,
    the tips, the colors (stage G3a), the items and the shelf of the view page
    (stage G3b), what to tell of the file, whether there is a file to forget
    (stage C1), from stage M1 of v2.2.0 the marks and what to tell of their
    file, from stage U2 the generation of the settings, which the page's
    changes name, and from stage Y3 of v2.4.0 the language (which a launch
    gives the pages in their address, see launch_language)."""
    store = values.get("store")
    parent = values.get("output_parent")
    return {
        "launch": "later" if store is not None or parent is not None else "first",
        "store": store,
        "output_parent": parent,
        "hints": values.get("hints"),
        "theme": values.get("theme"),
        "language": values.get("language"),
        "view_items": values.get("view_items"),
        "view_shelf": values.get("view_shelf"),
        # The layouts and the view that v2.2.0 remembers (stage K1).
        "view_layouts": values.get("view_layouts", []),
        "view_layouts_hidden": values.get("view_layouts_hidden", []),
        "view_layout": values.get("view_layout"),
        "view_period": values.get("view_period"),
        "view_grain": values.get("view_grain"),
        "view_types": values.get("view_types"),
        "view_compare_mode": values.get("view_compare_mode"),
        "view_compare_month": values.get("view_compare_month"),
        "view_compare_by": values.get("view_compare_by"),
        "view_compare_weeks": values.get("view_compare_weeks"),
        "view_marks_shown": values.get("view_marks_shown"),
        "view_plot": values.get("view_plot"),
        "view_spread": values.get("view_spread"),
        "view_conditions": values.get("view_conditions"),
        "view_marks": list(marks or []),
        "marks_notice": marks_notice,
        "timezone": values.get("timezone"),
        "notice": notice,
        "present": present,
        "generation": generation,
    }


def _target() -> tuple[Path, tuple[Path, ...]]:
    # The place is asked for each time, so that a test's place is used.
    path = places.settings_file()
    return path, places.makeable_settings_folders(path)


def launch_settings() -> dict[str, Any]:
    path, _makeable = _target()
    marks_path = places.marks_file()
    # Read at once, with the generation (stage U2 of v2.2.0): no answer tells
    # the settings of before a forgetting with the generation after it.
    with _CHANGE_LOCK:
        values, notice = read_settings(path)
        marks, marks_notice = read_marks(marks_path)
        # What there is to forget, as forgetting counts it (stage X1 of
        # v2.3.0; the temporary files from stage W4 of v2.2.1); the launch is
        # told by the places remembered, not by this.
        present = _to_forget((path, marks_path))[0]
        generation = _generation
    return launch_answer(
        values, notice, present=present, marks=marks, marks_notice=marks_notice, generation=generation
    )


def launch_theme() -> str | None:
    """The colors that the settings remember, for the address that a launch
    opens (stage G3a); None when there are none or the file is not used."""
    path, _makeable = _target()
    return read_settings(path)[0].get("theme")


def launch_language() -> str | None:
    """The language that the settings remember, for the address that a launch
    opens (stage Y3 of v2.4.0), as launch_theme; None when there is none or
    the file is not used."""
    path, _makeable = _target()
    return read_settings(path)[0].get("language")


def remembered_store() -> Path | None:
    """The store that the GUI remembers (stage X9c-2 of v2.3.0): the place
    of the store of the last Snapshot run, as the settings give it; None
    where they give none, or cannot be read."""
    values, _notice = read_settings(_target()[0])
    store = values.get("store")
    return Path(store) if isinstance(store, str) else None


def recent_outputs() -> list[str]:
    """The outputs that the settings remember, newest first (stage B5b); none
    when there are no settings or they are not used."""
    path, _makeable = _target()
    values, _notice = read_settings(path)
    return list(values.get("recent_outputs", []))


def remember_run(output: Path, store: Path | None, timezone: str | None = None) -> str | None:
    path, makeable = _target()
    return remember_run_at(path, output, store, timezone, makeable)


# The changes of a page name their generation (stage U2 of v2.2.0).
def remember_hints(on: bool, *, generation: int) -> str | None:
    path, makeable = _target()
    return remember_hints_at(path, on, makeable, generation=generation)


def remember_theme(theme: str | None, *, generation: int) -> str | None:
    path, makeable = _target()
    return remember_theme_at(path, theme, makeable, generation=generation)


def remember_language(language: str, *, generation: int) -> str | None:
    path, makeable = _target()
    return remember_language_at(path, language, makeable, generation=generation)


def remember_view(
    items: list[str], shelf: str, view: dict[str, Any] | None = None, *, generation: int
) -> str | None:
    path, makeable = _target()
    return remember_view_at(path, items, shelf, view, makeable, generation=generation)


def change_layouts(change: Any, *, generation: int) -> tuple[dict[str, Any], str | None]:
    path, makeable = _target()
    return change_layouts_at(path, change, makeable, generation=generation)


def change_marks(change: Any, *, generation: int) -> tuple[list[dict[str, Any]] | None, str | None]:
    _path, makeable = _target()
    return change_marks_at(places.marks_file(), change, makeable, generation=generation)


def forget_settings() -> tuple[str | None, bool, int]:
    """Forget the settings and the marks: what to tell (None when no file is
    left), whether there was anything to forget (stage C1), and the
    generation of the settings after it (stage U2 of v2.2.0)."""
    path, _makeable = _target()
    return remove_settings(path, (places.marks_file(),))


__all__ = [
    "LANGUAGES",
    "MARKS_NEWER",
    "MARKS_NOT_REMOVED",
    "MARKS_NOT_WRITTEN",
    "MARKS_UNREADABLE",
    "MAX_PLACE_LENGTH",
    "MAX_RECENT_OUTPUTS",
    "MAX_SETTINGS_BYTES",
    "SETTINGS_FORMAT",
    "SETTINGS_INVALID",
    "SETTINGS_NEWER",
    "SETTINGS_NOT_REMOVED",
    "SETTINGS_NOT_WRITTEN",
    "SHELF_STATES",
    "SettingsStale",
    "TEMPORARY_LEFT",
    "THEMES",
    "VIEW_KEYS",
    "change_layouts",
    "change_layouts_at",
    "change_marks",
    "change_marks_at",
    "forget_settings",
    "launch_answer",
    "launch_language",
    "launch_settings",
    "launch_theme",
    "read_marks",
    "read_settings",
    "recent_outputs",
    "remember_hints",
    "remember_hints_at",
    "remember_language",
    "remember_language_at",
    "remember_run",
    "remember_run_at",
    "remember_theme",
    "remember_theme_at",
    "remember_view",
    "remember_view_at",
    "remembered_store",
    "remove_settings",
    "settings_present",
    "timezone_kept",
    "conditions_kept",
    "types_kept",
    "write_marks",
    "write_settings",
]
