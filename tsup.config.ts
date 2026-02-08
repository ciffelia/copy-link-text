import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/background.js"],
  format: "iife",
  outExtension: () => ({ js: ".js" }),
  splitting: false,
  clean: true,
  publicDir: true,
});
