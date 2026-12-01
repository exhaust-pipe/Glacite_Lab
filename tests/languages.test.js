import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ITEMS } from "../js/data.js";
import { COPY, formatAmount, formatInteger, formatNumber, translate } from "../js/i18n.js";
import { MAX_PERKS } from "../js/model.js";

test("both languages cover every labelled static control and use matching message parameters", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /<html lang="en">/);
  for (const [, key] of html.matchAll(/data-(?:i|label|placeholder)="(\w+)"/g)) assert.ok(COPY[key], key);
  for (const [key, [en, zh]] of Object.entries(COPY)) {
    assert.ok(en && zh, key);
    assert.deepEqual(en.match(/\{\w+\}/g)?.sort() || [], zh.match(/\{\w+\}/g)?.sort() || []);
  }
  const target = { item: ITEMS.SHATTERED_PENDANT.en };
  assert.equal(translate("en", "openTarget", target), "Target Shattered Locket");
  assert.equal(translate("zh", "openTarget", target), "选取 Shattered Locket");
});

test("both interfaces use the same game names, trade modes and currency units", () => {
  const keys = [...Object.keys(MAX_PERKS), "context", "location", "titleA", "corpse", "bazaar", "auctions",
    "instantBuy", "instantSell", "buyOrder", "sellOffer", "bin", "coins", "perXP"];
  for (const key of keys) assert.equal(translate("zh", key), translate("en", key), key);
  assert.equal(translate("zh", "coins"), "coins");
  assert.equal(translate("zh", "perXP"), "coins / XP");
  assert.equal(translate("zh", "none"), "开启 · 积攒 XP");
});

test("coin amounts use English compact suffixes and full prices retain their precision", () => {
  for (const [value, label] of [[0, "0"], [99999.5, "99,999.5"], [1e5, "100K"], [1.25e6, "1.25M"],
    [-1.25e6, "-1.25M"], [2.4e9, "2.4B"], [NaN, "—"]]) {
    assert.equal(formatAmount(value), label);
  }
  assert.equal(formatNumber(1234567.125), "1,234,567.125");
  assert.equal(formatNumber(null), "—");
  assert.equal(formatInteger(5050000), "5,050,000");
});
