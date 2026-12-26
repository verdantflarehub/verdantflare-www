import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { screeningUrl } from "../src/config/screenings.js";
import { films } from "../src/view/content/films.js";

test("unconfigured and non-public playback paths have no player", () => {
  for (const url of [
    undefined,
    "",
    "file:///private/clip.mp4",
    "../film.mp4",
    "//example.org/clip",
    "http://example.org/clip",
    "javascript:alert()",
  ]) {
    assert.equal(screeningUrl(url), "");
  }
  for (const url of ["/films/example.mp4", "https://media.example.org/clip.mp4"]) assert.equal(screeningUrl(url), url);
});

test("each film has a matching cover, opening, story and world in both languages", () => {
  const zh = films((s) => s),
    en = films((_, s) => s);
  assert.deepEqual(
    zh.map((f) => f.id),
    ["memory", "cosmos", "idol"],
  );
  for (const [i, f] of zh.entries()) {
    assert.equal(f.id, en[i].id);
    assert.equal(f.time, en[i].time);
    assert.deepEqual(f.frames, en[i].frames);
    for (const rows of ["shots", "refs"]) {
      assert.equal(f[rows].length, 3);
      assert.deepEqual(
        f[rows].map((r) => r[0]),
        en[i][rows].map((r) => r[0]),
      );
    }
    for (const id of [...f.frames, f.id + "Cover", ...[...f.shots, ...f.refs].map((s) => s[0])]) {
      assert.ok(existsSync(new URL("../src/assets/films/" + id + ".jpg", import.meta.url)), id);
    }
  }
});
