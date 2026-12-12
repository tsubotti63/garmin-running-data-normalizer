# Product Change History

This file records factual Garmin Running Data Normalizer product changes. The
Product-owned root `CHANGELOG.md` routes readers here; the AI Collaboration
Platform maintains its own separate changelog.

## v2.4.0 — stable Production release of the sleep need

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-12-12 JST.

- Adds the sleep need that Garmin gives with a sleep record of the Export to
  the sleep rows of the outputs (eight fields from `sleepNeedDTO`, without its
  private fields) and to the view page (**Sleep need** among the **Garmin
  estimates**); `series` writes its rows.
- Tells a FIT file of too many laps or sessions apart in the window of the
  laps and in the work laps of the shoes.
- Shows the switch of the language with a globe and both names, remembers
  the language that you choose, and shows it at once on the other page that
  is open.
- Lets **Forget the remembered settings…** of the normalization page forget a
  settings file that the view page wrote first, without loading the page
  again.
- Preserves the processing, the 17 datasets, stable keys, the command line,
  the Snapshot lifecycle contract and policy registry `v1.0`, the form of the
  settings and the marks, and the `0 / 0 / 3 / 2` Product exit mapping; the
  sleep rows gain eight fields, and the settings the language. Outputs of
  v2.3.0 are refused by the checks of v2.4.0; the view page and `series` read
  only outputs of this version.

## v2.3.0 — stable Production GUI feature release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-11-17 JST.

- Adds to the view page the laps of an activity and the work laps of the
  shoes (read from the FIT files of the Snapshot Store only when asked for),
  the race days by day and over 2 or 4 weeks, the highest period of each
  year, pictures saved as PNG in the sizes of posts, why a period of a panel
  left records out, and the records that changed since the output before;
  the cadence shows in steps per minute.
- Fixes the questions of the bar (Escape wherever the focus is), the
  half-written files of a write on Windows, the table of six races, the
  window of saving an image, the windows above the panels in a narrow window,
  and the notes and the charts of the panels.
- Preserves the processing, the 17 datasets, 247 fields, stable keys, the
  command line, the Snapshot lifecycle contract and policy registry `v1.0`,
  the form of the settings and the marks, and the `0 / 0 / 3 / 2` Product
  exit mapping. Outputs of v2.2.1 are refused by the checks of v2.3.0, as for
  every other version; the view page and `series` read only outputs of this
  version.

## v2.2.1 — stable Production GUI fix release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-11-06 JST.

- Fixes small things of the GUI: the view page opens the output again when it
  finds that the output changed, the questions of the bar show right above
  their buttons, the words of the view page and its table of six years are
  clearer, and forgetting the settings also removes the half-written files of
  a write.
- Lets `standalone` be the first module imported, and checks more of what the
  publish workflow builds and publishes.
- Preserves the processing, the 17 datasets, 247 fields, stable keys, the
  command line, the Snapshot lifecycle contract and policy registry `v1.0`,
  the form of the settings and the marks, and the `0 / 0 / 3 / 2` Product
  exit mapping. Outputs of v2.2.0 are refused by the checks of v2.2.1, as for
  every other version; the view page and `series` read only outputs of this
  version.

## v2.2.0 — stable Production release of the views

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-11-04 JST.

- Adds to the view page layouts of items, comparisons of years (also by race
  day, and as a calendar), marks and the list of the activities of a period,
  other views of the same numbers, a summary, conditions on the activities,
  and saving what it shows as an SVG image.
- Remembers the view and the timezone of the last run that made an output,
  in a settings file of format 2, which v2.1.0 does not use.
- Fixes three problems of 2.1.0 in the GUI: the timezone of a later launch,
  a settings file over 64 KiB, and refused connections under a heavy load.
- Preserves the processing, the 17 datasets, 247 fields, stable keys, the
  Snapshot lifecycle contract and policy registry `v1.0`, and the
  `0 / 0 / 3 / 2` Product exit mapping. Outputs of v2.1.0 are refused by the
  checks of v2.2.0, as for every other version; the view page and `series`
  read only outputs of this version.

## v2.1.0 — stable Production view release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-28 JST.

- Adds the view page of the GUI, which shows the numbers of an output of this
  version in panels on one time axis, and the `series` command, which writes
  the same numbers to a new CSV file.
- Adds the colors of the page, and waits an hour, instead of 10 minutes,
  before the GUI stops by itself.
- Fixes two races of 2.0.x in the GUI: two changes of the settings at the same
  time, and the list of earlier outputs that a second tab asked for.
- Preserves the processing, the 17 datasets, 247 fields, stable keys, the
  Snapshot lifecycle contract and policy registry `v1.0`, and the
  `0 / 0 / 3 / 2` Product exit mapping. Outputs of v2.0.1 are refused by the
  checks of v2.1.0, as for every other version; the view page and `series`
  read only outputs of this version.

## v2.0.1 — stable Production GUI fix release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-26 JST.

- Fixes small things of the page of the GUI: **Quit** asks first and the page
  says when the app has stopped, the bar at the bottom of the page stays on
  the screen, and some lines of the page are clearer.
- Answers in the GUI Guide what a first reading of it asked.
- Preserves the processing, the 17 datasets, 247 fields, stable keys, the
  command line, the Snapshot lifecycle contract and policy registry `v1.0`,
  and the `0 / 0 / 3 / 2` Product exit mapping. Outputs of v2.0.0 are refused
  by the checks of v2.0.1, as for every other version; check them with v2.0.0.

## v2.0.0 — stable Production GUI release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-23 JST.

- Adds a local GUI (`gui`): one page in the browser of the same computer that
  chooses the Export, the Snapshot Store, and the output and normalizes, with
  Snapshots by default, in English and Japanese, and an icon that starts it
  on macOS and Windows (`gui --create-shortcut`).
- Changes the handling of problems in the data in the CLI and the GUI alike:
  files and rows that cannot be used are left out with warnings (exit 3),
  values that disagree are kept empty and marked with every value in the audit
  records, and no value is dropped or chosen silently. The downloaded Export
  ZIP file is read as it is.
- Adds `snapshot unlock`, four audit records, `disagreeing_fields`, new warning
  codes, and `run_all_version` 2; `Ctrl+C` ends a command with exit 130.
- Preserves the 17 datasets, stable keys, the Snapshot lifecycle contract and
  policy registry `v1.0`, and the `0 / 0 / 3 / 2` Product exit mapping; the
  field inventory grows from 224 to 247. Outputs of v1.7.1 are refused by the
  checks of v2.0.0; rerun Run-All into a new folder.

## v1.7.1 — stable Production Snapshot metrics fix release

Status: published as the annotated tag, the latest stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-11 JST.

- Fixes `snapshot run-all`, which from v1.3.0 through v1.7.0 produced no Hill
  Score, Endurance Score, or VO2Max rows, with no warning, because Run-All did
  not recognize the merged files that `snapshot build-input` writes for them.
- Includes internal changes toward v2.0.0 that add no user-facing feature: an
  optional progress callback for `run_all` and `parse_fit_export`, version
  checks that accept Product major version 1 and later, and an internal `gui`
  package that is in development and has no command.
- Preserves one-shot `run-all` output, the 17 datasets, 224 fields, 6 explicit
  relationships, stable keys, the Snapshot lifecycle contract and policy
  registry `v1.0`, and the `0 / 0 / 3 / 2` Product exit mapping.

## v1.7.0 — stable Production FIT running dynamics release

Status: published as the annotated tag, a stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-10 JST.

- Adds six FIT running-dynamics averages to `fit_sessions` and `fit_laps`
  (vertical oscillation, stance time, stance time percent, stance time
  balance, vertical ratio, and step length), read from the FIT session and lap
  messages in the units defined by the FIT profile; the stance time balance is
  kept as recorded.
- Appends ten columns to `analysis/activities.csv`: elapsed and moving time,
  and `fit_*` columns from the FIT session joined through an explicit
  `activity_fit_links` row.
- Does not read running-dynamics values in the Garmin activity list, and does
  not add the new values to the External-safe Pack or the Support Bundle.
- Preserves the 17 datasets, 6 explicit relationships, stable keys, the
  Snapshot lifecycle contract and policy registry `v1.0`, and the
  `0 / 0 / 3 / 2` Product exit mapping; the field inventory grows from 212 to
  224.

## v1.6.0 — stable Production local timezone release

Status: published as the annotated tag, a stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-09 JST.

- Adds `--timezone` to `run-all`, `snapshot run-all`, and
  `normalize-activities` to select the IANA timezone for local dates and
  times, and to `doctor --input` to check that timezone's data; the default
  remains `Asia/Tokyo`.
- Records the timezone used as `local_timezone` in the run manifest, run
  summary, and analysis context, and states it in `START_HERE.md` and
  `ANALYSIS_HANDOFF.md`; the External-safe Pack and Support Bundle do not
  include it.
- Stops with `TIMEZONE_INVALID` (exit 2) for a name that is not an exact IANA
  timezone name.
- Preserves the 17-dataset/212-field inventory, 6 explicit relationships,
  stable keys, the Snapshot lifecycle contract and policy registry `v1.0`, and
  the `0 / 0 / 3 / 2` Product exit mapping.

## v1.5.0 — stable Production Snapshot and output hardening release

Status: published as the annotated tag, a stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-07 JST.

- Creates new Snapshot Stores and `normalize-activities` output owner-only on
  Unix-like systems; existing stores keep their permissions.
- Reports Snapshot stop conflicts by dataset and conflict type, and reports an
  interrupted-registration lock with its recorded process ID and recovery step.
- Skips `Thumbs.db` inside ZIP files with the shared operating-system metadata
  rule; such a ZIP receives a different Snapshot content identity.
- Keeps every Sleep field that Run-All reads in Snapshot input.
- Preserves the 17-dataset/212-field inventory, 6 explicit relationships,
  stable keys, the Snapshot lifecycle contract and policy registry `v1.0`, and
  the `0 / 0 / 3 / 2` Product exit mapping.

## v1.4.1 — stable Production FIT correctness and metadata-file patch

Status: published as the annotated tag, a stable GitHub Release, and a
verified Production PyPI distribution on 2026-10-07 JST.

- Corrects FIT session `sport` and `sub_sport` names to the FIT profile; the
  sub-sport no longer renames the sport.
- Reads FIT-derived HRV only from FIT files that pass the shared FIT container
  checks, including the file CRC.
- Ignores `.DS_Store`, `Thumbs.db`, AppleDouble `._*` files, and `__MACOSX/` in
  Export folders, Snapshot folder input, and completed-output validation;
  ZIP member selection and Snapshot content identities are unchanged.
- Preserves the 17-dataset/212-field inventory, 6 explicit relationships,
  stable keys, Snapshot semantics, and the `0 / 0 / 3 / 2` Product exit
  mapping.

## v1.4.0 — stable Production Export Evidence and Diagnostics release

Status: published as the annotated tag, a stable GitHub Release, and a
verified Production PyPI distribution on 2026-08-21 JST.

- Adds Export Evidence Doctor, Source Completeness, Run Quality, and the typed
  public-safe six-member Support Bundle.
- Preserves the 17-dataset/212-field inventory, 6 explicit relationships, stable
  keys, Snapshot and Run-All semantics, normalized truth, and the `0 / 0 / 3 / 2`
  Product exit mapping.
- Keeps the Support Bundle local-only and Human-reviewed; it never uploads
  automatically and is distinct from the Activities-only External-safe Pack.

## v1.3.3 — stable Production Sleep contract restoration patch

Status: published as an annotated tag,
[GitHub Release](https://github.com/tsubotti63/garmin-running-data-normalizer/releases/tag/v1.3.3),
and a verified
[Production PyPI distribution](https://pypi.org/project/garmin-running-data-normalizer/1.3.3/)
on 2026-08-13 JST.

- Restores the approved observed-stage Sleep duration contract with an
  all-stages-absent direct fallback and fail-closed alias conflicts.
- Separates review-required counts from excluded-record evidence so excluded
  observations remain visible without becoming review-required warnings.
- Keeps the 17-dataset/212-field inventory, `sleep_day` grain, stable key, and
  context-only Activity boundary unchanged.

## v1.3.2 — stable Production patch release

Status: published as an annotated tag, the then-latest stable GitHub Release,
and a verified Production PyPI distribution on 2026-08-11 JST.

### Fixed

- Snapshot-aware relationship endpoint resolution can use an authoritative
  earlier observation when the current Export omits the endpoint; valid
  unresolved relationships remain auditable and malformed input remains
  fail-closed.
- Exact canonical Sleep duplicates collapse deterministically while divergent or
  provenance-conflicted duplicates remain reviewable.
- Snapshot relationship classification no longer depends on runtime processing
  order; acquisition chronology comes from `manifest.export_observed_at`.

### Changed

- Endurance and UDS observed variants are retained without selecting a winner.
- Lactate Threshold candidates are retained without Stable Public Promotion.

### Validation

- Four real Garmin Export Snapshots, 15/15 non-empty real-data subset Full
  Run-All validations, 24/24 Synthetic processing-order permutations, and 4/4
  representative real-data processing orders.
- Lost observed values, invented values, and automatic winners: zero.
- A full private real-data 24/24 Full Run-All order matrix remains deferred;
  these bounded results do not claim universal order independence or zero
  defects.
- pytest 251, unittest 208, isolated packaging and installed-flow gates PASS.

### Compatibility

No Product API, dataset count, stable key, grain, output path, relationship
contract, privacy boundary, or exit-code contract was intentionally changed.

## v1.3.1 — stable Production patch release

Status: published as an annotated tag, stable GitHub Release, and verified
Production PyPI distribution on 2026-08-09.

### Added

- Adds the Public Product State Validator to keep package identity, current
  stable documentation, Output Contract, Architecture Overview, relationship
  guidance, and the Product/ACP ownership boundary aligned.
- Adds regression tests for stale public product state and for the current
  Product-owned entry-point model.

### Changed

- Reclassifies `QUICK_START.md`, `CHANGELOG.md`, and `docs/README.md` as
  Product-owned public entry points while retaining the historical ACP
  byte-lock and hash evidence.
- Updates Platform Alignment validation to distinguish current Product-owned
  entry points from unchanged embedded ACP governance assets.
- Aligns README, Quick Start, FAQ, architecture, release references, and other
  current-state documentation with the published Product surface.

### Fixed

- Removes stale or conflicting public-state wording that could route users to
  historical ACP material instead of the current Product guides.
- Restores consistent stable-version markers across package metadata, public
  documentation, and release validation.

### Compatibility

- No CLI command, Python import, dataset, schema, stable key, output path,
  Snapshot policy, relationship contract, exit code, privacy boundary, or
  runtime behavior changes in this patch.
- The v1.3.0 Wellness/Metrics contract and stable `1.x` compatibility family
  remain unchanged.

## v1.3.0 — stable Production release

Status: published as an annotated tag, stable GitHub Release, and verified
Production PyPI distribution on 2026-08-04.

### Added

- Adds ten optional normalized Run-All datasets: Hill Score Daily, Endurance
  Score Daily, Race Prediction, Sleep Daily, UDS Daily, Acute Training Load,
  Training Readiness, VO2Max, HRV Daily, and Training History.
- Expands the stable registry and generated Output Experience to 17 normalized
  datasets and 212 documented public fields.
- Adds per-dataset Snapshot policies for daily-state upsert,
  immutable-observation union, or FIT-derived regeneration.
- Adds human- and machine-readable relationship guidance for every new dataset,
  including grain, stable key, semantic role, cardinality, allowed use,
  forbidden joins, and derived-projection status.

### Changed

- Generated `START_HERE.md`, `DATASET_INVENTORY.md`, `ANALYSIS_HANDOFF.md`,
  `ANALYSIS_CONTEXT.json`, and `SCHEMA_CATALOG.json` now describe the expanded
  dataset catalog.
- Run-All emits additive normalized JSON and audit/QA artifacts when the
  corresponding optional Garmin source families are present.
- Package version metadata now derives from the package `__version__` source so
  the distribution and runtime identity cannot drift through duplicate manual
  version declarations.

### Fixed

- Daily-metric collisions no longer imply an unsupported latest-wins record;
  source-observation families preserve every stable observation and derived
  day summaries keep `selection_rule: null`.
- HRV conflicts remain explicit review rows rather than being averaged or
  silently selected.

### Compatibility

- The CLI, existing dataset IDs, existing stable keys, existing output paths,
  exit codes, package imports, six explicit relationship contracts, Snapshot
  missing-is-not-delete behavior, and privacy boundary are unchanged.
- All v1.3 outputs are additive; absent optional families remain
  `SKIPPED_NOT_PRESENT` and do not add a warning.

### Known Limitations

- HRV Daily is `analysis_reference_only`, not a daily coaching or medical
  Source of Truth, and is not interchangeable with Health Status HRV.
- New Wellness/Metrics datasets remain separate from Activity facts. Same-day
  comparison is context only; direct Activity relationships are not defined.

### Deferred

- Lactate Threshold remains candidate/audit-only until its machine stable key,
  units, timezone, heart-rate authority, FTP/power authority, and public field
  types are approved.
- Health Status is not a v1.3 supported dataset.

## v1.2.1 — stable Production release

- Adds the `tzdata` runtime dependency on Windows only so clean package
  installations can resolve the existing IANA `Asia/Tokyo` timezone contract.
  macOS and Linux continue to use their system timezone data.
- Adds the bounded `TIMEZONE_DATA_UNAVAILABLE` diagnostic while preserving the
  general Activities normalization error boundary and avoiding traceback or
  personal-data exposure in normal CLI output.
- Adds Windows PowerShell onboarding, cross-platform public-command validation,
  and a `windows-latest` CI job.
- Verifies editable, wheel, and source-distribution installs on Windows,
  including automatic `tzdata` installation, timezone resolution, repeated
  Synthetic Run-All, and deterministic output comparison.
- Publishes the reviewed source as the immutable annotated `v1.2.1` tag,
  then-current stable GitHub Release, verified TestPyPI distribution, and verified
  Production PyPI distribution after their separate Human approval gates.
- Confirms a clean Production PyPI v1.2.1 installation on one
  maintainer-owned physical Windows environment: `tzdata` was installed
  automatically, `Asia/Tokyo` resolved, and Synthetic Run-All completed with
  `PASS_WITH_WARNINGS`, exit 0, Activities detected=1 / processed=1, and
  `run_summary.json` present. This is bounded evidence, not a universal claim.

## v1.2.0 — stable Production release

- Adds an immutable, account-bounded local Snapshot Store with explicit
  completeness confirmation, content-addressed file/member preservation,
  arbitrary historical insertion, idempotent registration, integrity
  verification, single-writer locking, and journal recovery.
- Adds versioned per-dataset merge policy, seven-state missing-value evidence,
  previous-only retention, new/reappeared/changed reporting, field provenance,
  null/empty review holds, and fail-closed conflict handling.
- Materializes the cumulative unique FIT blob set, reparses it with the current
  stable parser/key contracts, and regenerates Activity/FIT relationships
  without timestamp-only inference.
- Adds lifecycle CLI commands and Snapshot lineage, coverage, and Canonical
  merge evidence while preserving the stable one-shot Run-All behavior.
- Keeps real Snapshot Stores and four-Snapshot validation private/local; public
  tests and examples remain synthetic.
- Publishes the reviewed release commit as the immutable `v1.2.0` annotated
  tag, stable GitHub Release, TestPyPI distribution, and Production PyPI
  distribution after their separate approval and verification gates passed.
- Links the bounded, public-safe validation evidence in
  [CS-007: Preserving Garmin History Across Incomplete Repeated Exports](case_studies/cs-007-preserving-garmin-history-across-incomplete-repeated-exports.md).

## v1.1.1 — stable Production release

- Promotes the package metadata, import version, CLI version, generated
  product version, exact-version tests, and PyPI maturity classifier from
  `1.1.0rc1` to `1.1.1`.
- Carries the reviewed v1.1 FIT integrity, relationship coverage, privacy, and
  Output Experience implementation without changing runtime behavior or the
  stable `1.x` interface.
- Preserves the published `v1.1.0` tag and GitHub Release as immutable history;
  their `1.1.0rc1` package artifacts were not renamed or reused for stable
  Production publication.
- Publishes the reviewed source as the distinct `v1.1.1` tag, GitHub Release,
  and Production PyPI distribution after their separate Human Approval
  Boundaries were satisfied.

## v1.1.0rc1 — release candidate

The `v1.1.0` tag carries package version `1.1.0rc1`. The first Production PyPI
distribution was `1.1.1`.

- Adds complete FIT file CRC validation, optional header CRC validation, and
  explicit audit states for CRC, truncation, chained, undefined-message, and
  session/lap-allocation failures.
- Adds content-derived multi-session `fit_session_key` and child
  `fit_lap_key` while retaining compatible `fit_file_id` and `lap_index`.
- Adds an auditable `activity_fit_links` dataset with deterministic
  evidence-qualified eligibility, exclusions, zero ambiguity, and no
  timestamp-only join.
- Promotes reviewed Activity/Gear, Personal Record/Activity, FIT Lap/Session,
  and Activity/FIT relationships with fail-closed referential QA.
- Integrates `START_HERE.md`, `DATASET_INVENTORY.md`, `ANALYSIS_HANDOFF.md`,
  machine-readable analysis/schema context, and artifact inventory into
  Run-All.
- Adds evidence-boundary Relationship Coverage to `START_HERE.md`,
  `ANALYSIS_HANDOFF.md`, and `ANALYSIS_CONTEXT.json` for every explicit
  relationship without suppressing unresolved, ambiguous, or duplicate
  records.
- Adds an opt-in deterministic external-safe Analysis Pack that excludes
  provenance, hashes, IDs/keys, memo text, coordinates, exact dates/times,
  heart rate, power, cadence, training effect/load, and other health or
  performance detail outside its month-level volume/count profile; it never
  uploads automatically.
- Preserves all existing `1.x` CLI and output paths; v1.1 artifacts are
  additive. Tag, Release, and package-index publication remain separate Human
  Approval Boundaries.

## v1.0.1 — approved initial PyPI publication candidate

- Advances the package, import, CLI, and exact-version tests from `1.0.0` to
  `1.0.1` without changing runtime behavior or the stable `1.x` interface.
- Carries the P0 packaging checks and P1 guarded Trusted Publishing workflow
  into an exact patch candidate for initial package-index publication.
- Adds release notes and P2 approval-gate evidence while retaining the
  existing Apache-2.0, dependency, privacy, and supported-dataset boundaries.

The Human owner approved version `1.0.1` and candidate commit
`89677a78cd0e75c1ad168aca89b27724feb31013`. The final release-state
documentation update, annotated tag, GitHub Release, protected GitHub
Environments, approval variables, and Trusted Publisher configuration are
authorized. TestPyPI and PyPI uploads remain separate Human Approval
Boundaries.

## P1 PyPI publish readiness — included in v1.0.1

- Adds a manual-only, build-only-by-default publication workflow for exact
  reviewed source commits and versions.
- Separates TestPyPI and PyPI with target-specific approval variables,
  protected GitHub Environments, OIDC-only publish jobs, and automatic clean
  install verification.
- Pins all actions by commit and keeps credentials, API tokens, automatic
  triggers, duplicate-version bypass, and index deletion outside the workflow.
- Adds the publication runbook, current-state evidence, failure handling, and
  explicit Product decision packet.

P1 performs no upload, publisher/environment configuration, version change,
tag, or GitHub Release operation. Its status at that time was
`P1_READY_FOR_APPROVAL`.

## P0 PyPI packaging readiness — included in v1.0.1

- Adds repeatable wheel and source-distribution builds with strict Twine
  metadata and README rendering checks.
- Installs both artifacts in isolated environments and verifies dependency,
  import, version, and console-entry-point behavior in CI.
- Adds PyPI-safe absolute README links and separates current checkout install,
  future index install, and non-uploading maintainer validation commands.
- Keeps runtime dependencies empty and records build/Twine as release tooling
  only.

No TestPyPI or PyPI upload, version reservation, new tag, or GitHub Release is
performed by P0. Initial index publication remains a separate Human-authorized
operation.

## v1.0.0

This section records the reviewed product changes prepared for the first stable
release. Publication remains a separate Human-authorized action.

### M7.4 Health Status migration

- Adds dependency-free normalization of exact-suffix `healthStatusData.json`
  assets into complete long metric and fixed daily schemas.
- Covers HRV, HR, SPO2, skin temperature, and respiration daily fields while
  retaining unknown metrics in long-form evidence without dynamic columns.
- Resolves duplicate calendar dates by explicit latest-timestamp selection,
  retains superseded long-form evidence, and refuses silent duplicate-metric
  overwrite.
- Adds wholly synthetic directory/ZIP, schema, provenance, duplicate, missing,
  unsafe-number, and unknown-metric coverage.

This work does not add Health Status to Run-All or promote health-status HRV to
nightly HRV, analytics, interpretation, or coaching.

### M7.3 HRV migration

- Adds dependency-free extraction of the bounded FIT HRV candidate from
  Message 370 / Field 1 using `raw / 128` milliseconds.
- Excludes Garmin/FIT raw sentinel `65535`, preserves invalid counts, and does
  not average conflicting same-date valid values.
- Adds `healthStatusData` HRV reference extraction and same-date consistency
  evidence without merging the sources or asserting measurement equivalence.
- Adds wholly synthetic directory/ZIP, provenance, conflict, invalid-value,
  unsafe-number, and negative FIT coverage.

This work does not add HRV to Run-All, promote a source of truth, or rename
health-status-scoped HRV as nightly HRV.

### M7.2 Sleep migration

- Adds dependency-free library-level normalization for Garmin
  `sleepData.json`, including safe directory/ZIP discovery and provenance.
- Attributes `sleep_day` to the local date on which the recorded sleep period
  ends, while retaining the source calendar date separately.
- Preserves duplicate, missing, invalid-interval, and empty retro-only records
  with explicit review or exclusion states rather than silently filling,
  shifting, or deduplicating them.
- Adds wholly synthetic coverage for stage metrics, score variants, timezone
  attribution, review states, safe ZIP input, and content-derived identity.

This work does not add Sleep to Run-All or change the public dataset registry.
FIT/JSON reconciliation, score recalculation, missing-day filling, nap
inference, and activity joins remain out of scope.

### M7.1 FIT migration

- Aligns selected FIT Activity and FIT Lap field mappings with the authorized
  public migration source.
- Converts FIT invalid sentinels for migrated numeric metrics to null before
  applying scale factors.
- Extends synthetic unit and Run-All regression coverage for heart rate,
  cadence, power, ascent, stable identity, and lap provenance.
- Retains the existing safe discovery, content-derived FIT file identifiers,
  source-relative provenance, and exclusion of record coordinates and raw
  telemetry.

Complete FIT CRC validation and multi-session identity remain migration gaps.

### Stable release preparation

- Aligns package, CLI, bootstrap, and dataset-registry version declarations at
  `1.0.0` without narrowing the previously accepted registry lifecycle status.
- Adds supported-dataset and known-limitation references plus a release-ready
  `v1.0.0` note.
- Defines the documented CLI and versioned Run-All output contract as the
  stable `1.x` interface while retaining explicit library-level boundaries.
- Records the Human rights confirmation applicable to material included in the
  `v1.0.0` candidate.

## v0.1.0-rc.2 — prerelease (2026-07-22)

- Adds the formal multi-family Run-All command with Activities required and
  optional Gear, Personal Records, and bounded FIT session/lap output.
- Raises the bounded archive member limit to support large legitimate Garmin
  exports while preserving fail-closed safety controls.
- Records public-safe private real-export completion evidence: unchanged input,
  two independent byte-identical outputs, and privacy PASS.
- Adds Analysis Handoff guidance, three key-free synthetic analysis examples,
  a Primary Case Study, and release-readiness planning.
- Corrects current Run-All, real-validation, and stable-key privacy wording.

The exact candidate passed required review, CI, clean-clone validation, and
post-release validation before and after publication as a GitHub prerelease.
It is not a stable release or PyPI publication.

## v0.1.0-rc.1 — prerelease

- Provides a documented activities-only command that reads a local synthetic
  Garmin-shaped export and writes deterministic normalized activities, QA, and
  provenance manifest JSON.
- Includes a wholly synthetic Golden Result and repeat-run byte comparison.
- Includes fail-closed coverage for unsafe archives, symbolic links, invalid or
  insufficient input, non-empty output, empty normalization results, and
  provenance divergence.
- Documents the implemented library-level Garmin dataset support, current
  limitations, privacy boundary, and non-goals.
- Verifies the candidate with automated tests, deterministic QA, provenance and
  digest checks, repository validators, and GitHub Actions.

This is a Release Candidate with limited dataset and FIT coverage. It is not a
stable release, a complete Run-All workflow, or a PyPI publication.
