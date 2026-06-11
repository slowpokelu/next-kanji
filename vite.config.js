import { defineConfig } from "vite";

// GitHub Pages serves the app at https://slowpokelu.github.io/next-kanji/.
// The deploy workflow passes --base=/next-kanji/ explicitly (same value);
// having it here too means a plain `npm run build` or `npm run preview`
// produces correctly-prefixed output locally as well.
export default defineConfig({
  base: "/next-kanji/",
});
