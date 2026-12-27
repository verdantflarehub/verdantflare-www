import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { screeningUrl } from "../src/config/screenings.js";
import { films, markets } from "../src/view/content/films.js";
import { pages } from "../src/view/content/pages.js";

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

test("market and solution illustrations come from the three screenings in both languages", () => {
  for (const t of [(zh) => zh, (_, en) => en]) {
    const frames = Object.fromEntries(
      films(t).map((f) => [f.id, new Set([...f.frames, f.id + "Cover", ...[...f.shots, ...f.refs].map(([id]) => id)])]),
    );
    const forMarket = { models: "cosmos", apps: "memory", skills: "idol" };
    for (const [market, , , , frame, alt] of markets(t)) {
      assert.ok(frames[forMarket[market]].has(frame), market);
      assert.ok(alt);
    }
    const content = pages(t);
    for (const [section, film] of Object.entries({ video: "cosmos", creator: "memory", enterprise: "idol" })) {
      const { feature, shots = [] } = content["solution-" + section];
      assert.ok(frames[film].has(feature.image), section);
      for (const [frame, caption] of shots) {
        assert.ok(frames[film].has(frame) && caption, frame);
      }
    }
  }
});
