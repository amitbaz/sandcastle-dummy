/// <reference types="vitest/config" />
import { defineConfig } from "vite";

export default defineConfig({
  // Provide an inline PostCSS config so Vite does not search parent
  // directories (which may be outside the sandbox) for one.
  css: {
    postcss: {},
  },
  test: {
    globals: true,
    environment: "node",
  },
});
