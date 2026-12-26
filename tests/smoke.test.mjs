import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pinyin } from "../vendor/pinyin-pro.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("required static files exist", () => {
  for (const rel of ["index.html", "styles.css", "app.js", "LICENSE", "vendor/pinyin-pro.js", "vendor/pinyin-pro.LICENSE", "data/copybook.json"]) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing ${rel}`);
  }
});

test("index.html has zero inline executable scripts", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.length >= 1, "Expected app.js module script");
  for (const s of scripts) {
    assert.equal(s[2].trim(), "", `Unexpected inline script body: ${s[2].slice(0, 60)}`);
  }
  assert.ok(html.includes('src="./app.js"'));
});

test("copybook.json contains 12 valid grade entries", () => {
  const data = JSON.parse(fs.readFileSync(path.join(root, "data/copybook.json"), "utf8"));
  assert.equal(data.length, 12);
  for (const row of data) {
    assert.ok(row.id && row.label && row.sample && row.sample.length >= 8);
  }
});

test("offline pinyin-pro converts tone symbols accurately", () => {
  const result = pinyin("绿女旅", { type: "array", toneType: "symbol" });
  assert.deepEqual(result, ["lǜ", "nǚ", "lǚ"]);
});

test("styles.css configures A4 portrait print rules", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.ok(css.includes("@page"));
  assert.ok(css.includes("A4 portrait"));
  assert.ok(css.includes("print-color-adjust: exact"));
});
