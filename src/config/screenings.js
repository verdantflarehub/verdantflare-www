// Only configured screening copies can be played. Never infer a public URL
// from a file name, a private Studio reference, or parameters in the page URL.
export function screeningUrl(value) {
  const path = value?.trim();
  if (!path || /[\\\s]/.test(path)) return "";
  if (/^\/(?!\/)/.test(path)) return path;
  try {
    const url = new URL(path);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export const screenings = {
  memory: screeningUrl(import.meta.env?.VITE_FILM_MEMORY),
  cosmos: screeningUrl(import.meta.env?.VITE_FILM_COSMOS),
  idol: screeningUrl(import.meta.env?.VITE_FILM_IDOL),
  wuxia: screeningUrl(import.meta.env?.VITE_FILM_WUXIA),
};
