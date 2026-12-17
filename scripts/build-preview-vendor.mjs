// Builds the scripts the web editor's preview inlines (it loads nothing itself):
//   public/vendor/react-runtime.js     the app's own React + ReactDOM (production)
//                                      as one classic script; sets window.__ambaraReact
//   public/vendor/tailwind-browser.js  Tailwind's browser build (@tailwindcss/browser,
//                                      pinned to the app's Tailwind version)
// Rerun after upgrading React or Tailwind: node scripts/build-preview-vendor.mjs
import { build } from "esbuild";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const version = require("react/package.json").version;
await build({
  stdin: {
    contents: `import * as react from "react"; import * as jsxRuntime from "react/jsx-runtime"; import * as reactDomClient from "react-dom/client";
window.__ambaraReact = { react, jsxRuntime, reactDomClient, version: ${JSON.stringify(version)} };`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
  outfile: "public/vendor/react-runtime.js",
  banner: { js: `/* React ${version} + ReactDOM, production build. MIT License, Copyright (c) Meta Platforms, Inc. and affiliates. Built by scripts/build-preview-vendor.mjs */` },
});
console.log("built React", version);

const tw = require("@tailwindcss/browser/package.json").version;
const twApp = require("tailwindcss/package.json").version;
if (tw !== twApp) throw new Error(`@tailwindcss/browser ${tw} doesn't match tailwindcss ${twApp}: install @tailwindcss/browser@${twApp}`);
fs.writeFileSync(
  "public/vendor/tailwind-browser.js",
  `/* Tailwind CSS ${tw} browser build (@tailwindcss/browser). MIT License, Copyright (c) Tailwind Labs, Inc. Copied by scripts/build-preview-vendor.mjs */\n` +
    fs.readFileSync(require.resolve("@tailwindcss/browser"), "utf8")
);
console.log("copied Tailwind", tw);
