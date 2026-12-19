// Builds public/vendor/worker-server.js: what `require("express")`,
// `require("supertest")` and `require("zod")` return in the JavaScript worker
// (public/js-worker.js loads it on the first such require). Express and
// supertest are the small versions in src/lib/js/server-libs; Zod is the real
// one, English messages only, like the preview's.
// Rerun after changing them or upgrading Zod: node scripts/build-worker-server.mjs
import { build } from "esbuild";
import fs from "fs";
import path from "path";

const zodEnglishOnly = {
  name: "zod-english-only",
  setup(b) {
    b.onResolve({ filter: /^\.\.\/locales\/index\.js$/ }, (args) =>
      /node_modules\/zod\//.test(args.importer) ? { path: path.join(path.dirname(args.importer), "../locales/en.js"), namespace: "zod-en" } : undefined
    );
    b.onLoad({ filter: /.*/, namespace: "zod-en" }, (args) => ({ contents: `export { default as en } from ${JSON.stringify(args.path)};`, loader: "js", resolveDir: process.cwd() }));
  },
};
const zod = JSON.parse(fs.readFileSync("node_modules/zod/package.json", "utf8")).version;
await build({
  stdin: {
    contents: `import express, { setConsole } from "./src/lib/js/server-libs/express.js";
import request from "./src/lib/js/server-libs/supertest.js";
import * as zod from "zod";
self.__ambaraServer = { setConsole, modules: { express, supertest: request, zod: Object.assign({ __esModule: true }, zod) } };`,
    resolveDir: process.cwd(),
  },
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  plugins: [zodEnglishOnly],
  define: { "process.env.NODE_ENV": '"production"', "process.env": "{}", global: "globalThis" },
  outfile: "public/vendor/worker-server.js",
  legalComments: "none",
  banner: { js: `/* Mini Express 5 + supertest for the JS worker (src/lib/js/server-libs), and Zod ${zod} (MIT License, (c) Colin McDonnell). Built by scripts/build-worker-server.mjs */` },
});
console.log("built worker-server.js, zod", zod, fs.statSync("public/vendor/worker-server.js").size, "bytes");
