import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { screeningUrl } from "../src/config/screenings.js";
import { filmHref, filmLocation, screens } from "../src/view/content/filmNavigation.js";
import { films, markets, marketCopy, systemCopy } from "../src/view/content/films.js";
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

test("each section keeps the selected work on a shared link", () => {
  for (const section of screens) {
    for (const { id: film } of films((zh) => zh)) {
      const link = new URL(filmHref(section, film), "https://example.org");
      assert.deepEqual(filmLocation(link.hash, link.search), { section, film });
    }
  }
  assert.equal(filmHref("how", "memory"), "/#how");
  assert.equal(filmHref("read", "cosmos"), "/#how/read/cosmos");
  assert.deepEqual(filmLocation("#how/read/idol", "?film=cosmos"), { section: "read", film: "idol" });
  assert.deepEqual(screens, ["showcase", "how", "read", "assets", "system", "markets"]);
});

test("old links land on a single section and an unknown film defaults to Memory", () => {
  assert.deepEqual(filmLocation("", ""), { section: "showcase", film: "memory" });
  assert.deepEqual(filmLocation("#idol", "?film=cosmos"), { section: "showcase", film: "idol" });
  assert.deepEqual(filmLocation("#/cut/", "?film=cosmos"), { section: "how", film: "cosmos" });
  assert.deepEqual(filmLocation("#how", "?film=unknown"), { section: "how", film: "memory" });
  for (const [hash, section] of [
    ["#why", "how"],
    ["#scenes", "assets"],
    ["#solutions", "system"],
    ["#apps", "markets"],
  ]) {
    assert.equal(filmLocation(hash, "").section, section);
  }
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
    for (const story of [f, en[i]]) {
      assert.ok(story.story && story.intro);
      assert.equal(story.prose.length, 6);
      assert.ok(story.prose.every((paragraph) => paragraph.trim()));
    }
    assert.deepEqual(f.frames, en[i].frames);
    assert.deepEqual(f.storyFrames, en[i].storyFrames);
    assert.equal(new Set(f.storyFrames).size, 2);
    assert.equal(f.name.endsWith("篇"), false);
    for (const rows of ["shots", "refs"]) {
      assert.equal(f[rows].length, 3);
      assert.deepEqual(
        f[rows].map((r) => r[0]),
        en[i][rows].map((r) => r[0]),
      );
    }
    for (const id of [...f.storyFrames, ...f.frames, f.id + "Cover", ...[...f.shots, ...f.refs].map((s) => s[0])]) {
      assert.ok(existsSync(new URL("../src/assets/films/" + id + ".jpg", import.meta.url)), id);
    }
  }
});

test("each theme has a system shot and market copy; three direct Hub destinations stay unchanged", () => {
  for (const t of [(zh) => zh, (_, en) => en]) {
    const frames = Object.fromEntries(
      films(t).map((f) => [f.id, new Set([...f.frames, f.id + "Cover", ...[...f.shots, ...f.refs].map(([id]) => id)])]),
    );
    assert.deepEqual(
      markets(t).map(([, , path]) => path),
      ["/api/models", "/market", "/skills"],
    );
    assert.ok(existsSync(new URL("../src/assets/films/marketArt.png", import.meta.url)));
    const systems = systemCopy(t);
    assert.equal(new Set(Object.values(systems).map(({ lead }) => lead)).size, 3);
    for (const id of Object.keys(frames)) {
      assert.ok(marketCopy(t)[id].every(Boolean));
      const { shot, title, lead } = systems[id];
      assert.ok(lead.trim());
      const [frame, time, caption] = shot;
      assert.ok(title && caption && time);
      assert.ok(existsSync(new URL("../src/assets/films/" + frame + ".jpg", import.meta.url)));
    }
    const content = pages(t);
    const idol = films(t).find((film) => film.id === "idol");
    assert.deepEqual(systemCopy(t).idol.shot, ["idolFlare", "01:09.1", t("青焰点亮", "The flame lights up")]);
    assert.deepEqual(idol.refs[0], ["dance", "00:34.7", t("白色演出服", "In white")]);
    for (const [section, film] of Object.entries({ video: "cosmos", creator: "memory", enterprise: "idol" })) {
      const { feature, shots = [] } = content["solution-" + section];
      assert.ok(frames[film].has(feature.image), section);
      for (const [frame, caption] of shots) {
        assert.ok(frames[film].has(frame) && caption, frame);
      }
    }
  }
});
