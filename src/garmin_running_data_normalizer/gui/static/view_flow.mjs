// The rules of the view page (stage G3b): what it says before an output is
// open and when one cannot be shown, how it writes the numbers of the server,
// and what the item shelf, the panels, and the tables show, as plain
// functions that the node tests check. The numbers come from the server
// (view/ of the package), which makes them once for an output; the page only
// writes them. Message keys appear only as literal strings, so that tests can
// check them against the catalogs. A message is a key with its parameters, or
// a text of the output itself, such as a name, which the page never
// translates.

import { CHANGE_REASON_KEYS, changeCountLines, errorMessages } from "./flow.mjs";
import { countKey } from "./i18n.mjs";
import { periodMiddle, zeroDots } from "./view_chart.mjs";

export const MAX_PANELS = 6;
export const PERIODS = ["all", "10y", "5y", "3y", "1y", "custom"];
export const GRAINS = ["auto", "day", "week", "month", "year"];
export const GROUPS = ["act", "fit", "body", "est"];
export const SHELF_STATES = ["open", "closed"];
// The items of the first time that the page opens an output (FIRST_ITEMS of
// view/items.py), for the words before an output is open.
export const FIRST_KEYS = ["dist", "rhr", "vo2"];
// The names of the built-in layouts (BUILT_IN_LAYOUTS of gui/layouts.py, stage
// K1 of v2.2.0), which the server reads from the same catalogs to keep the
// names of the person's layouts apart from them.
export const LAYOUT_NAME_KEYS = {
  run: "view.layout.run",
  sleep_hr: "view.layout.sleep_hr",
  volume: "view.layout.volume",
  form: "view.layout.form",
  load: "view.layout.load",
  estimates: "view.layout.estimates",
};

const GRAIN_KEYS = {
  day: "view.grain.day",
  week: "view.grain.week",
  month: "view.grain.month",
  year: "view.grain.year",
};

// The groupings as words inside a sentence ("the week chosen"), apart from
// their names on the buttons (stage W3 of v2.2.1).
const GRAIN_WORD_KEYS = {
  day: "view.grain_word.day",
  week: "view.grain_word.week",
  month: "view.grain_word.month",
  year: "view.grain_word.year",
};

// The grains as nouns of a count: "Months with records: 12".
const GRAIN_COUNT_KEYS = {
  day: "view.grains.day",
  week: "view.grains.week",
  month: "view.grains.month",
  year: "view.grains.year",
};

const GROUP_KEYS = {
  act: "view.group.act",
  fit: "view.group.fit",
  body: "view.group.body",
  est: "view.group.est",
};

// The names of the items of the server's table (view/items.py), which are
// words of the page.
const ITEM_KEYS = {
  dist: "view.item.dist",
  time: "view.item.time",
  count: "view.item.count",
  pace: "view.item.pace",
  hr: "view.item.hr",
  mx: "view.item.mx",
  cad: "view.item.cad",
  pow: "view.item.pow",
  load: "view.item.load",
  asc: "view.item.asc",
  vo: "view.item.vo",
  gct: "view.item.gct",
  gctp: "view.item.gctp",
  bal: "view.item.bal",
  vr: "view.item.vr",
  sl: "view.item.sl",
  rhr: "view.item.rhr",
  steps: "view.item.steps",
  stress: "view.item.stress",
  bbc: "view.item.bbc",
  bbd: "view.item.bbd",
  sleep: "view.item.sleep",
  deep: "view.item.deep",
  light: "view.item.light",
  rem: "view.item.rem",
  sscore: "view.item.sscore",
  hrv: "view.item.hrv",
  vo2: "view.item.vo2",
  p5k: "view.item.p5k",
  p10k: "view.item.p10k",
  phalf: "view.item.phalf",
  pfull: "view.item.pfull",
  tr: "view.item.tr",
  acute: "view.item.acute",
  chronic: "view.item.chronic",
  acwr: "view.item.acwr",
  endu: "view.item.endu",
  hill: "view.item.hill",
  sneed: "view.item.sneed",
};

// How the page writes each item: its unit on the page, the factor from the
// unit of the server's table, and the digits after the point. A clock writes
// minutes as hours and minutes ("hm"), and seconds as hours, minutes, and
// seconds ("hms") or as minutes and seconds per kilometre ("pace").
export const ITEM_FORMATS = {
  dist: { unit: "km", factor: 0.001, digits: 1 },
  time: { unit: "hm", factor: 1 / 60, digits: 0 },
  count: { unit: "count", factor: 1, digits: 0 },
  pace: { unit: "pace", factor: 1000, digits: 0 },
  hr: { unit: "bpm", factor: 1, digits: 0 },
  mx: { unit: "bpm", factor: 1, digits: 0 },
  // Garmin records the cadence of a run of one foot, strides a minute, as
  // the FIT profile's avg_running_cadence; the page writes steps a minute,
  // as the watch shows it (stage X10 of v2.3.0, the person's choice).
  cad: { unit: "spm", factor: 2, digits: 0 },
  pow: { unit: "raw", factor: 1, digits: 0 },
  load: { unit: "raw", factor: 1, digits: 0 },
  asc: { unit: "m", factor: 1, digits: 0 },
  vo: { unit: "cm", factor: 0.1, digits: 1 },
  gct: { unit: "ms", factor: 1, digits: 0 },
  gctp: { unit: "pct", factor: 1, digits: 1 },
  bal: { unit: "pct_fit", factor: 1, digits: 1 },
  vr: { unit: "pct", factor: 1, digits: 1 },
  sl: { unit: "m", factor: 0.001, digits: 2 },
  rhr: { unit: "bpm", factor: 1, digits: 1 },
  steps: { unit: "raw", factor: 1, digits: 0 },
  stress: { unit: "raw", factor: 1, digits: 0 },
  bbc: { unit: "raw", factor: 1, digits: 0 },
  bbd: { unit: "raw", factor: 1, digits: 0 },
  sleep: { unit: "hm", factor: 1, digits: 0 },
  deep: { unit: "min", factor: 1, digits: 0 },
  light: { unit: "min", factor: 1, digits: 0 },
  rem: { unit: "min", factor: 1, digits: 0 },
  sscore: { unit: "raw", factor: 1, digits: 0 },
  hrv: { unit: "raw", factor: 1, digits: 0 },
  vo2: { unit: "raw", factor: 1, digits: 1 },
  p5k: { unit: "hms", factor: 1, digits: 0 },
  p10k: { unit: "hms", factor: 1, digits: 0 },
  phalf: { unit: "hms", factor: 1, digits: 0 },
  pfull: { unit: "hms", factor: 1, digits: 0 },
  tr: { unit: "raw", factor: 1, digits: 0 },
  acute: { unit: "raw", factor: 1, digits: 0 },
  chronic: { unit: "raw", factor: 1, digits: 0 },
  acwr: { unit: "raw", factor: 1, digits: 2 },
  endu: { unit: "raw", factor: 1, digits: 0 },
  hill: { unit: "raw", factor: 1, digits: 0 },
  sneed: { unit: "hm", factor: 1, digits: 0 },
};

const UNIT_KEYS = {
  km: "view.unit.km",
  hm: "view.unit.hm",
  count: "view.unit.count",
  pace: "view.unit.pace",
  bpm: "view.unit.bpm",
  raw: "view.unit.raw",
  spm: "view.unit.spm",
  m: "view.unit.m",
  cm: "view.unit.cm",
  ms: "view.unit.ms",
  pct: "view.unit.pct",
  pct_fit: "view.unit.pct_fit",
  min: "view.unit.min",
  hms: "view.unit.hms",
};

// A value with its unit; the values as Garmin gives them and the clocks have
// none.
const VALUE_KEYS = {
  km: "view.value.km",
  count: "view.value.count",
  pace: "view.value.pace",
  bpm: "view.value.bpm",
  spm: "view.value.spm",
  m: "view.value.m",
  cm: "view.value.cm",
  ms: "view.value.ms",
  pct: "view.value.pct",
  pct_fit: "view.value.pct",
  min: "view.value.min",
};

// The clock of the scale of each unit of a clock, for steps such as 0:30.
const CLOCKS = { hm: "minute", hms: "second", pace: "second" };

const KIND_KEYS = {
  sum: "view.kind.sum",
  count: "view.kind.count",
  pace: "view.kind.pace",
  tw: "view.kind.tw",
  max: "view.kind.max",
};

const COUNT_KEYS = {
  activities: "view.count.activities",
  days: "view.count.days",
  records: "view.count.records",
};

const COUNT_HEAD_KEYS = {
  activities: "view.table.activities",
  days: "view.table.days",
  records: "view.table.records",
};

// The headings of the counts in a table of comparing years: in English one
// short word, so that six years or races fit (stage W3 of v2.2.1); the whole
// word stays for a screen reader, and a note under the table says what was
// counted.
const COMPARE_COUNT_HEAD_KEYS = {
  activities: "view.compare.count.activities",
  days: "view.compare.count.days",
  records: "view.compare.count.records",
};

const COMPARE_COUNT_NOTE_KEYS = {
  activities: "view.compare.count_note.activities",
  days: "view.compare.count_note.days",
  records: "view.compare.count_note.records",
};

// The activity types of Garmin that the page names in its words; any other
// is written as the output has it.
const TYPE_KEYS = {
  running: "view.type.running",
  treadmill_running: "view.type.treadmill_running",
  trail_running: "view.type.trail_running",
  track_running: "view.type.track_running",
  indoor_running: "view.type.indoor_running",
  virtual_run: "view.type.virtual_run",
  cycling: "view.type.cycling",
  road_biking: "view.type.road_biking",
  mountain_biking: "view.type.mountain_biking",
  indoor_cycling: "view.type.indoor_cycling",
  walking: "view.type.walking",
  hiking: "view.type.hiking",
  lap_swimming: "view.type.lap_swimming",
  open_water_swimming: "view.type.open_water_swimming",
  strength_training: "view.type.strength_training",
};

const SPORT_KEYS = {
  RUNNING: "view.sport.running",
  CYCLING: "view.sport.cycling",
};

// The two series of VO2max that the normalization writes (normalizers/
// vo2max.py): from the records of the activities, and from MaxMet.
const VO2_ACTIVITY = "activity_vo2max_daily";
const VO2_MAXMET = "performance_metrics_daily";
// The dashes of the lines of a panel by their sports, running solid; and a
// dash for any other sport.
const DASHES = { RUNNING: null, CYCLING: "6 4", "": "2 3" };
const OTHER_DASH = "8 3 2 3";
const PREDICTIONS = ["p5k", "p10k", "phalf", "pfull"];

function message(key, params = {}, keyParams = {}) {
  return { key, params, keyParams };
}

// A text of the output itself, such as the name of a folder.
export function plain(text) {
  return { text: String(text) };
}

// --- Numbers and dates ---------------------------------------------------

const numberFormats = new Map();
const dateFormats = new Map();

function numberFormat(language, digits) {
  const name = `${language} ${digits}`;
  if (!numberFormats.has(name)) {
    numberFormats.set(name, new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: digits }));
  }
  return numberFormats.get(name);
}

// A whole number as the language writes it, such as 1,234.
export function countText(value, language) {
  return numberFormat(language, 0).format(value);
}

function twoDigits(value) {
  return String(value).padStart(2, "0");
}

// Minutes as hours and minutes: 1:05; below 0 with its sign, -1:05 (Codex's
// review of the diff of M3: a time below 0 was written as a long one).
export function clockMinutes(minutes) {
  const whole = Math.round(minutes);
  if (whole < 0) {
    return `-${clockMinutes(-whole)}`;
  }
  const hours = Math.floor(whole / 60);
  return `${hours}:${twoDigits(whole - hours * 60)}`;
}

// Seconds as hours, minutes, and seconds, or minutes and seconds under an
// hour: 1:02:03, 21:05; below 0 with its sign, -1:00.
export function clockSeconds(seconds) {
  const whole = Math.round(seconds);
  if (whole < 0) {
    return `-${clockSeconds(-whole)}`;
  }
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole - hours * 3600) / 60);
  const rest = whole - hours * 3600 - minutes * 60;
  return hours > 0 ? `${hours}:${twoDigits(minutes)}:${twoDigits(rest)}` : `${minutes}:${twoDigits(rest)}`;
}

// The value of the server as the page shows it, in km, in minutes, and so on.
export function shown(key, value) {
  return Number.isFinite(value) ? value * ITEM_FORMATS[key].factor : value;
}

// The clock of the scale of an item, or null for numbers.
export function clockOf(key) {
  return CLOCKS[ITEM_FORMATS[key].unit] ?? null;
}

function shownText(key, value, language, digits = ITEM_FORMATS[key].digits) {
  const unit = ITEM_FORMATS[key].unit;
  if (unit === "hm") {
    return clockMinutes(value);
  }
  if (unit === "hms" || unit === "pace") {
    return clockSeconds(value);
  }
  return numberFormat(language, digits).format(value);
}

// A value of the server with its unit, as a message.
export function valueMessage(key, value, language) {
  const unit = ITEM_FORMATS[key].unit;
  const text = shownText(key, shown(key, value), language);
  return Object.hasOwn(VALUE_KEYS, unit) ? message(VALUE_KEYS[unit], { value: text }) : plain(text);
}

// A tick of the scale of a panel: a value as the page shows it, with as many
// digits as the step of the ticks needs and without its unit, which the
// heading of the panel names.
export function tickText(key, value, step, language) {
  const digits = step > 0 && step < 1 ? Math.min(3, Math.ceil(-Math.log10(step) - 1e-9)) : 0;
  return shownText(key, value, language, digits);
}

export function unitKey(key) {
  return UNIT_KEYS[ITEM_FORMATS[key].unit];
}

export function itemKey(key) {
  return ITEM_KEYS[key];
}

export function groupKey(group) {
  return GROUP_KEYS[group];
}

export function grainKey(grain) {
  return GRAIN_KEYS[grain];
}

function dateFormat(language, kind) {
  const name = `${language} ${kind}`;
  if (!dateFormats.has(name)) {
    const options = {
      day: { year: "numeric", month: "long", day: "numeric" },
      month: { year: "numeric", month: "long" },
      year: { year: "numeric" },
      tick_year: { year: "numeric" },
      tick_month_year: { year: "numeric", month: "short" },
      tick_month: { month: "short" },
      tick_day: { month: "numeric", day: "numeric" },
      month_name: { month: "long" },
      month_day: { month: "long", day: "numeric" },
      numeric_day: { year: "numeric", month: "numeric", day: "numeric" },
      list_day: { month: "numeric", day: "numeric" },
      weekday: { weekday: "short" },
    }[kind];
    dateFormats.set(name, new Intl.DateTimeFormat(language, { ...options, timeZone: "UTC" }));
  }
  return dateFormats.get(name);
}

// A day of the output at midnight UTC; a year below 100 is that year, which
// Date.UTC would read as 1900 and later (stage Q1: the summary writes the
// first days of the calendar).
function utcDate(iso) {
  const [year, month, day] = String(iso).split("-").map(Number);
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

// A day as the language writes it: 2026年10月26日, October 26, 2026.
export function dateText(iso, language) {
  return dateFormat(language, "day").format(utcDate(iso));
}

// The name of a period of the answer: a day, the week from its Monday, a
// month, or a year, marked when the period cuts it.
export function periodMessage(period, grain, language, { mark = true } = {}) {
  const date = utcDate(period.start);
  let name;
  if (grain === "week") {
    const monday = new Date(date.getTime() - ((date.getUTCDay() + 6) % 7) * 86400000);
    name = message("view.period.week", { date: dateFormat(language, "day").format(monday) });
  } else {
    name = plain(dateFormat(language, grain === "day" ? "day" : grain === "month" ? "month" : "year").format(date));
  }
  return mark && period.partial ? message("view.period.partial", {}, { period: name }) : name;
}

// The words of a tick of the time axis (view_chart.mjs timeTicks).
export function timeTickText(tick, language) {
  const date = new Date(tick.day * 86400000);
  if (tick.kind === "year") {
    return String(date.getUTCFullYear());
  }
  return dateFormat(language, `tick_${tick.kind}`).format(date);
}

// --- The items -------------------------------------------------------------

// The items of the server's table by their keys.
export function itemsByKey(items) {
  return new Map((Array.isArray(items) ? items : []).map((item) => [item.key, item]));
}

function isActivityItem(item) {
  return item.group === "act" || item.group === "fit";
}

function isTotal(item) {
  return item.kind === "sum" || item.kind === "count";
}

// Whether the bars of a total start at 0; a total is drawn from 0.
export function totalItem(item) {
  return isTotal(item);
}

function countKind(item) {
  return isActivityItem(item) ? "activities" : item.kind === "obs" ? "records" : "days";
}

// What the value of a period of an item is, for the label of its panel.
export function kindKey(item, grain) {
  if (Object.hasOwn(KIND_KEYS, item.kind)) {
    return KIND_KEYS[item.kind];
  }
  if (item.kind === "day") {
    return grain === "day" ? "view.kind.day" : item.per_day ? "view.kind.day_mean_per_day" : "view.kind.day_mean";
  }
  return grain === "day" ? "view.kind.obs_points" : "view.kind.obs_mean";
}

// The count beside a value: the activities, the days with a value, or the
// records of the period. A daily item has one day in a day, so it says none.
export function countMessage(item, count, grain, language) {
  const kind = countKind(item);
  if (kind === "days" && grain === "day") {
    return null;
  }
  return message(COUNT_KEYS[kind], { n: countText(count, language) });
}

export function countHeadKey(item) {
  return COUNT_HEAD_KEYS[countKind(item)];
}

// The note under a table of comparing years of what its counts are (stage W3
// of v2.2.1); none for a running total, which has no counts.
export function compareCountNoteKey(item, mode) {
  return mode === "cumulative" ? null : COMPARE_COUNT_NOTE_KEYS[countKind(item)];
}

// The items that the settings remember (stage G3b), known and once each, up to
// six; null when there are none.
export function rememberedItems(settings, items) {
  const known = itemsByKey(items);
  const names = Array.isArray(settings?.view_items) ? settings.view_items : null;
  if (names === null) {
    return null;
  }
  const kept = [...new Set(names.filter((name) => typeof name === "string" && known.has(name)))].slice(0, MAX_PANELS);
  return kept.length ? kept : null;
}

// The items that the settings remember, by the names that the page knows,
// before an output and its table of the items are open.
export function rememberedKeys(settings) {
  const names = Array.isArray(settings?.view_items) ? settings.view_items : [];
  return [...new Set(names.filter((name) => typeof name === "string" && Object.hasOwn(ITEM_KEYS, name)))].slice(0, MAX_PANELS);
}

// Whether the settings remember the items: then the page is in a later
// launch.
export function itemsRemembered(settings) {
  return rememberedKeys(settings).length > 0;
}

// What the page keeps of the settings after the other tab forgot them: no
// items, no shelf, no tips, no colors, no layouts, and no period, grouping,
// activity types, or timezone (stage K2 of v2.2.0), no marks (stage M1), and
// no two items plotted (stage O1) nor item of a distribution (stage P1), as the files have none now. The page keeps showing what it shows, but the
// marks, which are gone. From stage T1, no conditions on the activities either
// (Codex's review of the plan of T1); those shown stay shown.
export function settingsAfterForget(settings) {
  const kept = { ...(settings ?? {}) };
  for (const name of [
    "view_items",
    "view_shelf",
    "hints",
    "theme",
    "view_layouts",
    "view_layouts_hidden",
    "view_layout",
    "view_period",
    "view_grain",
    "view_types",
    "timezone",
    "view_compare_mode",
    "view_compare_month",
    "view_compare_by",
    "view_compare_weeks",
    "view_marks_shown",
    "view_plot",
    "view_spread",
    "view_conditions",
    "view_marks",
    "marks_notice",
  ]) {
    delete kept[name];
  }
  return { ...kept, present: false };
}

// The shelf as the settings remember it: open at first.
export function shelfOpen(settings) {
  return settings?.view_shelf !== "closed";
}

// Whether the tips show: as the person last switched them, on either page;
// otherwise on until the view page remembers its items, and off from then on
// (the mockup v2: the first time, and later).
export function viewHintsShown(settings) {
  return typeof settings?.hints === "boolean" ? settings.hints : !itemsRemembered(settings);
}

// The items of an output that the page opens: those shown now, those that
// the settings remember, or the first ones of the output.
export function itemsToOpen(current, remembered, first, items) {
  const known = itemsByKey(items);
  for (const list of [current, remembered, first]) {
    const kept = Array.isArray(list) ? [...new Set(list.filter((key) => known.has(key)))].slice(0, MAX_PANELS) : [];
    if (kept.length) {
      return kept;
    }
  }
  return [];
}

// The items with one more, or one fewer: up to six, in the order chosen.
export function toggledItems(items, key) {
  if (items.includes(key)) {
    return items.filter((item) => item !== key);
  }
  return items.length < MAX_PANELS ? [...items, key] : items;
}

// The items with one moved up (-1) or down (+1).
export function movedItems(items, key, direction) {
  const from = items.indexOf(key);
  const to = from + direction;
  if (from < 0 || to < 0 || to >= items.length) {
    return items;
  }
  const moved = [...items];
  [moved[from], moved[to]] = [moved[to], moved[from]];
  return moved;
}

// The rows of the item shelf: the groups, each with its items, those that a
// search finds, whether each is chosen and can be checked, and its months
// with a value. ``name`` gives the name of an item in the language shown.
export function shelfGroups(items, chosen, coverage, query, name, folded = {}) {
  const words = String(query ?? "").trim().toLowerCase();
  const full = chosen.length >= MAX_PANELS;
  return GROUPS.map((group) => {
    const members = items.filter((item) => item.group === group);
    const rows = members
      .filter((item) => words === "" || name(item.key).toLowerCase().includes(words))
      .map((item) => ({
        key: item.key,
        chosen: chosen.includes(item.key),
        disabled: !chosen.includes(item.key) && full,
        months: coverage?.[item.key]?.months ?? [],
      }));
    return {
      group,
      open: folded[group] !== true,
      chosen: members.filter((item) => chosen.includes(item.key)).length,
      rows,
    };
  });
}

// A month ("2026-10", or the month of a day) counted in months.
export function monthIndex(text) {
  return Number(String(text).slice(0, 4)) * 12 + Number(String(text).slice(5, 7)) - 1;
}

// The runs of months with a value, as [first, length] counted in months
// from ``firstMonth`` (monthIndex), for the bar of an item on the shelf.
export function coverageRuns(months, firstMonth) {
  const indexes = [...new Set(months.map((month) => monthIndex(month) - firstMonth))].sort((a, b) => a - b);
  const runs = [];
  for (const index of indexes) {
    const last = runs[runs.length - 1];
    if (last && last[0] + last[1] === index) {
      last[1] += 1;
    } else {
      runs.push([index, 1]);
    }
  }
  return runs;
}

// --- Activity types --------------------------------------------------------

// The name of an activity type: in the words of the page when it knows it,
// "no activity type" for none, and otherwise as the output has it.
export function typeMessage(name) {
  if (name === "") {
    return message("view.type.none");
  }
  return Object.hasOwn(TYPE_KEYS, name) ? message(TYPE_KEYS[name]) : plain(name);
}

// The types that the page counts at first: the running types, as the server
// counts them without a choice.
export function defaultTypes(types) {
  return (Array.isArray(types) ? types : []).filter((entry) => entry.running === true).map((entry) => entry.name);
}

// The types to send: null for the types that the server counts at first.
export function typesRequest(counted, types) {
  const first = defaultTypes(types);
  return counted.length === first.length && first.every((name) => counted.includes(name)) ? null : [...counted];
}

// The types with one more or one fewer; the last one stays.
export function toggledTypes(counted, name, types) {
  const order = (Array.isArray(types) ? types : []).map((entry) => entry.name);
  const next = counted.includes(name) ? counted.filter((other) => other !== name) : [...counted, name];
  if (!next.length) {
    return counted;
  }
  return order.filter((other) => next.includes(other));
}

// The words of the field of the types.
export function typesSummary(counted, types) {
  if (!Array.isArray(types) || !types.length) {
    return message("view.types.no_activities");
  }
  const first = defaultTypes(types);
  if (first.length && counted.length === first.length && first.every((name) => counted.includes(name))) {
    return message("view.types.running_all", { n: first.length });
  }
  return message("view.types.some", { n: counted.length });
}

// --- Periods ---------------------------------------------------------------

// The period to ask for: a choice of the bar, or a range of two days.
export function periodRequest(choice, range) {
  if (choice === "custom") {
    return range ? { from: range.from, to: range.to } : "all";
  }
  return PERIODS.includes(choice) ? choice : "all";
}

function addDays(iso, days) {
  return new Date(utcDate(iso).getTime() + days * 86400000).toISOString().slice(0, 10);
}

function daysBetween(first, last) {
  return Math.round((utcDate(last).getTime() - utcDate(first).getTime()) / 86400000);
}

// The period of the same length before (-1) or after (+1) the one shown,
// kept within the days of the output; null at its end.
export function shiftedRange(start, end, direction, firstDay, lastDay) {
  if (!start || !end || !firstDay || !lastDay) {
    return null;
  }
  const length = daysBetween(start, end);
  if ((direction < 0 && start <= firstDay) || (direction > 0 && end >= lastDay)) {
    return null;
  }
  let from = addDays(start, direction * (length + 1));
  let to = addDays(from, length);
  if (from < firstDay) {
    from = firstDay;
    to = addDays(from, length);
  }
  if (to > lastDay) {
    to = lastDay;
    from = addDays(to, -length);
    if (from < firstDay) {
      from = firstDay;
    }
  }
  return { from, to };
}

// What is wrong with a range that was typed: a day missing, outside the
// output, or a start after the end; null when it can be asked for.
export function rangeProblem(from, to, firstDay, lastDay) {
  const day = /^\d{4}-\d{2}-\d{2}$/;
  if (!day.test(String(from)) || !day.test(String(to))) {
    return "view.range.missing";
  }
  if (from > to) {
    return "view.range.order";
  }
  if ((lastDay && from > lastDay) || (firstDay && to < firstDay)) {
    return "view.range.outside";
  }
  return null;
}

// The range that a drag on the overview chose, from two days of the overview,
// in either order; null for a drag shorter than a week, which is a click.
export function draggedRange(firstDay, secondDay) {
  const from = Math.min(firstDay, secondDay);
  const to = Math.max(firstDay, secondDay);
  return to - from < 7 ? null : { from, to };
}

// Which edge of the frame of the overview a pointer at x is on: "from" or
// "to", the nearer one where it is within reach of both, and null where it is
// farther than reach from both (a new period).
export function overviewGrip(x, from, to, reach = 8) {
  const fromFar = Math.abs(x - from);
  const toFar = Math.abs(x - to);
  if (Math.min(fromFar, toFar) > reach) {
    return null;
  }
  return fromFar < toFar ? "from" : "to";
}

// The period that a drag on the overview shows as it moves, within the days
// of the overview: from the day where it started to the day of the pointer,
// or the period of the frame with the dragged edge moved as far as the
// pointer moved, so that a press that does not move keeps the period, never
// shorter than a week (as draggedRange).
export function brushedRange(drag, day, firstDay, lastDay) {
  const moved = day - drag.start;
  let range;
  if (drag.grip === "from") {
    range = { from: Math.min(drag.range.from + moved, drag.range.to - 7), to: drag.range.to };
  } else if (drag.grip === "to") {
    range = { from: drag.range.from, to: Math.max(drag.range.to + moved, drag.range.from + 7) };
  } else {
    range = { from: Math.min(drag.start, day), to: Math.max(drag.start, day) };
  }
  return { from: Math.max(firstDay, range.from), to: Math.min(lastDay, range.to) };
}

// The grouping that "Auto" takes for a period, as the server takes it.
export function autoGrainOf(start, end) {
  if (!start || !end) {
    return null;
  }
  const first = utcDate(start);
  const yearsLater = (years) => {
    const date = new Date(Date.UTC(first.getUTCFullYear() + years, first.getUTCMonth(), first.getUTCDate()));
    // 29 February, in a year without it.
    return date.getUTCMonth() === first.getUTCMonth() ? date : new Date(Date.UTC(first.getUTCFullYear() + years, first.getUTCMonth(), 28));
  };
  const last = utcDate(end);
  if (last >= yearsLater(3)) {
    return "month";
  }
  return last >= yearsLater(1) ? "week" : "day";
}

// --- A panel ---------------------------------------------------------------

// The second line and the readings of a panel with more than one line take
// the lowest, the highest, and the latest value over all its lines.
export function panelSummary(item, panel) {
  const summaries = (panel?.lines ?? []).map((line) => line.summary).filter(Boolean);
  const pick = (name, better) =>
    summaries.map((summary) => summary[name]).filter(Boolean).reduce((best, entry) => (best === null || better(entry, best) ? entry : best), null);
  const total = isTotal(item);
  return {
    total,
    withRecords: total ? (summaries[0]?.periods_with_records ?? 0) : null,
    withoutRecords: total ? (summaries[0]?.periods_without_records ?? 0) : 0,
    withValue: panel?.periods_with_value ?? 0,
    lowest: pick("lowest", (entry, best) => entry.value < best.value || (entry.value === best.value && entry.period < best.period)),
    highest: pick("highest", (entry, best) => entry.value > best.value || (entry.value === best.value && entry.period < best.period)),
    latest: pick("latest", (entry, best) => entry.period > best.period),
  };
}

// The second line of a panel: the periods with records or with a value,
// those of 0, and the lowest, the highest, and the latest value with their
// periods. The numbers are strong.
export function summaryMessages(item, panel, periods, grain, language, noneMet = false) {
  const summary = panelSummary(item, panel);
  const grains = GRAIN_COUNT_KEYS[grain];
  const parts = [];
  const zero =
    summary.total && summary.withoutRecords > 0
      ? { ...message("view.summary.without_records", { n: countText(summary.withoutRecords, language) }, { grain: grains }), strong: ["n"] }
      : null;
  if ((summary.total ? summary.withRecords : summary.withValue) === 0) {
    // No activity in the period meets the conditions (stage T1 of v2.2.0):
    // apart from activities without a value of the item (Codex's review of
    // the plan of T1).
    const none = message(noneMet ? "view.conditions.none_met" : "view.summary.none");
    return zero === null ? [none] : [none, zero];
  }
  parts.push({
    ...message(
      summary.total ? "view.summary.with_records" : "view.summary.with_value",
      { n: countText(summary.total ? summary.withRecords : summary.withValue, language) },
      { grain: grains },
    ),
    strong: ["n"],
  });
  if (zero !== null) {
    parts.push(zero);
  }
  for (const [name, key] of [
    ["lowest", "view.summary.lowest"],
    ["highest", "view.summary.highest"],
    ["latest", "view.summary.latest"],
  ]) {
    const entry = summary[name];
    if (entry !== null && periods[entry.period] !== undefined) {
      parts.push({
        ...message(key, {}, { value: valueMessage(item.key, entry.value, language), period: periodMessage(periods[entry.period], grain, language) }),
        strong: ["value"],
      });
    }
  }
  return parts;
}

function seriesOf(line) {
  const series = line?.series;
  return series !== null && typeof series === "object" ? series : null;
}

// The sources and the sports of the lines of a panel, in the order of their
// first days, which is the order of the lines; the sports start with running.
function seriesParts(panel) {
  const lines = panel?.lines ?? [];
  const sources = [];
  const sports = [];
  for (const line of lines) {
    const series = seriesOf(line);
    if (series === null) {
      continue;
    }
    const source = String(series.vo2max_source_series ?? "");
    const sport = String(series.sport ?? "");
    if (!sources.includes(source)) {
      sources.push(source);
    }
    if (!sports.includes(sport)) {
      sports.push(sport);
    }
  }
  sports.sort((a, b) => (a === "RUNNING" ? -1 : b === "RUNNING" ? 1 : 0));
  return { sources, sports };
}

// The color (1 or 2) and the dash of each line of a panel: the series of
// VO2 Max by color, that of the activities in violet and that of MaxMet in
// orange, and the sports by dash, running solid (the rules of the charts of
// stage G3b). Both follow the series and the sport by their names, never
// their order, so that a period with one series does not paint it again.
export function lineStyles(panel) {
  const { sources } = seriesParts(panel);
  const others = sources.filter((source) => source !== VO2_ACTIVITY && source !== VO2_MAXMET);
  return (panel?.lines ?? []).map((line) => {
    const series = seriesOf(line);
    if (series === null) {
      return { color: 1, dash: null };
    }
    const source = String(series.vo2max_source_series ?? "");
    const sport = String(series.sport ?? "");
    const color = source === VO2_MAXMET || (source !== VO2_ACTIVITY && others.indexOf(source) > 0) ? 2 : 1;
    return { color, dash: Object.hasOwn(DASHES, sport) ? DASHES[sport] : OTHER_DASH };
  });
}

function sportMessage(sport) {
  if (sport === "") {
    return message("view.sport.none");
  }
  return Object.hasOwn(SPORT_KEYS, sport) ? message(SPORT_KEYS[sport]) : plain(sport);
}

// The names of the lines of a panel with more than one, for its legend and
// its table: a series of VO2max by the days that it covers, "until" the last
// day of the first and "from" the first day of a later one, and the sport
// where there are two or more. Null for a panel of one line.
export function lineNames(panel, language) {
  const lines = panel?.lines ?? [];
  if (lines.length < 2) {
    return lines.map(() => null);
  }
  const { sources, sports } = seriesParts(panel);
  const bounds = new Map();
  for (const line of lines) {
    const series = seriesOf(line);
    if (series === null) {
      continue;
    }
    const source = String(series.vo2max_source_series ?? "");
    const known = bounds.get(source) ?? { first: null, last: null };
    if (typeof line.first_day === "string" && (known.first === null || line.first_day < known.first)) {
      known.first = line.first_day;
    }
    if (typeof line.last_day === "string" && (known.last === null || line.last_day > known.last)) {
      known.last = line.last_day;
    }
    bounds.set(source, known);
  }
  return lines.map((line) => {
    const series = seriesOf(line);
    if (series === null) {
      return null;
    }
    const source = String(series.vo2max_source_series ?? "");
    const range = bounds.get(source);
    let name = null;
    if (sources.length > 1) {
      name =
        sources.indexOf(source) === 0
          ? message("view.line.until", { date: range.last ? dateText(range.last, language) : "" })
          : message("view.line.from", { date: range.first ? dateText(range.first, language) : "" });
    }
    if (sports.length > 1) {
      const sport = sportMessage(String(series.sport ?? ""));
      name = name === null ? sport : message("view.line.series_sport", {}, { series: name, sport });
    }
    return name ?? plain(source);
  });
}

// The grounds of a period of a panel (stage X6 of v2.3.0): what the period
// left out of its value and why, as the server counted it (per_period of its
// lines, and per_period_other of the lines of a series not drawn), or where a
// period without a value is. Only what the output holds is said. The second
// line of the reading shows the number left out first and then the reasons in
// short ("lead" and "reasons"), so that a line cut at its end keeps the
// number; "full" says the whole in the words of the notes of the panel, for
// its title and for what is spoken.
export const GROUND_REASONS = Object.freeze({
  activities: Object.freeze(["no_value", "zero_value", "disagree", "no_duration", "duration_disagree"]),
  days: Object.freeze(["no_value", "disagree", "sleep_review", "sleep_other"]),
  records: Object.freeze(["no_value", "disagree"]),
});
const GROUND_NAMES = new Set(Object.values(GROUND_REASONS).flat());

// The keys of the words of the grounds, written out whole, so that the test of
// the keys that the pages use finds them: the number left out first, by what
// the panel counts (or by the rows of the list), and the reasons in short and
// in the words of the notes of each kind of panel.
const GROUND_LEADS = Object.freeze({
  activities: "view.grounds.lead_activities",
  days: "view.grounds.lead_days",
  records: "view.grounds.lead_records",
  list: "view.grounds.lead_list",
});
// The whole in a sentence: in Japanese, the reasons of the days and of the
// records end with their number, and a space comes before the words after it.
const GROUND_FULL = Object.freeze({
  activities: "view.grounds.full",
  days: "view.grounds.full_number",
  records: "view.grounds.full_number",
});
const GROUND_WORDS = Object.freeze({
  short: Object.freeze({
    no_value: "view.grounds.short.no_value",
    no_value_fit: "view.grounds.short.no_value_fit",
    zero_value: "view.grounds.short.zero_value",
    disagree: "view.grounds.short.disagree",
    no_duration: "view.grounds.short.no_duration",
    duration_disagree: "view.grounds.short.duration_disagree",
    sleep_review: "view.grounds.short.sleep_review",
    sleep_other: "view.grounds.short.sleep_other",
  }),
  activities: Object.freeze({
    no_value: "view.grounds.long.activities.no_value",
    no_value_fit: "view.grounds.long.activities.no_value_fit",
    zero_value: "view.grounds.long.activities.zero_value",
    disagree: "view.grounds.long.activities.disagree",
    no_duration: "view.grounds.long.activities.no_duration",
    duration_disagree: "view.grounds.long.activities.duration_disagree",
  }),
  days: Object.freeze({
    no_value: "view.grounds.long.days.no_value",
    disagree: "view.grounds.long.days.disagree",
    sleep_review: "view.grounds.long.days.sleep_review",
    sleep_other: "view.grounds.long.days.sleep_other",
  }),
  records: Object.freeze({
    no_value: "view.grounds.long.records.no_value",
    disagree: "view.grounds.long.records.disagree",
  }),
});

export function groundsKind(item) {
  return isActivityItem(item) ? "activities" : item.kind === "obs" ? "records" : "days";
}

// Each count of the grounds of a panel that the server sent, as [reason,
// index of the period, count]: of its lines, and of the lines of a series not
// drawn; only a reason that a panel tells and a whole count above 0.
function* groundPairs(panel) {
  for (const source of [...(panel?.lines ?? []).map((line) => line?.per_period), panel?.per_period_other]) {
    for (const [name, pairs] of Object.entries(source ?? {})) {
      if (!GROUND_NAMES.has(name) || !Array.isArray(pairs)) {
        continue;
      }
      for (const pair of pairs) {
        if (Array.isArray(pair) && Number.isInteger(pair[0]) && Number.isInteger(pair[1]) && pair[1] > 0) {
          yield [name, pair[0], pair[1]];
        }
      }
    }
  }
}

// The counts of the grounds of one period, by reason.
export function groundsAt(panel, index) {
  const found = {};
  for (const [name, at, count] of groundPairs(panel)) {
    if (at === index) {
      found[name] = (found[name] ?? 0) + count;
    }
  }
  return found;
}

// The counts of the grounds of all the periods of a panel, by reason.
export function groundsTotal(panel) {
  const found = {};
  for (const [name, , count] of groundPairs(panel)) {
    found[name] = (found[name] ?? 0) + count;
  }
  return found;
}

// The key of the word of a reason, in short ("short") or in the words of the
// notes of a kind of panel; an item of a FIT file has no value where its
// activity has no FIT file linked or the file has no such value. None for a
// reason that the form does not tell.
export function groundsWordKey(item, name, form) {
  const words = Object.hasOwn(GROUND_WORDS, form) ? GROUND_WORDS[form] : {};
  const word = name === "no_value" && item?.from_fit && Object.hasOwn(words, "no_value_fit") ? "no_value_fit" : name;
  return Object.hasOwn(words, word) ? words[word] : null;
}

function groundsReasons(item, kind, found, language, form) {
  const names = GROUND_REASONS[kind].filter((name) => (found[name] ?? 0) > 0);
  if (names.length === 0) {
    return null;
  }
  const n = (name) => countText(found[name], language);
  const parts =
    form === "short"
      ? names.length === 1
        ? [message(groundsWordKey(item, names[0], "short"))]
        : names.map((name) => message("view.grounds.short_count", { n: n(name) }, { name: groundsWordKey(item, name, "short") }))
      : names.map((name) => message(groundsWordKey(item, name, kind), { n: n(name) }));
  return parts.reduce((a, b) => message(form === "short" ? "view.grounds.join" : "view.grounds.join_long", {}, { a, b }));
}

function groundsLeft(kind, found, lead, item, language) {
  const left = GROUND_REASONS[kind].reduce((sum, name) => sum + (found[name] ?? 0), 0);
  if (left === 0) {
    return null;
  }
  return {
    lead: message(lead, { n: countText(left, language) }),
    reasons: groundsReasons(item, kind, found, language, "short"),
    full: message(GROUND_FULL[kind], {}, { reasons: groundsReasons(item, kind, found, language, "long") }),
  };
}

// The number left out of each period of a panel, as its grounds say it first
// (periodGrounds), or null where the period left nothing out: in one pass over
// the counts, for the page to measure (stage X12d4 of v2.3.0).
export function groundsLeads(item, panel, periods, language) {
  const kind = groundsKind(item);
  const left = periods.map(() => 0);
  for (const [name, at, count] of groundPairs(panel)) {
    if (GROUND_REASONS[kind].includes(name) && at >= 0 && at < left.length) {
      left[at] += count;
    }
  }
  return left.map((sum) => (sum > 0 ? message(GROUND_LEADS[kind], { n: countText(sum, language) }) : null));
}

export function periodGrounds(item, panel, periods, index, grain, language) {
  const period = periods[index];
  if (period === undefined || !panel) {
    return null;
  }
  const kind = groundsKind(item);
  const found = groundsAt(panel, index);
  const left = groundsLeft(kind, found, GROUND_LEADS[kind], item, language);
  if (left !== null) {
    return left;
  }
  if ((panel.lines ?? []).some((line) => (line.counts?.[index] ?? 0) > 0)) {
    return null;
  }
  // Nothing counted and nothing left out: the period has no row of the item.
  // For an item of the activities, a period outside the first and the last
  // activity counted (of the types and the conditions chosen) says so.
  const grains = { grain: GRAIN_WORD_KEYS[grain] };
  let sentence = message("view.grounds.no_rows", {}, grains);
  if (kind === "activities") {
    const span = panel.lines?.[0]?.counted_days;
    const outside = !Array.isArray(span) || period.end < span[0] || period.start > span[1];
    sentence = message(outside ? "view.grounds.outside" : "view.grounds.none", {}, grains);
  }
  return { lead: null, reasons: sentence, full: sentence };
}

// The grounds under the list of a period: what the panel left out of the
// period, as the server counted it for the list (its words count rows).
export function listGrounds(item, grounds, language) {
  return groundsLeft("activities", grounds ?? {}, GROUND_LEADS.list, item, language);
}

// What the panel says at its top right for one period: the period, and for
// each line its value and its count, or that it has no value; and the grounds
// of the period (stage X6 of v2.3.0).
export function readout(item, panel, periods, index, grain, language) {
  const line = readingLine(item, panel, periods, index, grain, language);
  return line === null ? null : { ...line, grounds: periodGrounds(item, panel, periods, index, grain, language) };
}

// The first line of a reading: the period, and each value with its line and
// its count. The page measures it for every period shown when it builds the
// panels (stage X12d4 of v2.3.0), without the grounds, which look through the
// counts of all the periods for each.
export function readingLine(item, panel, periods, index, grain, language) {
  const period = periods[index];
  if (period === undefined) {
    return null;
  }
  const values = (panel?.lines ?? []).flatMap((line, number) => {
    const value = line.values?.[index];
    if (!Number.isFinite(value)) {
      return [];
    }
    return [{ line: number, value: valueMessage(item.key, value, language), count: countMessage(item, line.counts?.[index] ?? 0, grain, language) }];
  });
  return { period: periodMessage(period, grain, language), values };
}

// The notes of a panel ("About this panel"): what is left out of its numbers
// and why, and what its values are, as the server counted them. A note may
// open a part of the help.
export function panelNotes(item, panel, periods, grain, language) {
  const left = panel?.left_out ?? {};
  const count = (name) => (Number.isInteger(left[name]) ? left[name] : 0);
  const n = (value) => countText(value, language);
  const notes = [];
  const summary = panelSummary(item, panel);
  if (summary.total && summary.withoutRecords > 0) {
    notes.push({ ...message("view.note.zero", { n: n(summary.withoutRecords) }, { grain: GRAIN_COUNT_KEYS[grain] }), help: "zero" });
  }
  // Stage X6 of v2.3.0: the parts of the grounds that left_out counts
  // together (a pace of a distance or a time of 0 or less with those without
  // a value,
  // an average whose time was emptied as the values disagreed with those
  // without a time) are told apart by the grounds of the periods summed; and
  // the days and the records without a value, which no note said before.
  const grounds = groundsTotal(panel);
  if (isActivityItem(item)) {
    if (count("disagree") > 0) {
      notes.push(message(countKey("view.note.activity_disagree", count("disagree")), { n: n(count("disagree")) }));
    }
    const zero = grounds.zero_value ?? 0;
    const missing = count("no_value") - zero;
    if (missing > 0) {
      notes.push(message(countKey(item.from_fit ? "view.note.fit_missing" : "view.note.activity_missing", missing), { n: n(missing) }));
    }
    if (zero > 0) {
      notes.push(message(countKey("view.note.zero_value", zero), { n: n(zero) }));
    }
    const times = grounds.duration_disagree ?? 0;
    const without = count("no_duration") - times;
    if (without > 0) {
      notes.push(message(countKey("view.note.no_duration", without), { n: n(without) }));
    }
    if (times > 0) {
      notes.push(message(countKey("view.note.duration_disagree", times), { n: n(times) }));
    }
  } else {
    if (count("disagree") > 0) {
      notes.push(message(countKey(item.kind === "obs" ? "view.note.record_disagree" : "view.note.day_disagree", count("disagree")), { n: n(count("disagree")) }));
    }
    if (count("no_value") > 0) {
      notes.push(message(countKey(item.kind === "obs" ? "view.note.record_missing" : "view.note.day_missing", count("no_value")), { n: n(count("no_value")) }));
    }
  }
  if (item.kind === "tw" || item.kind === "pace") {
    notes.push({ ...message("view.note.calculated"), help: "calculated" });
  }
  if (item.kind === "pace" || PREDICTIONS.includes(item.key)) {
    notes.push(message("view.note.faster_lower"));
  }
  if (item.sleep) {
    const review = count("sleep_review_days");
    const other = count("sleep_other_days");
    if (review + other > 0) {
      notes.push(message("view.note.sleep_unused", { n: n(review + other), review: n(review), other: n(other) }));
    }
  }
  if (item.key === "hrv") {
    notes.push(message("view.note.hrv_reference"));
  }
  if (item.kind === "obs" && count("days_with_several_records") > 0) {
    notes.push({
      ...message(countKey(grain === "day" ? "view.note.several_points" : "view.note.several_mean", count("days_with_several_records")), { n: n(count("days_with_several_records")) }),
      help: "records",
    });
  }
  if (item.key === "vo2") {
    const { sources } = seriesParts(panel);
    if (sources.includes(VO2_ACTIVITY) && sources.includes(VO2_MAXMET)) {
      const lines = panel.lines.filter((line) => seriesOf(line) !== null);
      const of = (source) => lines.filter((line) => seriesOf(line).vo2max_source_series === source);
      const until = of(VO2_ACTIVITY).map((line) => line.last_day).filter(Boolean).sort().pop();
      const from = of(VO2_MAXMET).map((line) => line.first_day).filter(Boolean).sort()[0];
      if (until && from) {
        notes.push(message("view.note.vo2_series", { until: dateText(until, language), from: dateText(from, language) }));
      }
    }
  }
  if (PREDICTIONS.includes(item.key)) {
    notes.push(message("view.note.prediction"));
  }
  if (periods.some((period) => period.partial)) {
    notes.push(message("view.note.partial"));
  }
  if (count("after_today") > 0) {
    notes.push(message(countKey("view.note.after_today", count("after_today")), { n: n(count("after_today")) }));
  }
  if (count("no_date") > 0) {
    notes.push(message(countKey("view.note.no_date", count("no_date")), { n: n(count("no_date")) }));
  }
  return notes;
}

// The table of a panel: a row for every period, newest first, with the value
// and the count of each line; a period without a value says so.
export function tableRows(item, panel, periods, grain, language) {
  const lines = panel?.lines ?? [];
  const rows = [];
  for (let index = periods.length - 1; index >= 0; index -= 1) {
    rows.push({
      period: periodMessage(periods[index], grain, language),
      cells: lines.map((line) => {
        const value = line.values?.[index];
        return {
          value: Number.isFinite(value) ? valueMessage(item.key, value, language) : null,
          count: countText(line.counts?.[index] ?? 0, language),
        };
      }),
    });
  }
  return rows;
}

// The heads of the columns of a table: the period, then for each line its
// value and its count.
export function tableHeads(item, panel, grain, language) {
  const names = lineNames(panel, language);
  const heads = [message("view.table.period", {}, { grain: GRAIN_KEYS[grain] })];
  names.forEach((name) => {
    heads.push(name === null ? message("view.table.value") : message("view.table.value_of", {}, { series: name }));
    heads.push(message(countHeadKey(item)));
  });
  return heads;
}

// --- The page --------------------------------------------------------------

// Whether two answers are of one reading of the output, as the numbers of
// their readings say (stage U1 of v2.2.0): an answer without one, or with
// one that is not a whole number, is of no reading known, and so of another.
export function sameReading(first, second) {
  return Number.isInteger(first?.read) && first.read === second?.read;
}

// The facts of a reading of an output that an answer of the numbers gives
// (stage W1 of v2.2.1), in the form of the server: the first and last days
// (ISO days or null), the activity types (a name, a count, and whether it is
// of running), and whether the output is partial.
export function outputFactsOk(facts) {
  const day = (value) => value === null || (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value));
  return (
    facts !== null &&
    typeof facts === "object" &&
    day(facts.first_day) &&
    day(facts.last_day) &&
    typeof facts.partial === "boolean" &&
    Array.isArray(facts.types) &&
    facts.types.every((entry) => typeof entry?.name === "string" && Number.isInteger(entry.count) && typeof entry.running === "boolean")
  );
}

// Whether the facts of the output that the page opened are those of a
// reading: the same days, the same activity types in the same order with the
// same counts, and the same partial output.
export function sameFacts(view, facts) {
  const types = (entries) => JSON.stringify((Array.isArray(entries) ? entries : []).map((entry) => [entry?.name, entry?.count, entry?.running]));
  return (
    view?.first_day === facts.first_day &&
    view?.last_day === facts.last_day &&
    view?.partial === facts.partial &&
    types(view?.types) === types(facts.types)
  );
}

// What an answer of the numbers tells of the reading of the output shown
// (stage W1 of v2.2.1), from the ticket that asked for it and the number of
// the reading that the facts shown are of: "other" for an answer of another
// output, of no newer reading, or without facts of their form; "same" for a
// newer reading of the same facts; "changed" for a newer reading of other
// facts, on which the page opens the output again; and "foreign" for an answer
// that another ticket asked for, which is never used (Codex's review of the
// diff of W1).
export function readingOf(view, known, asked, answer) {
  if (view === null || typeof view !== "object") {
    return "other";
  }
  if (asked !== view.view) {
    return "foreign";
  }
  if (!Number.isInteger(answer?.read) || !Number.isInteger(known) || answer.read <= known || !outputFactsOk(answer.output)) {
    return "other";
  }
  return sameFacts(view, answer.output) ? "same" : "changed";
}

// The answer of a generation of answers of the newest reading (stage W1 of
// v2.2.1), as a comparison of years asks for many at once; null where none
// has the number of a reading.
export function newestAnswer(answers) {
  let newest = null;
  for (const answer of answers) {
    if (Number.isInteger(answer?.read) && (newest === null || answer.read > newest.read)) {
      newest = answer;
    }
  }
  return newest;
}

// What the page does with an answer of the numbers (stage W1 of v2.2.1), by
// what readingOf tells and whether an output is being opened: "use" it;
// "newer", use it and move the reading known on; "reopen", open the output
// again by itself and leave the answer; or "drop" it, as an output being
// opened, whichever, answers it.
export function readingStep(reading, opening) {
  if (reading === "foreign") {
    return "drop";
  }
  if (reading === "changed") {
    return opening ? "drop" : "reopen";
  }
  return reading === "same" ? "newer" : "use";
}

// What a request of the output shown that was refused for its form does
// (stage W1 of v2.2.1), as for an activity type that the output read again no
// longer has: "reopen" the output by itself, once until a newer reading than
// the one that it opened is seen; "wait", where an output is being opened,
// which answers it; or "stop", the stop of the request.
export function refusalStep({ asked, view, opening, reopenedAt, known }) {
  if (view === null || typeof view !== "object" || asked !== view.view) {
    return "stop";
  }
  if (opening) {
    return "wait";
  }
  if (reopenedAt !== null && !(Number.isInteger(known) && Number.isInteger(reopenedAt) && known > reopenedAt)) {
    return "stop";
  }
  return "reopen";
}

// What the page offers before an output is open: the latest output, which is
// the output of this launch's run or else the newest earlier one, with the
// items remembered; or the first steps.
export function startChoice({ runOutput, earlier, remembered }) {
  const latest = runOutput ?? earlier?.[0] ?? null;
  if (latest === null) {
    return { kind: "first", latest: null };
  }
  return { kind: remembered ? "remembered" : "latest", latest };
}

// The line of what to do next at the top: its kind (the color of its bar),
// its label, and its words.
export function viewBar(state) {
  if (state.stopped) {
    return { kind: "none", label: message("view.bar.stopped"), text: message("next_line.stopped") };
  }
  if (state.view !== null && state.view !== undefined) {
    return {
      kind: "done",
      label: message("view.bar.viewing"),
      text: message("view.bar.viewing_text", { version: state.view.version }, { name: plain(state.view.name) }),
    };
  }
  if (state.opening !== null && state.opening !== undefined) {
    return { kind: "current", label: message("view.bar.opening"), text: plain(state.opening) };
  }
  if (state.stop !== null && state.stop !== undefined) {
    const other = state.stop.code === "OUTPUT_OTHER_VERSION" || state.stop.code === "SERIES_OUTPUT_OTHER_VERSION";
    return { kind: "error", label: message("view.bar.cannot"), text: message(other ? "view.bar.other_version" : "view.bar.not_opened") };
  }
  return {
    kind: "current",
    label: message("view.bar.next"),
    text: message(state.choice?.kind === "first" ? "view.bar.choose_first" : "view.bar.choose_latest"),
  };
}

// The view page writes three stops in words of its own, which say what it
// reads (the plan of stage G3b); the others are those of the normalization
// page.
const VIEW_STOP_KEYS = {
  OUTPUT_NOT_AVAILABLE: ["view.stop.not_available", "stop_next.output_where"],
  OUTPUT_CHANGED: ["view.stop.changed", "view.stop_next.changed"],
  HANDOFF_INVALID: ["view.stop.handoff_invalid", "stop_next.handoff_invalid"],
};

// The box of a stop: its heading, its lines, the code to quote, and whether
// it offers to normalize again. An output of another version, of 2.0 or of
// 1.3, says the same; only its code differs.
export function stopBox(code, detail, current) {
  const version = typeof detail?.version === "string" && detail.version !== "" ? detail.version : null;
  const codeLine =
    typeof code === "string" && code !== ""
      ? version === null
        ? message("view.stop.code", { code })
        : message("view.stop.code_version", { code, version })
      : null;
  if (code === "OUTPUT_OTHER_VERSION" || code === "SERIES_OUTPUT_OTHER_VERSION") {
    return {
      heading: message("view.stop.other_version_heading"),
      lines: [
        version === null
          ? message("view.stop.other_version_why_unknown", { current: current ?? "" })
          : message("view.stop.other_version_why", { version, current: current ?? "" }),
        // The button of the normalization page that normalizes the
        // Snapshots again, in its own words.
        message("view.stop.other_version_next", {}, { button: "rerun.button" }),
      ],
      code: codeLine,
      normalize: true,
    };
  }
  if (Object.hasOwn(VIEW_STOP_KEYS, code)) {
    const [what, next] = VIEW_STOP_KEYS[code];
    return {
      heading: message("view.stop.heading"),
      lines: [message(what), message("next.label", {}, { step: next })],
      code: codeLine,
      normalize: false,
    };
  }
  // The words of the normalization page, without its code line, which the
  // box writes itself.
  const lines = errorMessages(code, null).filter((line) => line.key !== "error.code");
  return { heading: message("view.stop.heading"), lines, code: codeLine, normalize: false };
}

// The names of items as a list of the language: 距離、安静時心拍、VO2 Max.
export function itemListMessage(keys, name, language) {
  const names = keys.map((key) => name(key));
  const list = new Intl.ListFormat(language, { style: "long", type: "conjunction" });
  return plain(list.format(names));
}

// --- Layouts (stage K2 of v2.2.0) -------------------------------------------

// Whether the items shown are other than those of a layout: other items, or
// the same ones in another order.
export function layoutChanged(layoutItems, items) {
  const first = Array.isArray(layoutItems) ? layoutItems : [];
  const second = Array.isArray(items) ? items : [];
  return first.length !== second.length || first.some((key, index) => key !== second[index]);
}

// The layout in use that the page keeps as the settings change under it
// (stage U2 of v2.2.0, after Codex's review of its diff): one that the
// layouts still offer, a built-in one that is not hidden or one of the
// person's; else none. The page keeps what it shows, also a layout chosen
// while it read the settings.
export function layoutKept(current, builtIns, mine, hidden) {
  if (typeof current !== "string") {
    return null;
  }
  const hiddenIds = new Set(Array.isArray(hidden) ? hidden : []);
  const offered = [
    ...(Array.isArray(builtIns) ? builtIns : []).filter((layout) => !hiddenIds.has(layout?.id)),
    ...(Array.isArray(mine) ? mine : []),
  ];
  return offered.some((layout) => layout?.id === current) ? current : null;
}

// The cards of the layouts above the item shelf: the built-in layouts that
// are not hidden, in their order, then the person's in the order that they
// keep. Each says whether it is the one used last, whether the items shown
// are other than its own since, and how many of its items have a value in
// the output (from the bars of the item shelf), when not all of them do.
export function layoutCards({ builtIns, mine, hidden, current, items, coverage }) {
  const hiddenIds = new Set(Array.isArray(hidden) ? hidden : []);
  const valued = (keys) => (coverage ? keys.filter((key) => (coverage[key]?.months ?? []).length > 0).length : null);
  const card = (layout, builtIn) => {
    const keys = Array.isArray(layout.items) ? [...layout.items] : [];
    const isCurrent = layout.id === current;
    const count = valued(keys);
    return {
      id: layout.id,
      builtIn,
      nameKey: builtIn ? LAYOUT_NAME_KEYS[layout.id] : null,
      name: builtIn ? null : String(layout.name ?? ""),
      items: keys,
      current: isCurrent,
      changed: isCurrent && layoutChanged(keys, items),
      valued: count !== null && count < keys.length ? count : null,
      total: keys.length,
    };
  };
  const cards = [];
  for (const layout of Array.isArray(builtIns) ? builtIns : []) {
    if (Object.hasOwn(LAYOUT_NAME_KEYS, layout?.id) && !hiddenIds.has(layout.id)) {
      cards.push(card(layout, true));
    }
  }
  for (const layout of Array.isArray(mine) ? mine : []) {
    if (typeof layout?.id === "string") {
      cards.push(card(layout, false));
    }
  }
  return cards;
}

// The words under the name of a card: "(changed)" and the items with a value.
export function layoutNotes(card) {
  const notes = [];
  if (card.changed) {
    notes.push(message("view.layouts.changed"));
  }
  if (card.valued !== null) {
    notes.push(message("view.layouts.valued", { n: card.valued, m: card.total }));
  }
  return notes;
}

// The place of a layout dragged among the others: after each of them whose
// middle is above the pointer, so that the place does not jump back and forth
// at a border.
export function dropPlace(middles, y) {
  return middles.filter((middle) => middle < y).length;
}

// The period that a remembered one asks of an output that opens: a period of
// the last years as it is; a range of days as it is when it meets the days
// of the output (the server cuts it to them, as it does now), and all the
// output when it does not; otherwise none.
export function periodToOpen(period, firstDay, lastDay) {
  if (typeof period === "string") {
    return PERIODS.includes(period) && period !== "custom" ? { choice: period, range: null } : null;
  }
  const from = period?.from;
  const to = period?.to;
  const day = /^\d{4}-\d{2}-\d{2}$/;
  if (typeof from !== "string" || typeof to !== "string" || !day.test(from) || !day.test(to) || from > to) {
    return null;
  }
  if (firstDay && lastDay && (to < firstDay || from > lastDay)) {
    return { choice: "all", range: null };
  }
  return { choice: "custom", range: { from, to } };
}

// The activity types that a remembered choice counts in an output that
// opens: those of the output, in the order of the output; no types ([]) as
// it is; and null (the types counted at first) when none of the names is
// there or nothing is remembered.
export function typesToOpen(remembered, types) {
  if (!Array.isArray(remembered)) {
    return null;
  }
  if (!remembered.length) {
    return [];
  }
  const names = (Array.isArray(types) ? types : []).map((entry) => entry.name);
  const kept = names.filter((name) => remembered.includes(name));
  return kept.length ? kept : null;
}

// The grouping that a remembered one gives: one of the grain choices, or auto.
export function grainToOpen(grain) {
  return GRAINS.includes(grain) ? grain : "auto";
}

// A sender that waits for the person to stop changing: the last value is
// sent once, after the wait without another change; a flush sends what
// waits at once (when the app quits) and tells when it is sent, and a take
// gives what waits without sending it (when the page hides, to send it in a
// request that outlives the page); a peek gives what waits and leaves it
// (stage U2 of v2.2.0). The timer functions are given, so that the tests
// move the time.
export function laterSender(send, wait, { setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  let pending = null;
  let timer = null;
  const fire = () => {
    timer = null;
    const value = pending;
    pending = null;
    return value === null ? Promise.resolve() : Promise.resolve(send(value));
  };
  return {
    push(value) {
      pending = value;
      if (timer !== null) {
        clearTimer(timer);
      }
      timer = setTimer(fire, wait);
    },
    flush() {
      if (timer !== null) {
        clearTimer(timer);
        timer = null;
      }
      return fire();
    },
    take() {
      if (timer !== null) {
        clearTimer(timer);
        timer = null;
      }
      const value = pending;
      pending = null;
      return value;
    },
    peek() {
      return pending;
    },
  };
}

// --- Comparing one item by year (stage L1 of v2.2.0) ----------------------

// The ways to compare: the years in rows, laid over one another, or added up
// from the first day of the year (or of the month); from stage N1, also as a
// calendar of the days of each year.
export const COMPARE_MODES = ["rows", "overlay", "cumulative", "calendar"];
export const MAX_COMPARE_YEARS = 6;
export const FIRST_COMPARE_YEARS = 4;
// A leap year, so that 29 February has its place on the axis of the days.
const LEAP_BASE = 2024;

const two = (n) => String(n).padStart(2, "0");
const dayCount = (iso) => Math.round(Date.UTC(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10))) / 86400000);
const lastOfMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
// The Monday of the week of a day, as a count of days (1 January 1970 was a
// Thursday).
const mondayOf = (iso) => {
  const day = dayCount(iso);
  return day - ((((day + 3) % 7) + 7) % 7);
};

// The years of an output, newest first, each with its days in the output.
export function compareYears(firstDay, lastDay) {
  const day = /^\d{4}-\d{2}-\d{2}$/;
  if (typeof firstDay !== "string" || typeof lastDay !== "string" || !day.test(firstDay) || !day.test(lastDay) || firstDay > lastDay) {
    return [];
  }
  const years = [];
  for (let year = Number(lastDay.slice(0, 4)); year >= Number(firstDay.slice(0, 4)); year -= 1) {
    years.push({
      year,
      start: year === Number(firstDay.slice(0, 4)) ? firstDay : `${year}-01-01`,
      end: year === Number(lastDay.slice(0, 4)) ? lastDay : `${year}-12-31`,
    });
  }
  return years;
}

// The years chosen at first: the newest ones, up to FIRST_COMPARE_YEARS.
export function firstCompareYears(years) {
  return years.slice(0, FIRST_COMPARE_YEARS).map((entry) => entry.year);
}

// A year added or taken away: newest first, one at least, six at most.
export function toggledYears(chosen, year) {
  if (chosen.includes(year)) {
    return chosen.length > 1 ? chosen.filter((entry) => entry !== year) : chosen;
  }
  return chosen.length >= MAX_COMPARE_YEARS ? chosen : [...chosen, year].sort((a, b) => b - a);
}

// The days that a year asks for: the whole year, or one month of it.
export function compareRange(year, month) {
  if (month) {
    return { from: `${year}-${two(month)}-01`, to: `${year}-${two(month)}-${two(lastOfMonth(year, month))}` };
  }
  return { from: `${year}-01-01`, to: `${year}-12-31` };
}

// The grouping that gives the value of the whole year, or of the month, as
// one period of the server (never a new way to count).
export function compareValueGrain(month) {
  return month ? "month" : "year";
}

// The groupings of a comparison, and the one at first: by month over a year,
// by day over a month; a running total goes by day, and a calendar by day
// only (stage N1 of v2.2.0).
export function compareGrains(month, mode = "rows") {
  if (mode === "calendar") {
    return ["day"];
  }
  return month ? ["day", "week"] : ["day", "week", "month"];
}

export function firstCompareGrain(mode, month) {
  return mode === "cumulative" || mode === "calendar" || month ? "day" : "month";
}

// The month that a comparison uses: none while it is a calendar, which shows
// whole years; the month remembered stays as it is for the other ways
// (Codex's review of the plan of N1).
export function compareMonthFor(mode, month) {
  return mode === "calendar" ? null : month;
}

// Whether a comparison asks for its numbers again when its way changes: where
// its grouping, or the month that it uses, is another (Codex's review of the
// plan of N1: a month chosen and a calendar ask for other days).
export function compareAsksAgain(before, after) {
  return before.grain !== after.grain || before.month !== after.month;
}

// Where each period of a year is on the shared axis: a week by its order from
// the week of the first day (Monday weeks, so that a year may have 54), a day
// by its month and day (on a leap year), a month by its number; in one month,
// a day by its day. The days of the period stay with it, for its readings.
export function compareSlots(periods, grain, year, month) {
  const first = compareRange(year, month).from;
  const monday = mondayOf;
  return (Array.isArray(periods) ? periods : []).map((period) => {
    let slot;
    if (grain === "day") {
      slot = month ? Number(period.start.slice(8, 10)) - 1 : dayCount(`${LEAP_BASE}${period.start.slice(4)}`) - dayCount(`${LEAP_BASE}-01-01`);
    } else if (grain === "month") {
      slot = month ? 0 : Number(period.start.slice(5, 7)) - 1;
    } else {
      slot = (monday(period.start) - monday(first)) / 7;
    }
    return { start: slot, end: slot, partial: period.partial === true, from: period.start, to: period.end };
  });
}

// The last place on the shared axis of the years chosen.
export function compareSpan(grain, month, years) {
  if (grain === "day") {
    if (!month) {
      return 365;
    }
    return Math.max(...(years.length ? years : [LEAP_BASE]).map((year) => lastOfMonth(year, month))) - 1;
  }
  if (grain === "month") {
    return month ? 0 : 11;
  }
  return Math.max(0, ...years.map((year) => {
    const range = compareRange(year, month);
    return (mondayOf(range.to) - mondayOf(range.from)) / 7;
  }));
}

// A running total of the values of a year: a period without a record (0)
// adds nothing and keeps the line; a period without a value (null) breaks the
// line there, and the total goes on from what it was after it (the checker's
// L1-2); before the first value and after the last, there is none.
export function runningTotal(values) {
  let total = 0;
  return (Array.isArray(values) ? values : []).map((value) => {
    if (!Number.isFinite(value)) {
      return null;
    }
    total += value;
    return total;
  });
}

// The way of a comparison for an item: a running total only of a total, and
// a calendar only of an item of one value a day (not of the records of an
// estimate, of which a day may have several).
export function compareModeFor(item, mode) {
  if (!COMPARE_MODES.includes(mode)) {
    return "rows";
  }
  if (mode === "cumulative" && !isTotal(item ?? {})) {
    return "rows";
  }
  return mode === "calendar" && !calendarItem(item) ? "rows" : mode;
}

export function calendarItem(item) {
  return typeof item?.kind === "string" && item.kind !== "obs";
}

// The step of the color of each year chosen, 1 to 6: the newest the 6th.
export function yearSteps(years) {
  const sorted = [...years].sort((a, b) => b - a);
  return new Map(sorted.map((year, index) => [year, MAX_COMPARE_YEARS - index]));
}

// The year (or the race) stood out on one panel after a press on one (stage
// L3 of v2.2.0): what it is compared by and its id, or null where the press
// was on the one stood out, which puts it back. It is never remembered.
export function litAfter(lit, by, id) {
  return lit !== null && lit.by === by && lit.id === id ? null : { by, id };
}

// Whether a year (or a race) of compareData has a shape to draw on one panel:
// a value, or a point of its records where it has them.
export function yearDrawn(entry) {
  return entry.points === null ? entry.values.some(Number.isFinite) : entry.points.length > 0;
}

// The year stood out while it is drawn: on one panel (laid over one another
// or as running totals, not as a table), compared by the same, with a shape
// to draw; null otherwise, as where the years, the way, the item, what it is
// compared by, the month or the weeks, or the line compared changed so.
export function litKept(lit, { by, mode, table, data }) {
  if (lit === null || table || (mode !== "overlay" && mode !== "cumulative") || lit.by !== by) {
    return null;
  }
  const entry = data.find((each) => each.id === lit.id);
  if (entry === undefined) {
    return null;
  }
  return yearDrawn(entry) ? lit : null;
}

// Whether the answer of a year is cut by the days of the output: the days
// that it starts after the range asked for, and that it ends before it, by the
// periods of the answer (never by the first and last days of the output).
export function compareCut(range, answer) {
  const start = typeof answer?.start === "string" ? answer.start : null;
  const end = typeof answer?.end === "string" ? answer.end : null;
  return {
    from: start !== null && start > range.from ? start : null,
    to: end !== null && end < range.to ? end : null,
  };
}

// The series of an item with several lines (VO2 Max: the source and the
// sport), by a key of their names; "" for an item of one line.
export function seriesKey(line) {
  const series = seriesOf(line);
  return series === null ? "" : JSON.stringify([String(series.vo2max_source_series ?? ""), String(series.sport ?? "")]);
}

// The series that a comparison can choose, in the order of the lines of a
// panel of the whole output; none for an item of one line.
export function compareSeries(panel) {
  const lines = Array.isArray(panel?.lines) ? panel.lines : [];
  if (lines.length < 2) {
    return [];
  }
  return lines.map((line, index) => ({ key: seriesKey(line), index }));
}

// The series chosen at first: that of the newest source, running if it has
// it; null for an item of one line.
export function firstCompareSeries(panel) {
  const lines = Array.isArray(panel?.lines) ? panel.lines : [];
  if (lines.length < 2) {
    return null;
  }
  const newest = String(seriesOf(lines[lines.length - 1])?.vo2max_source_series ?? "");
  const running = lines.find((line) => String(seriesOf(line)?.vo2max_source_series ?? "") === newest && String(seriesOf(line)?.sport ?? "") === "RUNNING");
  return seriesKey(running ?? lines[lines.length - 1]);
}

// The line of a year's panel for the series chosen: the only line of an item
// of one line, and none when the year has no line of that series.
export function compareLine(panel, key) {
  const lines = Array.isArray(panel?.lines) ? panel.lines : [];
  if (key === null || key === undefined) {
    return lines[0] ?? null;
  }
  return lines.find((line) => seriesKey(line) === key) ?? null;
}

// The words of the value of a year (or of a month), by the kind of the item,
// as the labels of the panels of 2.1.0 say them.
const COMPARE_VALUE_KEYS = {
  sum: "view.compare.value.sum",
  count: "view.compare.value.count",
  pace: "view.compare.value.pace",
  tw: "view.compare.value.tw",
  max: "view.compare.value.max",
  day: "view.compare.value.day",
  obs: "view.compare.value.obs",
};

export function compareValueMessage(item, month, language) {
  const key = Object.hasOwn(COMPARE_VALUE_KEYS, item?.kind) ? COMPARE_VALUE_KEYS[item.kind] : COMPARE_VALUE_KEYS.day;
  const period = month
    ? plain(new Intl.DateTimeFormat(language, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(LEAP_BASE, month - 1, 1))))
    : message("view.compare.whole_year");
  return message(key, {}, { period });
}

// The box of a stop of a comparison: that of the panels, but for an answer
// too large, its next step is the grouping, as the period is not used while
// comparing: week or month over a year, and week over one month, where month
// is not used (the checker's L1-3).
export function compareStopBox(code, detail, current, month = null) {
  const box = stopBox(code, detail, current);
  if (code !== "VIEW_ANSWER_TOO_LARGE") {
    return box;
  }
  const step = month ? "view.compare.too_large_next_month" : "view.compare.too_large_next";
  return { ...box, lines: box.lines.map((line) => (line.key === "next.label" ? message("next.label", {}, { step }) : line)) };
}

// The way and the month of a comparison as the settings remember them: one
// row per year and the whole year where they remember none, or another form.
export function compareToOpen(settings) {
  const mode = settings?.view_compare_mode;
  const month = settings?.view_compare_month;
  return {
    mode: COMPARE_MODES.includes(mode) ? mode : "rows",
    month: Number.isInteger(month) && month >= 1 && month <= 12 ? month : null,
  };
}

// The value of a year (or of a month of it) in the answer of the whole output
// grouped by year (or by month): the value of the series chosen, its count,
// and whether the output cuts it; null where the output has none of it.
export function compareValue(answer, year, month, series) {
  const periods = Array.isArray(answer?.periods) ? answer.periods : [];
  const prefix = month ? `${year}-${two(month)}-` : `${year}-`;
  const index = periods.findIndex((period) => typeof period?.start === "string" && period.start.startsWith(prefix));
  if (index < 0) {
    return null;
  }
  const line = compareLine(answer.panels?.[0], series);
  const value = line?.values?.[index];
  const count = line?.counts?.[index];
  return {
    value: Number.isFinite(value) ? value : null,
    count: Number.isInteger(count) ? count : 0,
    partial: periods[index].partial === true,
  };
}

// The period of the highest value of a line compared (stage X4 of v2.3.0, the
// person's choice of the samples): its index among the periods of the answer
// and its value, as the server's summary of that line says them (the second
// line of a panel says the same: of a total, from the periods with records
// only; of equal values, the earliest; decided before rounding). The page
// never looks for it again, and never takes it from panelSummary, which is of
// every line of a panel; null where the line has none.
export function compareHighest(line) {
  const entry = line?.summary?.highest;
  if (entry === null || typeof entry !== "object" || !Number.isInteger(entry.period) || entry.period < 0 || !Number.isFinite(entry.value)) {
    return null;
  }
  return { index: entry.period, value: entry.value };
}

// The years of a comparison as they are drawn, newest first: the step of the
// color of each, the periods of its answer and their places on the shared
// axis, the values of the series chosen (a running total for that way), its
// counts and the points of its records, the days that the output cuts, and
// the value of the year (or of the month). From stage M2, each has the names
// that the drawing uses for a year as for a race: its id, its name, and the
// short one at the end of its line. From stage X4 of v2.3.0, the highest of
// the line compared (compareHighest), but none for a running total, whose
// values are added up.
export function compareData({ years, month, grain, mode, series, answers, whole }) {
  const steps = yearSteps(years);
  return [...years].sort((a, b) => b - a).map((year) => {
    const answer = answers?.get(year) ?? null;
    const periods = Array.isArray(answer?.periods) ? answer.periods : [];
    const line = compareLine(answer?.panels?.[0], series);
    const values = periods.map((_period, index) => (Number.isFinite(line?.values?.[index]) ? line.values[index] : null));
    const range = compareRange(year, month);
    return {
      year,
      id: String(year),
      label: message("view.compare.year", { year: String(year) }),
      short: plain(String(year)),
      step: steps.get(year),
      range,
      periods,
      slots: compareSlots(periods, grain, year, month),
      values: mode === "cumulative" ? runningTotal(values) : values,
      counts: periods.map((_period, index) => (Number.isInteger(line?.counts?.[index]) ? line.counts[index] : 0)),
      points: mode !== "cumulative" && Array.isArray(line?.points) ? line.points : null,
      cut: compareCut(range, answer),
      whole: compareValue(whole, year, month, series),
      outside: periods.length === 0,
      highest: mode === "cumulative" ? null : compareHighest(line),
    };
  });
}

// The series that a comparison offers, by the names of the legend of 2.1.0.
export function compareSeriesChoices(panel, language) {
  const names = lineNames(panel, language);
  return compareSeries(panel).map((entry) => ({ key: entry.key, name: names[entry.index] }));
}

// The name of a place on the shared axis, for the rows of the table and for
// what the keyboard says: a month, a day by its month and day, or a week by
// its order in the year (or in the month).
export function compareSlotName(slot, grain, month, language) {
  if (grain === "week") {
    return message("view.compare.week_number", { n: slot + 1 });
  }
  if (grain === "month") {
    return plain(dateFormat(language, "month_name").format(new Date(Date.UTC(LEAP_BASE, (month || slot + 1) - 1, 1))));
  }
  const day = month ? new Date(Date.UTC(LEAP_BASE, month - 1, slot + 1)) : new Date(Date.UTC(LEAP_BASE, 0, slot + 1));
  return plain(dateFormat(language, "month_day").format(day));
}

// Where the axis under the years compared is marked, as places on it: the
// first day of each month over a year, and every seventh day from the first
// over a month; by week, the day in its week among the weeks of ``year``.
export function compareTicks(grain, month, year, language) {
  const days = month
    ? [1, 8, 15, 22, 29].filter((day) => day <= lastOfMonth(year, month)).map((day) => `${year}-${two(month)}-${two(day)}`)
    : Array.from({ length: 12 }, (_none, index) => `${year}-${two(index + 1)}-01`);
  const first = compareRange(year, month).from;
  return days.map((iso) => {
    let at;
    if (grain === "week") {
      at = (dayCount(iso) - mondayOf(first)) / 7;
    } else if (grain === "day") {
      at = month ? Number(iso.slice(8, 10)) - 1 : dayCount(`${LEAP_BASE}${iso.slice(4)}`) - dayCount(`${LEAP_BASE}-01-01`);
    } else {
      at = Number(iso.slice(5, 7)) - 1;
    }
    return { at, text: dateFormat(language, month ? "tick_day" : "tick_month").format(utcDate(iso)) };
  });
}

// What the heading of a year (long) or the end of its line (short) says of
// the days that the output cuts: until its last day, from its first, or both.
export function compareNote(cut, language, short = false) {
  const text = (iso) => dateFormat(language, short ? "tick_day" : "month_day").format(utcDate(iso));
  if (cut?.from && cut?.to) {
    return message("view.compare.between", { from: text(cut.from), to: text(cut.to) });
  }
  if (cut?.to) {
    return message("view.compare.until", { date: text(cut.to) });
  }
  if (cut?.from) {
    return message("view.compare.since", { date: text(cut.from) });
  }
  return null;
}

// A period of a year in the box of the readings, short: its days for a week,
// its name for a month, its day for a day, marked when it is cut.
function compareWhen(period, grain, language) {
  const short = (iso) => dateFormat(language, "tick_day").format(utcDate(iso));
  let name;
  if (grain === "week") {
    name = plain(`${short(period.start)}\u2013${short(period.end)}`);
  } else if (grain === "month") {
    name = plain(dateFormat(language, "month_name").format(utcDate(period.start)));
  } else {
    name = plain(short(period.start));
  }
  return period.partial ? message("view.period.partial", {}, { period: name }) : name;
}

// What the box of the readings says at a place of the shared axis, a line a
// year (newest first): its own period there and its value (the running total
// for that way) with its count, that it has no value there (where its line
// breaks), or that the output has no such period of it; of a race by day, a
// place before the first day of its span is not in its span (stage X3 of
// v2.3.0).
export function compareReadings(item, data, slot, grain, mode, language) {
  return data.map((entry) => {
    const names = { year: entry.year, id: entry.id, label: entry.label, short: entry.short };
    const index = entry.slots.findIndex((place) => place.start === slot);
    if (index < 0) {
      return { ...names, step: entry.step, period: null, value: null, count: null, missing: message(compareMissingKey(entry, slot)) };
    }
    const value = entry.values[index];
    const has = Number.isFinite(value);
    return {
      ...names,
      step: entry.step,
      period: compareWhen(entry.periods[index], grain, language),
      value: has ? valueMessage(item.key, value, language) : null,
      count: has && mode !== "cumulative" ? countMessage(item, entry.counts[index], grain, language) : null,
      missing: has ? null : message("view.compare.no_value", {}, { grain: GRAIN_WORD_KEYS[grain] }),
    };
  });
}

// Why a year or a race has nothing at a place of the shared axis: outside the
// output (or a day that the year lacks), or, of a race by day, a place before
// the first day of its span (``before`` of raceData, stage X3 of v2.3.0).
export function compareMissingKey(entry, slot) {
  return slot < (entry?.before ?? 0) ? "view.compare.not_in_span" : "view.compare.outside";
}

// The table of a comparison: a row for each place of the shared axis, from
// the first, with the value and the count of each year (newest first); a
// period without a value says so, and a place that the year does not have
// (outside the output, or a week or a day that the year lacks) is outside;
// the last row holds the value of the year (or of the month). A running
// total has no counts, as in its readings. A comparison by race day gives the
// names of its places and of its last row (``axis``, stage M2); by day, a
// place of a race before the first day of its span is not in its span,
// whether or not the output reaches it, and a day of its span that the output
// does not reach is outside (stage X3 of v2.3.0). The cell of the highest of
// a year is marked (stage X4 of v2.3.0; none in the table of a running total).
export function compareTable(item, data, grain, month, span, language, mode = "rows", axis = null) {
  const counts = mode !== "cumulative";
  const heads = [message(GRAIN_KEYS[grain])];
  for (const entry of data) {
    heads.push(entry.label);
    if (counts) {
      heads.push({ ...message(COMPARE_COUNT_HEAD_KEYS[countKind(item)]), spoken: message(countHeadKey(item)) });
    }
  }
  const outside = { value: null, count: null, outside: true, partial: false };
  const notInSpan = { ...outside, notInSpan: true };
  const rows = [];
  for (let slot = 0; slot <= span; slot += 1) {
    rows.push({
      period: axis === null ? compareSlotName(slot, grain, month, language) : axis.slotName(slot),
      cells: data.map((entry) => {
        const index = entry.slots.findIndex((place) => place.start === slot);
        if (index < 0) {
          return compareMissingKey(entry, slot) === "view.compare.not_in_span" ? notInSpan : outside;
        }
        const value = entry.values[index];
        return {
          value: Number.isFinite(value) ? valueMessage(item.key, value, language) : null,
          count: counts ? countText(entry.counts[index], language) : null,
          outside: false,
          partial: entry.periods[index].partial === true,
          // The period of the highest of the year (stage X4 of v2.3.0): by
          // its index in the answer, so that it is always the row of its
          // value.
          highest: entry.highest !== null && entry.highest !== undefined && entry.highest.index === index,
        };
      }),
    });
  }
  const last = {
    period: axis === null ? compareValueMessage(item, month, language) : axis.whole,
    cells: data.map((entry) =>
      entry.whole === null
        ? outside
        : {
            value: entry.whole.value === null ? null : valueMessage(item.key, entry.whole.value, language),
            count: counts ? countText(entry.whole.count, language) : null,
            outside: false,
            partial: entry.whole.partial,
          },
    ),
  };
  return { heads, rows, last, counts };
}

// The note under a table of a comparison of what its triangle is (stage X4
// of v2.3.0): where a year (or a race) has a highest, and never for a running
// total, whose table has none; of the year, of the month chosen, or of the
// span of a race (Codex's review of the diff of X4, 3).
export function compareHighestNoteKey(mode, data, by = "year", month = null) {
  if (mode === "cumulative" || !Array.isArray(data) || !data.some((entry) => entry?.highest)) {
    return null;
  }
  if (by === "race") {
    return "view.compare.highest_note_race";
  }
  return month ? "view.compare.highest_note_month" : "view.compare.highest_note";
}

// What the heading of the row of a year (or of a race) says of its highest
// (stage X4 of v2.3.0): its value and its period, in the words of the second
// line of a panel (view.summary.highest: the value as the page writes it, the
// period with its year, and partial where it is cut); null where it has none,
// and for a running total.
export function compareHighestWords(item, entry, grain, language, mode = "rows") {
  const highest = entry?.highest;
  const period = highest ? entry.periods?.[highest.index] : undefined;
  if (mode === "cumulative" || !highest || period === undefined) {
    return null;
  }
  return { value: valueMessage(item.key, highest.value, language), period: periodMessage(period, grain, language) };
}

// The triangle above the highest bar (or point) of a row (stage X4 of
// v2.3.0), as the path of an SVG: pointing down at it, 9 wide and 7 high, its
// tip `gap` above the place of the value: 3 above the top of a bar, and 8
// above the center of a point, so that the point, its ring, and the dot of
// the cross line stay clear (Codex's second read of the diff of X4, 2); the
// highest of the year with the highest value of all reaches the top of the
// scale, which every row shares, so the triangle never goes above the top of
// the plot (its top edge stays at 0 or below; there it may meet a point, and
// its edge in the color of the ground keeps it apart).
export const HIGHEST_MARK_HEIGHT = 7;

// The values that the triangle of the highest of a row stands above (stage
// X4 of v2.3.0): the value of its period, and, where the row draws the
// records of a day as points (an item of records, by day), each point of that
// period, so that the triangle is above every mark of the period that it
// points at (Codex's review of the diff of X4, 2: the value of such a day is
// the mean of its records, which the row does not draw).
export function highestMarkValues(line, index) {
  const values = [line?.values?.[index]];
  for (const point of Array.isArray(line?.points) ? line.points : []) {
    if (Array.isArray(point) && point[0] === index) {
      values.push(point[1]);
    }
  }
  return values.filter(Number.isFinite);
}

// How far above the place of the highest value the tip of its triangle stands
// (stage X4 of v2.3.0): 3 above the top of a bar, where the row draws bars
// and the value is above 0; 8 above the middle of anything else that the row
// draws there (a point of a line, as a total of more than 220 periods is
// drawn, the hollow dot of a 0, whose middle highestMarkAt takes, or the
// records of a day), clear of the point or the dot, its ring, and the dot of
// the cross line (Codex's third read of the diff of X4, 1: by the shape
// drawn, never by the kind of the item).
export function highestMarkGap(bars, values) {
  return bars && Array.isArray(values) && values.length > 0 && Math.max(...values) > 0 ? 3 : 8;
}

export function highestMarkPath(x, valueY, gap = 3) {
  const tip = Math.max(HIGHEST_MARK_HEIGHT, valueY - gap);
  const top = tip - HIGHEST_MARK_HEIGHT;
  return `M ${(x - 4.5).toFixed(1)} ${top.toFixed(1)} L ${(x + 4.5).toFixed(1)} ${top.toFixed(1)} L ${x.toFixed(1)} ${tip.toFixed(1)} Z`;
}

// The triangle of the highest of a row (stage X4 of v2.3.0), from the shape
// of the row (panelShapes), the period of its highest, and the values that it
// stands above (highestMarkValues): its tip stands above the highest of their
// places, by the gap of the shape drawn. A 0 of a total is drawn as a hollow
// dot that stands on the baseline, its middle above the place of 0 by its
// radius and a half, so a triangle of 0 stands above the middle of that dot
// (Codex's fourth read of the diff of X4). Null with nothing to stand above.
export function highestMarkAt(shape, period, values) {
  const line = shape?.lines?.[0];
  if (line === undefined || period === undefined || !Array.isArray(values) || values.length === 0) {
    return null;
  }
  const dot = line.zero !== "" && Math.max(...values) === 0 ? zeroDots([0], [period], shape.scale, shape.base)[0] : undefined;
  const place = dot === undefined ? Math.min(...values.map((value) => shape.y(value))) : dot[1];
  return highestMarkPath(periodMiddle(shape.scale, period), place, highestMarkGap(line.bars !== null, values));
}

// --- The calendar of comparing years (stage N1 of v2.2.0) ------------------

// The steps of the colors of a calendar: the six of the years.
export const CALENDAR_STEPS = 6;
// The keys of a calendar: a week to the left and to the right, a day up and
// down (Codex's review of the plan of N1).
const CALENDAR_KEYS = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };

// The place of a day in the calendar of its year: its column, the week by its
// order from the week of 1 January (Monday weeks, as the weeks of a year are
// counted), and its row, the day of the week from Monday (0) to Sunday (6).
export function calendarPlace(iso) {
  const day = dayCount(iso);
  return { week: (mondayOf(iso) - mondayOf(`${iso.slice(0, 4)}-01-01`)) / 7, day: (((day + 3) % 7) + 7) % 7 };
}

// The columns of the calendar of a year: 53, or 54.
export function calendarWeeks(year) {
  return (mondayOf(`${year}-12-31`) - mondayOf(`${year}-01-01`)) / 7 + 1;
}

// The day at a place of the calendar of a year (its column and its row), or
// null where the place is outside the year.
export function calendarDate(year, week, day) {
  const iso = isoOf(mondayOf(`${year}-01-01`) + week * 7 + day);
  return iso.slice(0, 4) === String(year) ? iso : null;
}

// The day under a point of the squares of the calendar of a year, by its
// column and its row (``x`` and ``y`` from the corner of the squares, which
// are ``pitch`` apart), or null outside them and outside the year.
export function calendarAt(year, x, y, pitch) {
  const week = Math.floor(x / pitch);
  const day = Math.floor(y / pitch);
  return week < 0 || day < 0 || day > 6 ? null : calendarDate(year, week, day);
}

// The names of the days of the week, from Monday, short (1 January 2024 was a
// Monday).
export function calendarWeekdays(language) {
  return Array.from({ length: 7 }, (_none, day) => dateFormat(language, "weekday").format(utcDate(`2024-01-0${day + 1}`)));
}

// The place of a day on the axis of the days of the years compared (a leap
// year), and the day of a place in a year: none for 29 February of a common
// year.
export function daySlot(iso) {
  return dayCount(`${LEAP_BASE}${iso.slice(4)}`) - dayCount(`${LEAP_BASE}-01-01`);
}

export function slotDay(slot, year) {
  const base = isoOf(dayCount(`${LEAP_BASE}-01-01`) + slot);
  return base.slice(5) === "02-29" && lastOfMonth(year, 2) === 28 ? null : `${year}${base.slice(4)}`;
}

// The days of a year that the output has: from its first day (or 1 January)
// to its last (or 31 December); null where it has none of them.
function calendarSpan(year, firstDay, lastDay) {
  const from = `${year}-01-01` > firstDay ? `${year}-01-01` : firstDay;
  const to = `${year}-12-31` < lastDay ? `${year}-12-31` : lastDay;
  return from <= to ? { from, to } : null;
}

// The day of a year that a calendar shows for a place of the shared axis: its
// own day, 28 February for 29 February of a common year, and the nearest day
// that the output has where it does not reach it; null without a day of the
// year in the output.
export function calendarDay(slot, year, firstDay, lastDay) {
  const span = calendarSpan(year, firstDay, lastDay);
  if (span === null) {
    return null;
  }
  const day = slotDay(slot, year) ?? `${year}-02-28`;
  return day < span.from ? span.from : day > span.to ? span.to : day;
}

// The place that a key of a calendar moves to, in the days of the year of its
// strip that the output has: a week, a day, or the first or last of them;
// it stops at their ends. Null for another key.
export function calendarMove(slot, year, key, firstDay, lastDay) {
  const span = calendarSpan(year, firstDay, lastDay);
  const day = calendarDay(slot, year, firstDay, lastDay);
  if (span === null || day === null) {
    return null;
  }
  let next;
  if (key === "Home") {
    next = span.from;
  } else if (key === "End") {
    next = span.to;
  } else if (Object.hasOwn(CALENDAR_KEYS, key)) {
    next = isoOf(Math.max(dayCount(span.from), Math.min(dayCount(span.to), dayCount(day) + CALENDAR_KEYS[key])));
  } else {
    return null;
  }
  return daySlot(next);
}

// What a day of a calendar draws: its value in a step, the outline of a day
// of a total without a recorded activity (0 counted from no record), or
// nothing (no value). A recorded 0, of activities of 0 km, is a value
// (Codex's review of the plan of N1).
export function calendarCell(item, value, count) {
  if (!Number.isFinite(value)) {
    return null;
  }
  return isTotal(item ?? {}) && value === 0 && count === 0 ? "zero" : "value";
}

// The step of the color of a value among the ticks of its scale (view_chart.mjs
// calendarScale), 1 to 6: each step holds its left tick and not its right
// one, and fewer steps than six spread over the six colors (four take the
// 1st, 3rd, 4th, and 6th).
export function calendarStep(ticks, value) {
  const steps = ticks.length - 1;
  if (steps <= 1) {
    return CALENDAR_STEPS;
  }
  const found = ticks.findIndex((tick, at) => at > 0 && value < tick);
  const index = found < 0 ? steps - 1 : found - 1;
  return Math.round(1 + (index * (CALENDAR_STEPS - 1)) / (steps - 1));
}

// The steps of the legend of a calendar, in the words of the ticks of a
// scale: below the first tick for a total, whose 0 without a record is an
// outline of its own, then from one tick to the next.
export function calendarLegend(item, ticks, language) {
  const step = Math.abs(ticks[1] - ticks[0]);
  const text = (value) => tickText(item.key, value, step, language);
  return ticks.slice(1).map((upper, index) => ({
    step: calendarStep(ticks, ticks[index]),
    words:
      index === 0 && isTotal(item)
        ? message("view.compare.calendar_under", { value: text(upper) })
        : message("view.compare.calendar_between", { from: text(ticks[index]), to: text(upper) }),
  }));
}

// What a calendar says of a day of a year: its date and day of the week, and
// its value with its count as a panel says them, that it is a day without a
// recorded activity, that it has no value, or that the output does not have
// it.
export function calendarReading(item, entry, day, language) {
  const date = utcDate(day);
  const name = message("view.compare.calendar_day", { date: dateFormat(language, "day").format(date), weekday: dateFormat(language, "weekday").format(date) });
  const index = entry.periods.findIndex((period) => period?.start === day);
  if (index < 0) {
    return { day: name, value: null, count: null, missing: message("view.compare.outside") };
  }
  const value = entry.values[index];
  const count = entry.counts[index];
  const cell = calendarCell(item, value, count);
  if (cell === null) {
    return { day: name, value: null, count: null, missing: message("view.no_value") };
  }
  return {
    day: name,
    value: cell === "zero" ? message("view.compare.calendar_zero", {}, { value: valueMessage(item.key, value, language) }) : valueMessage(item.key, value, language),
    count: cell === "zero" ? null : countMessage(item, count, "day", language),
    missing: null,
  };
}

// The values of the days that take a color, as the page shows them
// (``lines``, in km or minutes), of every year drawn, so that one scale holds
// them all: not the days without a value, nor those of a total without a
// recorded activity, which are outlines.
export function calendarValues(item, data, lines) {
  return data.flatMap((entry, index) => entry.values.flatMap((value, at) => (calendarCell(item, value, entry.counts[at]) === "value" ? [lines[index].values[at]] : [])));
}

// Whether the answer of a comparison can be drawn as a calendar: of the
// years, by day, and of whole years. While the answer of another way is still
// the last one (its numbers on their way), the calendar is not drawn from it
// (Codex's review of the diff of N1).
export function calendarAnswer(answer) {
  return answer?.by === "year" && answer.grain === "day" && answer.month === null;
}

// The days of the years drawn that a total has without a recorded activity,
// for the note under the legend.
export function calendarZeroDays(item, data) {
  return data.reduce((sum, entry) => sum + entry.values.filter((value, index) => calendarCell(item, value, entry.counts[index]) === "zero").length, 0);
}

// The note of those days, as a panel says it of the days of its period.
export function calendarZeroNote(count, language) {
  return message("view.note.zero", { n: countText(count, language) }, { grain: GRAIN_COUNT_KEYS.day });
}

// The notes of the legend of a calendar, under its info button (stage U3 of
// v2.2.0): the rule of its steps, and the days without a record (0) where
// the item is a total and there are some; a picture says the rule without
// where the page reads the values (Codex's review of the plan of R2).
export function calendarNotes(steps, total, language, picture = false) {
  const notes = [message(picture ? "view.compare.calendar_steps" : "view.compare.calendar_note")];
  if (total && steps.zeroDays > 0) {
    notes.push(calendarZeroNote(steps.zeroDays, language));
  }
  return notes;
}

// --- Comparing one item by race day (stage M2 of v2.2.0) -------------------

// What a comparison compares by: the years, or the race marks, each from some
// weeks before its day to the day; the weeks that it can take (from stage X3
// of v2.3.0 also 2 and 4, for the last days before a race by day: the
// person's choice of the samples), and those at first.
export const COMPARE_BYS = ["year", "race"];
export const COMPARE_WEEKS = [2, 4, 8, 12, 16, 20, 24];
export const FIRST_COMPARE_WEEKS = 16;
export const MAX_COMPARE_RACES = MAX_COMPARE_YEARS;
// The grouping of the server that gives the value of the whole span of a race
// as one period (view/series.py RANGE_GRAIN), for the requests of a
// comparison only.
export const RANGE_GRAIN = "range";
// The races offered are those whose longest span meets the days of the
// output, so that a change of the weeks keeps them (Codex's review of the
// plan of M2); a shorter span outside the output is outside, as a year is.
const LONGEST_WEEKS = COMPARE_WEEKS[COMPARE_WEEKS.length - 1];
// The room of the name of a race where its whole name has no room (on its
// button, in the legend, at the end of its line, and in the box of the
// readings), in columns: a character of Chinese, Japanese, or Korean takes
// two, as in a font of one width.
const SHORT_RACE_NAME = 22;
const WIDE = /[\u1100-\u115f\u2e80-\u303e\u3041-\u33ff\u3400-\u4dbf\u4e00-\u9fff\ua000-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|[\u{20000}-\u{3fffd}]/u;
const columns = (character) => (WIDE.test(character) ? 2 : 1);
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const isoOf = (count) => new Date(count * 86400000).toISOString().slice(0, 10);

// What a comparison compares by, and its weeks, as the settings remember
// them: the years and 16 weeks where they remember none, or another form.
export function compareByToOpen(settings) {
  const by = settings?.view_compare_by;
  const weeks = settings?.view_compare_weeks;
  return {
    by: COMPARE_BYS.includes(by) ? by : "year",
    weeks: COMPARE_WEEKS.includes(weeks) ? weeks : FIRST_COMPARE_WEEKS,
  };
}

// The days that a race asks for: from the Monday of the week ``weeks`` weeks
// before the week of its day, to its day (the first day of a mark of a span:
// the checker's M2-2), so that every race has as many weeks.
export function raceRange(day, weeks) {
  return { from: isoOf(mondayOf(day) - weeks * 7), to: day };
}

// The race marks that a comparison offers, newest first (of one day, the one
// added last first): those whose longest span meets the days of the output,
// a race after its last day too (the weeks before it so far).
export function compareRaces(marks, firstDay, lastDay) {
  if (typeof firstDay !== "string" || typeof lastDay !== "string" || !ISO_DAY.test(firstDay) || !ISO_DAY.test(lastDay) || firstDay > lastDay) {
    return [];
  }
  return (Array.isArray(marks) ? marks : [])
    .map((mark, index) => ({ mark, index }))
    .filter(({ mark }) => mark?.kind === "race" && typeof mark.day === "string" && ISO_DAY.test(mark.day))
    .filter(({ mark }) => mark.day >= firstDay && raceRange(mark.day, LONGEST_WEEKS).from <= lastDay)
    .sort((a, b) => (a.mark.day === b.mark.day ? b.index - a.index : a.mark.day < b.mark.day ? 1 : -1))
    .map(({ mark }) => mark);
}

// What a comparison compares by now: the race days only where the person
// chose them and two races at least are offered; the choice stays as it is.
export function compareByFor(by, races) {
  return by === "race" && Array.isArray(races) && races.length >= 2 ? "race" : "year";
}

// The races chosen at first: the newest ones, up to four.
export function firstCompareRaces(races) {
  return races.slice(0, FIRST_COMPARE_YEARS).map((race) => race.id);
}

// The races chosen that are still offered, in their order; the first ones
// where none is (a mark changed, removed, or forgotten, or another output).
export function racesKept(chosen, races) {
  const kept = races.map((race) => race.id).filter((id) => Array.isArray(chosen) && chosen.includes(id));
  return kept.length ? kept : firstCompareRaces(races);
}

// A race added or taken away: in the order of the races, one at least, six
// at most.
export function toggledRaces(chosen, id, races) {
  if (chosen.includes(id)) {
    return chosen.length > 1 ? chosen.filter((entry) => entry !== id) : chosen;
  }
  if (chosen.length >= MAX_COMPARE_RACES || !races.some((race) => race.id === id)) {
    return chosen;
  }
  const next = [...chosen, id];
  return races.map((race) => race.id).filter((entry) => next.includes(entry));
}

// The grouping of a comparison, and those that it can take: by race day, the
// week at first, and from stage X3 of v2.3.0 the day too, in every way (also
// a running total: Codex's review of the plan of M2); by year, as from stage
// L1.
export const RACE_GRAINS = ["week", "day"];

export function compareGrainFor(by, mode, month) {
  return by === "race" ? "week" : firstCompareGrain(mode, month);
}

export function compareGrainsFor(by, month, mode = "rows") {
  return by === "race" ? [...RACE_GRAINS] : compareGrains(month, mode);
}

// The value of the whole span of a race in its answer of one period, of the
// series chosen, and whether the output cuts the span; null outside it.
export function raceValue(answer, series, cut) {
  const periods = Array.isArray(answer?.periods) ? answer.periods : [];
  if (!periods.length) {
    return null;
  }
  const line = compareLine(answer.panels?.[0], series);
  const value = line?.values?.[0];
  const count = line?.counts?.[0];
  return {
    value: Number.isFinite(value) ? value : null,
    count: Number.isInteger(count) ? count : 0,
    partial: cut?.from != null || cut?.to != null,
  };
}

// The head of a long name: at most ``size`` columns, the last "…".
export function shortName(name, size = SHORT_RACE_NAME) {
  const characters = Array.from(String(name));
  if (characters.reduce((sum, character) => sum + columns(character), 0) <= size) {
    return String(name);
  }
  const kept = [];
  let used = 1;
  for (const character of characters) {
    if (used + columns(character) > size) {
      break;
    }
    used += columns(character);
    kept.push(character);
  }
  return `${kept.join("")}…`;
}

// The short name of a race: the head of its name and its day, so that races
// of one name in one year are told apart (Codex's review of the diff of M2).
export function raceShort(race, language) {
  return message("view.compare.race_short", { name: shortName(race.name), date: dateFormat(language, "numeric_day").format(utcDate(race.day)) });
}

// The last place of the axis of the races: the week of the race (``weeks``),
// or by day (stage X3 of v2.3.0) the race day, 7 × weeks + 6 days after the
// first place, as the span of a race on a Sunday begins on the Monday 7 ×
// weeks + 6 days before it.
export function raceSpan(weeks, grain = "week") {
  return grain === "day" ? 7 * weeks + 6 : weeks;
}

// The races of a comparison as they are drawn, in their order (newest first),
// in the form of the years (compareData): the step of the color of each, its
// weeks by their order from the first (0) to the week of the race (``weeks``),
// the days that the output cuts, and the value of its whole span. A week cut
// short is marked as the server marks it, the week of the race cut at its day
// as a week of a year at its ends (the checker's review of M2). By day (stage
// X3 of v2.3.0, the person's choice of the samples), the days of a race are
// those of raceRange as by week, so that the value of its whole span stays,
// placed by their days before the race day, which every race has at the last
// place (raceSpan); the days of a race not on a Sunday begin after the first
// place, and the places before its first day (``before``) are not in its
// span, whether or not the output reaches their days (they are never asked
// for: Codex's review of the diff of X3); the days of its span that the
// output does not reach are outside the output, as by week.
export function raceData({ races, weeks, mode, series, answers, wholes, language, grain = "week" }) {
  const span = raceSpan(weeks, grain);
  return races.map((race, index) => {
    const answer = answers?.get(race.id) ?? null;
    const range = raceRange(race.day, weeks);
    const cut = compareCut(range, answer);
    const periods = Array.isArray(answer?.periods) ? answer.periods : [];
    const line = compareLine(answer?.panels?.[0], series);
    const values = periods.map((_period, at) => (Number.isFinite(line?.values?.[at]) ? line.values[at] : null));
    const first = mondayOf(range.from);
    const raceDay = dayCount(range.to);
    const place = (start) => (grain === "day" ? span - (raceDay - dayCount(start)) : (mondayOf(start) - first) / 7);
    return {
      year: Number(race.day.slice(0, 4)),
      id: race.id,
      label: message("view.compare.race", { name: race.name, date: dateText(race.day, language) }),
      short: raceShort(race, language),
      race,
      step: MAX_COMPARE_RACES - index,
      range,
      periods,
      slots: periods.map((period) => {
        const slot = place(period.start);
        return { start: slot, end: slot, partial: period.partial, from: period.start, to: period.end };
      }),
      values: mode === "cumulative" ? runningTotal(values) : values,
      counts: periods.map((_period, at) => (Number.isInteger(line?.counts?.[at]) ? line.counts[at] : 0)),
      points: mode !== "cumulative" && Array.isArray(line?.points) ? line.points : null,
      cut,
      whole: raceValue(wholes?.get(race.id) ?? null, series, cut),
      outside: periods.length === 0,
      before: place(range.from),
      // The highest of the span of the race (stage X4 of v2.3.0).
      highest: mode === "cumulative" ? null : compareHighest(line),
    };
  });
}

// Whether races by day have places not in their spans (stage X3 of v2.3.0):
// the span of a race not on a Sunday begins after the first place of the
// axis (``before`` of raceData), which the note under the table says.
export function racesNotInSpan(races, weeks, grain) {
  if (grain !== "day" || !Array.isArray(races)) {
    return false;
  }
  return races.some((race) => {
    const range = raceRange(race.day, weeks);
    return raceSpan(weeks, grain) - (dayCount(range.to) - dayCount(range.from)) > 0;
  });
}

// The name of a place of the axis of the races: the weeks before the week of
// the race, and that week; by day (stage X3 of v2.3.0), the days before the
// race day, and that day.
export function raceSlotName(slot, weeks, grain = "week") {
  if (grain === "day") {
    const days = raceSpan(weeks, grain) - slot;
    return days <= 0 ? message("view.compare.race_day_slot") : message(countKey("view.compare.days_before", days), { n: days });
  }
  return slot >= weeks ? message("view.compare.race_week") : message(countKey("view.compare.weeks_before", weeks - slot), { n: weeks - slot });
}

// Where the axis under the races is marked: every fourth week before the
// race (from stage X3 of v2.3.0 every week for a span of 4 weeks or less, so
// that 2 weeks have their marks too), and the week of the race; by day,
// every 7 days (spans of 4 weeks or less), 14 days (up to 12 weeks), or 28
// days before the race day, and the race day.
export function raceTicks(weeks, grain = "week") {
  const ticks = [];
  if (grain === "day") {
    const span = raceSpan(weeks, grain);
    const step = weeks <= 4 ? 7 : weeks <= 12 ? 14 : 28;
    for (let n = Math.floor(span / step) * step; n >= step; n -= step) {
      ticks.push({ at: span - n, text: message(countKey("view.compare.days_before", n), { n }) });
    }
    ticks.push({ at: span, text: message("view.compare.race_day_slot") });
    return ticks;
  }
  const step = weeks <= 4 ? 1 : 4;
  for (let n = weeks; n >= step; n -= step) {
    ticks.push({ at: weeks - n, text: message(countKey("view.compare.weeks_before", n), { n }) });
  }
  ticks.push({ at: weeks, text: message("view.compare.race_week") });
  return ticks;
}

// The words of the value of the whole span of a race, by the kind of the
// item: short at the head of its row (this span), and in the last row of the
// table, the span itself (the checker's M2-1).
export function raceValueMessage(item, weeks, short = false) {
  const key = Object.hasOwn(COMPARE_VALUE_KEYS, item?.kind) ? COMPARE_VALUE_KEYS[item.kind] : COMPARE_VALUE_KEYS.day;
  const period = short ? message("view.compare.this_span") : message("view.compare.race_days", { n: weeks });
  return message(key, {}, { period });
}

// What the button of a race shows, its short name, and what the ear hears:
// its whole name and its days, the last day of a mark of a span too (the
// checker's M2-2), as the marks are said.
export function raceChip(race, language) {
  const days = markDays(race, language);
  return {
    short: raceShort(race, language),
    spoken:
      days.end === null
        ? message("view.marks.spoken_mark", { name: race.name, day: days.day })
        : message("view.marks.spoken_span", { name: race.name, day: days.day, end: days.end }),
  };
}


// --- The marks of the person (stage M1 of v2.2.0) --------------------------

export const MARK_KINDS = ["race", "injury", "shoes", "other"];
// The marks that the server keeps at most (gui/marks.py, MAX_MARKS).
export const MAX_MARKS = 200;
// The first day of a mark: the page counts its days with Date.UTC, which reads
// a year below 100 as one of the 1900s (gui/marks.py, FIRST_MARK_DAY).
export const FIRST_MARK_DAY = "1900-01-01";
// How many marks the label of the top chart names; it counts the rest.
export const SPOKEN_MARKS = 10;
// A file of the marks that is not used is never written over: the page does
// not change the marks while it is so.
export const MARKS_LOCKED = ["MARKS_UNREADABLE", "MARKS_NEWER"];
export const MARKS_NOTICE_KEYS = {
  MARKS_UNREADABLE: "view.marks.notice.unreadable",
  MARKS_NEWER: "view.marks.notice.newer",
  MARKS_NOT_WRITTEN: "view.marks.notice.not_written",
};
// What the window of the marks says of a change that cannot be made.
export const MARK_PROBLEM_KEYS = {
  MARK_NAME_INVALID: "view.marks.error.name",
  MARK_DAY_INVALID: "view.marks.error.day",
  MARK_NOT_FOUND: "view.marks.error.not_found",
  MARKS_FULL: "view.marks.error.full",
};

const MARK_DAY = /^\d{4}-\d{2}-\d{2}$/;

function markOk(mark) {
  return (
    mark !== null &&
    typeof mark === "object" &&
    typeof mark.id === "string" &&
    MARK_KINDS.includes(mark.kind) &&
    typeof mark.name === "string" &&
    typeof mark.day === "string" &&
    (mark.end === null || typeof mark.end === "string")
  );
}

// The marks of a list that the server gave, in its order (that of their
// days); anything else is no mark.
export function marksTaken(value) {
  return Array.isArray(value) ? value.filter(markOk) : [];
}

// What the page knows of the marks when it starts: the marks, whether they
// show (at first they do), and what to tell of their file.
export function marksToOpen(settings) {
  const notice = settings?.marks_notice;
  return {
    marks: marksTaken(settings?.view_marks),
    shown: settings?.view_marks_shown !== false,
    notice: typeof notice === "string" && Object.hasOwn(MARKS_NOTICE_KEYS, notice) ? notice : null,
  };
}

// Whether a day typed is one that a mark can have, as the server checks it:
// a date of the calendar, from FIRST_MARK_DAY.
export function markDayOk(value) {
  if (typeof value !== "string" || !MARK_DAY.test(value) || value < FIRST_MARK_DAY) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

// The problem of the days typed for a mark, or null: the last day of a span
// is not before its first, and with no last day the mark is of one day.
export function markDaysProblem(day, end) {
  if (!markDayOk(day) || (end !== "" && end !== null && (!markDayOk(end) || end < day))) {
    return "view.marks.error.day";
  }
  return null;
}

// The marks whose days meet the days from ``start`` to ``end`` (ISO dates).
export function marksWithin(marks, start, end) {
  return marks.filter((mark) => mark.day <= end && (mark.end ?? mark.day) >= start);
}

// What the label of the top chart says of the marks of its days: how many,
// the first SPOKEN_MARKS by name and day, and how many more; the labels of
// the other charts say how many only.
export function spokenMarks(marks) {
  return { count: marks.length, named: marks.slice(0, SPOKEN_MARKS), more: Math.max(0, marks.length - SPOKEN_MARKS) };
}

// The days of a mark as the language writes them: its day, and the last day
// of a span.
export function markDays(mark, language) {
  return { day: dateText(mark.day, language), end: mark.end ? dateText(mark.end, language) : null };
}

// --- The list of the activities of a period (stage M3 of v2.2.0) ----------

// The columns of the list after the date and time and the activity type, as
// the server sends them (view/series.py LIST_ITEMS); the item of the panel is
// one more column when it is none of them (Codex's review of the plan of M3).
export const LIST_ITEMS = ["dist", "time", "pace", "hr", "mx", "cad", "asc"];
// The rows of one list at most (view/series.py MAX_LIST_ROWS).
export const MAX_LIST_ROWS = 500;
// The finer grouping that lists a period of more activities than that.
const FINER_GRAINS = { year: "month", month: "week", week: "day" };
// The short unit of a column, which its head names; the clocks and the values
// as Garmin gives them have none.
const LIST_UNIT_KEYS = {
  km: "view.unit.km",
  pace: "view.list.unit_pace",
  bpm: "view.unit.bpm",
  spm: "view.unit.spm",
  m: "view.unit.m",
  cm: "view.unit.cm",
  ms: "view.unit.ms",
  pct: "view.unit.pct",
  pct_fit: "view.unit.pct",
};
// The local date and time of an activity as the output writes it
// (common/time.py): the date, and the time of the day before its offset.
const LOCAL_MOMENT = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?/;
// What keeps the list open: the words, the scales, and the cross line, which
// moves to see another period; any other change of what the panels count or
// show closes it (the checker's review of the plan of M3).
const LIST_KEPT = ["language", "align", "cursor"];

// Whether a panel opens the list of the activities of its periods: a panel of
// an item of the activities (training and running form), drawn as a chart
// with values, not as a low strip or a table, and not while new numbers are
// on their way, as its chart is of the answer before (Codex's review of the
// plan of M3).
export function listOpens({ item, mode, table, empty, loading }) {
  return item !== null && item !== undefined && isActivityItem(item) && mode !== "mini" && !table && !empty && !loading;
}

// The list after a change of the page: kept or closed (null).
export function listAfter(list, change) {
  return list !== null && LIST_KEPT.includes(change) ? list : null;
}

// The order of the list after a head is pressed: the other way for the column
// of the order, and up for another.
export function listSorted(sort, column) {
  return sort.column === column ? { column, descending: !sort.descending } : { column, descending: false };
}

// The columns of the list of the panel of an item; from stage T1 of v2.2.0,
// the names of the activities after their date and time, where the answer of
// the list says that the names were read.
export function listColumns(key, named = false) {
  return ["when", ...(named ? ["name"] : []), "type", ...LIST_ITEMS, ...(LIST_ITEMS.includes(key) || key === "count" ? [] : [key])];
}

// The head of a column: its name, with the short unit of its values.
export function listHead(column) {
  if (column === "when") {
    return message("view.list.when");
  }
  if (column === "type") {
    return message("view.list.type");
  }
  if (column === "name") {
    return message("view.list.name");
  }
  const unit = LIST_UNIT_KEYS[ITEM_FORMATS[column].unit];
  return unit === undefined ? message(ITEM_KEYS[column]) : message("view.list.head", {}, { name: ITEM_KEYS[column], unit });
}

// A value of a row as the list writes it, without the unit that the head of
// its column names; the time of an activity in hours, minutes, and seconds.
// Null for none.
export function listValueText(key, value, language) {
  if (!Number.isFinite(value)) {
    return null;
  }
  return key === "time" ? clockSeconds(value) : shownText(key, shown(key, value), language);
}

// The local date and time of an activity as the list writes it: its date and
// its time of the day as the output has them, in the form of the language
// (9/14（月）6:30, Mon 9/14 6:30), without changing its timezone; the text as
// it is in another form; null without one.
export function listWhen(moment, language) {
  if (typeof moment !== "string" || moment === "") {
    return null;
  }
  const found = LOCAL_MOMENT.exec(moment);
  if (found === null) {
    return plain(moment);
  }
  const day = utcDate(found[1]);
  return message("view.list.moment", {
    date: dateFormat(language, "list_day").format(day),
    weekday: dateFormat(language, "weekday").format(day),
    time: `${Number(found[2])}:${found[3]}`,
  });
}

// What the list orders the date and time by: the date and the time of the day
// as they show, before the offset, so that the times read in their order where
// activities of other timezones are among them (the checker's review of the
// decisions of M3); the day of the row where its time cannot be read.
export function listMomentKey(row) {
  const found = typeof row.datetime === "string" ? LOCAL_MOMENT.exec(row.datetime) : null;
  return found === null ? row.day : found[0];
}

// The rows of the list in the order of a column, up or down: rows without a
// value last either way, and rows of the same value by their date and time,
// then in the order of the server. ``typeName`` gives the name of an activity
// type as the page writes it.
export function sortedListRows(rows, { column, descending }, typeName, language) {
  const keyOf = (row) =>
    column === "when"
      ? listMomentKey(row)
      : column === "type"
        ? typeName(row.type)
        : column === "name"
          ? typeof row.name === "string" ? row.name : null
          : row.values?.[column];
  const none = (key) => key === null || key === undefined || (typeof key === "number" && !Number.isFinite(key));
  const compared = (a, b) => {
    if (typeof a === "number") {
      return a - b;
    }
    if (column === "type" || column === "name") {
      return a.localeCompare(b, language);
    }
    return a < b ? -1 : a > b ? 1 : 0;
  };
  const order = rows.map((row, index) => ({ row, index, key: keyOf(row), moment: listMomentKey(row) }));
  order.sort((a, b) => {
    const noneA = none(a.key);
    const noneB = none(b.key);
    if (noneA !== noneB) {
      return noneA ? 1 : -1;
    }
    if (!noneA) {
      const by = compared(a.key, b.key);
      if (by !== 0) {
        return descending ? -by : by;
      }
    }
    if (column !== "when" && a.moment !== b.moment) {
      return a.moment < b.moment ? -1 : 1;
    }
    return a.index - b.index;
  });
  return order.map((entry) => entry.row);
}

// The heading of the list: its period, as the reading of its panel names it.
export function listTitle(period, grain, language) {
  return message("view.list.title", {}, { period: periodMessage(period, grain, language) });
}

// Which panel the list is of, and how many activities it has.
export function listFrom(key, total, language) {
  return message("view.list.from", { n: countText(total, language) }, { name: ITEM_KEYS[key] });
}

// The line under the list: the value of the panel for the period and how many
// activities it counted, as the server made them for the panel; the list does
// not count them again (Codex's review of the plan of M3, and the checker's).
export function listValueLine(key, value, language) {
  const shownValue = Number.isFinite(value?.value) ? valueMessage(key, value.value, language) : message("view.no_value");
  return { ...message("view.list.value", { n: countText(value?.count ?? 0, language) }, { value: shownValue }), strong: ["value"] };
}

// What the list says of a period without activities to list, the grouping
// in words, the same in both languages (stage W3 of v2.2.1).
export function listEmptyMessage(conditions, grain) {
  return message(conditions ? "view.list.none_met" : "view.list.none", {}, { grain: GRAIN_WORD_KEYS[grain] });
}

// What the list says of a period of more activities than it shows: how many,
// and the finer grouping that lists them; of a day, only how many.
export function listLimitMessage(total, limit, grain, language) {
  const params = { n: countText(total, language), max: countText(limit, language) };
  return Object.hasOwn(FINER_GRAINS, grain)
    ? message("view.list.limit", params, { grain: GRAIN_KEYS[FINER_GRAINS[grain]], unit: GRAIN_WORD_KEYS[grain] })
    : message("view.list.limit_day", params);
}

// --- Two items plotted against each other (stage O1 of v2.2.0) ------------

// The newest points that the server gives at most (view/series.py
// MAX_POINTS), and the two items at first (the sample of OP0).
export const MAX_POINTS = 5000;
export const PLOT_FIRST = Object.freeze({ x: "pace", y: "hr" });

// Whether an item can be plotted: one of the activities that one activity
// has a value of, which the count is not (view/series.py point_item).
export function plotItem(item) {
  return typeof item?.key === "string" && isActivityItem(item) && item.kind !== "count";
}

// The two items that the settings remember, as one pair of two different
// names; the first pair where they remember none, or another form (Codex's
// review of the plan of O1: never one of them alone). The table of the items
// checks them when an output is open (plotPairOf).
export function plotPairToOpen(settings) {
  const pair = settings?.view_plot;
  const named = (key) => typeof key === "string" && Object.hasOwn(ITEM_KEYS, key);
  return pair !== null && typeof pair === "object" && named(pair.x) && named(pair.y) && pair.x !== pair.y ? { x: pair.x, y: pair.y } : { ...PLOT_FIRST };
}

// The pair to plot among the items of an output: the pair as it is where
// both can be plotted, otherwise the first pair, and null where an output
// has neither.
export function plotPairOf(pair, items) {
  const known = itemsByKey(items);
  const can = (key) => plotItem(known.get(key));
  if (can(pair?.x) && can(pair?.y) && pair.x !== pair.y) {
    return { x: pair.x, y: pair.y };
  }
  return can(PLOT_FIRST.x) && can(PLOT_FIRST.y) ? { ...PLOT_FIRST } : null;
}

// The local date and time of a point as the reading and the table write it:
// with its year, since the points span years, as the output has it without
// changing its timezone, and its date only where its time cannot be read
// (Codex's review of the plan of O1).
export function plotWhen(point, language) {
  const found = typeof point?.datetime === "string" ? LOCAL_MOMENT.exec(point.datetime) : null;
  const day = utcDate(found === null ? point.day : found[1]);
  const parts = { date: dateFormat(language, "day").format(day), weekday: dateFormat(language, "weekday").format(day) };
  return found === null ? message("view.compare.calendar_day", parts) : message("view.plot.when", { ...parts, time: `${Number(found[2])}:${found[3]}` });
}

// The point under the pointer: the nearest of the places drawn (in pixels)
// within ``reach``, the newest of those as near (the points come oldest
// first); none farther (Codex's review of the plan of O1).
export function nearestPoint(places, x, y, reach) {
  let found = null;
  let nearest = reach * reach;
  places.forEach((place, index) => {
    const distance = (place.x - x) ** 2 + (place.y - y) ** 2;
    if (distance <= nearest) {
      found = index;
      nearest = distance;
    }
  });
  return found;
}

// How many other points have the same two values as one: they are drawn in
// the same place, and the keys reach every one of them.
export function sameValues(points, index, x, y) {
  const point = points[index];
  return point === undefined ? 0 : points.filter((other, at) => at !== index && other.values[x] === point.values[x] && other.values[y] === point.values[y]).length;
}

// The point that a key moves to among ``count`` points in the order of their
// date and time: the one before or after, the first or the last, stopping at
// the ends; from none chosen, the newest (or the first for Home). Null for
// another key.
export function plotMove(index, count, key) {
  if (!count) {
    return null;
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return count - 1;
  }
  if (key !== "ArrowLeft" && key !== "ArrowRight") {
    return null;
  }
  if (index === null || index === undefined || index < 0 || index >= count) {
    return count - 1;
  }
  return Math.max(0, Math.min(count - 1, index + (key === "ArrowRight" ? 1 : -1)));
}

// The line under the points, in numbers only (the checker's review of the
// plan of O1): the points, the activities of the period, and those without
// both values; where the newest are kept, also how many have both values.
export function plotCount(answer, language) {
  const params = {
    points: countText(answer.points.length, language),
    total: countText(answer.total, language),
    with: countText(answer.with_values, language),
    missing: countText(answer.missing, language),
  };
  return message(answer.points.length < answer.with_values ? "view.plot.count_cut" : "view.plot.count", params);
}

// Whether the points are the newest only, and the words that say so (OP0).
export function plotCut(answer) {
  return Array.isArray(answer?.points) && answer.points.length < answer.with_values;
}

// The order of the table of the points with its columns: as it is, or the
// newest first where its column went with an item changed (Codex's review of
// the diff of O1).
export function plotSortAfter(sort, columns) {
  return columns.includes(sort?.column) ? sort : { column: "when", descending: true };
}

// What a point says: its date and time, its activity type, and its two
// values, as the reading and the keyboard give them.
export function plotReading(point, x, y, typeName, language, same = 0) {
  return {
    when: plotWhen(point, language),
    type: typeName(point.type),
    x: { name: message(ITEM_KEYS[x]), value: valueMessage(x, point.values[x], language) },
    y: { name: message(ITEM_KEYS[y]), value: valueMessage(y, point.values[y], language) },
    same: same > 0 ? message("view.plot.same", { n: countText(same, language) }) : null,
  };
}

// --- The distribution of one item (stage P1 of v2.2.0) ---------------------

// The item of the distribution first shown, as the sample of OP0 showed it.
export const SPREAD_FIRST = "dist";

// The item that the settings remember, by the rule of an item of the points;
// the first one where they remember none, or another form. The table of the
// items checks it when an output is open (spreadItemOf).
export function spreadItemToOpen(settings) {
  const key = settings?.view_spread;
  return typeof key === "string" && Object.hasOwn(ITEM_KEYS, key) ? key : SPREAD_FIRST;
}

// The item of the distribution among the items of an output: the item as it
// is where it can be counted, otherwise the distance, otherwise the first
// that can, and null where an output has none (the checker's review of the
// plan of P1, as plotPairOf).
export function spreadItemOf(key, items) {
  const known = itemsByKey(items);
  if (plotItem(known.get(key))) {
    return key;
  }
  if (plotItem(known.get(SPREAD_FIRST))) {
    return SPREAD_FIRST;
  }
  return (Array.isArray(items) ? items : []).find(plotItem)?.key ?? null;
}

// The end of the range ``number`` in the units of the output, or null where
// the page cannot write it: a number of a range past 2^53 is not exact in the
// page, so that two ends could be one value (Codex's review of the diff of
// P1), and an end that is not a number, as a value too large for the page.
function spreadEnd(answer, number) {
  const value = (number * answer.width) / answer.scale;
  return Number.isSafeInteger(number) && Number.isFinite(value) ? value : null;
}

// The left and the right end of the range ``index`` of an answer, in the
// units of the output, from the numbers of the answer only, so that the page
// keeps no width of its own (the checker's review of the plan of P1); none
// where the page cannot tell them apart, so that a range is never from a
// value to the same value.
export function spreadEnds(answer, index) {
  const left = spreadEnd(answer, answer.first + index);
  const right = spreadEnd(answer, answer.first + index + 1);
  return left !== null && right !== null && !(left < right) ? { left: null, right: null } : { left, right };
}

// The words of an end as the page shows the values of the item, with as many
// digits as the width of the ranges needs, as a tick has them; a dash where
// the page cannot write it, a value too large for it (Codex's review of the
// plan of P1: never Infinity, NaN, or a number of hundreds of digits).
function spreadEndText(key, value, step, language) {
  const shownValue = value === null ? null : shown(key, value);
  if (shownValue === null || !Number.isFinite(shownValue) || Math.abs(shownValue) >= 1e15) {
    return "\u2014";
  }
  return tickText(key, shownValue, shown(key, step), language);
}

// An end with the unit of its item, as a value is written; a clock has none.
function spreadEndValue(key, value, step, language) {
  const text = spreadEndText(key, value, step, language);
  const unit = ITEM_FORMATS[key].unit;
  return text !== "\u2014" && Object.hasOwn(VALUE_KEYS, unit) ? message(VALUE_KEYS[unit], { value: text }) : plain(text);
}

// A range in its short form, as the ends across and the table write it:
// 10〜11 km, 5:10〜5:20 /km (the checker's P1-3).
export function spreadRange(key, answer, index, language) {
  const { left, right } = spreadEnds(answer, index);
  const step = answer.width / answer.scale;
  return message("view.spread.range", { from: spreadEndText(key, left, step, language) }, { to: spreadEndValue(key, right, step, language) });
}

// The words of the end of a range across.
export function spreadEndWords(key, answer, end, language) {
  return spreadEndText(key, spreadEnd(answer, answer.first + end), answer.width / answer.scale, language);
}

// A range with its count, as the reading and the keys say it, with the
// meaning of its ends: 10 km or more and less than 11 km (the checker's P1-3).
export function spreadReading(key, answer, index, language) {
  const { left, right } = spreadEnds(answer, index);
  const step = answer.width / answer.scale;
  return message(
    "view.spread.reading",
    {},
    {
      from: spreadEndValue(key, left, step, language),
      to: spreadEndValue(key, right, step, language),
      n: message("view.value.count", { value: countText(answer.counts[index], language) }),
    },
  );
}

// The line under the ranges, in numbers only.
export function spreadCount(answer, language) {
  return message("view.spread.count", {
    total: countText(answer.total, language),
    with: countText(answer.with_values, language),
    missing: countText(answer.missing, language),
  });
}

// The width of a range in the unit and the form of its item: what the page
// says where it is wider than that of the item (OP-1 of v2.2.0), and what the
// line under a picture says always (Codex's review of the plan of R2).
export function spreadWidthValue(key, answer, language) {
  const step = answer.width / answer.scale;
  return spreadEndValue(key, Number.isFinite(step) ? step : null, step, language);
}

// The words of a wider width than that of the item (OP-1 of v2.2.0), or null.
export function spreadWide(key, answer, language) {
  if (!answer?.widened) {
    return null;
  }
  return message("view.spread.wide", { max: countText(answer.limit, language) }, { width: spreadWidthValue(key, answer, language) });
}

// The range that a key moves to among ``count`` ranges, those of 0 among
// them, as the rows of the table: the one before or after, stopping at the
// ends, the first or the last; from none chosen, the first for the right and
// the last for the left. Null for another key (the checker's P1-3).
export function spreadMove(index, count, key) {
  if (!count) {
    return null;
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return count - 1;
  }
  if (key !== "ArrowLeft" && key !== "ArrowRight") {
    return null;
  }
  if (index === null || index === undefined || index < 0 || index >= count) {
    return key === "ArrowRight" ? 0 : count - 1;
  }
  return Math.max(0, Math.min(count - 1, index + (key === "ArrowRight" ? 1 : -1)));
}

// --- The summary of the panels (stage Q1 of v2.2.0) -----------------------

// The names of the columns of the summary for a period of the page: the
// period shown and the one of the same length just before it (none for all
// time), a range by its number of days.
const RECAP_NOW_KEYS = {
  "1y": "view.recap.now.years1",
  "3y": "view.recap.now.years3",
  "5y": "view.recap.now.years5",
  "10y": "view.recap.now.years10",
};
const RECAP_BEFORE_KEYS = {
  "1y": "view.recap.before.years1",
  "3y": "view.recap.before.years3",
  "5y": "view.recap.before.years5",
  "10y": "view.recap.before.years10",
};

export function recapColumns(period, language) {
  if (period !== null && typeof period === "object" && typeof period.from === "string" && typeof period.to === "string") {
    const days = daysBetween(period.from, period.to) + 1;
    return {
      now: message("view.recap.now.custom"),
      before: days === 1 ? message("view.recap.before.day") : message("view.recap.before.days", { n: countText(days, language) }),
    };
  }
  if (Object.hasOwn(RECAP_NOW_KEYS, period)) {
    return { now: message(RECAP_NOW_KEYS[period]), before: message(RECAP_BEFORE_KEYS[period]) };
  }
  return { now: message("view.recap.all"), before: null };
}

// A value as the page writes it, rounded as its text is: a clock as
// clockMinutes and clockSeconds round it (-30 seconds is 0:00, Codex's review
// of the diff of Q1), and a number by the same format as its text, which
// rounds 1.325 to 1.33 where toFixed gives 1.32.
function roundedShown(key, value) {
  const number = shown(key, value);
  if (clockOf(key) !== null) {
    return Math.round(number);
  }
  return Number(numberFormat("en", ITEM_FORMATS[key].digits).format(number).replaceAll(",", ""));
}

// The difference "now − before" of two values of an item as a number with
// its sign only, as the panels write a value (no arrow, no color, no word of
// a direction): the two values as the table writes them are subtracted, so
// that the difference is that of the two numbers read (stage Q1: 49.0 and
// 49.0 are never +0.1 apart); the value of the difference without its sign
// is written first, and a sign is put before it only where it does not read
// as 0, so that −0.0 never shows and a clock rounds both signs alike (Codex's
// review of the plan of Q1). A dash where a value is missing.
export function recapDifference(key, now, before, language) {
  if (!Number.isFinite(now) || !Number.isFinite(before)) {
    return plain("—");
  }
  const difference = roundedShown(key, now) - roundedShown(key, before);
  const text = shownText(key, Math.abs(difference), language);
  const signed = text === shownText(key, 0, language) ? text : `${difference > 0 ? "+" : "−"}${text}`;
  const unit = ITEM_FORMATS[key].unit;
  return Object.hasOwn(VALUE_KEYS, unit) ? message(VALUE_KEYS[unit], { value: signed }) : plain(signed);
}

// The words of a period that the output cuts (the checker's Q1-5): from the
// first day of the output, to its last day, or both; null for a period that
// the output holds whole. ``chosen`` is the period as chosen, an end of it
// null before the calendar; ``start`` and ``end`` the days of the output in it.
export function recapPartial(chosen, start, end, language) {
  if (typeof start !== "string" || typeof end !== "string") {
    return null;
  }
  const from = typeof chosen?.start !== "string" || chosen.start < start;
  const to = typeof chosen?.end !== "string" || chosen.end > end;
  if (from && to) {
    return message("view.recap.partial_both", { from: dateText(start, language), to: dateText(end, language) });
  }
  if (from) {
    return message("view.recap.partial_from", { date: dateText(start, language) });
  }
  if (to) {
    return message("view.recap.partial_to", { date: dateText(end, language) });
  }
  return null;
}

// The order of the lines of the server: the first day of the series in the
// whole output, then its source and its sport, each compared as text (the
// checker's Q1-8: the key of a line, a JSON text, sorts otherwise).
function lineOrder(a, b) {
  const first = (line) => String(line.first_day ?? "");
  const parts = (line) => {
    const series = seriesOf(line) ?? {};
    return [String(series.vo2max_source_series ?? ""), String(series.sport ?? "")];
  };
  for (const [x, y] of [[first(a), first(b)], ...parts(a).map((part, index) => [part, parts(b)[index]])]) {
    if (x !== y) {
      return x < y ? -1 : 1;
    }
  }
  return 0;
}

// The rows of an item in the summary (the checker's Q1-4 and Codex's review
// of the plan of Q1): a row for each series of the two periods, matched by
// its key, in the order of the server, named as one panel of them all; a
// line without a series is left out only where there is a series, as the
// server gives one where no series has a value; an item has a row at least.
// Each row holds the line of each period, or null where it has none.
export function recapRows(nowPanel, beforePanel, language) {
  const now = Array.isArray(nowPanel?.lines) ? nowPanel.lines : [];
  const before = Array.isArray(beforePanel?.lines) ? beforePanel.lines : [];
  const series = [...now, ...before].some((line) => seriesOf(line) !== null);
  const rows = new Map();
  for (const [side, lines] of [["now", now], ["before", before]]) {
    for (const line of lines) {
      if (series && seriesOf(line) === null) {
        continue;
      }
      const key = seriesKey(line);
      const row = rows.get(key) ?? { line, now: null, before: null };
      row[side] = line;
      rows.set(key, row);
    }
  }
  let ordered = [...rows.values()];
  if (series) {
    ordered.sort((a, b) => lineOrder(a.line, b.line));
  }
  if (!ordered.length) {
    ordered = [{ line: now[0] ?? before[0] ?? { series: null }, now: now[0] ?? null, before: before[0] ?? null }];
  }
  const names = lineNames({ lines: ordered.map((row) => row.line) }, language);
  return ordered.map((row, index) => ({ name: names[index], now: row.now, before: row.before }));
}

// The days that the two periods count, as the output cuts them, so that one
// sees what the summary compares (Codex's review of the plan of Q1: ‹ moves
// otherwise at the ends of the output and around 29 February).
export function recapDays(answer, columns, language) {
  if (typeof answer?.start !== "string" || typeof answer?.end !== "string") {
    return null;
  }
  const days = (start, end) => message("view.recap.span", { from: dateText(start, language), to: dateText(end, language) });
  const now = days(answer.start, answer.end);
  if (columns.before === null || !answer.previous) {
    return message("view.recap.days_one", {}, { now: columns.now, nowDays: now });
  }
  const previous = answer.previous;
  const before = typeof previous.start === "string" && typeof previous.end === "string" ? days(previous.start, previous.end) : message("view.recap.outside");
  return message("view.recap.days", {}, { now: columns.now, nowDays: now, before: columns.before, beforeDays: before });
}

// --- Saving as an image (stage R1 of v2.2.0) ------------------------------

// The properties of the styles of the page that a saved picture carries, each
// as the attribute of SVG that says the same: the colors and the lines of its
// shapes, and the sizes and forms of its letters. SVG has no attribute
// font-variant-numeric, and its font-variant takes the same value (Codex's
// review of the plan of R1); display is not written, as what does not show
// is left out; the font is written once, on the outer element.
export const SAVE_ATTRIBUTES = [
  ["fill", "fill"],
  ["stroke", "stroke"],
  ["stroke-width", "stroke-width"],
  ["stroke-dasharray", "stroke-dasharray"],
  ["stroke-linecap", "stroke-linecap"],
  ["stroke-linejoin", "stroke-linejoin"],
  ["opacity", "opacity"],
  ["fill-opacity", "fill-opacity"],
  ["stroke-opacity", "stroke-opacity"],
  ["font-size", "font-size"],
  ["font-weight", "font-weight"],
  ["font-variant-numeric", "font-variant"],
  ["paint-order", "paint-order"],
];
// The one of those that a shape does not take from the shape around it, with
// its first value.
const SAVE_NOT_INHERITED = { opacity: "1" };

// What a picture leaves out of the charts of the page: the cross line and the
// frame of the period of the list, and the marks unless the person puts them
// in (the plan of R1).
export const SAVE_LEFT_OUT = [".cross", ".list-frame"];
export const SAVE_MARKS = [".day-band", ".day-mark", ".day-mark-name"];

// The attributes that a shape of a picture takes from the styles computed for
// it in the page: all of them on the outer element; on the others, those that
// differ from the shape around them, or for opacity from its first value, so
// that the file stays small and shows the same. One that the shape has as an
// attribute of its own (``own``, as a chart draws a dash or a width) is
// written even so, as the page may override it by a style that the file does
// not keep (the checker's review of the diff of R1, (a)).
export function savedAttributes(computed, around = null, own = []) {
  const attributes = [];
  for (const [property, attribute] of SAVE_ATTRIBUTES) {
    const value = computed[property];
    if (typeof value !== "string" || value === "") {
      continue;
    }
    if (around !== null && !own.includes(attribute) && value === (Object.hasOwn(SAVE_NOT_INHERITED, property) ? SAVE_NOT_INHERITED[property] : around[property])) {
      continue;
    }
    attributes.push([attribute, value]);
  }
  return attributes;
}

const ITEM_KEY = /^[a-z0-9]+$/;

// The days of a saved picture: those of the answer, the period shown as ‹ ›
// move it, not the ends of the weeks or months of its panels (the checker's
// review of the plan of R1).
export function saveDays(answer) {
  return typeof answer?.start === "string" && typeof answer?.end === "string" ? { start: answer.start, end: answer.end } : null;
}

// The days of the period in the line at the top of the full screen (stage U1
// of v2.2.0): those of the answer of the panels, in the words of the language,
// or a dash where an answer of a period that the output does not reach has
// none, whose days stopped the drawing of the page before (Codex's review of
// the diff of U1, 1).
export function fullDays(answer, language) {
  if (!ISO_DAY.test(String(answer?.start)) || !ISO_DAY.test(String(answer?.end))) {
    return { from: "—", to: "—" };
  }
  return { from: dateText(answer.start, language), to: dateText(answer.end, language) };
}

// The name of a saved picture: the days of the period shown (those of the
// answer, which ‹ › move, not the ends of its weeks or months) and the keys of
// the items of its panels in the order shown; nothing of the person's own,
// such as the folder of the output or the names of marks and layouts. Null
// where it cannot be made.
export function saveFileName(start, end, keys) {
  if (!ISO_DAY.test(String(start)) || !ISO_DAY.test(String(end)) || !keys.length || !keys.every((key) => ITEM_KEY.test(String(key)))) {
    return null;
  }
  return `garmin-view_${start}_${end}_${keys.join("-")}.svg`;
}

// The panels that a picture copies, in the order shown (the panel made big
// first: Codex's review of the plan of R1): those drawn as charts, or of them
// the one chosen, where only one is saved.
export function savedPanels(shown, tables, scope, chosen) {
  const charts = shown.filter((key) => !tables.includes(key));
  if (scope === "one") {
    return charts.includes(chosen) ? [chosen] : [];
  }
  return charts;
}

// Whether a picture can be saved: where the summary can show, and with an
// answer of the panels that is not on its way, no stop of the panels, and a
// chart to copy, as the answer on its way keeps the charts of the one before
// (Codex's review of the plan of R1).
export function saveShowable({ viewing, apart, full, items, answer, loading, stopped, charts }) {
  return Boolean(viewing && !apart && !full && items > 0 && answer !== null && answer !== undefined && !loading && !stopped && charts > 0);
}

// The pieces of the line under a picture: the period shown, the grain of the
// answer (not "auto"), the activity types that the answer counts as the field
// of the types says them (also an output without activities), and the name
// and version of the app; the page puts its separator between them.
export function saveFooter({ start, end, grain, answerTypes, types, version, language, conditions = null }) {
  const counted = Array.isArray(answerTypes) ? answerTypes : defaultTypes(types);
  return [
    message("view.save.period", { from: dateText(start, language), to: dateText(end, language) }),
    message("view.save.grain", {}, { grain: GRAIN_KEYS[grain] }),
    message("view.save.types", {}, { types: typesSummary(counted, types) }),
    // The conditions of the answer drawn, as the page says them (stage T1
    // of v2.2.0; Codex's review of the plan of T1).
    ...(typeof conditions === "string" && conditions !== "" ? [message("view.save.conditions", {}, { conditions: plain(conditions) })] : []),
    typeof version === "string" && version !== "" ? message("view.save.app", { version }, { app: "app.title" }) : message("app.title"),
  ];
}

// The lines of a row of pieces of text in a width (a heading with its keys,
// or the line under a picture), as SVG does not wrap its text (Codex's review
// of the plan of R1): each piece follows the one before after the gap where
// it fits, and starts a new line where it does not; a piece wider than the
// width is cut where it fits, after a space where it has one. ``measure``
// gives the width of a text of a piece.
export function saveLines(pieces, width, gap, measure) {
  const lines = [];
  let line = [];
  let end = 0;
  const close = () => {
    if (line.length) {
      lines.push(line);
    }
    line = [];
    end = 0;
  };
  for (const piece of pieces) {
    let rest = String(piece.text);
    while (rest !== "") {
      const start = line.length ? end + gap : 0;
      const size = measure(rest, piece);
      if (start + size <= width) {
        line.push({ ...piece, text: rest, x: start, width: size });
        end = start + size;
        break;
      }
      if (line.length) {
        close();
        continue;
      }
      const cut = cutText(rest, width, (text) => measure(text, piece));
      const text = rest.slice(0, cut);
      line.push({ ...piece, text, x: 0, width: measure(text, piece) });
      close();
      rest = rest.slice(cut).replace(/^\s+/u, "");
    }
  }
  close();
  return lines;
}

// Where a text wider than the width is cut: at the last place before the
// letters that fit where a line may end (lineEnds), or else after the last
// letter that fits, at least one letter, never inside a pair of the letters
// of UTF-16. A line never ends with a space: the next one starts after it.
function cutText(text, width, measure) {
  const letters = Array.from(text);
  const offsets = [0];
  for (const letter of letters) {
    offsets.push(offsets[offsets.length - 1] + letter.length);
  }
  let fit = 1;
  for (let count = 1; count <= letters.length; count += 1) {
    if (measure(text.slice(0, offsets[count])) > width) {
      break;
    }
    fit = count;
  }
  for (let count = fit; count > 0; count -= 1) {
    if (count < letters.length && lineEnds(letters[count - 1], letters[count], letters[count + 1])) {
      return offsets[count];
    }
  }
  return offsets[fit];
}

// Where a line may end, between two letters (stage X5 of v2.3.0: the frame
// of a PNG, as wide as a phone, wraps the notes of a view, whose Japanese has
// no spaces, where a line ended after its last letter that fit, also inside a
// word such as "Garmin"): before a space, but not one between a figure and a
// unit or a count (as in "16 週", "700.1 km", or "1 回"; before hiragana, a
// word such as "は" or "あります" follows, as in "10–20 は", and it may end
// there; ``next`` is the letter after the space); and, next to a letter of
// Japanese (or any from U+3000), between it and the letter before or after
// it, but never after an opening bracket or quotation mark or the triangle
// of a highest, or before a closing one, a mark of punctuation (also of
// Latin letters, as after a Japanese name in English words: Codex's review
// of the diff of X5), of a range (〜), or of an ellipsis, or a letter that
// belongs to the one before it (a small kana, the mark of a long vowel or of
// a kanji said again), also where a space comes between (the next line starts
// with ``next``: Codex's review of the diff of X5). Never inside a word of
// Latin letters or figures, nor after a space (the line would end with it).
const LINE_NO_END = new Set(["（", "「", "『", "【", "〔", "〈", "《", "“", "‘", "(", "[", "{", "▼", "▲"]);
const LINE_NO_START = new Set([..."、。・，．：；？！）」』】〕〉》”’…ー々〜ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ", ...")]},.:;!?"]);

function lineEnds(before, after, next) {
  if (before === " " || LINE_NO_END.has(before)) {
    return false;
  }
  if (after === " ") {
    if (next !== undefined && LINE_NO_START.has(next)) {
      return false;
    }
    return !/[0-9]/.test(before) || (next !== undefined && next.codePointAt(0) >= 0x3041 && next.codePointAt(0) <= 0x309f);
  }
  if (LINE_NO_START.has(after)) {
    return false;
  }
  return before.codePointAt(0) >= 0x3000 || after.codePointAt(0) >= 0x3000;
}

// The frame of a picture: its width and the height of its parts, grown to
// hold what they show out of their own frames, such as a label at the end of
// the time axis, with the room of the outlines of the words (Codex's review
// of the diff of R1). ``boxes`` are the edges of what the picture draws.
export function saveFrame(boxes, width, height, pad = 4) {
  let left = 0;
  let top = 0;
  let right = width;
  let bottom = height;
  for (const box of boxes) {
    left = Math.min(left, box.left - pad);
    top = Math.min(top, box.top - pad);
    right = Math.max(right, box.right + pad);
    bottom = Math.max(bottom, box.bottom + pad);
  }
  const x = Math.floor(left);
  const y = Math.floor(top);
  return { x, y, width: Math.ceil(right) - x, height: Math.ceil(bottom) - y };
}

// --- Saving as a PNG of the size of a post (stage X5 of v2.3.0) ------------

// The sizes of a PNG, as the person chose them from the samples ("1 B and
// list 1"): the frame that a picture is laid out in, about as large as the
// screen of a phone, so that its words read there, and the PNG 2.5 times as
// large; 4:5 first, the size of the person's own posts.
export const SAVE_SIZES = {
  "4x5": { width: 432, height: 540 },
  "1x1": { width: 432, height: 432 },
  "9x16": { width: 432, height: 768 },
};
export const SAVE_PNG_SCALE = 2.5;
// The height that the charts of a PNG are drawn at first, before the second
// layout makes them fill the frame, and the lowest that a chart may take
// (a plot or a distribution has its own, the least that it is drawn at).
export const SAVE_FIRST_CHART = 100;
export const SAVE_PNG_LOW = 40;

// The name of the file of a saving: that of the SVG, or, for a PNG, with its
// size and .png in place of .svg; null where the size is none of the list.
export function savePictureName(name, format, size) {
  if (typeof name !== "string" || format !== "png") {
    return name;
  }
  return Object.hasOwn(SAVE_SIZES, size) && name.endsWith(".svg") ? `${name.slice(0, -4)}_${size}.png` : null;
}

// The height of each chart drawn again so that a picture fills its frame:
// ``first`` is the height of the picture laid out with ``count`` charts of
// ``chart`` each, and the rest of it stays as it is in the second layout.
// It fits where no chart is lower than ``low``; a picture with no chart that
// grows (a calendar) fits where it is not higher than its frame.
export function saveFrameHeights({ frame, first, chart, count, low }) {
  if (count < 1) {
    return { chart, fits: first <= frame };
  }
  const height = Math.floor(chart + (frame - first) / count);
  return { chart: height, fits: height >= low };
}

// The steps of the marks of an axis drawn again in a frame: the first mark
// and every k-th one after it.
export const SAVE_TICK_STEPS = [1, 2, 3, 4, 6, 12];

// The marks of an axis drawn again in the frame of a PNG, where its words
// would meet (the page keeps its own axis): the first, and every k-th after
// it, k the least of SAVE_TICK_STEPS whose words keep ``gap`` apart, the last
// too where ``last`` (the race week or day of a race axis); where ``years``,
// the months name their years (tickYears), as the checker asked. ``box``
// gives the left and the right of the words of a mark as they would be
// written. Where no step keeps them apart, the largest one.
export function thinTicks(ticks, box, { gap = 4, last = false, years = false } = {}) {
  let kept = ticks;
  for (const step of SAVE_TICK_STEPS) {
    const picked = ticks.filter((_tick, index) => index % step === 0 || (last && index === ticks.length - 1));
    kept = years ? tickYears(picked) : picked;
    const boxes = kept.map((tick) => box(tick));
    if (boxes.every((each, index) => index === 0 || each.left >= boxes[index - 1].right + gap)) {
      return kept;
    }
  }
  return kept;
}

// The months of a time axis that name their year: the first one kept, and
// the first one kept of each year after it, a January or not.
export function tickYears(ticks) {
  const yearOf = (tick) => new Date(tick.day * 86400000).getUTCFullYear();
  return ticks.map((tick, index) => {
    if (tick.kind !== "month" && tick.kind !== "month_year") {
      return tick;
    }
    const named = index === 0 || yearOf(tick) !== yearOf(ticks[index - 1]);
    return { ...tick, kind: named ? "month_year" : "month" };
  });
}

// A space that SVG keeps at the end of a text (U+00A0).
const KEPT_SPACE = String.fromCharCode(0xa0);

// The pieces of the line under a picture: each set of words with the
// separator after it, but the last; the spaces that end the separator (" · "
// in English) are spaces that SVG keeps, as it drops those at the end of a
// text, so that they are drawn and measured, and the next piece stands clear
// of the dot (stage X5 of v2.3.0; since R1 of v2.2.0 it stood at the dot).
export function saveFooterPieces(words, separator) {
  const ending = String(separator).replace(/ +$/u, (spaces) => KEPT_SPACE.repeat(spaces.length));
  return words.map((each, index) => ({ text: index < words.length - 1 ? `${each}${ending}` : each, className: "save-footer" }));
}

// The shapes that a picture holds (its charts, words, and swatches), which a
// PNG paints; any other element, or an svg that would fit its view box by a
// preserveAspectRatio of its own, is counted and left out, and a saving stops
// where one is (the plan of X5, 9c).
const PAINTED = new Set(["svg", "g", "path", "line", "rect", "circle", "text"]);
// The properties that a shape takes from the one around it, with their first
// values as SVG has them (the checker's review of the plan of X5).
const PAINT_FIRST = {
  fill: "black",
  stroke: "none",
  "stroke-width": "1",
  "stroke-dasharray": "none",
  "stroke-linecap": "butt",
  "stroke-linejoin": "miter",
  "fill-opacity": "1",
  "stroke-opacity": "1",
  "font-size": "16px",
  "font-weight": "400",
  "font-family": "sans-serif",
  "text-anchor": "start",
  "paint-order": "normal",
};

// What a PNG paints of a picture (its outer svg, after its styles are
// written): a tree of its shapes, each with the matrix of its place (the view
// boxes of the outer and inner svg elements as SVG places them, centered
// where their sides differ, with overflow visible, as the picture has it),
// the properties that it takes, and its geometry; an element whose opacity
// is below 1 makes a layer, painted apart and laid on with that opacity, as
// SVG does. ``base`` is the matrix of the PNG (its scale and the place of the
// picture in the frame). The words are those that SVG shows (svgText). It
// reads the element only. ``left`` counts what it leaves out.
export function paintPlan(root, base = [1, 0, 0, 1, 0, 0]) {
  let left = 0;
  const walk = (node, around, matrix) => {
    const name = String(node.localName ?? node.tagName ?? "").toLowerCase();
    if (!PAINTED.has(name) || (name === "svg" && node.hasAttribute("preserveAspectRatio"))) {
      left += 1;
      return null;
    }
    if (node.getAttribute("display") === "none") {
      return null;
    }
    const styles = { ...around };
    for (const property of Object.keys(PAINT_FIRST)) {
      const value = node.getAttribute(property);
      if (value !== null && value !== "" && value !== "inherit") {
        styles[property] = value;
      }
    }
    let item;
    if (name === "svg" || name === "g") {
      const place = name === "svg" ? multiplyPlace(matrix, svgPlace(node, node === root)) : matrix;
      const items = [];
      for (const child of node.children ?? []) {
        const shape = walk(child, styles, place);
        if (shape !== null) {
          items.push(shape);
        }
      }
      item = { kind: "group", items };
    } else {
      item = paintShapeOf(name, node, styles, matrix);
    }
    const opacity = paintNumber(node.getAttribute("opacity"), 1);
    return opacity < 1 ? { kind: "layer", opacity: Math.max(0, opacity), items: [item] } : item;
  };
  const top = walk(root, PAINT_FIRST, base);
  return { items: top === null ? [] : [top], left };
}

// The words of a text as SVG shows them: line breaks and tabs as spaces,
// the spaces (U+0020) at its ends dropped and those in a row inside it kept
// one; a space that SVG keeps (U+00A0) stays (the checker's review of the
// plan of X5).
export function svgText(text) {
  return String(text).replace(/[\t\n\r]/gu, " ").replace(/ {2,}/gu, " ").replace(/^ +| +$/gu, "");
}

function paintNumber(value, first) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : first;
}

// The geometry of a shape, in the units of its place.
function paintShapeOf(name, node, styles, matrix) {
  const at = (attribute) => paintNumber(node.getAttribute(attribute), 0);
  const shape = { kind: name, matrix, styles };
  if (name === "path") {
    shape.d = node.getAttribute("d") ?? "";
  } else if (name === "line") {
    Object.assign(shape, { x1: at("x1"), y1: at("y1"), x2: at("x2"), y2: at("y2") });
  } else if (name === "rect") {
    const width = Math.max(0, at("width"));
    const height = Math.max(0, at("height"));
    // The corners of a cell of a calendar or of its legend (rx 2): one radius
    // stands for both where the other is not given, as SVG has it.
    let rx = paintNumber(node.getAttribute("rx"), Number.NaN);
    let ry = paintNumber(node.getAttribute("ry"), Number.NaN);
    rx = Number.isFinite(rx) ? rx : Number.isFinite(ry) ? ry : 0;
    ry = Number.isFinite(ry) ? ry : rx;
    Object.assign(shape, { x: at("x"), y: at("y"), width, height, rx: Math.min(Math.max(0, rx), width / 2), ry: Math.min(Math.max(0, ry), height / 2) });
  } else if (name === "circle") {
    Object.assign(shape, { cx: at("cx"), cy: at("cy"), r: Math.max(0, at("r")) });
  } else {
    Object.assign(shape, { x: at("x"), y: at("y"), text: svgText(node.textContent ?? "") });
  }
  return shape;
}

// The place of an svg in the one around it: for an inner one, its x and y,
// and its view box made as large as its width and height, centered on the
// side that is left over (as preserveAspectRatio first has it); for the
// outer one, its view box at its own size (its x and y place nothing).
function svgPlace(node, outer) {
  const box = String(node.getAttribute("viewBox") ?? "")
    .trim()
    .split(/[\s,]+/u)
    .map(Number);
  const x = outer ? 0 : paintNumber(node.getAttribute("x"), 0);
  const y = outer ? 0 : paintNumber(node.getAttribute("y"), 0);
  if (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0) {
    return [1, 0, 0, 1, x, y];
  }
  const width = paintNumber(node.getAttribute("width"), box[2]);
  const height = paintNumber(node.getAttribute("height"), box[3]);
  const scale = Math.min(width / box[2], height / box[3]);
  return [scale, 0, 0, scale, x + (width - box[2] * scale) / 2 - box[0] * scale, y + (height - box[3] * scale) / 2 - box[1] * scale];
}

// The matrix of a place inside another (as a canvas has them: a, b, c, d, e,
// f), the inner one applied first.
function multiplyPlace([a, b, c, d, e, f], [g, h, i, j, k, l]) {
  return [a * g + c * h, b * g + d * h, a * i + c * j, b * i + d * j, a * k + c * l + e, b * k + d * l + f];
}

// What the line after a saving is said of: the output, the period, the types,
// the items of the panels, and the language. A change of any of them takes
// the line away; a drawing again does not (the checker's review of the plan
// of R1).
export function saveNoticeKey({ ticket, period, types, items, language, view = "panels", content = null, conditions = null }) {
  // The conditions too (Codex's review of the plan of T1 of v2.2.0).
  const key = [ticket ?? null, period ?? null, types ?? null, items ?? [], language ?? null, conditions ?? null];
  // Another view adds what it shows (stage R2 of v2.2.0); the panels keep
  // the key of R1, which a panel made big does not change (the checker's
  // review of the handling of Codex's review of the plan of R2).
  return JSON.stringify(view === "panels" ? key : [...key, view, content ?? null]);
}

// --- Saving the other views as an image (stage R2 of v2.2.0) ---------------

// What a picture of another view leaves out (the checker's answer 4 of the
// plan of R2): the cross line and the frame of the day chosen of a
// comparison, and the point or the range chosen, which lie on top of the
// points and the bars, so that those stay.
export const SAVE_LEFT_OUT_VIEWS = {
  compare: [".cross", ".calendar-cursor"],
  plot: [".plot-chosen"],
  spread: [".spread-chosen"],
  // The cross lines of the rows of the shoes (stage S1 of v2.2.0).
  shoes: [".cross"],
};

// Whether the window of the saving shows (Codex's review of the plan of R2,
// apart from whether it can save): an output shown and the view of the
// button that opened it showing; for the panels, as in R1, panels and not
// the graphs only. A view that cannot save yet shows the window with why.
export function saveWindowShows({ viewing, from, view, items, full }) {
  return Boolean(viewing && from === view && (view !== "panels" || (items > 0 && !full)));
}

// Whether another view can be saved now: its answer drawn, not on its way,
// no stop, not shown as a table, and its charts to copy (Codex's review of
// the plan of R2).
export function saveViewReady({ answer, loading, stopped, table, charts }) {
  return Boolean(answer !== null && answer !== undefined && !loading && !stopped && !table && charts > 0);
}

// Why a picture cannot be saved now, which the window says (Codex's review of
// the diff of R2): a view shown as a table, numbers that stopped loading, an
// answer without values to draw, or a chart without room to be drawn; none
// while an answer is on its way, which the window says by itself.
export function saveProblem({ table = false, stopped = false, loading = false, answer = null, empty = false, drawn = 0, parts = 0 }) {
  if (table) {
    return "view.save.table";
  }
  if (stopped) {
    return "view.save.stopped";
  }
  if (loading || answer === null || answer === undefined) {
    return null;
  }
  if (empty) {
    return "view.save.empty";
  }
  return drawn < parts ? "view.save.undrawn" : null;
}

// What the window of the saving says by itself of why it cannot save now
// (stage U1 of v2.2.0), which its line shows and a press goes by, so that the
// two never part (the checker's review of the handling of Codex's review of
// the plan of U1, 2): the line of the panel chosen that no longer shows, of
// the reason of the view (saveProblem), or of an answer on its way; and
// whether it says why at all, as it does in a line of its own where every
// panel shown is a table (Codex's review of the plan of U1, 1).
export function saveSays({ gone = false, problem = null, loading = false, allTables = false }) {
  const line = gone ? "view.save.gone" : problem ?? (loading ? "view.loading" : null);
  return { line, said: line !== null || allTables };
}

// What a press of the button of the saving does (stage U1 of v2.2.0): it
// saves, or it keeps a reason in the window until a choice of the window;
// none where the window says why by itself, so that the reason goes with
// what it says (the checker's review of the plan of U1, B). The panel chosen
// that is gone keeps its reason, as before; a picture that cannot be saved
// keeps that it changed only where the window says no reason, as does a name
// of the file that is not the one shown.
export function savePress({ gone = false, ready = false, said = false, name = null, shown = null }) {
  if (gone) {
    return { save: false, keep: "view.save.gone" };
  }
  if (!ready) {
    return { save: false, keep: said ? null : "view.save.changed" };
  }
  return name === shown ? { save: true, keep: null } : { save: false, keep: "view.save.changed" };
}

// The name of the file of a picture of another view (the checker's R2-2 and
// answer 2): the years compared, oldest first, as they were chosen, which can
// skip some, or the days of the races compared, never their names; the
// period of the points or of the ranges; and the keys of the items. None
// where any of them is not of its form, as for the panels (saveFileName).
export function saveViewFileName(view, { key = null, keys = [], years = [], days = [], start = null, end = null } = {}) {
  const items = view === "plot" ? keys : [key];
  if (!items.length || !items.every((each) => typeof each === "string" && ITEM_KEY.test(each))) {
    return null;
  }
  if (view === "compare") {
    if (years.length) {
      const sorted = years.map(String).sort();
      return sorted.every((year) => /^\d{4}$/.test(year)) ? `garmin-compare_${sorted.join("-")}_${key}.svg` : null;
    }
    const sorted = days.map(String).sort();
    return sorted.length && sorted.every((day) => ISO_DAY.test(day)) ? `garmin-compare-races_${sorted.join("_")}_${key}.svg` : null;
  }
  if (!ISO_DAY.test(String(start)) || !ISO_DAY.test(String(end))) {
    return null;
  }
  if (view === "plot") {
    return `garmin-plot_${start}_${end}_${items.join("-")}.svg`;
  }
  if (view === "shoes") {
    // The view by shoes (stage S1 of v2.2.0): its period and the key of the
    // distance, never the names of the shoes.
    return `garmin-shoes_${start}_${end}_${key}.svg`;
  }
  return view === "spread" ? `garmin-spread_${start}_${end}_${key}.svg` : null;
}

// The pieces of the line under a picture of another view (the checker's R2-2
// and answer 2): the years compared, oldest first, with the grain of their
// answer, or the days of the races compared, with the grain of their answer
// too from stage X3 of v2.3.0 (a week or a day); the period of the points or of
// the ranges, and for the ranges their width in the unit of the item
// (Codex's review of the plan of R2); then the activity types that the view
// asked for and the name and version of the app, as under the panels
// (saveFooter). ``separator`` is that of a list in the language, and
// ``daysSeparator`` that of a list of days, whose English words have commas.
export function saveViewFooter(view, { years = [], days = [], grain = null, start = null, end = null, key = null, answer = null, answerTypes, types, version, language, separator, daysSeparator = separator, conditions = null }) {
  const counted = Array.isArray(answerTypes) ? answerTypes : defaultTypes(types);
  const typesPiece = message("view.save.types", {}, { types: typesSummary(counted, types) });
  // The conditions follow the activity types (stage T1 of v2.2.0).
  const kinds = typeof conditions === "string" && conditions !== "" ? [typesPiece, message("view.save.conditions", {}, { conditions: plain(conditions) })] : [typesPiece];
  const app = typeof version === "string" && version !== "" ? message("view.save.app", { version }, { app: "app.title" }) : message("app.title");
  if (view === "compare") {
    return years.length
      ? [message("view.save.compare_years", { years: years.map(String).sort().join(separator) }), message("view.save.grain", {}, { grain: GRAIN_KEYS[grain] }), ...kinds, app]
      : [
          message("view.save.compare_races", { days: days.map(String).sort().map((day) => dateText(day, language)).join(daysSeparator) }),
          ...(Object.hasOwn(GRAIN_KEYS, grain) ? [message("view.save.grain", {}, { grain: GRAIN_KEYS[grain] })] : []),
          ...kinds,
          app,
        ];
  }
  // An answer without its days, of a period that the output does not reach,
  // has no line, as it has no picture to save and no name of a file (stage U1
  // of v2.2.0; Codex's review of the plan of U1, 2).
  if (!ISO_DAY.test(String(start)) || !ISO_DAY.test(String(end))) {
    return [];
  }
  const period = message("view.save.period", { from: dateText(start, language), to: dateText(end, language) });
  if (view === "shoes") {
    // By month, always (stage S1 of v2.2.0).
    return [period, message("view.save.grain", {}, { grain: GRAIN_KEYS.month }), ...kinds, app];
  }
  return view === "spread" ? [period, message("view.save.width", {}, { width: spreadWidthValue(key, answer, language) }), ...kinds, app] : [period, ...kinds, app];
}

// --- The view by shoes (stage S1 of v2.2.0) ---------------------------------

// Why the view by shoes cannot show, from what the server says of the shoes
// of an output ({count, too_large}): the key of the words, or null where it
// has shoes to show. The files of the shoes left out for their size are told
// apart (Codex's review of the plan of S1).
export function shoesWhy(shoes) {
  const known = shoes !== null && typeof shoes === "object";
  if (known && shoes.too_large === true) {
    return "view.other.shoes_too_large";
  }
  return known && Number.isInteger(shoes.count) && shoes.count > 0 ? null : "view.other.shoes_none";
}

// The name of a pair of shoes as the output writes it (or the words of a pair
// without one), and what tells it from the shoes of the same name, as the
// server says: the day of its start, or its number among them. The page cuts
// a long name, never what is added (the checker's review of the handling of
// Codex's review of the plan of S1).
export function shoeWords(shoe, language) {
  const name = typeof shoe.name === "string" && shoe.name !== "" ? plain(shoe.name) : message("view.shoes.unnamed");
  if (typeof shoe.day === "string" && ISO_DAY.test(shoe.day)) {
    return [name, message("view.shoes.started", { day: dateText(shoe.day, language) })];
  }
  return [name, Number.isInteger(shoe.number) ? message("view.shoes.number", { n: shoe.number }) : null];
}

// The whole name of a pair, as its table and the words read aloud say it.
export function shoeName(shoe, language) {
  const [name, added] = shoeWords(shoe, language);
  return added === null ? name : message("view.shoes.name_added", {}, { name, added });
}

// The line of the counts of the view by shoes.
export function shoesCount(answer) {
  return message("view.shoes.count", { shoes: answer.shoes.length, with: answer.with_shoes, all: answer.activities });
}

const SHOES_NOTES = [
  ["without_shoes", "view.shoes.note_without"],
  ["not_known", "view.shoes.note_unknown"],
  ["two_or_more", "view.shoes.note_two"],
  ["without_distance", "view.shoes.note_no_distance"],
  ["left_out", "view.shoes.note_left_out"],
];

// The notes of the view by shoes, under its rows or its tables and in a
// picture saved: what Garmin sets, always, and each count only where it is 1
// or more (the checker's review of the counts of S1).
export function shoesNotes(answer) {
  const notes = [message("view.shoes.note_garmin")];
  for (const [name, key] of SHOES_NOTES) {
    if (Number.isInteger(answer[name]) && answer[name] > 0) {
      notes.push(message(countKey(key, answer[name]), { n: answer[name] }));
    }
  }
  return notes;
}

// The value of a pair in the month of the cross line, as its row reads it.
export function shoesRead(period, value, language) {
  return message("view.shoes.read", {}, { period: periodMessage(period, "month", language), value: Number.isFinite(value) ? valueMessage("dist", value, language) : plain("—") });
}

// A day that Garmin sets, in the table: as the language writes it, or "—".
function shoeDay(iso, language) {
  return typeof iso === "string" && ISO_DAY.test(iso) ? plain(dateText(iso, language)) : plain("—");
}

// The maximum distance that Garmin sets, read in meters as Garmin names it,
// and shown in km as the distance of the panels: a rule of this table only,
// not of the items (Codex's review of the plan of S1); 0 as Garmin gives it,
// and "—" for none.
function shoeMaximum(meters, language) {
  return Number.isFinite(meters) ? valueMessage("dist", meters, language) : plain("—");
}

const SHOES_HEADS = [
  "view.shoes.head.shoe",
  "view.shoes.head.distance",
  "view.shoes.head.count",
  "view.shoes.head.first",
  "view.shoes.head.last",
  "view.shoes.head.begin",
  "view.shoes.head.end",
  "view.shoes.head.maximum",
];

// The tables of the view by shoes: a row a pair (its distance, activities,
// and days of first and last use in this period, then what Garmin sets), and
// a row a month with a column a pair, its distance and activities, so that
// the values of the charts are in a table too (Codex's review of the plan of
// S1). A month outside the use of a pair, without an activity, is "—".
export function shoesTables(answer, language) {
  const summary = {
    heads: SHOES_HEADS.map((key) => message(key)),
    rows: answer.shoes.map((shoe) => [
      shoeName(shoe, language),
      Number.isFinite(shoe.distance) ? valueMessage("dist", shoe.distance, language) : plain("—"),
      message("view.shoes.times", { n: shoe.activities }),
      shoeDay(shoe.first, language),
      shoeDay(shoe.last, language),
      shoeDay(shoe.begin, language),
      shoeDay(shoe.end, language),
      shoeMaximum(shoe.maximum, language),
    ]),
  };
  const months = {
    heads: [message("view.shoes.head.month"), ...answer.shoes.map((shoe) => shoeName(shoe, language))],
    rows: answer.periods.map((period, index) => [
      periodMessage(period, "month", language),
      ...answer.shoes.map((shoe) => {
        const count = shoe.activities_by_month[index];
        const value = shoe.values[index];
        if (!count && !Number.isFinite(value)) {
          return plain("—");
        }
        return message("view.shoes.month_cell", { n: count }, { value: Number.isFinite(value) ? valueMessage("dist", value, language) : plain("—") });
      }),
    ]),
  };
  return { summary, months };
}

// --- The work laps of the shoes (stage X11 of v2.3.0) ---------------------

// The sums of the work laps (Active and Interval, the person's choice of the
// samples of X11) of a pair of shoes or of the period, as the server gives
// them for the activities of one request (gui/shoe_work.py): they add up
// over the requests. The counts of the activities, and why one is not
// counted.
// The sums of the work laps, whole numbers all: the time in milliseconds,
// the distance in centimetres, and the heart rate in beats a minute times
// milliseconds, the units of the FIT file, so that the sums of the requests
// add up to those of one request exactly (Codex's eighth read of the diff of
// X11).
export const WORK_SUMS = ["laps", "time_ms", "time_laps", "distance_cm", "distance_laps", "paced_time_ms", "paced_distance_cm", "heart_bpm_ms", "heart_time_ms"];
export const WORK_RUN_COUNTS = ["counted", "no_work", "unknown_left", "unknown_laps", "no_pace"];
export const WORK_NOT_COUNTED = [
  "unknown_kinds",
  "no_laps",
  "key_shared",
  "no_link",
  "fit_missing",
  "fit_too_large",
  "fit_changed",
  "fit_too_many",
  "fit_not_activity",
  "laps_differ",
  "store_unreadable",
];
// Why the work laps cannot be counted at all, which the bar of the shoes says.
export const WORK_UNAVAILABLE = ["not_from_store", "no_store", "other_store", "store_unreadable", "too_many", "read_stale", "busy"];
// The words of each reason, of an activity not counted and of all.
export const WORK_REASON_KEYS = {
  unknown_kinds: "view.shoes.work.reason.unknown_kinds",
  no_laps: "view.shoes.work.reason.no_laps",
  key_shared: "view.shoes.work.reason.key_shared",
  no_link: "view.shoes.work.reason.no_link",
  fit_missing: "view.shoes.work.reason.fit_missing",
  fit_too_large: "view.shoes.work.reason.fit_too_large",
  fit_changed: "view.shoes.work.reason.fit_changed",
  fit_too_many: "view.shoes.work.reason.fit_too_many",
  fit_not_activity: "view.shoes.work.reason.fit_not_activity",
  laps_differ: "view.shoes.work.reason.laps_differ",
  store_unreadable: "view.shoes.work.reason.store_unreadable",
};
export const WORK_WHOLE_KEYS = {
  not_from_store: "view.shoes.work.whole.not_from_store",
  no_store: "view.shoes.work.whole.no_store",
  other_store: "view.shoes.work.whole.other_store",
  store_unreadable: "view.shoes.work.whole.store_unreadable",
  too_many: "view.shoes.work.whole.too_many",
  read_stale: "view.shoes.work.whole.read_stale",
  busy: "view.shoes.work.whole.busy",
};

function workSums(value, names) {
  if (value === null || typeof value !== "object" || value.not_counted === null || typeof value.not_counted !== "object") {
    return null;
  }
  const sums = {};
  for (const name of names) {
    const number = value[name];
    if (!Number.isSafeInteger(number) || number < 0) {
      return null;
    }
    sums[name] = number;
  }
  const notCounted = {};
  for (const [reason, count] of Object.entries(value.not_counted)) {
    if (!WORK_NOT_COUNTED.includes(reason) || !Number.isInteger(count) || count < 0) {
      return null;
    }
    notCounted[reason] = count;
  }
  return { ...sums, not_counted: notCounted };
}

// An answer of the work laps as the page takes it: the sums of each of the
// ``pairs`` pairs of the view and of the period, the activities in all, and
// where the next request starts (null after the last); or why they cannot be
// counted; null for an answer of another form, which the page takes as a
// stop.
export function workTaken(answer, pairs) {
  if (answer === null || typeof answer !== "object") {
    return null;
  }
  if (answer.status === "unavailable") {
    return WORK_UNAVAILABLE.includes(answer.reason) ? { reason: answer.reason } : null;
  }
  const whole = (value) => Number.isInteger(value) && value >= 0;
  if (answer.status !== "work" || !whole(answer.runs) || !whole(answer.from) || !(answer.next === null || (whole(answer.next) && answer.next > answer.from && answer.next < answer.runs))) {
    return null;
  }
  if (!Array.isArray(answer.pairs) || answer.pairs.length !== pairs) {
    return null;
  }
  const taken = answer.pairs.map((pair) => workSums(pair, [...WORK_SUMS, ...WORK_RUN_COUNTS]));
  const counts = workSums(answer.counts, [...WORK_SUMS, ...WORK_RUN_COUNTS, "two_pairs"]);
  if (taken.includes(null) || counts === null) {
    return null;
  }
  return { runs: answer.runs, from: answer.from, next: answer.next, pairs: taken, counts };
}

// Nothing counted yet, of a pair or of the period.
export function workEmpty(names = [...WORK_SUMS, ...WORK_RUN_COUNTS]) {
  return { ...Object.fromEntries(names.map((name) => [name, 0])), not_counted: {} };
}

// Two sums added, as the requests of one counting add up; null where a sum
// would pass the whole numbers that a number of the page holds exactly, so
// that the sums never depend on where the requests ended (Codex's ninth read
// of the diff of X11).
export function workAdd(total, part) {
  const sum = { ...total, not_counted: { ...total.not_counted } };
  for (const [name, value] of Object.entries(part)) {
    if (name === "not_counted") {
      for (const [reason, count] of Object.entries(value)) {
        sum.not_counted[reason] = (sum.not_counted[reason] ?? 0) + count;
        if (!Number.isSafeInteger(sum.not_counted[reason])) {
          return null;
        }
      }
    } else {
      sum[name] = (sum[name] ?? 0) + value;
      if (!Number.isSafeInteger(sum[name])) {
        return null;
      }
    }
  }
  return sum;
}

// The values of a sum as the table shows them, as lapTotals counts the laps
// of the window of the laps: the time (seconds) and the distance (metres) of
// the laps that have one, the average pace (seconds a metre) of the laps that
// have both (of a distance above 0), the heart rate weighted by the time;
// null where no lap has them; and the activities counted and not. From the
// whole numbers of the sums only, so that they do not depend on where the
// requests ended.
export function workValues(sum) {
  return {
    distance: sum.distance_laps > 0 ? sum.distance_cm / 100 : null,
    time: sum.time_laps > 0 ? sum.time_ms / 1000 : null,
    pace: sum.paced_distance_cm > 0 ? sum.paced_time_ms / sum.paced_distance_cm / 10 : null,
    heart: sum.heart_time_ms > 0 ? sum.heart_bpm_ms / sum.heart_time_ms : null,
    counted: sum.counted,
    notCounted: Object.values(sum.not_counted).reduce((total, count) => total + count, 0),
  };
}

const SHOES_WORK_HEADS = [
  "view.shoes.head.shoe",
  "view.shoes.work.head.distance",
  "view.shoes.work.head.time",
  "view.shoes.work.head.pace",
  "view.shoes.work.head.heart",
  "view.shoes.work.head.counted",
  "view.shoes.work.head.not_counted",
];

// The table of the work laps: a row a pair, in the order of the view, its
// work distance, time, average pace, and heart rate, and its activities
// counted and not, from the sums of each pair (``sums``, in that order).
export function shoesWorkTable(answer, sums, language) {
  const text = (column, value) => (Number.isFinite(value) ? plain(lapText(column, value, language)) : plain("—"));
  return {
    heads: SHOES_WORK_HEADS.map((key) => message(key)),
    rows: answer.shoes.map((shoe, index) => {
      const values = workValues(sums[index]);
      return [
        shoeName(shoe, language),
        Number.isFinite(values.distance) ? valueMessage("dist", values.distance, language) : plain("—"),
        text("time", values.time),
        text("pace", values.pace),
        text("heart", values.heart),
        plain(countText(values.counted, language)),
        plain(countText(values.notCounted, language)),
      ];
    }),
  };
}

// The lines of the work laps under the tables: which values the table of the
// work laps holds, and the activities counted and not, by reason (in the
// order of WORK_NOT_COUNTED, each a message for the page to join); then the
// more that the info button opens: the activities whose laps of no known kind
// were left out, those with no work lap, those not in the average pace, the
// activities of two pairs, and how an activity is counted.
export function shoesWorkLines(counts) {
  const n = (value) => ({ n: value });
  const reasons = WORK_NOT_COUNTED.filter((reason) => counts.not_counted[reason] > 0).map((reason) =>
    message(WORK_REASON_KEYS[reason], n(counts.not_counted[reason])),
  );
  const notCounted = Object.values(counts.not_counted).reduce((total, count) => total + count, 0);
  const more = [];
  if (counts.unknown_left > 0) {
    more.push(message("view.shoes.work.unknown_left", { n: counts.unknown_left, m: counts.unknown_laps }));
  }
  if (counts.no_work > 0) {
    more.push(message("view.shoes.work.no_work", n(counts.no_work)));
  }
  if (counts.no_pace > 0) {
    more.push(message("view.shoes.work.no_pace", n(counts.no_pace)));
  }
  if (counts.two_pairs > 0) {
    more.push(message("view.shoes.work.two_pairs", n(counts.two_pairs)));
  }
  more.push(message("view.shoes.work.all_work"), message("view.shoes.work.not_drawn"), message("view.shoes.work.kinds"));
  return {
    shown: message("view.shoes.work.shown"),
    counted: notCounted > 0
      ? { key: "view.shoes.work.counted", params: { n: counts.counted, m: notCounted }, reasons }
      : { key: "view.shoes.work.counted_all", params: { n: counts.counted }, reasons: [] },
    more,
  };
}

// What the bar says before the work laps are read, from what the answer of
// the shoes says (``work``): the activities to read and those known not to be
// read; or why they cannot be read at all: an output made without the
// Snapshot Store, more activities than one counting reads, or none to read.
export function shoesWorkBefore(work) {
  if (work === null || typeof work !== "object" || !Number.isInteger(work.runs) || !Number.isInteger(work.known) || !Number.isInteger(work.limit)) {
    return { why: "view.shoes.work.none" };
  }
  if (work.reason === "not_from_store") {
    return { why: WORK_WHOLE_KEYS.not_from_store };
  }
  if (work.runs > work.limit) {
    return { why: WORK_WHOLE_KEYS.too_many, params: { n: work.runs, max: work.limit } };
  }
  const read = work.runs - work.known;
  if (read <= 0) {
    return { why: "view.shoes.work.none" };
  }
  return work.known > 0
    ? { line: message("view.shoes.work.before_known", { n: read, m: work.known }) }
    : { line: message("view.shoes.work.before", { n: read }) };
}

// --- The conditions on the activities (stage T1 of v2.2.0) ----------------

// The limits of the conditions, as view/series.py has them; the server checks
// them again (CONDITIONS_INVALID).
export const MAX_CONDITION_TEXT = 60;
export const MAX_CONDITION_WORDS = 10;
export const MAX_DISTANCE_METRES = 1_000_000;
export const MAX_TIME_MINUTES = 6_000;
// The characters that the words of a name cannot hold, as common/names.py
// counts them (A-1 of the checker's review of the plan of T1): the controls,
// the separators of lines and paragraphs, and the characters that change the
// direction of text.
export const UNSAFE_CHARACTER = /[\p{Cc}\p{Zl}\p{Zp}\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/u;
// The spaces at the ends of the words of a name, as Python's str.strip
// takes them on the server: the trim() of the page takes U+FEFF too, which
// the server keeps, so that the page counted a word fewer there (the
// checker's review of the diff of T1).
export const CONDITION_SPACE = /[\t-\r\x1C-\x20\x85\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/u;
const SPACES_AT_THE_ENDS = new RegExp(`^(?:${CONDITION_SPACE.source})+|(?:${CONDITION_SPACE.source})+$`, "gu");
const CONDITION_SEPARATORS = /[、,]/u;
const CONDITION_KEYS = ["name", "distance", "time"];
// The words of why the boxes cannot be used, by the unit of the box and the
// problem of its number, and of bounds the wrong way, by the condition.
const CONDITION_PROBLEM_KEYS = {
  km: { number: "view.conditions.problem.km_number", fine: "view.conditions.problem.km_fine", large: "view.conditions.problem.km_large" },
  min: { number: "view.conditions.problem.min_number", fine: "view.conditions.problem.min_fine", large: "view.conditions.problem.min_large" },
};
const CONDITION_ORDER_KEYS = { distance: "view.conditions.problem.distance_order", time: "view.conditions.problem.time_order" };
// The words of a distance and of a time, from and to, from only, or to only.
const CONDITION_TEXT_KEYS = {
  distance: { range: "view.conditions.text.distance_range", from: "view.conditions.text.distance_from", to: "view.conditions.text.distance_to" },
  time: { range: "view.conditions.text.time_range", from: "view.conditions.text.time_from", to: "view.conditions.text.time_to" },
};

// The words of the name of conditions as the page counts them: the text in
// NFKC (so that the half-width ､ and the full-width ， split too), split at 、
// and ",", each without the spaces at its ends (stripSpaces), without the
// empty words and those the same in lower case as one before. Only the server
// compares names (case folded), so the page counts at least as many words as
// it does.
// A text without the spaces at its ends, as the server takes them
// (CONDITION_SPACE).
export function stripSpaces(text) {
  return String(text).replace(SPACES_AT_THE_ENDS, "");
}

export function conditionWords(text) {
  const words = [];
  for (const part of String(text ?? "").normalize("NFKC").split(CONDITION_SEPARATORS)) {
    const word = stripSpaces(part);
    if (word !== "" && !words.some((other) => other.toLowerCase() === word.toLowerCase())) {
      words.push(word);
    }
  }
  return words;
}

// A number of a box of the conditions (A-2 of the checker's review of the plan
// of T1): the text in NFKC (full-width digits too) without the spaces at its
// ends; empty is no bound. Kilometres ("km") take up to three decimals and
// become whole metres from their digits, never by a multiplication of floating
// numbers (1.005 km are 1,005 m); minutes ("min") are whole. {value}, null for
// no bound, or {problem}: "number", "fine", or "large".
export function conditionNumber(text, unit) {
  const value = String(text ?? "").normalize("NFKC").trim();
  if (value === "") {
    return { value: null };
  }
  if (unit === "km") {
    const found = /^(\d*)(?:\.(\d*))?$/.exec(value);
    if (found === null || (found[1] === "" && (found[2] ?? "") === "")) {
      return { problem: "number" };
    }
    const decimals = found[2] ?? "";
    if (decimals.length > 3) {
      return { problem: "fine" };
    }
    const metres = Number(found[1] || "0") * 1000 + Number(decimals.padEnd(3, "0"));
    return metres > MAX_DISTANCE_METRES ? { problem: "large" } : { value: metres };
  }
  if (!/^\d+$/.test(value)) {
    return { problem: /^\d*\.\d*$/.test(value) && /\d/.test(value) ? "fine" : "number" };
  }
  const minutes = Number(value);
  return minutes > MAX_TIME_MINUTES ? { problem: "large" } : { value: minutes };
}

// The conditions that the boxes of the window give, in the form of a request:
// {conditions}, null where they give none; or {problem}, the key of the words
// that say why, checked before they are sent, so that the server refuses none
// (A-1 and A-2 of the checker's review of the plan of T1).
export function conditionsFromBoxes({ name = "", distanceFrom = "", distanceTo = "", timeFrom = "", timeTo = "" } = {}) {
  const conditions = {};
  const text = stripSpaces(name ?? "");
  if (text !== "") {
    if ([...text].length > MAX_CONDITION_TEXT) {
      return { problem: "view.conditions.problem.name_long" };
    }
    if (UNSAFE_CHARACTER.test(text)) {
      return { problem: "view.conditions.problem.name_character" };
    }
    const words = conditionWords(text);
    if (words.length > MAX_CONDITION_WORDS) {
      return { problem: "view.conditions.problem.name_words" };
    }
    if (words.length) {
      conditions.name = text;
    }
  }
  for (const [key, from, to, unit] of [
    ["distance", distanceFrom, distanceTo, "km"],
    ["time", timeFrom, timeTo, "min"],
  ]) {
    const low = conditionNumber(from, unit);
    const high = conditionNumber(to, unit);
    const problem = low.problem ?? high.problem;
    if (problem !== undefined) {
      return { problem: CONDITION_PROBLEM_KEYS[unit][problem] };
    }
    if (low.value !== null && high.value !== null && low.value > high.value) {
      return { problem: CONDITION_ORDER_KEYS[key] };
    }
    if (low.value !== null || high.value !== null) {
      conditions[key] = [low.value, high.value];
    }
  }
  return { conditions: Object.keys(conditions).length ? conditions : null };
}

// Whole metres as kilometres, as the boxes and the words write them: no more
// decimals than they have (1,005 m are 1.005, 18,000 m are 18).
export function kmText(metres) {
  const whole = Math.floor(metres / 1000);
  const rest = metres % 1000;
  return rest === 0 ? String(whole) : `${whole}.${String(rest).padStart(3, "0").replace(/0+$/, "")}`;
}

// The boxes of the window for conditions in the form of a request: what they
// show when the window opens, or closes with words that cannot be used.
export function boxesOfConditions(conditions) {
  const bound = (pair, index, text) => (Array.isArray(pair) && Number.isInteger(pair[index]) ? text(pair[index]) : "");
  return {
    name: typeof conditions?.name === "string" ? conditions.name : "",
    distanceFrom: bound(conditions?.distance, 0, kmText),
    distanceTo: bound(conditions?.distance, 1, kmText),
    timeFrom: bound(conditions?.time, 0, String),
    timeTo: bound(conditions?.time, 1, String),
  };
}

// One text for conditions, which the keys of what the page asked and drew take
// (Codex's review of the plan of T1): "null" for none.
export function conditionsKey(conditions) {
  if (conditions === null || conditions === undefined) {
    return "null";
  }
  return JSON.stringify([conditions.name ?? null, conditions.distance ?? null, conditions.time ?? null]);
}

// The conditions that the settings remember, as the page opens with them: the
// whole of them in the form of a request, as the boxes would give them, or
// null, so that the next opening has none, never other conditions than those
// chosen.
export function conditionsToOpen(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }
  const keys = Object.keys(value);
  if (!keys.length || keys.some((key) => !CONDITION_KEYS.includes(key))) {
    return null;
  }
  if ("name" in value && typeof value.name !== "string") {
    return null;
  }
  for (const key of ["distance", "time"]) {
    if (key in value) {
      const pair = value[key];
      if (!Array.isArray(pair) || pair.length !== 2 || pair.some((bound) => bound !== null && (!Number.isInteger(bound) || bound < 0))) {
        return null;
      }
    }
  }
  const { conditions, problem } = conditionsFromBoxes(boxesOfConditions(value));
  return problem === undefined && conditionsKey(conditions) === conditionsKey(value) ? conditions : null;
}

// How many conditions there are: the name, the distance, and the time.
export function conditionsCount(conditions) {
  return conditions ? CONDITION_KEYS.filter((key) => conditions[key] !== undefined).length : 0;
}

// The pieces of the words of conditions, as the line, the full screen, and a
// picture say them: the words of the name as they were written (one, or any
// of several), and the distance and the time from and to.
export function conditionsParts(conditions) {
  const parts = [];
  if (typeof conditions?.name === "string") {
    const key = conditionWords(conditions.name).length > 1 ? "view.conditions.text.name_any" : "view.conditions.text.name";
    parts.push(message(key, {}, { words: plain(conditions.name) }));
  }
  for (const [key, text] of [
    ["distance", kmText],
    ["time", String],
  ]) {
    const pair = conditions?.[key];
    if (!Array.isArray(pair)) {
      continue;
    }
    const [low, high] = pair;
    const how = low !== null && high !== null ? "range" : low !== null ? "from" : "to";
    parts.push(message(CONDITION_TEXT_KEYS[key][how], {}, { from: plain(low === null ? "" : text(low)), to: plain(high === null ? "" : text(high)) }));
  }
  return parts;
}

// What the line of the conditions says after their words: how many of the
// activities counted in the days of the answer drawn meet them ("whole" for
// the views that do not use the period), and that the words of the name were
// not used where the names could not be read; nothing without counts (the
// numbers on their way, or no panels).
export function conditionsCounts(counts, whole) {
  if (counts === null || typeof counts !== "object" || !Number.isInteger(counts.counted) || !Number.isInteger(counts.met)) {
    return [];
  }
  const lines = [message(whole ? "view.conditions.line.whole" : "view.conditions.line.period", { n: counts.counted, m: counts.met })];
  if (counts.name === "unread") {
    lines.push(message("view.conditions.line.unread"));
  }
  return lines;
}

// Whether the answer drawn, of the conditions of the page, did not use the
// words of the name, as the names could not be read (stage U1 of v2.2.0):
// what the line at the top of the full screen says too, as the line under the
// bar does, and never of an answer of other conditions, as one on its way is
// (the checker's review of the plan of U1, 6).
export function conditionsUnread(counts, conditions) {
  return counts !== null && typeof counts === "object" && conditionsKey(counts.asked ?? null) === conditionsKey(conditions) && counts.name === "unread";
}

// --- The laps of an activity (stage X10 of v2.3.0) --------------------------

// The kinds of the laps that the server gives (gui/fit_reading.py), in the
// order of the summary: as a workout goes, then the laps of no known kind.
export const LAP_KINDS = ["warmup", "active", "interval", "recovery", "rest", "cooldown", "unknown"];
// Why the laps of an activity cannot be shown (LAP_REASONS of gui/server.py),
// and those that the list tells before its button is pressed, in the order
// in which the server looks at them.
export const LAP_REASONS = [
  "not_from_store",
  "no_store",
  "other_store",
  "store_unreadable",
  "no_link",
  "key_shared",
  "fit_missing",
  "fit_too_large",
  "fit_changed",
  "fit_too_many",
  "fit_not_activity",
  "laps_differ",
  "read_stale",
  "busy",
];
export const LIST_LAP_REASONS = ["key_shared", "not_from_store"];
// The words of the kinds, Garmin's (the person's answer of stage X8), and of
// the reasons: those of the window, and those under the list for the rows
// whose button cannot be pressed and for a list asked for again.
export const LAP_KIND_KEYS = {
  warmup: "view.laps.kind.warmup",
  active: "view.laps.kind.active",
  interval: "view.laps.kind.interval",
  recovery: "view.laps.kind.recovery",
  rest: "view.laps.kind.rest",
  cooldown: "view.laps.kind.cooldown",
  unknown: "view.laps.kind.unknown",
};
export const LAP_REASON_KEYS = {
  not_from_store: "view.laps.reason.not_from_store",
  no_store: "view.laps.reason.no_store",
  other_store: "view.laps.reason.other_store",
  store_unreadable: "view.laps.reason.store_unreadable",
  no_link: "view.laps.reason.no_link",
  key_shared: "view.laps.reason.key_shared",
  fit_missing: "view.laps.reason.fit_missing",
  fit_too_large: "view.laps.reason.fit_too_large",
  fit_changed: "view.laps.reason.fit_changed",
  fit_too_many: "view.laps.reason.fit_too_many",
  fit_not_activity: "view.laps.reason.fit_not_activity",
  laps_differ: "view.laps.reason.laps_differ",
  busy: "view.laps.reason.busy",
};
// The heads of the columns of the two tables of the window.
export const LAP_HEAD_KEYS = {
  kind: "view.laps.head.kind",
  laps: "view.laps.head.laps",
  number: "view.laps.head.number",
  time: "view.laps.head.time",
  distance: "view.laps.head.distance",
  avg_pace: "view.laps.head.avg_pace",
  pace: "view.laps.head.pace",
  heart: "view.laps.head.heart",
  max: "view.laps.head.max",
  cadence: "view.laps.head.cadence",
};
export const LIST_LAP_KEYS = {
  key_shared: "view.list.laps_key_shared",
  not_from_store: "view.list.laps_not_from_store",
  read_stale: "view.list.laps_stale",
};
// The cadence of a lap of a running activity in the FIT file is of one foot
// (avg_running_cadence, strides a minute, in the FIT profile); the window
// shows steps a minute, as the watch does (the FIT SDK's profile.py and
// Garmin's manuals; stage X10).
export const LAP_CADENCE_FACTOR = 2;
// The values of a lap that the answer gives, each a number of 0 or more or
// null.
const LAP_NUMBERS = ["elapsed_s", "timer_s", "distance_m", "avg_heart_rate", "max_heart_rate", "avg_cadence", "avg_speed"];

// An answer of the laps as the page takes it: the laps, each of a known kind
// and of the values that the answer gives, with the counts that agree with
// them; or why they cannot be shown; null for an answer of another form,
// which the page takes as a stop.
export function lapsTaken(answer) {
  if (answer === null || typeof answer !== "object") {
    return null;
  }
  if (answer.status === "unavailable") {
    return LAP_REASONS.includes(answer.reason) ? { reason: answer.reason } : null;
  }
  if (answer.status !== "laps" || !Array.isArray(answer.laps)) {
    return null;
  }
  const number = (value) => value === null || (typeof value === "number" && Number.isFinite(value) && value >= 0);
  const good = answer.laps.every(
    (lap) => lap !== null && typeof lap === "object" && LAP_KINDS.includes(lap.kind) && LAP_NUMBERS.every((name) => number(lap[name])),
  );
  if (!good) {
    return null;
  }
  const unknown = answer.laps.filter((lap) => lap.kind === "unknown").length;
  if (answer.counts?.laps !== answer.laps.length || answer.counts?.unknown_kind !== unknown) {
    return null;
  }
  return { laps: answer.laps };
}

// The summary of the laps: a row for each kind that the laps have, in the
// order of LAP_KINDS, then one of all the laps (kind null), as the page
// counts the panels (view/series.py): the time is the timer time, without the
// pauses; the average pace is the total time over the total distance of the
// laps that have both, of a distance above 0 (a lap of no distance, as a
// rest standing, is left out of it); the average heart rate is weighted by
// the timer time of the laps that have both; null where no lap has them.
export function lapsSummary(laps) {
  const kinds = LAP_KINDS.filter((kind) => laps.some((lap) => lap.kind === kind));
  return [...kinds.map((kind) => ({ kind, ...lapTotals(laps.filter((lap) => lap.kind === kind)) })), { kind: null, ...lapTotals(laps) }];
}

function lapTotals(laps) {
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const timed = laps.filter((lap) => lap.timer_s !== null);
  const measured = laps.filter((lap) => lap.distance_m !== null);
  const paced = laps.filter((lap) => lap.timer_s !== null && lap.distance_m > 0);
  const hearts = laps.filter((lap) => lap.timer_s > 0 && lap.avg_heart_rate !== null);
  const pacedDistance = sum(paced.map((lap) => lap.distance_m));
  const heartTime = sum(hearts.map((lap) => lap.timer_s));
  return {
    laps: laps.length,
    time: timed.length ? sum(timed.map((lap) => lap.timer_s)) : null,
    distance: measured.length ? sum(measured.map((lap) => lap.distance_m)) : null,
    pace: pacedDistance > 0 ? sum(paced.map((lap) => lap.timer_s)) / pacedDistance : null,
    heart: heartTime > 0 ? sum(hearts.map((lap) => lap.avg_heart_rate * lap.timer_s)) / heartTime : null,
  };
}

// The rows of the table of the laps, in the order of the FIT file: the
// number of each lap, its kind, its timer time, distance, pace (its timer
// time over its distance; none without a distance), average and maximum heart
// rate, and cadence: that of the output times ``factor``, or none where
// ``factor`` is null (an activity that is not of a running type).
export function lapRows(laps, factor) {
  return laps.map((lap, index) => ({
    number: index + 1,
    kind: lap.kind,
    time: lap.timer_s,
    distance: lap.distance_m,
    pace: lap.timer_s !== null && lap.distance_m > 0 ? lap.timer_s / lap.distance_m : null,
    heart: lap.avg_heart_rate,
    max: lap.max_heart_rate,
    cadence: factor === null || lap.avg_cadence === null ? null : lap.avg_cadence * factor,
  }));
}

// What the window says under the summary: how many laps are of no known
// kind, how many have no distance and are left out of the average pace, and
// the one kind of all the laps where more than one lap and all of one known
// kind (a run without a workout, mostly).
export function lapsNotes(laps) {
  const kinds = new Set(laps.map((lap) => lap.kind));
  return {
    unknown: laps.filter((lap) => lap.kind === "unknown").length,
    unpaced: laps.filter((lap) => !(lap.distance_m > 0)).length,
    one: laps.length > 1 && kinds.size === 1 && !kinds.has("unknown") ? laps[0].kind : null,
  };
}

// The lines under the summary, as messages: the one kind of all the laps,
// and the counts of the laps of no known kind and of no distance, with their
// words for one.
export function lapsNoteMessages(laps, language) {
  const notes = lapsNotes(laps);
  const n = (value) => countText(value, language);
  const lines = [];
  if (notes.one !== null) {
    lines.push(message("view.laps.one_kind", {}, { kind: message(LAP_KIND_KEYS[notes.one]) }));
  }
  if (notes.unknown > 0) {
    lines.push(message(countKey("view.laps.unknown_note", notes.unknown), { n: n(notes.unknown) }));
  }
  if (notes.unpaced > 0) {
    lines.push(message(countKey("view.laps.no_distance", notes.unpaced), { n: n(notes.unpaced) }));
  }
  return lines;
}

// A value of the laps as the window writes it: a time as a clock, a distance
// in km with two digits, a pace in minutes and seconds a km, a heart rate and
// a cadence as whole numbers; null for none.
export function lapText(column, value, language) {
  if (!Number.isFinite(value)) {
    return null;
  }
  if (column === "time") {
    return clockSeconds(value);
  }
  if (column === "pace") {
    return clockSeconds(value * 1000);
  }
  if (column === "distance") {
    return `${numberFormat(language, 2).format(value / 1000)} km`;
  }
  return numberFormat(language, 0).format(value);
}

// --- The records that changed since the output before (stage X7 of v2.3.0) --

// Why the output shown cannot be compared with the output before it, as the
// server says (gui/outputs.py output_before and change_reasons), under the
// item of the menu of the other views: a message, or null where it can.
const CHANGES_WHY_KEYS = {
  none: "view.other.changes_none",
  not_remembered: "view.other.changes_not_remembered",
  no_summary: "view.other.changes_no_summary",
};

function joinedWords(parts) {
  return parts.reduce((a, b) => message("change.records.join", {}, { a, b }));
}

export function changesWhy(changes) {
  const known = changes !== null && typeof changes === "object";
  if (known && (changes.state === "ready" || changes.state === "unreadable")) {
    return null;
  }
  if (known && changes.state === "differs" && typeof changes.before === "string") {
    const reasons = (Array.isArray(changes.reasons) ? changes.reasons : [])
      .filter((reason) => Object.hasOwn(CHANGE_REASON_KEYS, reason))
      .map((reason) => message(CHANGE_REASON_KEYS[reason]));
    if (reasons.length) {
      return message("view.other.changes_differs", {}, { name: plain(changes.before), reasons: joinedWords(reasons) });
    }
  }
  return message(known && Object.hasOwn(CHANGES_WHY_KEYS, changes.state) ? CHANGES_WHY_KEYS[changes.state] : "view.other.changes_none");
}

// What the server says of the comparison, as the menu keeps it from the
// answer of the changes: the state, the name of the output before, and the
// reasons; a reading of the output before that failed keeps its item.
export function changesAvailableFrom(answer) {
  return { state: answer.state === "unreadable" ? "ready" : answer.state, before: answer.before ?? null, reasons: answer.reasons ?? [] };
}

// The line of the two outputs compared, under the title.
export function changesOutputs(answer) {
  return message("view.changes.outputs", {}, { before: plain(answer.before ?? "—"), now: plain(answer.now ?? "—") });
}

// The date and time of an activity in the lists of the changes, which go
// across the periods: as the list of a period writes it, with the year; the
// date alone where the output has no time of the day.
export function changesWhen(when, language) {
  const moment = typeof when?.datetime === "string" ? LOCAL_MOMENT.exec(when.datetime) : null;
  const iso = moment !== null ? moment[1] : typeof when?.day === "string" && ISO_DAY.test(when.day) ? when.day : null;
  if (iso === null) {
    return plain("—");
  }
  const day = utcDate(iso);
  const date = dateFormat(language, "numeric_day").format(day);
  const weekday = dateFormat(language, "weekday").format(day);
  return moment === null
    ? message("view.compare.calendar_day", { date, weekday })
    : message("view.list.moment", { date, weekday, time: `${Number(moment[2])}:${moment[3]}` });
}

// A value of an activity with its unit, as a panel writes it; the time as
// the list writes it; a dash for none.
function changesValue(key, value, language) {
  if (!Number.isFinite(value)) {
    return plain("—");
  }
  return key === "time" ? plain(clockSeconds(value)) : valueMessage(key, value, language);
}

function changesName(name) {
  return typeof name === "string" && name !== "" ? plain(name) : plain("—");
}

// The shoes of an activity: the names of its pairs, as the view by shoes says
// them, and that it has a link that tells no shoe; none where it has neither.
function changesShoes(value, shoes, language) {
  const words = (Array.isArray(value?.shoes) ? value.shoes : [])
    .map((place) => shoes[place])
    .filter((shoe) => shoe !== null && typeof shoe === "object")
    .map((shoe) => shoeName(shoe, language));
  if (value?.unknown === true) {
    words.push(message("view.changes.unknown_shoes"));
  }
  return words.length ? joinedWords(words) : message("view.changes.no_shoes");
}

// The name of a field of an activity that changed, as the list names it.
function changesField(field) {
  if (field === "when") {
    return message("view.list.when");
  }
  if (field === "type") {
    return message("view.list.type");
  }
  if (field === "name") {
    return message("view.list.name");
  }
  if (field === "shoes") {
    return message("view.changes.column.shoes");
  }
  return Object.hasOwn(ITEM_KEYS, field) ? message(ITEM_KEYS[field]) : plain(field);
}

function changesFieldValue(field, value, shoes, language) {
  if (field === "when") {
    return changesWhen(value, language);
  }
  if (field === "type") {
    return typeof value === "string" ? typeMessage(value) : plain("—");
  }
  if (field === "name") {
    return changesName(value);
  }
  if (field === "shoes") {
    return changesShoes(value, shoes, language);
  }
  return changesValue(field, value, language);
}

// A field of a pair of shoes that changed, and its value: a day as the view
// by shoes writes it, the maximum distance as a distance.
const PAIR_FIELD_KEYS = {
  name: "view.list.name",
  begin: "view.changes.field.begin",
  end: "view.changes.field.end",
  maximum: "view.changes.field.maximum",
};

function pairValue(field, value, language) {
  if (field === "maximum") {
    return changesValue("dist", value, language);
  }
  if (field === "begin" || field === "end") {
    return typeof value === "string" && ISO_DAY.test(value) ? plain(dateText(value, language)) : plain("—");
  }
  return changesName(value);
}

// The lists of the changes, each with its title (and its count), the heads of
// its columns, and its rows of cells; a list without a row is left out. The
// rows beyond those that the server gives are said under their list.
export function changesTables(answer, language) {
  const before = Array.isArray(answer?.shoes_before) ? answer.shoes_before : [];
  const now = Array.isArray(answer?.shoes_now) ? answer.shoes_now : [];
  const count = (value) => (Number.isInteger(value) && value > 0 ? value : 0);
  const more = (name) => (count(answer?.more?.[name]) > 0 ? message("view.changes.more", { n: answer.more[name] }) : null);
  const activityHeads = [message("view.list.when"), message("view.list.name"), message("view.list.type"), message(ITEM_KEYS.dist), message(ITEM_KEYS.time), message("view.changes.column.shoes")];
  const activityRow = (entry, shoes) => [
    changesWhen(entry, language),
    changesName(entry.name),
    typeof entry.type === "string" ? typeMessage(entry.type) : plain("—"),
    changesValue("dist", entry.values?.dist, language),
    changesValue("time", entry.values?.time, language),
    changesShoes(entry, shoes, language),
  ];
  const tables = [];
  if (count(answer?.added) > 0) {
    tables.push({ name: "added", title: message("view.changes.added", { n: answer.added }), heads: activityHeads, rows: (answer.list_added ?? []).map((entry) => activityRow(entry, now)), more: more("added") });
  }
  if (count(answer?.changed) > 0) {
    tables.push({
      name: "changed",
      title: message("view.changes.changed", { n: answer.changed }),
      heads: [message("view.list.when"), message("view.list.name"), message("view.changes.column.field"), message("view.changes.column.before"), message("view.changes.column.now")],
      rows: (answer.list_changed ?? []).flatMap((entry) =>
        (entry.fields ?? []).map((change) => [
          changesWhen(entry, language),
          changesName(entry.name),
          changesField(change.field),
          changesFieldValue(change.field, change.before, before, language),
          changesFieldValue(change.field, change.now, now, language),
        ]),
      ),
      more: more("changed"),
    });
  }
  if (count(answer?.shoes_changed) > 0) {
    tables.push({
      name: "shoes_changed",
      title: message("view.changes.shoes_changed", { n: answer.shoes_changed }),
      heads: [message("view.list.when"), message("view.list.name"), message("view.changes.column.shoes_before"), message("view.changes.column.shoes_now")],
      rows: (answer.list_shoes_changed ?? []).map((entry) => [changesWhen(entry, language), changesName(entry.name), changesShoes(entry.before, before, language), changesShoes(entry.now, now, language)]),
      more: more("shoes_changed"),
    });
  }
  if (count(answer?.removed) > 0) {
    tables.push({ name: "removed", title: message("view.changes.removed", { n: answer.removed }), heads: activityHeads, rows: (answer.list_removed ?? []).map((entry) => activityRow(entry, before)), more: more("removed") });
  }
  const pairs = answer?.pairs ?? {};
  const pairCount = count(pairs.added) + count(pairs.changed) + count(pairs.removed);
  if (pairCount > 0) {
    const rows = [];
    for (const entry of answer.list_pairs ?? []) {
      if (entry.kind === "added" && now[entry.pair]) {
        const begin = now[entry.pair].begin;
        rows.push([
          shoeName(now[entry.pair], language),
          message("view.changes.pair_added"),
          plain("—"),
          typeof begin === "string" && ISO_DAY.test(begin) ? message("view.changes.from_day", { date: dateText(begin, language) }) : plain("—"),
        ]);
      } else if (entry.kind === "removed" && before[entry.before_pair]) {
        rows.push([shoeName(before[entry.before_pair], language), message("view.changes.pair_removed"), plain("—"), plain("—")]);
      } else if (entry.kind === "changed" && now[entry.pair]) {
        for (const change of entry.fields ?? []) {
          rows.push([
            shoeName(now[entry.pair], language),
            Object.hasOwn(PAIR_FIELD_KEYS, change.field) ? message(PAIR_FIELD_KEYS[change.field]) : plain(change.field),
            pairValue(change.field, change.before, language),
            pairValue(change.field, change.now, language),
          ]);
        }
      }
    }
    tables.push({
      name: "pairs",
      title: message("view.changes.pairs", { n: pairCount }),
      heads: [message("view.changes.column.shoes"), message("view.changes.column.field"), message("view.changes.column.before"), message("view.changes.column.now")],
      rows,
      more: more("pairs"),
    });
  }
  return tables;
}

// The lines above the lists: the numbers of the changes, as the
// normalization page says them, or why the outputs were not compared.
export function changesLines(answer) {
  if (answer?.state === "ready") {
    return changeCountLines(answer).lines;
  }
  if (answer?.state === "unreadable") {
    return [message("view.changes.unreadable", { code: typeof answer.code === "string" ? answer.code : "—" }, { name: plain(answer.before ?? "—") })];
  }
  return [changesWhy(answer)];
}

// The notes under the lists, where the outputs were compared: what is
// compared and what is not, the outputs of Snapshots, and the records
// without an id.
export function changesNotes(answer) {
  if (answer?.state !== "ready") {
    return [];
  }
  return [message("view.changes.note"), message("view.changes.note_snapshots"), message("view.changes.note_ids")];
}

// Where a window of the right column of the view page goes (stage X12d1 of
// v2.3.0). The column hides what goes out of it, and a window under the row
// above the panels was cut in a narrow window (its left, from a width of
// 1000 pixels of the page) or left too low to read (60 pixels at 640).
// ``pop`` is the box of the window as its rules place it (its left, right,
// and top, in pixels of the page; the page first makes it no wider than the
// column), ``column`` the box of the column inside its padding (its left,
// right, and top), ``floor`` the top of the bar at the bottom of the page
// (or the bottom of the window of the browser), and ``need`` the height of
// what the window holds. The window moves back into the column where it goes
// out of its left or right (``dx``, to the right where positive) and, where
// less than POP_ROOM pixels (or what it holds, where less) are left under
// it above the floor, up inside the column (``dy``), no higher than the top
// of the column; ``maxHeight`` is the room from its top then down to the
// floor, POP_GAP above it, as before. A window inside the column, as the
// window of the saving that the page places itself, does not move.
export const POP_ROOM = 240;
export const POP_GAP = 12;

export function popPlace(pop, column, floor, need = POP_ROOM) {
  let dx = 0;
  if (pop.left < column.left) {
    dx = column.left - pop.left;
  } else if (pop.right > column.right) {
    dx = Math.max(column.left - pop.left, column.right - pop.right);
  }
  const room = floor - pop.top - POP_GAP;
  const wanted = Math.min(POP_ROOM, Math.max(0, need));
  const dy = room < wanted ? Math.max(0, Math.min(pop.top - column.top, wanted - room)) : 0;
  return { dx, dy, maxHeight: Math.max(0, Math.floor(floor - (pop.top - dy) - POP_GAP)) };
}
