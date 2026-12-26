// Vite fingerprints these local stills. Only the displayed shots are requested.
export const still = (id) => new URL(`../../assets/films/${id}.jpg`, import.meta.url).href;
export const illustration = (id) => new URL(`../../assets/films/${id}.webp`, import.meta.url).href;
