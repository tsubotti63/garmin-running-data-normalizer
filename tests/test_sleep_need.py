"""The sleep need that Garmin gives with a Sleep record (v2.4.0).

Sleep reads the fields of the record's sleep need object that it takes, as
the Export gives them; it leaves out the private fields of the object, which
its audit record counts by name as those of Hill and Endurance, and the
Snapshot build passes the object without them, counting them in the same way.
A one-shot run reads the object as the build passes it, so that both runs
read, leave out, and count a row alike.
"""

from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from garmin_running_data_normalizer.normalizers.sleep import (
    SLEEP_DAILY_FIELDS,
    SLEEP_NEED_FIELDS,
    SLEEP_SOURCE_FIELDS,
)
from garmin_running_data_normalizer.run_all import run_all
from garmin_running_data_normalizer.snapshot import (
    build_approved_input,
    initialize_store,
    run_snapshot_all,
)
from garmin_running_data_normalizer.view.items import ITEMS_BY_KEY, dataset_fields
from tests.test_snapshot_sleep_fields import (
    ACCOUNT,
    SNAPSHOT_SLEEP_INPUT,
    register,
    sleep_row,
    write_sleep_export,
)

# Values that the private fields hold; none of them may reach an output.
DEVICE = 918273645
ACCOUNT_KEY = 564738291
SOURCE_TIME = [2030, 1, 1, 23, 47, 11]
PRIVATE_TEXTS = (str(DEVICE), str(ACCOUNT_KEY), "23, 47, 11", "23,47,11")
NEED = {
    "actual": 480,
    "baseline": 450,
    "feedback": "INCREASED",
    "trainingFeedback": "GOOD_TRAINING",
    "hrvAdjustment": "NO_CHANGE",
    "napAdjustment": "NO_CHANGE",
    "sleepHistoryAdjustment": "INCREASING",
    "displayedForTheDay": True,
    "calendarDate": [2030, 1, 2],
    "preferredActivityTracker": True,
    "deviceId": DEVICE,
    "userProfilePk": ACCOUNT_KEY,
    "timestampGmt": SOURCE_TIME,
}
EXPECTED = {
    "sleep_need_actual_minutes": 480,
    "sleep_need_baseline_minutes": 450,
    "sleep_need_feedback": "INCREASED",
    "sleep_need_training_feedback": "GOOD_TRAINING",
    "sleep_need_hrv_adjustment": "NO_CHANGE",
    "sleep_need_nap_adjustment": "NO_CHANGE",
    "sleep_need_sleep_history_adjustment": "INCREASING",
    "sleep_need_displayed_for_the_day": True,
}
PRIVATE_COUNTS = {"deviceId": 1, "timestampGmt": 1, "userProfilePk": 1}
READ_NAMES = tuple(name for _field, name, _form in SLEEP_NEED_FIELDS)


def read(path: Path) -> object:
    return json.loads(path.read_text(encoding="utf-8"))


def output_texts(root: Path) -> str:
    return "\n".join(
        path.read_text(encoding="utf-8", errors="replace")
        for path in sorted(root.rglob("*"))
        if path.is_file()
    )


class SleepNeedFieldsTest(unittest.TestCase):
    def test_the_fields_follow_the_earlier_ones_and_their_source_is_read(self) -> None:
        names = tuple(field for field, _name, _form in SLEEP_NEED_FIELDS)
        self.assertEqual(SLEEP_DAILY_FIELDS[-len(names):], names)
        self.assertEqual(tuple(EXPECTED), names)
        self.assertIn("sleepNeedDTO", SLEEP_SOURCE_FIELDS)

    def test_the_view_page_has_the_sleep_need_among_the_garmin_estimates(self) -> None:
        item = ITEMS_BY_KEY["sneed"]
        self.assertEqual((item.group, item.dataset, item.field, item.unit), ("est", "sleep_daily", "sleep_need_actual_minutes", "minute"))
        # As the sleep score, a value of the Sleep record, of the sleeps that
        # may be used only.
        self.assertTrue(item.sleep)
        self.assertIn("sleep_need_actual_minutes", dataset_fields("sleep_daily"))


class SleepNeedRunTest(unittest.TestCase):
    def run_export(self, rows: list[dict[str, object]]) -> tuple[list[dict[str, object]], dict[str, object], str]:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "output"
            result = run_all(write_sleep_export(root, "source", rows), output)
            self.assertIn(result["exit_code"], (0, 3))
            return (
                read(output / "normalized/sleep_daily.json"),
                read(output / "audit/sleep_daily.json"),
                output_texts(output),
            )

    def assert_nothing_private(self, texts: str) -> None:
        for value in PRIVATE_TEXTS:
            self.assertNotIn(value, texts)

    def test_a_one_shot_run_gives_the_fields_and_counts_the_private_ones(self) -> None:
        rows, audit, texts = self.run_export([sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=NEED)])
        [row] = rows
        self.assertEqual({field: row[field] for field in EXPECTED}, EXPECTED)
        self.assertEqual(audit["excluded_private_field_presence_counts"], PRIVATE_COUNTS)
        self.assertNotIn("sleepNeedDTO", audit.get("unread_field_counts", {}))
        self.assert_nothing_private(texts)

    def test_a_record_without_the_object_gives_no_values_and_no_counts(self) -> None:
        rows, audit, _texts = self.run_export([sleep_row(2, sleepTimeSeconds=27000)])
        [row] = rows
        self.assertEqual({field: row[field] for field in EXPECTED}, dict.fromkeys(EXPECTED))
        # The audit record of an Export without it is as before.
        self.assertNotIn("excluded_private_field_presence_counts", audit)

    def test_values_of_another_form_are_left_empty_and_kept_in_the_audit(self) -> None:
        need = {**NEED, "actual": "480", "displayedForTheDay": "yes", "feedback": 5}
        rows, audit, _texts = self.run_export([sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=need)])
        [row] = rows
        for field in ("sleep_need_actual_minutes", "sleep_need_displayed_for_the_day", "sleep_need_feedback"):
            self.assertIsNone(row[field])
        self.assertEqual(row["sleep_need_baseline_minutes"], 450)
        self.assertEqual(
            audit["invalid_value_counts"],
            {
                "sleep_need_actual_minutes": 1,
                "sleep_need_displayed_for_the_day": 1,
                "sleep_need_feedback": 1,
            },
        )

    def test_an_object_where_a_value_is_read_is_kept_as_its_form_only(self) -> None:
        # Codex's review of the diff of Y1 (finding 1): what such a value holds
        # never reaches the audit record.
        need = {**NEED, "actual": {"deviceId": DEVICE, "userProfilePk": ACCOUNT_KEY}, "feedback": [SOURCE_TIME]}
        rows, audit, texts = self.run_export([sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=need)])
        [row] = rows
        self.assertIsNone(row["sleep_need_actual_minutes"])
        self.assertIsNone(row["sleep_need_feedback"])
        kept = {item["field"]: item["value"] for item in audit["invalid_values"]}
        self.assertEqual(
            kept,
            {"sleep_need_actual_minutes": {"form": "object"}, "sleep_need_feedback": {"form": "list"}},
        )
        # Each private name counts once for the row, wherever it is.
        self.assertEqual(audit["excluded_private_field_presence_counts"], PRIVATE_COUNTS)
        self.assert_nothing_private(texts)

    def test_a_list_in_place_of_the_object_gives_no_values_and_nothing_it_holds(self) -> None:
        rows, audit, texts = self.run_export(
            [sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=[{"deviceId": DEVICE, "actual": 480}])]
        )
        [row] = rows
        self.assertEqual({field: row[field] for field in EXPECTED}, dict.fromkeys(EXPECTED))
        self.assertEqual(audit["excluded_private_field_presence_counts"], {"deviceId": 1})
        self.assert_nothing_private(texts)

    def test_an_object_of_another_form_gives_no_values(self) -> None:
        rows, audit, _texts = self.run_export([sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO="480")])
        [row] = rows
        self.assertEqual({field: row[field] for field in EXPECTED}, dict.fromkeys(EXPECTED))
        self.assertNotIn("excluded_private_field_presence_counts", audit)


class SnapshotSleepNeedTest(unittest.TestCase):
    def test_the_build_passes_the_object_without_its_private_fields(self) -> None:
        cases = {
            "as Garmin gives it": (NEED, {name: NEED[name] for name in READ_NAMES}),
            "a value that is an object": (
                {**NEED, "actual": {"deviceId": DEVICE}},
                {**{name: NEED[name] for name in READ_NAMES}, "actual": {"form": "object"}},
            ),
            "a list in place of the object": ([{"deviceId": DEVICE}], {}),
        }
        for name, (need, passed) in cases.items():
            with self.subTest(case=name), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                store = root / "store"
                initialize_store(store, ACCOUNT)
                register(store, write_sleep_export(root, "source-1", [sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=need)]), "S1", 1)

                build_approved_input(store, root / "build")

                [row] = read(root / "build" / SNAPSHOT_SLEEP_INPUT)
                self.assertEqual(row["sleepNeedDTO"], passed)
                texts = output_texts(root / "build")
                for value in PRIVATE_TEXTS:
                    self.assertNotIn(value, texts)

    def test_the_object_that_appears_in_a_later_snapshot_is_not_a_disagreement(self) -> None:
        # The Snapshots before an Export that gives the sleep need hold the
        # same record without it.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            store = root / "store"
            initialize_store(store, ACCOUNT)
            earlier = sleep_row(2, sleepTimeSeconds=27000)
            later = sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=NEED)
            register(store, write_sleep_export(root, "source-1", [earlier]), "S1", 1)
            register(store, write_sleep_export(root, "source-2", [later]), "S2", 2)

            result = run_snapshot_all(store, root / "output")
            direct = run_all(write_sleep_export(root, "source-3", [later]), root / "direct")

            self.assertEqual(result["exit_code"], direct["exit_code"])
            [row] = read(root / "output/normalized/sleep_daily.json")
            self.assertEqual(row["disagreeing_fields"], [])
            self.assertEqual(row["sleep_normalization_status"], "available")
            self.assertEqual({field: row[field] for field in EXPECTED}, EXPECTED)
            audit = read(root / "output/audit/sleep_daily.json")
            direct_audit = read(root / "direct/audit/sleep_daily.json")
            self.assertEqual(audit["excluded_private_field_presence_counts"], PRIVATE_COUNTS)
            self.assertEqual(
                audit["excluded_private_field_presence_counts"],
                direct_audit["excluded_private_field_presence_counts"],
            )
            self.assertEqual(audit.get("disagreement_key_count", 0), 0)
            # The build compares the records narrowed to the fields that it
            # passes, the object among them, so the record counts as changed,
            # as a daily record that gains any field that the build passes
            # does (Codex's review of the diff of Y1, finding 2; v2.0.0 Data
            # Handling, Changes across Snapshots).
            merge = read(root / "output/snapshot/canonical_merge_summary.json")
            self.assertEqual(merge["datasets"]["sleep_daily"]["changed_record_count"], 1)
            texts = output_texts(root / "output")
            for value in PRIVATE_TEXTS:
                self.assertNotIn(value, texts)

    def test_the_same_record_in_two_snapshots_counts_once_as_in_a_run(self) -> None:
        # Codex's review of the diff of Y1 (finding 5): the two Exports differ,
        # so that both are registered.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            store = root / "store"
            initialize_store(store, ACCOUNT)
            row = sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=NEED)
            other = sleep_row(3, sleepTimeSeconds=26000)
            register(store, write_sleep_export(root, "source-1", [row]), "S1", 1)
            register(store, write_sleep_export(root, "source-2", [row, other]), "S2", 2)
            self.assertEqual(len(list(store.glob("snapshots/*/manifest.json"))), 2)

            run_snapshot_all(store, root / "output")

            audit = read(root / "output/audit/sleep_daily.json")
            self.assertEqual(audit["excluded_private_field_presence_counts"], PRIVATE_COUNTS)

    def test_a_row_without_a_day_that_holds_only_private_fields_is_empty_in_both_runs(self) -> None:
        # Codex's review of the diff of Y1 (finding 3).
        kept = sleep_row(2, sleepTimeSeconds=27000)
        bare = {"sleepNeedDTO": {"deviceId": DEVICE, "userProfilePk": ACCOUNT_KEY}}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            store = root / "store"
            initialize_store(store, ACCOUNT)
            source = write_sleep_export(root, "source-1", [kept, bare])
            register(store, source, "S1", 1)

            run_snapshot_all(store, root / "output")
            run_all(source, root / "direct")

            audits = [read(root / name / "audit/sleep_daily.json") for name in ("output", "direct")]
            for audit in audits:
                self.assertEqual(audit["empty_record_count"], 1)
                self.assertEqual(audit.get("excluded_record_count", 0), 0)
                self.assertNotIn("excluded_private_field_presence_counts", audit)
            for name in ("output", "direct"):
                texts = output_texts(root / name)
                for value in PRIVATE_TEXTS:
                    self.assertNotIn(value, texts)

    def test_the_form_of_a_value_is_the_same_in_both_runs(self) -> None:
        # Codex's second review of the diff of Y1 (finding 2): the form that
        # the build passes is read again as it is.
        need = {**NEED, "actual": [1], "baseline": {"value": 450}}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            store = root / "store"
            initialize_store(store, ACCOUNT)
            source = write_sleep_export(root, "source-1", [sleep_row(2, sleepTimeSeconds=27000, sleepNeedDTO=need)])
            register(store, source, "S1", 1)

            run_snapshot_all(store, root / "output")
            run_all(source, root / "direct")

            for name in ("output", "direct"):
                audit = read(root / name / "audit/sleep_daily.json")
                kept = {item["field"]: item["value"] for item in audit["invalid_values"]}
                self.assertEqual(
                    kept,
                    {"sleep_need_actual_minutes": {"form": "list"}, "sleep_need_baseline_minutes": {"form": "object"}},
                )


if __name__ == "__main__":
    unittest.main()
