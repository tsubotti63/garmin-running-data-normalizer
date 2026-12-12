# Frequently Asked Questions

These short answers apply to the current stable Garmin Running Data Normalizer
`v2.4.0` release and route to the current product authorities. Version `2.4.0`
is available from the latest GitHub Release and Production PyPI.

## Getting started

### What does this project do?

It turns a local Garmin Account Data Export into deterministic normalized
datasets, QA, audit evidence, provenance, explicit relationship boundaries,
and reusable analysis context. It is more than a file converter, but it does
not replace Human Review.

Start with the [README](../README.md) and
[Product Quick Start](product_quick_start.md).

### Can I try it without a Garmin Account or real data?

Yes. Use the tracked synthetic fixture in the
[Product Quick Start](product_quick_start.md). Public reproduction uses
synthetic data.

### Is there a graphical interface?

Starting with v2.0.0, `garmin-running-data-normalizer gui` opens a local GUI
in a browser on the same computer: a page served on `127.0.0.1` with a key for
each launch. It normalizes an Export ZIP file or folder, with Snapshots by
default. Starting with v2.1.0, its view page shows the numbers of an output
as charts, and from v2.2.0 it also compares years and shows other views. See
the [GUI guide](gui_guide.md) ([日本語](gui_guide.ja.md)).

### Do the GUI and the CLI give the same output?

Yes. The GUI runs the same processing as the CLI: for the same input and
settings, it writes the same output with the same warnings. The
[GUI guide](gui_guide.md#the-gui-and-the-command-line) names the commands that
match each way of normalizing, and the few ways in which the page differs from
them, such as the times that it records for an imported Export.

### Can I see my numbers as charts?

Yes, starting with v2.1.0. After a run, **View this output** in box 4 of the
GUI opens the view page in the next tab. It shows the items that you choose,
such as distance, resting heart rate, and VO2 Max, in panels on one time axis,
by day, week, month, or year, for an output of this version. It reads the
output and changes nothing, and it does not say what causes what, or what to
do. The `series` command writes the same numbers to a CSV file. From v2.2.0,
the view page also keeps layouts of items and your own marks, compares
years, shows other views and a summary, takes conditions on the activities,
and saves what it shows as an image. See
[The view page (from 2.1.0)](gui_guide.md#the-view-page-from-210) in the GUI
Guide and [Optionally write the numbers to a CSV file](getting_started_from_garmin_export.md#8-optionally-write-the-numbers-to-a-csv-file).

### Which version is stable?

`v2.4.0` is the current stable release. It takes in the sleep need that
Garmin gives with a sleep record of the Export, in the sleep rows of the
outputs and on the view page, says why it does not show the laps of a FIT
file of too many laps or sessions, and remembers the language that you
choose. It keeps what v2.3.0 adds to the view page: the laps of an activity
and the work laps of the shoes, read from the FIT files of the Snapshot Store
only when asked for, the race days by day and over 2 or 4 weeks, the highest
period of each year, pictures saved as PNG, why a period of a panel left
records out, and the records that changed since the output before. It keeps
the fixes of v2.2.1, and what v2.2.0 adds to the view page:
layouts of items, comparisons of years, marks, other views, a summary,
conditions on the activities, and saving what it shows as an image. It keeps
the page of v2.1.0 that shows the numbers of an output side by side on one
time axis, the `series` command that writes the same numbers to a CSV file,
and the colors of the page. It keeps the local
GUI and the data handling of v2.0.0, which finishes a run that has problems in
the data and reports what it left out or kept, with the approved Sleep
contract, the one-shot workflow, optional Snapshot Accumulation, the Windows
timezone-data hotfix, and the additive Wellness/Metrics datasets documented
for v1.3. It is published on
[GitHub](https://github.com/tsubotti63/garmin-running-data-normalizer/releases/tag/v2.4.0)
and [Production PyPI](https://pypi.org/project/garmin-running-data-normalizer/2.4.0/).
See the [v2.4.0 Release Notes](release_notes/v2.4.0.md), the
[v2.3.0 Release Notes](release_notes/v2.3.0.md), the
[v2.2.1 Release Notes](release_notes/v2.2.1.md), the
[v2.2.0 Release Notes](release_notes/v2.2.0.md), the
[v2.1.0 Release Notes](release_notes/v2.1.0.md), the
[v2.0.0 Release Notes](release_notes/v2.0.0.md), and the
[Migration Notes](migration_notes.md#v230-to-v240).

### Can I use it without typing commands?

Yes, starting with v2.0.0. The `gui` command opens a page in the browser of
the same computer that chooses the Export, the Snapshot Store, and the output,
and normalizes. On macOS and Windows, the line in the
[GUI Guide](gui_guide.md#what-you-need) installs this app once and makes an
icon that starts the GUI after that. The GUI runs the same processing as the
CLI.

## Garmin Export and Run-All

### Which Garmin export should I use?

Use a complete Garmin Account Data Export, not an individual Activity GPX or
TCX export. Follow
[Getting Started from a Garmin Export](getting_started_from_garmin_export.md).

### Can I pass the downloaded ZIP directly to `--input`?

Yes, starting with v2.0.0. `run-all`, `snapshot register`, and `doctor --input`
take the downloaded Export ZIP file as it is, and an extracted folder as
before. The product checks that the ZIP file is complete and undamaged and
reads the ZIP files inside it one level deep; an unsafe or damaged Export ZIP
file stops the run, and a ZIP file inside it that cannot be read or holds an
unsafe member is left out with a warning (see
[An Export given as a ZIP file](v2_data_handling.md#an-export-given-as-a-zip-file)).
Keep the downloaded ZIP file unchanged as your original. In v1.7.1, the ZIP
file had to be extracted first.

### Can the output path already exist or be inside the input?

No. Use a new output path outside the input. Run-All stops with
`OUTPUT_EXISTS` instead of silently overwriting an existing result. Starting
with v2.0.0, the folder that holds the new output must exist: create it first,
or the run stops with `OUTPUT_PARENT_NOT_FOUND` before it reads the input.

### What input is required?

Activities are required through a supported filename ending in
`summarizedActivities.json`. Gear, Personal Records, and FIT are optional.
See [Supported Datasets](supported_datasets.md).

### What happens when an optional family is absent?

The family can be recorded as `SKIPPED_NOT_PRESENT`. That means it was not
detected in the supplied input; it does not prove the account has never
contained that kind of data. `PROCESSED_EMPTY` is a different state.

### How do I know Run-All completed?

`<output>/run_summary.json` is the completion marker. Then read
`<output>/START_HERE.md`. A directory without `run_summary.json` is not a
completed handoff.

### What do the exit codes mean?

| Exit | Meaning |
|---:|---|
| `0` | `PASS` or `PASS_WITH_WARNINGS` |
| `2` | Fatal contract, input, QA, or publication error |
| `3` | `PARTIAL_SUCCESS` because a file or row was left out; the warnings name it |

Review warnings and affected families before analysis. See the
[Output Contract](output_contract.md).

### How can I check a run or prepare a public-safe support report?

Run `doctor --run-output` on a completed output to explain the result without
changing it, or `doctor --input` on an Export folder or ZIP file to check
bounded pre-run readiness. `support-bundle` creates a deterministic, six-member
public-safe ZIP for Human review and never uploads automatically. Review every
member before sharing anything, and follow the Issue form rules, which ask you
not to upload files. For an output that contains `diagnostics/`, use the same
package version that produced it; starting with v2.0.0, another version stops
with `OUTPUT_OTHER_VERSION` and names the version that made the output; see
[Known Limitations](known_limitations.md#diagnostics-and-handoff-validation)
and [v1.4 Export Evidence and Diagnostics](v1_4_diagnostics.md).

## Multiple Exports and Snapshot Accumulation

### Does one-shot Run-All combine multiple Export downloads?

No. It processes one supplied Export. Keep every original download until it
has been registered and verified if you adopt Snapshot Accumulation.

### Is the latest Export always complete?

No completeness guarantee is made. Missing from a later Export is not evidence
of deletion.

### Is Snapshot Accumulation stable?

Yes. It is an optional additive capability in `v1.2.0`. It preserves immutable
observations from repeated complete Exports within one account boundary and
builds a cumulative approved input before reusing Run-All. Starting with
v2.0.0, the GUI uses Snapshots by default; the CLI keeps them optional.

Read the
[v1.2 Snapshot Migration Guide](project/v1_2_snapshot_migration_guide_v1_0.md).

### What missing/value states remain distinct?

The reviewed lifecycle keeps seven materially distinct states:

- absent;
- null;
- empty;
- malformed;
- unsupported;
- retained; and
- promoted.

They are not collapsed into generic “missing data.”

### What did the bounded Snapshot validation prove?

[CS-007](case_studies/cs-007-preserving-garmin-history-across-incomplete-repeated-exports.md)
used four repeated complete Exports from one account, not four independent
datasets. Within that reviewed set and merge policy, 6/6 pairwise comparisons,
24/24 tested registration orders, and 13/13 specified failure/recovery checks
passed, with source mutation 0.

This is bounded evidence, not a universal recovery, statistical,
zero-defect, or external-adoption claim.

### Can I delete old Snapshot blobs?

No supported Snapshot/blob deletion or automatic garbage collection workflow
is provided. Do not manually edit or delete Store internals. When an
interrupted `snapshot register` left the lock file `.single-writer.lock`,
check that no other normalization or snapshot command uses the store, and
remove it with `snapshot unlock --store <store> --confirm-no-other-command`,
which the GUI offers too; see
[Known Limitations](known_limitations.md#snapshot-lifecycle). Verify the Store
before backup and again after restore.

## AI-assisted analysis

### Does the product upload data to an AI provider?

No. Processing is local-first, and no Export, full output, or optional pack is
uploaded automatically.

### What does “AI-ready” mean?

The output provides context about dataset roles, grain, keys, relationships,
warnings, missing-value rules, and privacy boundaries. It does not guarantee
that an AI answer is correct.

Use the [AI Analysis Quick Start](ai_analysis_quick_start.md).

### Can missing values be treated as zero?

No.

```text
missing != zero
unresolved != error
coverage != success rate
```

Report denominators and missing counts, and use only explicit relationships in
the handoff. See [Dataset Relationships](dataset_relationships.md).

### What is the external-safe pack?

`--external-safe-pack` creates
`analysis/external_safe_handoff.zip` locally. It contains five allowlisted
files, including an Activities CSV with six columns and one Activity per row.
The date is reduced to month; the file is not pre-aggregated by month.

The pack reduces the exposed data surface but still requires Human Review of
the receiving provider, plan, workspace, and exact transfer.

### Can the pack answer heart-rate or FIT questions?

No. It excludes exact dates/times, identifiers, paths, hashes, memo text,
coordinates, heart rate, power, cadence, training effect/load, Gear, Personal
Records, FIT details, and Activity/FIT relationships.

### Does the product provide training or medical advice?

No. Medical diagnosis, injury assessment, fatigue/readiness conclusions,
coaching prescriptions, and causal claims are outside the product boundary.

## Platforms, privacy, and support

### Is Windows supported?

Windows is an intended supported platform. GitHub Actions validates the package
on `windows-latest`. Separately, one maintainer-owned physical Windows
environment clean-installed v1.2.1 from Production PyPI, automatically
installed `tzdata`, resolved `Asia/Tokyo`, and completed the tracked Synthetic
Run-All with `PASS_WITH_WARNINGS`, exit code 0, Activities detected=1 /
processed=1, and `run_summary.json` present. This evidence does not claim that
all Windows versions or environments are validated.

Public-safe Windows reports are welcome through
[Support](../SUPPORT.md).

### Was the v1.2.0 Windows timezone-data issue resolved?

Yes. v1.2.1 introduced the conditional Windows `tzdata` dependency, which
v2.4.0 retains. The current release also provides the bounded
`TIMEZONE_DATA_UNAVAILABLE` diagnostic if the configured IANA timezone data is
still unavailable in a damaged or incomplete environment. Confirm the
environment with:

```powershell
python -c "from zoneinfo import ZoneInfo; print(ZoneInfo('Asia/Tokyo'))"
```

If you pass `--timezone`, check that name instead of `Asia/Tokyo`.

For a normal v2.2.1 Production PyPI installation, no separate
`pip install tzdata` step is expected. If the check still fails, reinstall
v2.2.1 in a new environment and include only sanitized environment details in a
support report.

### Does the product include running dynamics?

Starting with v1.7.0, `fit_sessions` and `fit_laps` include six FIT
running-dynamics averages: vertical oscillation, stance time, stance time
percent, stance time balance, vertical ratio, and step length. They come from
the FIT files in the Export, in the units defined by the FIT profile, and are
`null` or absent when a FIT file does not record them. `analysis/activities.csv`
repeats the linked FIT session's values as `fit_*` columns for activities with
an explicit Activity/FIT link. Running-dynamics values in the Garmin activity
list are not read. See the
[Output Contract](output_contract.md) and
[Known Limitations](known_limitations.md#fit).

### Why does my Snapshot output have no Hill Score, Endurance Score, or VO2Max rows?

Versions 1.3.0 through 1.7.0 left these three datasets empty in
`snapshot run-all` output, with no warning, because Run-All did not recognize
the merged files that `snapshot build-input` writes for them. v1.7.1 fixes
this. Upgrade and rerun `snapshot run-all` into a new output directory; the
Snapshot Store needs no migration. One-shot `run-all` was not affected. See
the [v1.7.1 Release Notes](release_notes/v1.7.1.md).

### Why can a date differ by one day from Garmin Connect?

Local dates and times are computed in one IANA timezone for the whole run,
`Asia/Tokyo` by default. Starting with v1.6.0, pass `--timezone` with an exact
Area/Location name, such as `America/New_York`, to `run-all`,
`snapshot run-all`, or `normalize-activities`. Garmin's daily `calendarDate`
labels are used as provided. See
[Local dates and times](known_limitations.md#local-dates-and-times).

### Can I attach my Garmin Export to a GitHub Issue?

No. Do not attach a real Export, full output, real Activity rows, IDs or stable
keys, filenames, paths, hashes, exact dates, locations, or memo text.

Use the public bug form only for sanitized, reproducible, non-sensitive
reports. See [Support](../SUPPORT.md).

### Where are the detailed contracts?

- [Run-All Output Contract](output_contract.md)
- [Supported Datasets](supported_datasets.md)
- [Dataset Relationships](dataset_relationships.md)
- [Known Limitations](known_limitations.md)
- [Analysis Handoff Specification](project/analysis_handoff_spec_v0_1.md)
- [Snapshot Migration Guide](project/v1_2_snapshot_migration_guide_v1_0.md)
