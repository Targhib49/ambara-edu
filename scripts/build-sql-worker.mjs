// Builds public/vendor/pglite/: the SQL worker (src/lib/sql/worker.ts with
// PGlite bundled in) and PGlite's wasm and data files, which the worker
// fetches from the same folder. Rerun after changing the worker or the engine,
// or upgrading PGlite: node scripts/build-sql-worker.mjs
// The wasm and data files (about 16 MB) aren't in git: `npm install` copies
// them from node_modules (postinstall runs this script with --files-only).
import { build } from "esbuild";
import fs from "fs";

const NODE_BUILTINS = /^(node:.*|fs|path|url|module|crypto|zlib|stream|util|os)(\/.*)?$/;
const nodeStubs = {
  name: "node-stubs",
  setup(b) {
    b.onResolve({ filter: NODE_BUILTINS }, (args) => ({ path: args.path, namespace: "node-stub" }));
    // CommonJS, so any named import from it builds (and is undefined).
    b.onLoad({ filter: /.*/, namespace: "node-stub" }, () => ({ contents: "module.exports = {};", loader: "js" }));
  },
};

const out = "public/vendor/pglite";
const dist = "node_modules/@electric-sql/pglite/dist";
const version = JSON.parse(fs.readFileSync("node_modules/@electric-sql/pglite/package.json", "utf8")).version;
fs.mkdirSync(out, { recursive: true });
if (!process.argv.includes("--files-only")) await build({
  entryPoints: ["src/lib/sql/worker.ts"],
  bundle: true,
  minify: true,
  format: "esm",
  platform: "browser",
  // PGlite uses Node's built-ins only when it runs in Node, never in the
  // worker. Some are imported statically, which a browser can't resolve, so
  // they're replaced by an empty module rather than left external.
  plugins: [nodeStubs],
  target: "es2022",
  outfile: `${out}/sql-worker.js`,
  legalComments: "none",
  banner: { js: `/* AmbaraEdu SQL worker with PGlite ${version} (Apache-2.0, ElectricSQL; PostgreSQL License). Built by scripts/build-sql-worker.mjs */` },
});
for (const f of ["pglite.wasm", "initdb.wasm", "pglite.data"]) fs.copyFileSync(`${dist}/${f}`, `${out}/${f}`);
for (const f of fs.readdirSync(out)) console.log(f, fs.statSync(`${out}/${f}`).size, "bytes");
