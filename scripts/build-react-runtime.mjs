// Builds public/vendor/react-runtime.js: the app's own React + ReactDOM
// (production) as one classic script for the web editor's React preview.
// It sets window.__ambaraReact = { react, jsxRuntime, reactDomClient }.
// Rerun after upgrading React: node scripts/build-react-runtime.mjs
import { build } from "esbuild";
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
  banner: { js: `/* React ${version} + ReactDOM, production build. MIT License, Copyright (c) Meta Platforms, Inc. and affiliates. Built by scripts/build-react-runtime.mjs */` },
});
console.log("built React", version);
