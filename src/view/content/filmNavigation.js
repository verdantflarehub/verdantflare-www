// App handles public pages, catalogs and sign-in before resolving the five film sections.
const sections = {
  how: ["how", "cut", "why", "video", "flow"],
  assets: ["assets", "scenes"],
  system: ["system", "solutions"],
  markets: ["markets", "faq", "model", "apps", "price", "developers"],
};

const titles = ["memory", "cosmos", "idol"];

export function filmLocation(hash, search) {
  const key = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const requested = titles.includes(key) ? key : new URLSearchParams(search).get("film");
  return {
    section: Object.keys(sections).find((id) => sections[id].includes(key)) ?? "showcase",
    film: titles.includes(requested) ? requested : "memory",
  };
}

export function filmHref(section, film) {
  const query = film && film !== "memory" ? "?film=" + film : "";
  return "/" + query + "#" + section;
}
