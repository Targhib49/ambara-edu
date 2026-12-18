// Builds the scripts the web editor's preview inlines (it loads nothing itself):
//   public/vendor/react-runtime.js      the app's own React + ReactDOM (production)
//                                       as one classic script; sets window.__ambaraReact
//   public/vendor/react-runtime-dev.js  the same, development build: only for pages
//                                       with a test file (React Testing Library needs
//                                       act(), which production React doesn't have)
//   public/vendor/lib-<group>.js        the libraries a React page may import
//                                       (PREVIEW_LIBS in src/lib/web/files.ts), in
//                                       groups, built against whichever runtime is on
//                                       the page; each adds to window.__ambaraLibs. A
//                                       page inlines only the groups it imports.
//   public/vendor/tailwind-browser.js   Tailwind's browser build (@tailwindcss/browser,
//                                       pinned to the app's Tailwind version)
// Rerun after upgrading React, a library or Tailwind: node scripts/build-preview-vendor.mjs
import { build } from "esbuild";
import fs from "fs";
import path from "path";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const version = require("react/package.json").version;
const MIT = "MIT License, Copyright (c) Meta Platforms, Inc. and affiliates.";

for (const env of ["production", "development"]) {
  await build({
    stdin: {
      contents: `import * as react from "react"; import * as jsxRuntime from "react/jsx-runtime"; import * as reactDom from "react-dom"; import * as reactDomClient from "react-dom/client";
window.__ambaraReact = { react, jsxRuntime, reactDom, reactDomClient, version: ${JSON.stringify(version)}, env: ${JSON.stringify(env)} };`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2020",
    define: { "process.env.NODE_ENV": JSON.stringify(env) },
    outfile: env === "production" ? "public/vendor/react-runtime.js" : "public/vendor/react-runtime-dev.js",
    banner: { js: `/* React ${version} + ReactDOM, ${env} build. ${MIT} Built by scripts/build-preview-vendor.mjs */` },
  });
  console.log("built React", version, env);
}

// The libraries use the page's React (window.__ambaraReact), never a copy of their own.
const REACT_KEYS = { react: "react", "react/jsx-runtime": "jsxRuntime", "react-dom": "reactDom", "react-dom/client": "reactDomClient" };
const pageReact = {
  name: "page-react",
  setup(b) {
    b.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (args) => ({ path: args.path, namespace: "page-react" }));
    b.onLoad({ filter: /.*/, namespace: "page-react" }, (args) => {
      if (args.path === "react-dom/test-utils") return { contents: "module.exports = { act: window.__ambaraReact.react.act };", loader: "js" };
      const key = REACT_KEYS[args.path];
      if (!key) throw new Error(`a library imports ${args.path}, which the preview's runtime doesn't provide`);
      return { contents: `module.exports = window.__ambaraReact.${key};`, loader: "js" };
    });
  },
};
/**
 * Each library is a module namespace marked __esModule, so a default import
 * in compiled App code (`import userEvent from …`) gets its real default export.
 */
/** Library groups, one file each (public/vendor/lib-<group>.js), so a page inlines only what it imports. Keep in step with PREVIEW_LIBS in src/lib/web/files.ts. */
// Zod's translated error messages are half its size; the preview keeps only English (Zod's default).
const zodEnglishOnly = {
  name: "zod-english-only",
  setup(b) {
    b.onResolve({ filter: /^\.\.\/locales\/index\.js$/ }, (args) =>
      /node_modules\/zod\//.test(args.importer) ? { path: path.join(path.dirname(args.importer), "../locales/en.js"), namespace: "zod-en" } : undefined
    );
    b.onLoad({ filter: /.*/, namespace: "zod-en" }, (args) => ({ contents: `export { default as en } from ${JSON.stringify(args.path)};`, loader: "js", resolveDir: process.cwd() }));
  },
};
const GROUPS = {
  query: ["@tanstack/react-query"],
  zustand: ["zustand"],
  forms: ["react-hook-form", "zod", "@hookform/resolvers/zod"],
  testing: ["@testing-library/react", "@testing-library/user-event"],
};
const pkgOf = (name) => (name.startsWith("@hookform/") ? "@hookform/resolvers" : name);
// Some packages don't export package.json, so read it from node_modules.
const versionOf = (pkg) => JSON.parse(fs.readFileSync(`node_modules/${pkg}/package.json`, "utf8")).version;
for (const [group, names] of Object.entries(GROUPS)) {
  const versions = [...new Set(names.map(pkgOf))].map((pkg) => `${pkg} ${versionOf(pkg)}`).join(", ");
  await build({
    stdin: {
      contents:
        names.map((name, i) => `import * as l${i} from ${JSON.stringify(name)};`).join("\n") +
        `\nwindow.__ambaraLibs = Object.assign(window.__ambaraLibs || {}, { ${names.map((name, i) => `${JSON.stringify(name)}: Object.assign({ __esModule: true }, l${i})`).join(", ")} });`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    minify: true,
    format: "iife",
    target: "es2020",
    plugins: [pageReact, zodEnglishOnly],
    define: { "process.env.NODE_ENV": '"production"', "process.env": "{}", global: "globalThis" },
    outfile: `public/vendor/lib-${group}.js`,
    legalComments: "none",
    banner: { js: `/* ${versions}. Each under the MIT License, (c) its authors. Built by scripts/build-preview-vendor.mjs */` },
  });
  console.log(`built lib-${group}: ${versions}`);
}

const tw = require("@tailwindcss/browser/package.json").version;
const twApp = require("tailwindcss/package.json").version;
if (tw !== twApp) throw new Error(`@tailwindcss/browser ${tw} doesn't match tailwindcss ${twApp}: install @tailwindcss/browser@${twApp}`);
fs.writeFileSync(
  "public/vendor/tailwind-browser.js",
  `/* Tailwind CSS ${tw} browser build (@tailwindcss/browser). MIT License, Copyright (c) Tailwind Labs, Inc. Copied by scripts/build-preview-vendor.mjs */\n` +
    fs.readFileSync(require.resolve("@tailwindcss/browser"), "utf8")
);
console.log("copied Tailwind", tw);
