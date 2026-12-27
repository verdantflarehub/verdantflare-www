// Vite fingerprints these local stills. Only the displayed shots are requested.
export const still = (id) => new URL(`../../assets/films/${id}.jpg`, import.meta.url).href;
