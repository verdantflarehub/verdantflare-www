// App handles public pages, catalogs and sign-in before resolving the five film sections.
const sections = {
  how: ["how", "cut", "why", "video", "flow"],
  assets: ["assets", "scenes"],
  system: ["system", "solutions"],
  markets: ["markets", "faq", "model", "apps", "price", "developers"],
};

export const screens = ["showcase", "how", "read", "assets", "system", "markets"];

const titles = ["memory", "cosmos", "idol", "wuxia"];

export function filmLocation(hash, search) {
  const key = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const [, reading] = /^how\/read\/([^/]+)$/.exec(key) ?? [];
  if (titles.includes(reading)) return { section: "read", film: reading };
  const requested = titles.includes(key) ? key : new URLSearchParams(search).get("film");
  return {
    section: Object.keys(sections).find((id) => sections[id].includes(key)) ?? "showcase",
    film: titles.includes(requested) ? requested : "memory",
  };
}

export function filmHref(section, film) {
  if (section === "read") return "/#how/read/" + film;
  const query = film && film !== "memory" ? "?film=" + film : "";
  return "/" + query + "#" + section;
}
