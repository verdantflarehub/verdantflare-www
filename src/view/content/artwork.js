// Vite fingerprints URLs; loading a strip must not download six full backgrounds.
const frames = import.meta.glob("../../assets/films/*.{jpg,webp}", { eager: true, import: "default" });
const thumbnails = import.meta.glob("../../assets/films/thumbs/*.webp", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

export function still(id) {
  const path = `../../assets/films/${id}`;
  return frames[path + ".webp"] ?? frames[path + ".jpg"];
}
export const thumbnail = (id) => thumbnails[`../../assets/films/thumbs/${id}.webp`];
