import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  DEFAULT_LANGUAGE,
  ONE_KEYS,
  chooseLanguage,
  countKey,
  formatMessage,
  startLanguage,
  translate,
} from "../../src/garmin_running_data_normalizer/gui/static/i18n.mjs";

const AVAILABLE = ["en", "ja"];

test("English is the default language", () => {
  assert.equal(DEFAULT_LANGUAGE, "en");
});

test("a stored choice wins over the browser languages", () => {
  assert.equal(chooseLanguage(AVAILABLE, "ja", ["en-US"]), "ja");
  assert.equal(chooseLanguage(AVAILABLE, "en", ["ja-JP"]), "en");
});

test("the first available browser language is chosen by its primary subtag", () => {
  assert.equal(chooseLanguage(AVAILABLE, null, ["fr-FR", "ja-JP", "en-US"]), "ja");
  assert.equal(chooseLanguage(AVAILABLE, null, ["EN-gb"]), "en");
  assert.equal(chooseLanguage(AVAILABLE, "de", ["ja"]), "ja");
});

test("a page starts in the language of its address, then of its tab, then of the browser (stage Y3 of v2.4.0)", () => {
  // The address: the language that the settings remember, which a launch
  // puts there, or the one of the page that opens the other one.
  assert.equal(startLanguage(AVAILABLE, "ja", "en", ["en-US"]), "ja");
  assert.equal(startLanguage(AVAILABLE, "en", "ja", ["ja-JP"]), "en");
  // Without one, or with one that the pages do not have, as chooseLanguage.
  for (const fromAddress of [null, undefined, "", "fr", "JA", 1, ["ja"]]) {
    assert.equal(startLanguage(AVAILABLE, fromAddress, "ja", ["en-US"]), "ja", String(fromAddress));
    assert.equal(startLanguage(AVAILABLE, fromAddress, null, ["ja-JP"]), "ja", String(fromAddress));
    assert.equal(startLanguage(AVAILABLE, fromAddress, "de", ["fr-FR"]), "en", String(fromAddress));
  }
});

test("unavailable or missing languages fall back to English", () => {
  assert.equal(chooseLanguage(AVAILABLE, "de", ["fr-FR"]), "en");
  assert.equal(chooseLanguage(AVAILABLE, undefined, []), "en");
  assert.equal(chooseLanguage(AVAILABLE, null, undefined), "en");
  assert.equal(chooseLanguage(AVAILABLE, null, [null, 7, ""]), "en");
});

test("placeholders are filled by name and unknown ones stay visible", () => {
  assert.equal(formatMessage("Version {version}", { version: "1.7.0" }), "Version 1.7.0");
  assert.equal(formatMessage("{a} and {b}", { a: "x" }), "x and {b}");
  assert.equal(formatMessage("{count} files", { count: 3 }), "3 files");
  assert.equal(formatMessage("{value}", { value: "$& and $1" }), "$& and $1");
  assert.equal(formatMessage("{toString}", {}), "{toString}");
  assert.equal(formatMessage("No placeholder"), "No placeholder");
});

test("missing messages fall back to English, then to the key", () => {
  const catalogs = {
    en: { "app.title": "Title", "app.version": "Version {version}" },
    ja: { "app.title": "タイトル" },
  };
  assert.equal(translate(catalogs, "ja", "app.title"), "タイトル");
  assert.equal(translate(catalogs, "ja", "app.version", { version: "2.0.0" }), "Version 2.0.0");
  assert.equal(translate(catalogs, "fr", "app.title"), "Title");
  assert.equal(translate(catalogs, "ja", "app.unknown"), "app.unknown");
  assert.equal(translate({}, "ja", "app.title"), "app.title");
});

test("inherited properties and non-text values are not messages", () => {
  assert.equal(translate({ en: {} }, "en", "toString"), "toString");
  assert.equal(translate({ en: { "a.b": "x" } }, "__proto__", "a.b"), "x");
  assert.equal(translate({ en: { "a.b": 5 }, ja: { "a.b": null } }, "ja", "a.b"), "a.b");
});

test("the page script parses as a module", () => {
  const appPath = fileURLToPath(
    new URL("../../src/garmin_running_data_normalizer/gui/static/app.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, ["--check", appPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});

test("a count of the whole number 1 takes the words for one, and any other count the key itself (stage U1 of v2.2.0)", () => {
  assert.equal(countKey("rerun.chosen", 1), "rerun.chosen_one");
  for (const count of [0, 2, 11, "1", null, undefined, 1.5, -1]) {
    assert.equal(countKey("rerun.chosen", count), "rerun.chosen", String(count));
  }
  // A key without words for one, also one that ends as they do.
  assert.equal(countKey("view.recap.days", 1), "view.recap.days");
  assert.equal(countKey("view.recap.days_one", 1), "view.recap.days_one");
  assert.equal(countKey("toString", 1), "toString");
  // Each key for one is the key with "_one" after it, and the table cannot
  // be changed.
  for (const [key, one] of Object.entries(ONE_KEYS)) {
    assert.equal(one, `${key}_one`);
  }
  // Two of the laps of an activity from stage X10 of v2.3.0, the days before
  // a race day from stage X3, and the four notes that the grounds of the
  // periods tell apart from stage X6.
  assert.equal(Object.keys(ONE_KEYS).length, 32);
  assert.ok(Object.isFrozen(ONE_KEYS));
});
