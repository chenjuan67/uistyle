// Rebuilds vendor/app.js from src/App.jsx with esbuild.
// Usage: npm install && node src/build.mjs
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

await build({
  entryPoints: [path.join(here, "App.jsx")],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["chrome120", "safari17"],
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  outfile: path.join(root, "vendor", "app.js"),
  logLevel: "info",
});
