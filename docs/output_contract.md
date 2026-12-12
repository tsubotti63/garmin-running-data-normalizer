# Run-All Output Contract

## Status and authority

- Current stable contract: v2.4.0
- Compatibility family: stable 2.x

This document describes the current stable contract, v2.4.0, which keeps the
Run-All contract of v2.0.0, the first of the `2.x` family, and the CSV file of
the `series` command that v2.1.0 adds ([Additive v2.1 series CSV](#additive-v21-series-csv)); v2.2.0, v2.2.1, and v2.3.0 change neither, and v2.4.0 adds to the Sleep rows the fields of the sleep need (see the paragraph that begins "Starting with v2.4.0"). It keeps the core layout and
the additive layers of the `1.x` family, and identifies when each of them
entered; text that begins "Starting with v2.0.0" describes what v2.0.0
changes.
[v2.0.0 Data Handling](v2_data_handling.md) gives its rules, and the
[Migration Notes](migration_notes.md#v171-to-v200) list every change from
v1.7.1. Executable authority remains in
`run_all.py`, the versioned dataset registry, and each run's `run_manifest.json`
and `run_summary.json`.

For Snapshot-backed inputs, acquisition chronology is derived only from the
timezone-aware `manifest.export_observed_at` value; in v1.7.1, the registered
Snapshot ID broke ties. Starting with v2.0.0, Snapshots are numbered from 1 in
that order in every run, and Snapshots observed at the same time are one time
point, whose values are compared as within one Export (see
[Changes across Snapshots](v2_data_handling.md#changes-across-snapshots)).
Runtime processing sequence is diagnostic execution order only; it never
selects a current endpoint, merge winner, candidate, or normalized value. Existing
`logical_order` fields remain the backward-compatible acquisition-order alias.

Both machine authorities record the exact installed `product_version`;
`ANALYSIS_CONTEXT.json` preserves the same value for standalone handoff.

Starting with v1.6.0, `run_manifest.json`, `run_summary.json`, and
`ANALYSIS_CONTEXT.json` also record `local_timezone`, the IANA timezone used
for local dates and times (`Asia/Tokyo` unless `--timezone` selects another).
`START_HERE.md` and `ANALYSIS_HANDOFF.md` state it, and `validate-handoff`
requires the three records to agree. The `normalize-activities`
`run_manifest.json` records the same field. The External-safe Pack and the
Support Bundle do not include it.

Starting with v1.7.0, `fit_sessions` and `fit_laps` also include six FIT
running-dynamics averages, read from the FIT session and lap messages and
scaled as defined by the FIT profile:

| Field | FIT session / lap field | Unit |
|---|---|---|
| `avg_vertical_oscillation_mm` | `avg_vertical_oscillation` (89 / 77) | millimetre |
| `avg_stance_time_ms` | `avg_stance_time` (91 / 79) | millisecond |
| `avg_stance_time_percent` | `avg_stance_time_percent` (90 / 78) | percent |
| `avg_stance_time_balance_percent` | `avg_stance_time_balance` (133 / 119) | percent |
| `avg_vertical_ratio_percent` | `avg_vertical_ratio` (132 / 118) | percent |
| `avg_step_length_mm` | `avg_step_length` (134 / 120) | millimetre |

`fit_sessions` always contains the six fields, with `null` when the FIT session
does not record them; `fit_laps` contains them when the FIT lap message defines
them, like the other lap fields. `avg_stance_time_balance_percent` is the
recorded FIT value and is not converted to a left or right side. Invalid FIT
values (`0xFFFF`) become `null` and are counted in the FIT audit
`invalid_sentinel_count` and `invalid_sentinel_counts`, which do not affect the
run status. The Run-All field inventory grows from 212 to 224; the 17 datasets,
stable keys, output paths, and Snapshot rules are unchanged. The External-safe
Pack and the Support Bundle do not include these fields.

Starting with v1.7.0, `analysis/activities.csv` also appends ten columns after
`lap_count`. The table remains a derived projection of `activities`, not a new
Source of Truth:

| Column | Source | Unit |
|---|---|---|
| `elapsed_duration_sec` | `activities.elapsed_duration_ms` / 1000 | second |
| `moving_duration_sec` | `activities.moving_duration_ms` / 1000 | second |
| `fit_avg_vertical_oscillation_mm` | `fit_sessions.avg_vertical_oscillation_mm` | millimetre |
| `fit_avg_stance_time_ms` | `fit_sessions.avg_stance_time_ms` | millisecond |
| `fit_avg_stance_time_percent` | `fit_sessions.avg_stance_time_percent` | percent |
| `fit_avg_stance_time_balance_percent` | `fit_sessions.avg_stance_time_balance_percent` | percent |
| `fit_avg_vertical_ratio_percent` | `fit_sessions.avg_vertical_ratio_percent` | percent |
| `fit_avg_step_length_mm` | `fit_sessions.avg_step_length_mm` | millimetre |
| `fit_total_ascent_m` | `fit_sessions.total_ascent` | metre |
| `fit_total_descent_m` | `fit_sessions.total_descent` | metre |

`duration_sec`, `elapsed_duration_sec`, and `moving_duration_sec` come from
Garmin's activity `duration`, `elapsedDuration`, and `movingDuration`: the
recorded activity time, the whole elapsed time including pauses, and the time
Garmin counted as moving. The `fit_*` columns repeat values from the FIT
session joined to the activity through an explicit `activity_fit_links` row.
Links are never inferred from timestamp proximity, and the columns are empty
when the activity has no explicit link or the FIT value is null. The
`activities` relationship metadata in `ANALYSIS_CONTEXT.json` and
`SCHEMA_CATALOG.json` declares these derived and joined columns. The
External-safe Pack keeps its own columns and does not include them.

In the Sleep contract, `sleep_duration_minutes_ex_awake` is
an observed-stage sum when any finite deep/light/REM stage exists, with an
approved direct-source fallback only when all stages are absent. Missing stages
are not zero-filled; awake and window-minus-awake are not used; conflicting
direct aliases stop the run in v1.7.1, and starting with v2.0.0 they leave the
duration null and listed in `disagreeing_fields`, with the
`sleep_duration_source` `direct_aliases_disagree`. Available-only Sleep rows
may be used as
`context_only` analysis context, while `needs_review` and excluded rows remain
ineligible.
Starting with v2.4.0, Sleep rows add the `sleep_need_*` fields, the sleep
need that Garmin gives with a Sleep record, as the Export gives it; the
private fields of its object are left out and counted in
`excluded_private_field_presence_counts` of `audit/sleep_daily.json` (see
[Wellness and Daily Metrics](wellness_metrics.md#dataset-contracts)). The
view page of the GUI and `series` take one of them,
`sleep_need_actual_minutes`, as the item `sneed`, in minutes, and only from
the Sleep rows that may be used as analysis context, as for their other items
of sleep.

The Dataset Catalog, Dataset Relationship Catalog, and Analysis Handoff
Specification are normative human-readable guidance projected from those
authorities.

## Core stable 1.x layout

```text
<output>/
  normalized/
    activities.json
    gear.json
    activity_gear.json
    personal_records.json
    fit_sessions.json
    fit_laps.json
    activity_fit_links.json
  audit/
    fit_audit.json
    activity_fit_linkage.json
  analysis/activities.csv
  qa/
    dataset_summary.json
    relationship_summary.json
  START_HERE.md
  DATASET_INVENTORY.md
  ANALYSIS_HANDOFF.md
  ANALYSIS_CONTEXT.json
  SCHEMA_CATALOG.json
  artifact_inventory.json
  run_manifest.json
  run_summary.json
```

`run_summary.json` is written last and is the completion marker. A directory
without it is not a completed handoff. Existing v1 paths are preserved; all
v1.1 paths are additive. With `--external-safe-pack`,
`analysis/external_safe_handoff.zip` is additionally emitted and listed.

`validate-handoff`, `doctor --run-output`, and `support-bundle` require the
declared file set exactly. Starting with v1.4.1, they ignore operating-system
metadata files (`.DS_Store`, `Thumbs.db`, AppleDouble `._*` files, and
anything under `__MACOSX/`), such as those Finder creates when an output
folder is opened; any other undeclared file still fails validation. An Export
folder, ZIP members, and Snapshot input ignore the same files; ZIP members also
skip `Thumbs.db` starting with v1.5.0.

## Additive v2.0 audit records

Starting with v2.0.0, Run-All writes `run_all_version` 2 and four more audit
records, which keep every value that a row does not hold, such as the values
of fields that differ and the earlier values across Snapshots:

```text
<output>/
  audit/
    activities.json
    gear.json
    activity_gear.json
    personal_records.json
```

The paths of the `1.x` family stay where they were. `run_manifest.json` also
lists the files left out (`files_left_out`) and the files that a run does not
read (`files_not_read`).

## Dataset and FIT behavior

Activities are required. Gear, Personal Records, and FIT are optional. Stable
normalized files are always emitted, with empty arrays and
`SKIPPED_NOT_PRESENT` evidence for an absent optional family.

FIT input is accepted for normalization only after file CRC validation and,
when present, header CRC validation. Unsupported chained files, malformed or
truncated files, CRC failures, undefined local messages, and session/lap
allocation conflicts remain auditable incomplete input. CRC-valid multi-session
files are normalized when declared lap counts allocate every lap to exactly one
session. When that allocation cannot be proven, the whole file is excluded from
normalized FIT sessions/laps and recorded as
`session_lap_allocation_conflict` in `audit/fit_audit.json`; no session or lap is
guessed. Those excluded records never enter the eligible Activity/FIT
Relationship Coverage population. `fit_file_id` is retained for compatibility;
`fit_session_key` and `fit_lap_key` are the v1.1 stable keys.

Starting with v1.4.1, FIT session `sport` and `sub_sport` use FIT profile type
names; for example, a trail run is `running` with `trail`, and a mountain-bike
ride is `cycling` with `mountain`. A bounded table names common FIT sport and
sub-sport codes; any other sport code is kept as its numeric text and any other
sub-sport code as null. Starting with v2.0.0, `sub_sport_code` keeps the
recorded number of each session's sub-sport, also an unknown one; it is null
when the session has none or the number is of another form. The same container checks also gate the FIT-derived
HRV values used by `hrv_daily`, so a FIT file that fails them contributes no
HRV value.

FIT protocol invalid sentinels are converted to JSON null before scaling or
enum projection. The per-file audit, FIT family result, and dataset QA record
deterministic counts by message and field so semantic cleanup remains
traceable to source-relative provenance without exposing a raw sentinel as a
valid domain value.

Cross-dataset joins are valid only through the Dataset Relationship Catalog.
Activity/FIT identity is represented by the separate
`activity_fit_links` dataset and never replaces physical FIT identity.

## Additive v1.1 relationship handoff

`START_HERE.md`, `DATASET_INVENTORY.md`, and `ANALYSIS_HANDOFF.md` are
deterministic projections of the machine authorities. They do not recompute
normalization semantics. `ANALYSIS_CONTEXT.json` declares the analysis entry
point, dataset states, explicit relationships, warnings, prohibited
operations, and privacy mode. `SCHEMA_CATALOG.json` comes from the runtime
schema definitions, not the first data row. Source identifiers that Garmin may
emit as either a JSON integer or string—`activity_id`, `gear_key`, and
`personal_record_id`—use the explicit `integer|string` logical type.
Identifiers are compared after trimming spaces and leading zeros, and
digit-only `gear_key` and `activity_id` text is written as an integer in
`activity_gear`, as in v1.7.1. Starting with v2.0.0, only the ASCII digits 0-9
are digits, a whole number written with a decimal point, such as `123.0`, is
the identifier `123`, and a row whose identifier cannot be used is left out
with `DATA_ROW_LEFT_OUT` (see
[Rows and values with problems](v2_data_handling.md#rows-and-values-with-problems)).

For every normalized dataset, both machine artifacts also declare the runtime
grain and stable key plus identical `relationship_role`, `semantic_role`,
`canonical`, `projection_of`, `activity_relationship`, `join_guidance`,
`forbidden_join_guidance`, `cardinality`, `allowed_use`, `limitations`, and
`derived_projection` metadata. Direct joins still require a reviewed explicit
relationship. A `context_only` entry permits a separately labelled same-day
comparison but never an Activity fact-table merge. Derived CSV and QA daily
views are non-canonical and have no selected-row rule.

Every schema field separately declares `required` and `nullable`. A required
field must be present in every record but may still allow an explicit JSON
`null`; an optional field may be omitted when the source FIT definition did
not contain that field. Runtime values are checked against the catalog before
Run-All publishes output. Source duration, distance, and timestamp-like
numeric fields use `number` when Garmin exports may contain either JSON
integers or decimals. `start_time_local_raw` uses `number|string` because the
source representation is preserved rather than silently coerced.

`START_HERE.md`, `ANALYSIS_HANDOFF.md`, and `ANALYSIS_CONTEXT.json` include
Relationship Coverage for every explicit relationship. Each entry reports the
eligible population, explicit-link count, coverage percentage, unresolved,
ambiguous, and duplicate counts, whether inference was performed, and the
primary unresolved reason. Coverage communicates the evidence boundary and is
not a success score. Detailed referential and Activity/FIT evidence remains
authoritative in `qa/relationship_summary.json` and
`audit/activity_fit_linkage.json`.

The optional external-safe Analysis Pack is deterministic and allowlist-only.
It excludes source paths, filenames, source hashes, raw identifiers/stable
keys, memo text, coordinates, exact dates/timestamps, heart rate, power,
cadence, training effect/load, other unneeded health or performance detail,
and unlisted files. Its default profile is limited to month-level activity
volume and count context. It is never uploaded automatically.

## Status and exit contract

| Run status | Exit code | Meaning |
|---|---:|---|
| `PASS` | 0 | Every detected family completed without warnings |
| `PASS_WITH_WARNINGS` | 0 | Valid output exists with disclosed non-fatal warnings |
| `PARTIAL_SUCCESS` | 3 | Activities are valid and a file or row was left out; the warnings name it (in v1.7.1, only when detected FIT input was auditably incomplete) |
| Fatal error | 2 | No valid completed output is published |

Validation and evidence tooling must record the Product result separately from
the process that invokes it:

- `product_status` is the Run-All status from `run_summary.json`.
- `product_exit_code` is the Product CLI/result exit code governed by the table
  above.
- `harness_exit_code` is the exit code of an outer test or orchestration
  process, when one exists.

An outer harness exit code must never replace or be reported as the Product
exit code. In particular, harness completion with code 0 does not change a
`PARTIAL_SUCCESS` Product result from exit code 3.

Family states include `PROCESSED`, `SKIPPED_NOT_PRESENT`,
`PROCESSED_EMPTY`, and FIT-specific `PARTIAL`.

## Determinism and publication

- Input is read-only and re-snapshotted before atomic publication.
- Output must not already exist.
- Normalized records, relationship rows, guidance, machine context, and ZIP
  entries use deterministic ordering.
- The manifest lists every payload with size and SHA-256.
- Manifest and summary share a deterministic output digest.
- Run-All does not send or upload output.

## Compatibility boundary

The CLI, existing paths, manifest/summary formats, status meanings, completion
marker, exit behavior, and compatible legacy FIT fields are stable `2.x`
contracts, which v2.0.0 changes from `1.x` as the
[Migration Notes](migration_notes.md#v171-to-v200) list. v1.1 adds relationship artifacts, FIT session/lap stable keys,
generated analysis context, and an opt-in safe pack under explicit Product
approval.

## Additive v1.2 Snapshot lifecycle

The existing one-shot command, paths, statuses, and completion semantics remain
unchanged. `snapshot run-all` first creates an immutable cumulative approved
input and then invokes the same Run-All implementation. It adds:

```text
snapshot/
  snapshot_lineage.json
  snapshot_coverage.json
  canonical_merge_summary.json
```

The lineage binds the ordered immutable Snapshot set, policy registry, current
parser/schema versions, and deterministic Canonical build identity. Coverage
reports dataset presence patterns, previous-only retention, new and reappeared
records, changed records/fields, review holds, unsupported objects, pairwise and
leave-one-out evidence. Missing from a later Export never means delete,
except, starting with v2.0.0, an `activity_gear` link that the latest Snapshot
shows was changed, such as when the shoes of an Activity were changed (see
[Known Limitations](known_limitations.md#snapshot-lifecycle)). In v1.7.1,
explicit null or empty values preserve an earlier explicit value and remain
reviewable, and in daily datasets a differing record stops the build or
removes the day. Starting with v2.0.0, an explicit empty value in a later
Snapshot of Activities, Gear, `activity_gear`, or Personal Records removes the
value; daily datasets compare the observations of a key in all Snapshots
together, so values that differ are null and listed in `disagreeing_fields`;
and Sleep rows without `calendarDate` take their day from the end time (see
[Known Limitations](known_limitations.md#snapshot-lifecycle) and
[Changes across Snapshots](v2_data_handling.md#changes-across-snapshots)).
Automatic deletion and timestamp-only relationship inference are
both `false`. Starting with v1.5.0, the approved input keeps every Sleep source
field that Run-All reads.

The local Canonical build also records `canonical_merge_manifest.json`,
`snapshot_delta_report.json`, `presence_pattern_report.json`,
`field_provenance.json`, `review_holds.json`, and
`approved_input_manifest.json`. Those build artifacts are private lifecycle
evidence and are not added to a normal one-shot output.

## Additive v1.3 Wellness / Metrics

The stable v1.3.0 release adds the following optional Run-All artifacts:

```text
normalized/hill_score_daily.json
normalized/endurance_score_daily.json
normalized/race_prediction_daily.json
normalized/sleep_daily.json
normalized/uds_daily.json
normalized/acute_training_load_daily.json
normalized/training_readiness_daily.json
normalized/vo2max_daily.json
normalized/hrv_daily.json
normalized/training_history_daily.json
audit/hill_score_daily.json
audit/endurance_score_daily.json
audit/lactate_threshold_candidates.json
audit/race_prediction_daily.json
audit/sleep_daily.json
audit/uds_daily.json
audit/acute_training_load_daily.json
audit/training_readiness_daily.json
audit/vo2max_daily.json
audit/hrv_daily.json
audit/training_history_daily.json
analysis/performance_metrics_daily.csv
qa/performance_metrics_summary.json
qa/daily_metrics_summary.json
```

The listed normalized datasets are optional stable datasets. When their
source files are absent, Run-All emits empty normalized arrays and
`SKIPPED_NOT_PRESENT` family evidence without adding a warning. Detected rows
with missing or invalid required values remain visible through aggregate audit
and warning counts. Starting with v2.0.0, a row left out that holds a value
gives `DATA_ROW_LEFT_OUT` and ends the run as `PARTIAL_SUCCESS`, a row without
any value is counted in `empty_record_count` without a warning, and a value of
another form is null with `DATA_VALUE_INVALID`. Race Prediction, Acute Training Load, Training Readiness,
VO2Max, and Training History retain one row per source observation and expose
`observation_timestamp`; no latest-wins or canonical daily-row selection is
performed. Starting with v2.0.0, divergent public values for one stable key
keep one row with the differing fields null and listed in
`disagreeing_fields`, with every value in the audit record and the warning
`VALUES_DISAGREE`; HRV marks such a day with the `dedupe_status`
`same_day_values_disagree` (see
[Values that disagree](v2_data_handling.md#values-that-disagree)). The
public rows intentionally exclude device, account, unapproved raw timestamp,
and source-path fields. The five observation contracts expose only their
normalized `observation_timestamp`. Health Status remains deferred.

The Lactate Threshold file is an audit-only candidate catalog. It preserves
source-family distinctions and explicitly records unconfirmed unit/timezone
semantics; it does not publish a stable dataset, infer a machine stable key, or
select a latest value. `analysis/performance_metrics_daily.csv` namespaces the
two stable daily contexts with `hill_` and `endurance_` prefixes and
does not authorize an Activity date join.

The Lactate candidate entry in `ANALYSIS_CONTEXT.json` carries the same
candidate boundary: one source-backed observation grain, no machine stable
key, Activity relationship `not_yet_defined`, no join guidance, and no
canonical daily projection. This metadata does not promote the audit file to a
normalized dataset.

When Snapshot Merge observes multiple accepted Lactate candidates without
resolved authority, it preserves the distinct candidates, records exact replay
counts and an unresolved candidate status, and continues with a warning. This
candidate-only warning does not make Stable promotion available and does not
select a winner. Starting with v2.0.0, a malformed candidate no longer stops
the run: an item that is not a record is left out with `DATA_ROW_LEFT_OUT`,
and a value of another form stays in the audit record with
`DATA_VALUE_INVALID`.

Race Prediction, Sleep, UDS, Acute Training Load, Training Readiness, VO2Max,
HRV, and Training History remain separate context. Their detailed fields,
generation boundary, source-series behavior, missing-value policy, and
interpretation limits are defined in [Wellness and Daily Metrics](wellness_metrics.md).

## Additive v2.1 series CSV

Starting with v2.1.0, `series` writes the numbers of the view page of the GUI
to a new CSV file. It reads a completed Run-All output that the installed
version produced, after the checks of `validate-handoff` and
`doctor --run-output`, and writes nothing inside it:

```bash
garmin-running-data-normalizer series --run-output <run output> --output <new file>.csv
```

It takes no conditions on the activities, which the view page has from
v2.2.0: its numbers are those of the page without conditions.

- The file is UTF-8 without a byte order mark, with `\n` line ends and one
  header row: `item,line,kind,unit,vo2max_source_series,sport,period_start,period_end,partial,value,count`.
  The same output and options give the same bytes.
- One row is one period of one line of one item. Every item has a row for
  every period of the chosen range, in the order of `--item` (every item, in
  the order that `series --help` lists them, without it), then of its lines,
  then of the periods.
- `kind` is how the values of a period are combined: `sum` and `count`, the
  total and the number of the recorded activities; `pace`, the total time
  divided by the total distance of the activities with both; `tw`, the mean of
  the activities weighted by their durations; `max`, the highest value; `day`,
  the mean of the days with a value; and `obs`, the mean of the records of an
  item that can have several records a day.
- `unit` is the unit of `SCHEMA_CATALOG.json`, or the unit of what this app
  calculates (`activity` for the number of activities, `second_per_metre` for
  the pace), and is empty for a value that is kept as Garmin gives it.
- `line` numbers the lines of an item from 1. Only the lines of VO2 Max fill
  `vo2max_source_series` (`activity_vo2max_daily` or
  `performance_metrics_daily`) and `sport`, which keep its two series and its
  sports apart. A name of a sport is written only when it is made of capitals,
  digits, and `_`; otherwise it is left empty and counted.
- `period_start` and `period_end` are local dates, `YYYY-MM-DD`, in the
  timezone of the output; `partial` is `true` for a period that the range cuts.
- `value` is not rounded, and is empty for a period without a value. A total
  is `0`, with a `count` of `0`, for a period without a recorded activity
  between the first and the last activity of the activity types counted: `0`
  means no record, not that there was no run. Missing values are never filled
  or made `0`.
- `count` is the number of activities, days, or records behind the value.
- At the grain of a day, a row of an `obs` item gives the mean and the number
  of the records of that day; each record is in the normalized JSON of the
  output.
- The command prints `PASS`, the name of the file, the numbers of rows and
  items, and the period and grain, and then, by item, counts of what the
  numbers leave out, such as rows without a value or a date: names and counts
  only, never a value. An output without data in the range gives a file with
  the header row only.
- The file holds the values of the output. On macOS and Linux only its owner
  may read it; on Windows, it takes the permissions of its folder. The command
  never replaces a file and never writes inside the output.
- An output of another version stops with `OUTPUT_OTHER_VERSION`, and an
  output of v1.3, which passes the checks, with `SERIES_OUTPUT_OTHER_VERSION`.
  The other codes are listed in
  [Stops and next steps](v2_data_handling.md#stops-and-next-steps).

## Privacy boundary

Full normalized output contains personal metrics, local identifiers,
provenance, hashes, exact timestamps, memo text, and source-relative filenames.
Garmin source filenames can contain email-shaped personal identifiers. It is a
local/trusted handoff. Public fixtures are synthetic. External transfer requires
review of the optional safe pack and the receiving environment.

## v1.4 Export Evidence and Diagnostics release

The v1.4.0 release adds two deterministic projections to
every completed Run-All handoff:

```text
diagnostics/source_completeness.json
diagnostics/run_quality.json
```

It also adds the read-only `doctor` command and the explicit
`support-bundle` command. Doctor never repairs or normalizes input. The Support
Bundle is a newly generated six-member public-safe diagnostic derivative; it is
not the existing Activities-only External-safe Analysis Pack, performs no
automatic upload, and still requires Human review before sharing.

Source Completeness uses exactly `PRESENT`, `EMPTY`, `ABSENT`, `UNREADABLE`,
`UNSUPPORTED`, and `AMBIGUOUS`; unclassified evidence remains separately
`UNKNOWN`. Run Quality projects existing manifest, summary, QA, audit, and six
relationship authorities without selecting values or creating a new Source of
Truth. v1.4.0 left the then 17 datasets, 212 fields, 6 relationships,
normalized paths, stable keys, Snapshot behavior, and status/exit mapping
unchanged.
