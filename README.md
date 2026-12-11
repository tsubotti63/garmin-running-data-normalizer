# Garmin Running Data Normalizer

[![PyPI version](https://img.shields.io/pypi/v/garmin-running-data-normalizer.svg)](https://pypi.org/project/garmin-running-data-normalizer/)
[![Python versions](https://img.shields.io/pypi/pyversions/garmin-running-data-normalizer.svg)](https://pypi.org/project/garmin-running-data-normalizer/)
[![CI](https://github.com/tsubotti63/garmin-running-data-normalizer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/tsubotti63/garmin-running-data-normalizer/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/tsubotti63/garmin-running-data-normalizer.svg)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/LICENSE)

**Turn a local Garmin Account Export into deterministic, auditable datasets and
reusable analysis context—without uploading the export.**

Garmin Running Data Normalizer is a local-first Python package that normalizes
Garmin Activities, Gear, Personal Records, FIT Sessions and Laps, daily
Wellness/Metrics datasets, and their reviewed relationship boundaries. Run-All
emits normalized data together with QA, audit, provenance, explicit warnings,
and human- and machine-readable analysis context.

## Start here

### Who this is for

- You want to process a Garmin Account Export locally.
- You want a stable foundation for long-term retrospective analysis.
- You do not want missing values or relationships filled by guesswork.
- You can use a Python CLI, or paste one line into a terminal to install the
  GUI, which runs in your browser.
- You want reproducible outputs that can be reviewed before analysis.

### Use it with the GUI

1. Request your Account Data Export from Garmin, and download its ZIP file
   once Garmin has it ready
   ([What you need](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#what-you-need)).
2. Paste the line in
   [What you need](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#what-you-need)
   of the GUI Guide into a terminal, once. It installs this app, makes an icon
   that starts the GUI, and opens the GUI in your browser.
3. Choose the Export ZIP file that you downloaded from Garmin, and normalize
   it in the four boxes of the page.
4. Press **View this output**: the view page shows the numbers of the output
   as charts on one time axis.

[![The view page of the GUI: distance, resting heart rate, and VO2 Max on one time axis, with the overview below and the cards of the layouts above the item shelf (synthetic data made for the example)](https://raw.githubusercontent.com/tsubotti63/garmin-running-data-normalizer/main/docs/assets/gui-guide/view-page.en.png)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/assets/gui-guide/view-page.en.png)

[How it goes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#how-it-goes) and [Ways to use it](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#ways-to-use-it)
in the GUI Guide give the steps of each case, such as adding a new Export
later or normalizing again after an update.

### What you get

- **17 stable normalized datasets** with documented grains and stable keys.
- QA, audit, and provenance evidence alongside the normalized data.
- Deterministic output for the same supported input and environment.
- Explicit relationship boundaries instead of inferred joins.
- A human- and machine-readable analysis handoff.

[![Synthetic / fictional product flow: Garmin Account Export to deterministic Run-All, 17 stable datasets, QA, audit, provenance, reusable analysis context, bounded descriptive analysis, and Human review](https://raw.githubusercontent.com/tsubotti63/garmin-running-data-normalizer/main/docs/assets/first-user-conversion/product-flow.svg)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/assets/first-user-conversion/product-flow.svg)

Select the image to inspect the full-size accessible SVG.

### Try it

- [GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md) ([日本語](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.ja.md))
  — install this app with one line, then normalize an Export from a page in
  the browser of the same computer.
- [Product Quick Start](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/product_quick_start.md)
  — run the tracked synthetic fixture without a Garmin account.
- [Getting Started from Garmin Export](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/getting_started_from_garmin_export.md)
  — move from a private local Export to a completed Run-All handoff.
- [AI Analysis Quick Start](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/ai_analysis_quick_start.md)
  — begin bounded descriptive analysis from a reviewed output.
- [v1.4 Export Evidence and Diagnostics](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/v1_4_diagnostics.md)
  — interpret a real Run-All result, inspect its diagnostic artifacts, and
  create a public-safe Support Bundle for Human review.
- [日本語の短い案内](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/README.ja.md)

Completed the Synthetic Quick Start? Share a public-safe
[Synthetic Validation Report](https://github.com/tsubotti63/garmin-running-data-normalizer/issues/new?template=synthetic_validation_report.yml)
so we can learn whether the first-user workflow works outside the maintainer
environment. Do not include real Garmin data or personal health information.

### See the result

The previews below were generated from the tracked Synthetic Run-All fixture
and a tracked fictional analysis CSV. They contain no personal Garmin data.

[![Synthetic / fictional Run-All preview: PASS_WITH_WARNINGS, one Activity record, three warnings, zero errors, 17 dataset entries, 50 generated files, and the first-read order START_HERE.md, DATASET_INVENTORY.md, then ANALYSIS_HANDOFF.md](https://raw.githubusercontent.com/tsubotti63/garmin-running-data-normalizer/main/docs/assets/first-user-conversion/synthetic-output-preview.svg)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/assets/first-user-conversion/synthetic-output-preview.svg)

[![Synthetic / fictional monthly activity distance: four activities and 37.0 km in 2030-01; four activities and 47.0 km in 2030-02](https://raw.githubusercontent.com/tsubotti63/garmin-running-data-normalizer/main/docs/assets/first-user-conversion/synthetic-monthly-distance.svg)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/assets/first-user-conversion/synthetic-monthly-distance.svg)

Select either preview to inspect its full-size accessible SVG.

See the
[asset sources and reproduction notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/assets/first-user-conversion/README.md).

Current stable release: **v2.3.0** · Python **3.11+** · Apache License 2.0

v2.3.0 adds to the view page the laps of an activity and the work laps of the
shoes (read from the FIT files of the Snapshot Store only when asked for), the
race days by day and over 2 or 4 weeks, the highest of each year, pictures
saved as PNG in the sizes of posts, why a period of a panel left records out,
and the records that changed since the output before, and it shows the
cadence in steps per minute. For the same input, timezone, and options, the
normalization, its outputs, and the Snapshot Store are those of v2.2.1;
v2.3.0 does not open an output that v2.2.1 made. See
[What v2.3.0 adds](#what-v230-adds).

Implementation candidate: **v2.4.0rc2** (the second release candidate of
v2.4.0, for TestPyPI; Production PyPI and the latest GitHub Release stay
v2.3.0). It is a test version, for checking v2.4.0 before its release: for
normal use, install the stable release v2.3.0. It adds to the sleep rows
of the outputs and to the view page the sleep need, where the sleep records of
the Export hold it, says why it does not show the laps of a FIT file that
holds too many laps or sessions, and shows the switch of the language with a
globe and both names, remembering the language that you choose; for the same
input, timezone, and options, the normalization, its outputs, and the Snapshot
Store are those of v2.3.0, but for the sleep need: the fields that the sleep
rows gain, the catalog of the schema that lists them, and the audit of the
sleep files, which no longer counts it as unread. Only the version that an
output records, the sleep need, and what is computed from them, differ; an
output made from a Snapshot Store also records v2.18 of the rules of merging,
in place of v2.17. v2.4.0rc2 does not open an output of v2.3.0. **Install**
below says how to try it once it is published.

v2.2.1 fixes small things of the GUI: the view page opens the output again
when it finds that the output changed, the questions before quitting and
before forgetting the remembered settings show right above their buttons, the
words of the view page and its table of six years are clearer, and forgetting
the settings also removes the half-written files of a write. For the same
input, timezone, and options, the normalization, its outputs, and the
Snapshot Store are those of v2.2.0; v2.2.1 does not open an output that
v2.2.0 made. See [What v2.2.1 fixes](#what-v221-fixes).

v2.2.0 adds to the view page layouts of items, comparisons of years (also by
race day, and as a calendar), marks and the list of the activities of a
period, other views of the same numbers, a summary, conditions on the
activities, and saving what it shows as an image. The GUI also remembers the
view, and the timezone of the last run that made an output. For the same
input, timezone, and options, the normalization, its outputs, and the Snapshot
Store are those of v2.1.0. See [What v2.2.0 adds](#what-v220-adds).

v2.1.0 adds a page that shows the numbers of an output of this version as
charts on one time axis, next to the page of the GUI, and the `series` command
that writes the same numbers to a CSV file. Both pages can be shown in light
or dark colors. The processing, the outputs, and the Snapshot Store are those
of v2.0.1. See [What v2.1.0 adds](#what-v210-adds).

v2.0.1 fixes small things of the page of the GUI: **Quit** asks first and
then says that the app has stopped, the bar at the bottom of the page stays on
the screen, and some lines of the page are clearer. The GUI Guide answers what
a first reading of it asked. The processing, the outputs, the command line, and
the Snapshot Store are those of v2.0.0. See
[What v2.0.1 changes](#what-v201-changes).

v2.0.0 adds a local GUI, opened with `garmin-running-data-normalizer gui`,
which normalizes an Export from a page in the browser of the same computer,
with the downloaded Export ZIP file as it is. Runs that stopped on problems in
the data now finish and report warnings with codes and counts, and no value is
dropped or chosen silently. Existing Snapshot Stores need no migration; rerun
Run-All into a new folder. See
[What v2.0.0 changes](#what-v200-changes), the
[Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v171-to-v200),
and the
[GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md).

v1.7.1 fixes `snapshot run-all`, which had produced no Hill Score, Endurance
Score, or VO2Max rows since v1.3.0, because Run-All did not recognize the
merged files that `snapshot build-input` writes for them. One-shot `run-all`
output, datasets, stable keys, output paths, Snapshot rules, and the
`0 / 0 / 3 / 2` Product exit contract are unchanged. The package also
includes internal changes toward v2.0.0 that add no user-facing feature.

v1.7.0 adds six FIT running-dynamics averages (vertical oscillation, stance
time, stance time percent, stance time balance, vertical ratio, and step
length) to `fit_sessions` and `fit_laps`, in the units defined by the FIT
profile. `analysis/activities.csv` also gains elapsed and moving time and, for
activities with an explicit FIT link, `fit_*` columns with the linked FIT
session's running dynamics and total ascent and descent. Datasets, stable keys,
output paths, Snapshot rules, and the `0 / 0 / 3 / 2` Product exit contract are
unchanged; the field inventory grows from 212 to 224.

v1.6.0 adds `--timezone` to `run-all`, `snapshot run-all`,
`normalize-activities`, and `doctor --input`, so local dates and times can use
an IANA timezone other than the default `Asia/Tokyo`, and records that
timezone in the run manifest, run summary, and analysis context. Without
`--timezone`, normalized values are unchanged; datasets, fields, stable keys,
Snapshot rules, and the `0 / 0 / 3 / 2` Product exit contract are unchanged.

v1.5.0 creates new Snapshot Stores and `normalize-activities` output as
owner-only, reports Snapshot stop conflicts by dataset and type, explains how
to recover from an interrupted registration lock, skips `Thumbs.db` inside ZIP
files, and keeps every Sleep field that Run-All reads in Snapshot input.
Datasets, fields, stable keys, and the `0 / 0 / 3 / 2` Product exit contract
are unchanged; a ZIP that contains `Thumbs.db` receives a different Snapshot
content identity.

v1.4.1 corrects FIT session `sport` and `sub_sport` names to the FIT profile,
stops FIT-derived HRV from reading files that fail the FIT container checks,
and ignores operating-system metadata files (`.DS_Store`, `Thumbs.db`,
AppleDouble `._*` files, and `__MACOSX/`) in Export folders and completed
outputs, without changing datasets, fields, stable keys, Snapshot semantics, or
the `0 / 0 / 3 / 2` Product exit contract.

v1.4.0 adds read-only Export diagnostics and a Human-reviewed public-safe
Support Bundle without changing normalized datasets, stable keys, Snapshot
semantics, or the `0 / 0 / 3 / 2` Product exit contract.

v2.3.0 is published as the annotated tag, the latest stable GitHub Release, and
the latest Production PyPI distribution. v1.4.0 remains the Export Evidence and
Diagnostics release.

- [Install from PyPI](https://pypi.org/project/garmin-running-data-normalizer/)
- [Quick Start](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/product_quick_start.md)
- [Getting Started with a Garmin Export](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/getting_started_from_garmin_export.md)
- [AI Analysis Quick Start](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/ai_analysis_quick_start.md)
- [FAQ](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/faq.md)
- [Supported Datasets](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/supported_datasets.md)
- [Known Limitations](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/known_limitations.md)
- [GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md) / [GUI の手引き](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.ja.md)
- [v2.3.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.3.0.md)
- [v2.2.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.2.1.md)
- [v2.2.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.2.0.md)
- [v2.1.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.1.0.md)
- [v2.0.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.0.1.md)
- [v2.0.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.0.0.md)
- [Published stable Release v2.3.0](https://github.com/tsubotti63/garmin-running-data-normalizer/releases/tag/v2.3.0)
- [Production PyPI v2.3.0](https://pypi.org/project/garmin-running-data-normalizer/2.3.0/)
- Project story on Zenn: [English](https://zenn.dev/tsubotti63/articles/garmin-v1-3-source-backed-observation-contract?locale=en) / [日本語](https://zenn.dev/tsubotti63/articles/garmin-v1-3-source-backed-observation-contract)
- Articles on Zenn for each release, newest first (in English where Zenn has a translation, otherwise in Japanese): [v2.3.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-v2-3?locale=en), [v2.2.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-v2-2?locale=en), [v2.1.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-view-page-v2-1?locale=en), [v2.0.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-gui-v2?locale=en), [v1.7.0](https://zenn.dev/tsubotti63/articles/garmin-fit-running-dynamics-v1-7?locale=en), [v1.6.0](https://zenn.dev/tsubotti63/articles/garmin-timezone-option-v1-6?locale=en), [v1.4.1 and v1.5.0](https://zenn.dev/tsubotti63/articles/garmin-fit-sport-names-v1-5?locale=en)
- [All articles on Zenn](https://zenn.dev/tsubotti63), also on the design and on building this project with AI (in Japanese; most also in English)

What each release added and changed is in [What v2.3.0 adds](#what-v230-adds)
and the sections after it, near the end of this page.

## Why this project

A Garmin Account Export is useful but is not automatically analysis-ready. It
can contain multiple dataset families, archive layers, JSON records, and FIT
assets with different grains and relationship boundaries. Ad hoc preprocessing
can change columns, identifiers, filters, joins, and assumptions from one
analysis to the next.

Without a stable handoff, repeated AI-assisted analysis can begin with the same
preparation work each time:

```text
Read the Export again
  → inspect the structure again
  → rebuild preprocessing
  → redefine missing-value rules
  → reconsider joins
  → finally begin the analysis
```

Run-All creates a reviewable boundary between that local export and downstream
analysis: deterministic normalization, fixed output, QA and provenance,
explicit relationships, visible warnings, and a separate human-owned
interpretation step. Unknown relationships and incomplete input are not guessed
away; unresolved, excluded, and warning states remain visible as evidence.

```text
Normalize locally
  → reuse the reviewed output
  → ask a specific descriptive question
  → keep facts, calculations, interpretation, and unknowns separate
```

The package does not send the export to a hosted processing service. Public
reproduction uses only synthetic fixtures.

### Built from a runner's own workflow

The project was created by a full-marathon runner who has achieved sub-3:15 and
is now working toward sub-3. It grew from repeated use of Garmin data for
long-term running review: the goal is not only to convert files, but to make the
same reviewed data foundation reusable across later analysis.

This runner story is supporting context, not a substitute for the product
contract, tests, limitations, or published evidence.

## Install

```bash
python -m pip install garmin-running-data-normalizer
garmin-running-data-normalizer --version
```

The equivalent module command is
`python -m garmin_running_data_normalizer --version`. The published v2.3.0
package installs `tzdata` automatically on Windows so Python can resolve IANA
timezone data (`Asia/Tokyo` by default, or the timezone given with
`--timezone`). macOS and Linux continue to use their system timezone data.

The GUI starts with `garmin-running-data-normalizer gui`. On macOS and
Windows, `garmin-running-data-normalizer gui --create-shortcut` also makes an
icon that starts the GUI, so that later launches need no command; see
[Start the GUI from an icon](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#start-the-gui-from-an-icon)
in the GUI Guide. Its
[What you need](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#what-you-need)
gives one line for macOS and one for Windows PowerShell that make a virtual
environment, install this app in it, and make the icon.

The release candidate v2.4.0rc2 is a test version, for checking v2.4.0 before
its release; for normal use, install the stable release as above. Once it is
published on TestPyPI, install it in a virtual environment of its own, and
start the GUI with the Python of that environment, without an icon. The
lines give Production PyPI too, so that pip finds the dependencies that
TestPyPI may not provide, such as `tzdata` on Windows; pip looks for each
package on both. On macOS:

```bash
python3 -m venv ~/garmin-normalizer-rc && ~/garmin-normalizer-rc/bin/python -m pip install --index-url https://test.pypi.org/simple/ --extra-index-url https://pypi.org/simple/ garmin-running-data-normalizer==2.4.0rc2 && ~/garmin-normalizer-rc/bin/python -m garmin_running_data_normalizer gui
```

In Windows PowerShell:

```powershell
py -m venv "$HOME\garmin-normalizer-rc"; if ($?) { & "$HOME\garmin-normalizer-rc\Scripts\python.exe" -m pip install --index-url https://test.pypi.org/simple/ --extra-index-url https://pypi.org/simple/ garmin-running-data-normalizer==2.4.0rc2; if ($?) { & "$HOME\garmin-normalizer-rc\Scripts\python.exe" -m garmin_running_data_normalizer gui } }
```

When you try it:

- Do not use the lines of the GUI Guide that update or remove this app, and
  make no icon from this environment: those lines work on `garmin-normalizer`,
  and an icon made here would start the candidate instead of v2.3.0.
- Both versions use one settings file, `gui-settings.json` in the folder
  `garmin-running-data-normalizer` (in `Library/Application Support` of your
  home folder on a Mac, in `LOCALAPPDATA` on Windows), and the marks of the
  view page in `gui-marks.json` there, in the same form: each version reads
  what the other saves. v2.3.0 leaves out the language that v2.4.0rc2
  remembered and the item **Sleep need**, and drops them when it saves the
  settings; a layout of yours that has only that item is left out whole.
- v2.4.0rc2 does not open an output that v2.3.0 made, as no version opens the
  output of another: normalize again into a new folder (with a Snapshot
  Store, make a new output from the Snapshots it holds, without importing
  them again; it has the sleep need where the Exports of the Snapshots have
  it). **Compare with the output before** compares two outputs of v2.4.0rc2,
  from the second one that it makes.
- **Forget the remembered settings…** of either version removes both files,
  with the language that v2.4.0rc2 remembered, and the half-written files that
  a write leaves when the app stops in the middle of it (on Windows, once they
  are ten minutes old). Neither removes the Snapshot Store or the outputs.
- To keep the settings of v2.3.0 as they are, copy the file before you try
  it, and put it back with both GUIs stopped; do not open the two GUIs at the
  same time. Copy `gui-marks.json` too to keep the marks. See
  [Later launches](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#later-launches) and
  [Update to a new version](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#update-to-a-new-version) in the GUI Guide.

Maintainers can reproduce the packaging gate without uploading anything:

```bash
python -m pip install -e '.[test,release]'
python -m build
python -m twine check --strict dist/*
```

## Try the synthetic workflow

No Garmin account or real export is required. Obtain the repository so the
tracked synthetic fixture is available, then install the checkout. For the
maintainer-owned physical Windows validation, a clean Production PyPI v1.2.1
install brought in `tzdata` automatically; no manual timezone-data install was
needed.

### macOS / Linux

```bash
git clone https://github.com/tsubotti63/garmin-running-data-normalizer.git
cd garmin-running-data-normalizer
python3 -m venv .venv
.venv/bin/python -m pip install -e .
mkdir -p workspace
.venv/bin/python -m garmin_running_data_normalizer run-all \
  --input examples/synthetic/garmin_export \
  --output workspace/run-all
```

### Windows PowerShell

Use a clean repository folder prepared and tag-verified outside Windows, then
copy that folder to the Windows machine. This keeps source acquisition separate
from the Windows package/runtime gate.

```powershell
Set-Location C:\Garmin\garmin-running-data-normalizer
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
New-Item -ItemType Directory -Force .\workspace | Out-Null
.\.venv\Scripts\python.exe -m garmin_running_data_normalizer run-all --input .\examples\synthetic\garmin_export --output .\workspace\run-all
```

`python` must resolve to Python 3.11 or later. If you use the Windows Python
launcher to select among multiple installed versions, you can use
`py -3.11 -m venv .venv` instead.

The installed console script is equivalent when its environment is active.
The activation-independent `python -m` form above also avoids PowerShell
execution-policy differences.

Use a new output path that does not already exist for every run, in a folder
that exists: starting with v2.0.0, Run-All does not create that folder and
stops with `OUTPUT_PARENT_NOT_FOUND`, so the examples create `workspace`
first. Run-All never uploads the export. Start with `START_HERE.md` in the
generated output. The tracked fixture contains Activities only, so this tested
example returns `PASS_WITH_WARNINGS` with exit code 0 and records the absent
optional families.

For the bounded activities-only Golden Path and its byte-for-byte Golden Result,
follow the complete
[Product Quick Start](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/product_quick_start.md).

## Platform validation status

| Platform | Validation status | Current position |
|---|---|---|
| macOS | Maintainer validated | Primary development and validation environment |
| Windows | CI and one physical environment validated | `windows-latest` validates the package paths; one maintainer-owned physical Windows environment clean-installed Production PyPI v1.2.1, automatically installed `tzdata`, resolved `Asia/Tokyo`, and completed the tracked Synthetic Run-All |
| Linux | GitHub Actions validated | Full tests, validators, builds, and isolated installs run on `ubuntu-latest`; manual environment characterization is not claimed |

Windows is not excluded from the project. Current evidence remains bounded: one
maintainer-owned physical Windows environment plus GitHub Actions does not
establish compatibility with every Windows version or installation. Reports
should include the OS, shell, Python
version, package version, command, exit code, and public-safe error details.
Never attach a real Garmin Export or full personal Run-All output.

The incident, fix, and bounded post-publication evidence are recorded in
[CS-008: Windows Timezone Hotfix from Field Report to Production Validation](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-008-windows-timezone-hotfix-from-field-report-to-production-validation.md).

## Accumulate multiple Garmin Exports (v1.2.0)

The compatible one-shot command processes one supplied Export and does not
accumulate records across separate downloads. A later Garmin Export can omit
files, periods, records, or fields seen previously; that absence is not proof
of deletion. Keep every downloaded Export until it has been registered in a
verified Snapshot Store.

The additive Snapshot workflow in v1.2.0 keeps immutable local
observations, builds a cumulative approved input, and then reuses the existing
Run-All parser and output contract:

```bash
mkdir -p workspace
garmin-running-data-normalizer snapshot init \
  --store workspace/snapshot-store \
  --account local-account-01

garmin-running-data-normalizer snapshot register \
  --store workspace/snapshot-store \
  --input /path/to/complete-garmin-export.zip \
  --label S1 \
  --requested-at 2030-01-01T00:00:00+00:00 \
  --downloaded-at 2030-01-01T01:00:00+00:00 \
  --observed-at 2030-01-01T02:00:00+00:00 \
  --confirm-complete

garmin-running-data-normalizer snapshot verify \
  --store workspace/snapshot-store

garmin-running-data-normalizer snapshot run-all \
  --store workspace/snapshot-store \
  --output workspace/snapshot-run-all
```

Starting with v2.0.0, `--input` can be the downloaded Export ZIP file or its
extracted folder, and the folder that holds a new store must exist
(`SNAPSHOT_STORE_PARENT_NOT_FOUND`). The GUI that v2.0.0 adds uses Snapshots
by default.

Use one opaque account token per person/account boundary. Snapshot Stores and
their Run-All outputs are private local data: place them outside synchronized
or shared folders where practical and never commit them. Starting with v1.5.0,
new Snapshot Stores are created owner-only on Unix-like systems; tighten a store
created by an earlier version with `chmod -R go-rwx workspace/snapshot-store`.
Windows ignores these permissions, so rely on the folder's access control
there. Back up a store only after `snapshot verify` reports `PASS`;
verify it again after restoration. When an interrupted registration left the
lock file `.single-writer.lock`, check that no other normalization or snapshot
command uses the store, and remove it with
`snapshot unlock --store workspace/snapshot-store --confirm-no-other-command`.
Snapshot and blob deletion, automatic garbage collection, and automatic
deletion inference are not provided.

Public-safe aggregate validation used four repeated Garmin Account Data Export
snapshots from the same account. It confirmed deterministic cumulative rebuilds,
missing-value state handling, FIT content deduplication without duplicate
decode, and all 13 specified failure/recovery checks, with zero modification of
the source Exports.

These were four repeated complete Exports from one account, not four
independent datasets. Within the reviewed Snapshot set and merge policy, all
6/6 pairwise comparisons, 24/24 tested registration-order permutations, and
13/13 specified failure/recovery checks passed. Seven materially distinct
missing/value states were preserved, and the reviewed validation reported
source mutation 0. These are bounded validation results, not a statistical,
universal order-independence, zero-defect, or external-adoption claim.

Read
[CS-007: Preserving Garmin History Across Incomplete Repeated Exports](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-007-preserving-garmin-history-across-incomplete-repeated-exports.md).

Snapshot Accumulation is one data-integrity capability within the broader
analysis-ready foundation; it is not the entire product.

See the
[v1.2 migration guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/project/v1_2_snapshot_migration_guide_v1_0.md)
for adoption, backup, rollback, and one-shot compatibility guidance.

## A handoff, not just converted files

Run-All includes the context needed to review and analyze the result without
reverse-engineering the data model.

**Human-readable**

- `START_HERE.md`
- `DATASET_INVENTORY.md`
- `ANALYSIS_HANDOFF.md`

**Machine-readable**

- `ANALYSIS_CONTEXT.json`
- `SCHEMA_CATALOG.json`
- `artifact_inventory.json`
- `run_manifest.json`
- `run_summary.json`
- `diagnostics/source_completeness.json` and `diagnostics/run_quality.json`
  (v1.4.0 read-only diagnostic projections)

The handoff describes dataset roles, grain, stable keys, explicit relationships,
warnings, missing-value semantics, privacy boundaries, and prohibited
operations. “AI-ready” means that this context is supplied; it does not
guarantee that an AI answer is correct.

Exit code 0 means `PASS` or `PASS_WITH_WARNINGS`; exit code 2 is a fatal
contract, input, QA, or publication error; exit code 3 means `PARTIAL_SUCCESS`
because detected FIT input has an auditable incomplete parse. Existing output
is never overwritten, and identical input produces byte-identical output.

Add `--external-safe-pack` to create a deterministic, reviewable ZIP containing
an allowlisted month-level Activities projection. Run-All creates the pack
locally and never uploads it.

## Supported datasets and interfaces

| Dataset or output | Implemented scope | Formal CLI support |
|---|---|---|
| Activities | `summarizedActivities.json` normalization with activity grain, `garmin_activity_key`, provenance, QA, and manifest | Yes |
| Gear and activity-gear links | `gear.json` normalizer | Run-All |
| Personal records | `personalRecord.json` normalizer | Run-All |
| FIT sessions and laps | CRC-validated multi-session parser with `fit_session_key` and `fit_lap_key`; record coordinates and raw telemetry are not emitted | Run-All |
| Activity/FIT links | Auditable evidence-qualified links with exclusions and relationship QA | Run-All |
| Hill Score Daily | Public-safe calendar-day Hill Score state; starting with v2.0.0, a value that differs, within one Export or across Snapshots, is null and listed in `disagreeing_fields`, with every value in the audit record | Run-All in v1.3.0 |
| Endurance Score Daily | Public-safe calendar-day Endurance Score state; starting with v2.0.0, a value that differs, within one Export or across Snapshots, is null and listed in `disagreeing_fields`, with every value in the audit record | Run-All in v1.3.0 |
| Lactate Threshold | Four-family candidate/audit collection; unit, timezone, stable-key, and promotion gates remain open | Candidate audit only; not a stable dataset |
| Race Prediction observations | Garmin-provided 5K/10K/Half/Marathon predictions keyed by date and source timestamp; no private device fields | Run-All in v1.3.0 |
| Sleep Daily | `sleepData.json` bounded daily normalization with explicit review states; no filling or inferred awake time | Run-All in v1.3.0 |
| UDS Daily | Selected steps, calories, heart rate, Body Battery, total stress, and source-presence flags; starting with v2.0.0, a value that differs, within one Export or across Snapshots, is null and listed in `disagreeing_fields`, with every value in the audit record | Run-All in v1.3.0 |
| Acute Training Load observations | Garmin-provided timestamped acute/chronic values and ratio without recomputation or daily row selection | Run-All in v1.3.0 |
| Training Readiness observations | Garmin-provided timestamped readiness score, level, recovery, and component context | Run-All in v1.3.0 |
| VO2Max observations | Two source series in one generation-aware observation schema without cross-series overwrite | Run-All in v1.3.0 |
| HRV Daily | FIT Message 370 / Field 1 bounded daily `analysis_reference_only` output | Run-All in v1.3.0 |
| Training History observations | Limited date, source timestamp, status, and optional sport context | Run-All in v1.3.0 |
| Health Status | Exact-suffix `healthStatusData.json` long metrics and fixed daily schema with explicit dedupe/review evidence | No; library level only |
| Analysis Pack | Deterministic allowlist-only ZIP; optional external-safe profile is limited to month-level activity volume/count and removes identifiers, provenance, exact timestamps, and unneeded health/performance detail | Run-All opt-in |
| Handoff validation | `validate-handoff` checks a completed Run-All output without repository access | Yes |
| Run-All diagnostics | `diagnostics/source_completeness.json` and `diagnostics/run_quality.json` are read-only projections of existing Run-All evidence | Run-All in v1.4.0 |
| Export Evidence Doctor | `doctor` explains bounded pre-run (`--input`) or completed-output (`--run-output`) evidence without changing it | Yes, in v1.4.0 |
| Support Bundle | `support-bundle` creates a deterministic six-member public-safe ZIP that requires Human review and is never uploaded | Yes, in v1.4.0 |

The dataset registry documents stable keys, record grain, merge policy, and
provenance requirements. See
[Supported Datasets](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/supported_datasets.md)
for the stable CLI/output boundary and library-level scope.

The added rows above are available in the stable v1.3.0 GitHub Release and
Production PyPI distribution.
See the [Performance Metrics
Contract](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/performance_metrics.md)
and [Wellness and Daily Metrics
Contract](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/wellness_metrics.md).

## Reviewed real-user validation

Version `1.1.1` was validated locally on **one real-user dataset** spanning
approximately **11.1 years**, with **3,468 Activities**, **3,684 FIT Sessions**,
and **37,432 FIT Laps**. These figures describe that validation dataset; they are
not a guarantee for every Garmin export or proof of continuous coverage.

The validation run completed with `PARTIAL_SUCCESS`: **0 errors** and
**1 `FIT_PARSE_INCOMPLETE` warning**. Twenty incomplete FIT assets
(19 session/lap allocation conflicts and 1 unsupported chained asset) were
retained as auditable partial evidence instead of being guessed. FIT-derived
analysis is therefore limited to the parsed subset.

Under the same input, Production package, and host, three repeated runs produced
the same digest and byte-identical **20/20 output files** in every repeat. The
repeat condition was same-host with cache state `warm_or_unknown`; this is not a
cross-machine performance guarantee. Private rows, paths, identifiers,
filenames, hashes, and detailed output remain unpublished.

Read
[CS-001: From a Real Garmin Export to an Auditable AI-Ready Handoff](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-001-real-garmin-export-to-auditable-ai-ready-handoff.md).

## Explicit relationships—unknown stays unknown

Relationship Coverage reports the boundary that can be linked by explicit
evidence; it is **not a success score**.

In the same one-user validation dataset, Run-All established 3,464 explicit
Activity–FIT relationships: 3,464 of 3,468 Activities and 3,464 of 3,465 eligible
FIT Sessions. Four Activities and one eligible FIT Session remained unresolved
rather than being guessed; ambiguous matches were 0, duplicate matches were 0,
and inference was not performed. Activity-side and FIT Session-side
denominators remain separate.

Read
[CS-002: Relationship Coverage as an Evidence Boundary](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-002-relationship-coverage-as-evidence-boundary.md).

## Analyze Run-All output

Review generated `START_HERE.md` first. In a trusted local environment, follow
`DATASET_INVENTORY.md` and `ANALYSIS_HANDOFF.md`, then start with
`analysis/activities.csv` and the
[Analysis Handoff Specification](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/project/analysis_handoff_spec_v0_1.md).

The
[Run-All Output Contract](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/output_contract.md),
[Dataset Catalog](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/supported_datasets.md),
and
[Dataset Relationship Catalog](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/dataset_relationships.md)
explain artifact
authority, dataset roles, and the explicit v1.1 joins. The
[prompt template](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/project/analysis_prompt_template_v0_1.md),
[public usage example](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/project/run_all_public_usage_example_v0_1.md),
and
[use-case catalog](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/project/run_all_use_case_catalog_v0_1.md)
separate facts,
calculations, interpretation, and unknowns.

Three key-free synthetic examples are available:

- [Monthly and Weekly Training Trends](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/examples/analysis/monthly_weekly_training_trends/README.md)
- [Pace and Heart Rate Relationship](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/examples/analysis/pace_heart_rate_relationship/README.md)
- [Training Consistency and Return Pattern](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/examples/analysis/training_consistency_return_pattern/README.md)

Calculated facts are reproducible; generative wording is not claimed to be
byte-identical. The current `garmin_activity_key` may incorporate a source
activity ID. Keep real CSV local, remove that key from any externally shared
derivative, and review exact date/time granularity before transfer.

## Privacy and interpretation boundaries

Real Garmin exports and full Run-All outputs are personal local data. Full
normalized JSON, manifests, and audit files can contain identifiers, exact
timestamps, source-relative paths, hashes, memo text, or source filenames that
include email-shaped personal identifiers. Do not commit or upload real rows,
stable keys, raw IDs, memo text, coordinates, source filenames, private paths,
or raw private hashes.

Public examples use synthetic data or reviewed aggregate evidence only. The
optional external-safe pack removes identifiers, keys, paths, hashes, memo text,
coordinates, exact dates/times, heart rate, power, cadence, training effect/load,
and other unneeded health or performance detail; it still requires human review
before transfer.

The project does not provide medical, diagnostic, coaching, readiness, or
causal conclusions. A human remains responsible for privacy approval, context,
value judgment, and final interpretation.

## Local verification

Contributors run the same public gate as CI, in the same order. The exact
commands are in
[Contributing: Validation](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/CONTRIBUTING.md#validation).

The public-history command in that gate assumes a normal public clone whose
`origin/HEAD` points to `origin/main`. Only synthetic fixtures may be
committed. Real Garmin exports and generated personal output belong in ignored
local directories.

## Activities Golden Path guarantees

- The documented Golden Path produces byte-identical JSON for identical input.
- Input is read-only; output must be absent or empty and is never silently
  overwritten. Starting with v2.0.0, a new output folder must be in a folder
  that exists (`OUTPUT_PARENT_NOT_FOUND`).
- `--input` is an Export folder or, starting with v2.0.0, the downloaded Export
  ZIP file. The Export ZIP file and the ZIP files inside the Export are
  validated for traversal, links, encryption, entry count, size, total size,
  and compression-ratio limits.
- Stable keys, activity record grain, source-relative provenance, hashes, and
  deterministic QA are included in the reviewed output contract.
- Local dates use `Asia/Tokyo` unless `--timezone` names another IANA timezone
  (starting with v1.6.0); `run_manifest.json` records it as `local_timezone`.
- Unsupported or unsafe Golden Path input stops with a non-zero exit status
  and an `ERROR [CODE]` line that gives the next step.

## Known limitations

Run-All requires Activities; all other dataset families are optional. The
daily Wellness/Metrics outputs described above are included in stable v1.3.0,
while Health Status remains deferred. Hosted processing,
Open-Meteo, Parquet, and automatic upload are not
included. One-shot processing does not combine separate Export
downloads; retain each Export until the additive Snapshot lifecycle has
registered and verified it. Missing from a later Export is not a deletion
instruction. Local dates and times are computed in the IANA `Asia/Tokyo`
timezone by default (starting with v1.6.0, `--timezone` selects another IANA
timezone for a run), so when that timezone differs from where the records were
made, a record near local midnight can fall on a different calendar date; see
[Local dates and times](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/known_limitations.md#local-dates-and-times).
The documented CLI and versioned Run-All output contract are the
stable `2.x` interface; other Python modules may evolve compatibly as their
contracts mature. See
[Known Limitations](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/known_limitations.md)
for the
precise boundaries.

## Non-goals

Hosted processing, Garmin account authentication, JMA or Instagram ingestion,
wellness/coaching interpretation, personal analysis, and non-Garmin data
platform generalization are outside the project scope.

## What v2.3.0 adds

The v2.3.0 release adds to the view page the laps of an activity, the work
laps of the shoes, more ways to compare years and race days, and why records
were left out, and fixes small things of the GUI. For the same input,
timezone, and options, the normalization, its outputs, the Snapshot Store,
the command line, and the `0 / 0 / 3 / 2` Product exit mapping are those of
v2.2.1.

- **The laps of an activity.** **Laps…** in the list of the activities of a
  period shows the laps of that run with the kinds that the watch recorded in
  its FIT file (Warm Up, Active, Interval, Recovery, Rest, Cool Down), read
  from the Snapshot Store that the GUI remembers only when it is pressed.
- **The work laps of the shoes.** **Count the work laps…** in **By shoes**
  gives the distance, time, average pace, and average heart rate of each pair
  over the Active and Interval laps only, without the rests.
- **Years and race days.** **Compare years** by race day can be grouped by
  **Day**, also over 2 or 4 weeks before the race day, and the highest period
  of each year and of each race is marked.
- **Why records were left out.** The second line at the top right of a panel,
  the list of the activities of a period, and **About this panel** say how
  many records were left out, and why.
- **What changed since the output before.** The normalization page gives the
  numbers of the records that changed since the output before, and **Compare
  with the output before** on the view page lists them.
- **Pictures as PNG.** **Save as image…** also saves a PNG in three sizes of
  posts seen on a phone.
- **Cadence.** The view page shows the cadence in steps per minute, as the
  watch does; the outputs and `series` keep the value as recorded.
- **Fixes.** Escape closes the questions of the bar wherever the focus is; on
  Windows, the bar says when a half-written file stays, and the button can
  still be pressed; the table of six races and the window of **Save as
  image…** fit at 1366 × 650; in a narrow window, the windows above the
  panels are no longer cut, and the notes of a panel open in place and cover
  nothing.
- Outputs record `2.3.0`. `validate-handoff`, `doctor --run-output`,
  `support-bundle`, and `series` of v2.3.0, and the view page, stop for an
  output of v2.2.1 with `OUTPUT_OTHER_VERSION`, as each version does for the
  outputs of other versions. To look at the numbers of an output of v2.2.1,
  normalize its Export again with v2.3.0 into a new folder; with a Snapshot
  Store, make a new output from the Snapshots it holds, without importing
  them again. **Compare with the output before** compares two outputs of
  v2.3.0, from the second one that it makes.
- The settings file and the marks keep the form of v2.2.1: each version reads
  what the other saves (v2.2.1 forgets only a span of 2 or 4 weeks before a
  race day, and opens with 16 weeks).

See the
[v2.3.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.3.0.md),
the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v221-to-v230), and
the parts of the
[GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md) that say "From 2.3.0".

## What v2.2.1 fixes

The v2.2.1 release fixes small things of the view page and of the GUI. For
the same input, timezone, and options, the normalization, its outputs, the
Snapshot Store, the command line, and the `0 / 0 / 3 / 2` Product exit mapping
are those of v2.2.0.

- **Opening the output again.** When the view page finds, as it gives
  numbers, that the output it shows has changed (its first or last day, its
  activity types, or whether it is partial), it opens the output again by
  itself, so that the overview, the years of **Compare years**, and the list
  of the activity types are those of the output as it is.
- **The questions of the bar.** The questions before quitting and before
  forgetting the remembered settings show right above their buttons, or
  across the bar where a narrow window leaves too little room. In **Compare
  years**, choosing another way after **Show as a table** brings back its
  chart.
- **Words and tables.** The words of the view page are clearer, in English
  and in Japanese, and the table of **Compare years** fits six years or six
  races in its box.
- **Forgetting the settings.** **Forget the remembered settings…** also
  removes the half-written files that a write of the settings or of the marks
  leaves when this app stops in the middle of it (on Windows, once they are
  ten minutes old).
- Outputs record `2.2.1`. `validate-handoff`, `doctor --run-output`,
  `support-bundle`, and `series` of v2.2.1, and the view page, stop for an
  output of v2.2.0 with `OUTPUT_OTHER_VERSION`, as each version does for the
  outputs of other versions. To look at the numbers of an output of v2.2.0,
  normalize its Export again with v2.2.1 into a new folder; with a Snapshot
  Store, make a new output from the Snapshots it holds, without importing
  them again.
- The settings file and the marks keep the form of v2.2.0: each version reads
  what the other saves.

See the
[v2.2.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.2.1.md),
the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v220-to-v221), and
the parts of the
[GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md) that say "From 2.2.1".

## What v2.2.0 adds

The v2.2.0 release adds ways to look at the numbers of an output on the view
page. For the same input, timezone, and options, the normalization, its
outputs, the Snapshot Store, and the `0 / 0 / 3 / 2` Product exit mapping are
those of v2.1.0.

- **Layouts.** Six built-in layouts of items, and up to 20 of your own, which
  you can name, rename, reorder, and remove.
- **Compare years.** **Compare years** in the heading of a panel shows the
  item of up to six years one row per year, overlaid, as running totals, or
  as a calendar of days, each also as a table; with two or more race marks,
  also by race day.
- **Marks and the activities of a period.** Marks of your own on the panels
  (a race, an injury, new shoes, or another day or span), and the list of the
  activities of a period of a panel.
- **Other views.** **Plot two items**, **Distribution**, and **By shoes** in
  the place of the panels, and **Summary…** of the period.
- **Conditions.** **Conditions…** chooses the activities by the words of
  their names, a distance, and a duration. `series` takes no conditions: its
  numbers are those of the page without conditions.
- **Saving as an image.** **Save as image…** saves what you see as one SVG
  file; it does not save a table or the whole screen.
- **What the GUI remembers.** The view (the period, the grouping, the
  activity types, and how years are compared), and on the normalization page
  the timezone of the last run that made an output, which the next run takes.
  The settings file has a new format: once v2.2.0 saves it, v2.1.0 does not
  use it and starts as at a first launch, without writing over it. The marks
  are in `gui-marks.json` next to it; **Forget the remembered settings…** of
  v2.2.0 removes both.
- Outputs record `2.2.0`. The view page opens only outputs made by this
  version. `validate-handoff`, `doctor --run-output`, `support-bundle`, and
  `series` of v2.2.0 stop for an output of v2.1.0 with `OUTPUT_OTHER_VERSION`,
  as each version does for the outputs of other versions. To look at the
  numbers of an earlier output, normalize its Export again with v2.2.0 into a
  new folder.

See the
[v2.2.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.2.0.md),
the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v210-to-v220), and
the sections marked (from 2.2.0) in the
[GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md).

## What v2.1.0 adds

The v2.1.0 release adds a way to look at the numbers of an output. The
processing, the outputs, the Snapshot Store, and the `0 / 0 / 3 / 2` Product
exit mapping are those of v2.0.1.

- **The view page.** **View this output** in box 4 after a run, or **Open
  the view page** in the bar at the bottom of the page, opens it in the next
  tab. It shows the items that you choose, such as distance, resting heart
  rate, and VO2 Max, in panels on one time axis, by day, week, month, or year,
  for a period such as the last three years, with an overview below the
  panels to choose the range, a full screen of the charts, and a table for
  each panel. It reads the output and changes nothing. It does not say what
  causes what, or what to do.
- **`series`.** The command writes the numbers that the view page shows to a
  CSV file, for a spreadsheet or another tool.
- **The colors of the page.** **Appearance** in the bar at the bottom chooses
  **Match this computer**, **Light**, or **Dark** for both pages. The GUI
  remembers the choice, and the items of the view page.
- The GUI stops by itself when none of its pages has been open for an hour
  (10 minutes before), unless a run is going on.
- Outputs record `2.1.0`. The view page opens only outputs made by this
  version. `validate-handoff`, `doctor --run-output`, `support-bundle`, and
  `series` of v2.1.0 stop for an output of v2.0.1 with `OUTPUT_OTHER_VERSION`,
  as each version does for the outputs of other versions. To look at the
  numbers of an earlier output, normalize its Export again with v2.1.0 into a
  new folder.

See the
[v2.1.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.1.0.md),
the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v201-to-v210), and
[The view page (from 2.1.0)](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md#the-view-page-from-210)
in the GUI Guide.

## What v2.0.1 changes

The v2.0.1 release fixes small things of the page of the GUI and of the GUI
Guide. The processing, the outputs, the command line, the Snapshot Store, and
the `0 / 0 / 3 / 2` Product exit mapping are those of v2.0.0.

- **Quit** asks first, in the bar at the bottom of the page. While the app
  stops, the bar says so; then the page says that the app has stopped and how
  to start it again. The language and the help stay usable.
- The bar at the bottom of the page stays on the screen while the page
  scrolls.
- After a run, a line under **Run normalization** says what pressing it again
  does. When this Export alone is normalized, the Snapshot box no longer says
  that a Snapshot Store will be made. The help marks **Read the result** as
  done once `START_HERE.md` is opened from the page. The hint of the box that
  runs and the help of the timezone are clearer.
- The GUI Guide gives the installation in numbered steps, how to report a GUI
  that does not open, and what to do when the icon could not be made, and says
  more about updating, going back to an open GUI, stopping, and removing this
  app.
- Outputs record `2.0.1`. `validate-handoff`, `doctor --run-output`, and
  `support-bundle` of v2.0.1 stop for an output of v2.0.0 with
  `OUTPUT_OTHER_VERSION`, as each version does for the outputs of other
  versions, and the GUI shows the change since an earlier output only for an
  output of the same version. Check an output of v2.0.0 with v2.0.0, or rerun
  Run-All into a new folder.

See the
[v2.0.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.0.1.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v200-to-v201).

## What v2.0.0 changes

The v2.0.0 release adds a local GUI and changes how problems in the data are
handled. The CLI stays, with the same commands and options apart from two new
ones, and the Product exit mapping stays `0 / 0 / 3 / 2`.

- `garmin-running-data-normalizer gui` opens a page in the browser of the same
  computer. It listens on `127.0.0.1` only, takes the key of its own launch,
  and sends nothing to the network. One page with four numbered boxes chooses
  the Export, the Snapshot Store, and the output, and normalizes, in English
  or Japanese. On macOS and Windows, `gui --create-shortcut` makes an icon
  that starts the GUI. See the
  [GUI Guide](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/gui_guide.md).
- The Export can be the downloaded ZIP file as it is, in the CLI and in the
  GUI.
- Runs no longer stop on problems in the data. A file or row that cannot be
  used is left out with a warning (exit 3), values that disagree are kept
  empty and marked, with every value in the audit records, and no value is
  dropped or chosen silently. Runs still stop for safety, for a folder that is
  not an Export, and for an input that mixes Exports or accounts.
- The GUI uses Snapshots by default: each Export is kept as a Snapshot, and
  all Snapshots are normalized together. Normalizing this Export only is also
  possible. Existing Snapshot Stores need no migration.
- Outputs gain fields (247, from 224) and four audit records, and
  `validate-handoff`, `doctor --run-output`, and `support-bundle` refuse an
  output of v1.7.1. Rerun Run-All into a new folder.

See the
[v2.0.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v2.0.0.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md#v171-to-v200).

## What v1.7.1 changes

The v1.7.1 release fixes Snapshot Run-All without changing the 17 normalized
datasets, stable keys, or the `0 / 0 / 3 / 2` Product exit contract.

- `snapshot run-all` now normalizes the Hill Score, Endurance Score, and
  VO2Max rows that `snapshot build-input` merges. From v1.3.0 through v1.7.0,
  those three datasets were always empty in `snapshot run-all` output, with no
  warning.
- One-shot `run-all` output from the same Export is unchanged apart from
  `product_version`.
- Existing Snapshot Stores need no migration. Rerun `snapshot run-all` to
  obtain the missing rows.
- The package also contains internal changes toward v2.0.0 that add no
  user-facing feature, including an internal GUI package that is in
  development and has no command. v2.0.0 makes it the `gui` command.

See the
[v1.7.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.7.1.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md).

## What v1.7.0 changes

The v1.7.0 release adds FIT running dynamics without changing the 17
normalized datasets, stable keys, or the `0 / 0 / 3 / 2` Product exit
contract.

- `fit_sessions` and `fit_laps` gain six running-dynamics averages read from
  the FIT session and lap messages: `avg_vertical_oscillation_mm`,
  `avg_stance_time_ms`, `avg_stance_time_percent`,
  `avg_stance_time_balance_percent`, `avg_vertical_ratio_percent`, and
  `avg_step_length_mm`.
- Units follow the FIT profile and are part of each field name. The stance
  time balance is kept as recorded and is not converted to a left or right
  side.
- `fit_sessions` always contains the six fields (`null` when the FIT file does
  not record them); `fit_laps` contains them when the FIT lap message defines
  them.
- `analysis/activities.csv` appends ten columns after `lap_count`: elapsed and
  moving time, and, for activities with an explicit FIT link, `fit_*` columns
  with the linked FIT session's running dynamics and total ascent and descent.
  The existing columns keep their positions.
- The External-safe Pack and the Support Bundle do not include the new values,
  and running-dynamics values in the Garmin activity list are not read.

Rerun Run-All after upgrading. See the
[v1.7.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.7.0.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md).

## What v1.6.0 changes

The v1.6.0 release lets you choose the timezone for local dates and times
without changing the 17 normalized datasets, stable keys, or the
`0 / 0 / 3 / 2` Product exit contract.

- `run-all`, `snapshot run-all`, and `normalize-activities` accept
  `--timezone` with an exact IANA timezone name, such as `America/New_York`.
  The default remains `Asia/Tokyo`, so normalized values do not change unless
  you use the option.
- `doctor --input --timezone` checks that timezone's data.
- The timezone used is recorded as `local_timezone` in `run_manifest.json`,
  `run_summary.json`, and `ANALYSIS_CONTEXT.json`, and is stated in
  `START_HERE.md` and `ANALYSIS_HANDOFF.md`. It is not added to the
  External-safe Pack or the Support Bundle.
- A name that is not an exact IANA timezone name stops with
  `TIMEZONE_INVALID` (exit 2). Use the Area/Location form, because legacy
  aliases such as `Japan` are not available on every system.

Rerun Run-All after upgrading. See the
[v1.6.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.6.0.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md).

## What v1.5.0 changes

The v1.5.0 release hardens Snapshot and output handling without changing the
17 normalized datasets, stable keys, or the `0 / 0 / 3 / 2` Product exit
contract.

- New Snapshot Stores and `normalize-activities` output are owner-only on
  Unix-like systems. Stores created by earlier versions keep their
  permissions; tighten one with `chmod -R go-rwx <store>`.
- When Snapshots disagree, `snapshot build-input` and `snapshot run-all` report
  counts by dataset and conflict type.
- A lock left by an interrupted `snapshot register` is reported with its
  recorded process ID and the recovery step.
- `Thumbs.db` inside a ZIP file is skipped like other operating-system metadata
  files. Such a ZIP receives a different Snapshot content identity, so do not
  re-register Exports already registered with an earlier version.
- Snapshot Sleep keeps every Sleep field that Run-All reads, so
  `snapshot run-all` reports the same Sleep values as Run-All on the same
  Export. A store whose Exports differ only in the added fields now stops.

Rerun Run-All after upgrading. See the
[v1.5.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.5.0.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md).

## What v1.4.1 fixes

The v1.4.1 patch release fixes FIT and metadata-file handling without changing
the 17 normalized datasets, stable keys, Snapshot semantics, or the
`0 / 0 / 3 / 2` Product exit contract.

- FIT session `sport` and `sub_sport` use FIT profile names. For example,
  indoor cycling is `cycling` with `indoor_cycling` rather than
  `treadmill_running`, and a trail run is `running` with `trail`.
- FIT-derived HRV is read only from FIT files that pass the same container
  checks as FIT sessions, including the file CRC.
- `.DS_Store`, `Thumbs.db`, AppleDouble `._*` files, and `__MACOSX/` are
  ignored in Export folders and completed outputs, so copies made on macOS no
  longer fail Run-All or handoff validation.

Rerun Run-All after upgrading. See the
[v1.4.1 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.4.1.md)
and the [Migration Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/migration_notes.md).

## What v1.4.0 adds

The stable v1.4.0 release adds read-only Export evidence and diagnostics
without changing the 17 normalized datasets, stable keys, Snapshot semantics,
or the `0 / 0 / 3 / 2` Product exit contract.

- `doctor --input` checks bounded pre-run readiness of an extracted Export, and
  `doctor --run-output` explains a completed Run-All result without changing
  it.
- Every completed Run-All output adds `diagnostics/source_completeness.json`
  and `diagnostics/run_quality.json`, read-only projections of existing Product
  evidence.
- `support-bundle` creates a deterministic, six-member public-safe ZIP for
  Human review. It never uploads automatically and is not the External-safe
  Analysis Pack.
- First-user guidance explains how to read `PASS`, `PASS_WITH_WARNINGS`,
  `PARTIAL_SUCCESS`, and Fatal outcomes.

Together with the existing `validate-handoff` command (available since
v1.1.0), these tools check a completed output without repository access. See
[v1.4 Export Evidence and Diagnostics](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/v1_4_diagnostics.md)
and the
[v1.4.0 Release Notes](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/release_notes/v1.4.0.md).

## What v1.3.0 adds

The stable v1.3.0 release expands Run-All from the seven existing normalized
datasets to **17 stable normalized datasets**. It adds Hill Score, Endurance
Score, Race Prediction, Sleep, UDS, Acute Training Load, Training Readiness,
VO2Max, HRV reference, and Training History outputs while preserving each
dataset's reviewed grain and stable key.

- Snapshot Accumulation applies the matching daily-state, immutable-observation,
  or regenerate policy and retains missing-is-not-delete behavior.
- In Snapshot-based runs, accepted Endurance and UDS values that differ for one
  stable key are retained in audit evidence as observed variants. A canonical
  daily winner is not selected without source-backed authority; same-export
  malformed/divergent input remains fail-closed.
- Generated Output Experience documents all 17 datasets and keeps the six
  existing explicit relationships unchanged.
- Wellness/Metrics context remains separate from Activity facts. Same-day
  comparison is contextual, not a direct relationship or causal claim.
- Lactate Threshold stays candidate/audit-only, and Health Status stays
  deferred; neither is promoted to the stable dataset registry.
- The v1.2.1 CLI, existing dataset IDs and stable keys, exit codes, imports,
  privacy boundary, and explicit relationship contracts remain unchanged.

See [Supported Datasets](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/supported_datasets.md),
[Dataset Relationships](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/dataset_relationships.md),
and [Known Limitations](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/known_limitations.md).

### Evidence-backed observation contracts

The v1.3.0 contract documents **17 datasets**, **212 fields**, and **6 explicit
relationships**. Five Wellness and Performance datasets use source-backed
observation grains so multiple source observations are not collapsed by an
unsupported latest-wins rule. A bounded private aggregate check found **0
divergent Stable Grain keys** across those five datasets; exact key composition,
private records, identifiers, paths, and validation artifacts remain private.
Source-backed grain is a Product contract, not a Garmin-official semantic
guarantee.

The reviewed v1.3.0 release source passed **199 pytest checks**, **170
unittest checks**, **44/44 deterministic cases**, Ubuntu and Windows CI, and
build, wheel, sdist, installed-package, and clean-install gates. These results
apply to the reviewed v1.3.0 release scope and CI configurations; they are not
updated for later releases and do not imply zero defects or universal platform
compatibility. The six established relationships
remain authoritative, while the new Wellness and Performance datasets are
context-only and do not define direct Activity joins.

Read
[CS-009: From Daily-Grain Assumptions to Source-Backed Observation Contracts in Garmin Data](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-009-from-daily-grain-assumptions-to-source-backed-observation-contracts.md).

Read
[CS-010: From Real-Data Edge Cases to Evidence-Preserving Snapshot Semantics](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/case_studies/cs-010-from-real-data-edge-cases-to-evidence-preserving-snapshot-semantics.md).

For the v1.3 design walkthrough on Zenn:
[English](https://zenn.dev/tsubotti63/articles/garmin-v1-3-source-backed-observation-contract?locale=en) /
[日本語](https://zenn.dev/tsubotti63/articles/garmin-v1-3-source-backed-observation-contract).

## Community

- [Contributing](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/CONTRIBUTING.md)
- [Support and public-safe bug reports](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/SUPPORT.md)
- [Frequently Asked Questions](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/faq.md)

See the
[Product Change History](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/docs/product_changelog.md)
for factual product
changes. The root `CHANGELOG.md` is the Product-owned router to that history;
the AI Collaboration Platform maintains its own separate changelog.

## Project map

- `docs/project_os/`: unmodified AI Collaboration Platform v0.9 Standard
- `docs/project/`: Project Customization and current phase controls
- `docs/proofs/`: Platform capability evidence
- `docs/reference/`: reuse, privacy, licensing, release, and handoff references
- `templates/`: unmodified Platform project/operation templates
- `runtime/`: unmodified Platform runtime plus Target Runtime Addendum
- `src/garmin_running_data_normalizer/`: public product implementation
- `tests/`: synthetic, dependency-free unit tests
- `packages/`: tracked package policy; review packs are generated under ignored
  `.review/`

This project is licensed under the
[Apache License 2.0](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/main/LICENSE).
