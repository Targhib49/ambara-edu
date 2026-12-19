// The SQL worker: real Postgres (PGlite) in the student's browser. Bundled to
// public/vendor/pglite/sql-worker.js by scripts/build-sql-worker.mjs, next to
// PGlite's wasm and data files, which are fetched from there (no CDN).
//
// Every run starts from a fresh copy of its dataset: the dataset's SQL (from
// public/sql-datasets/<name>.sql) plus the run's extra setup are loaded once
// into a database whose files are kept as a snapshot; each run loads the
// snapshot into a new PGlite (about 0.1 s), runs the student's script and
// throws the database away.
import { PGlite } from "@electric-sql/pglite";
import { runScript, type SqlRun } from "./engine";

type Request = { id: number; dataset: string; setup: string; code: string };
type Reply = { id: number; error: string | null } & Partial<SqlRun>;

const base = new URL("./", self.location.href);
let modules: Promise<{ pgliteWasmModule: WebAssembly.Module; initdbWasmModule: WebAssembly.Module; fsBundle: Blob }> | null = null;
const snapshots = new Map<string, Promise<Blob>>();

function loadModules() {
  modules ??= (async () => {
    const [pglite, initdb, data] = await Promise.all([
      WebAssembly.compileStreaming(fetch(new URL("pglite.wasm", base))),
      WebAssembly.compileStreaming(fetch(new URL("initdb.wasm", base))),
      fetch(new URL("pglite.data", base)).then((r) => r.blob()),
    ]);
    return { pgliteWasmModule: pglite, initdbWasmModule: initdb, fsBundle: data };
  })();
  return modules;
}

async function datasetSql(name: string): Promise<string> {
  if (!name || name === "blank") return "";
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Unknown dataset "${name}"`);
  const res = await fetch(new URL(`/sql-datasets/${name}.sql`, self.location.origin));
  if (!res.ok) throw new Error(`The dataset "${name}" could not be loaded.`);
  return res.text();
}

function snapshot(dataset: string, setup: string): Promise<Blob> {
  const key = dataset + "\u0000" + setup;
  let snap = snapshots.get(key);
  if (!snap) {
    snap = (async () => {
      const db = await PGlite.create(await loadModules());
      const sql = (await datasetSql(dataset)) + "\n;\n" + setup;
      const run = await runScript(db, sql, { quiet: true });
      if (run.errors) throw new Error("The exercise's data didn't load:\n" + run.lines.map((l) => l.text).join("\n"));
      const blob = await db.dumpDataDir("none");
      await db.close();
      return blob;
    })();
    snapshots.set(key, snap);
    snap.catch(() => snapshots.delete(key));
  }
  return snap;
}

self.onmessage = async (event: MessageEvent<Request>) => {
  const { id, dataset, setup, code } = event.data;
  let reply: Reply;
  try {
    const db = await PGlite.create({ ...(await loadModules()), loadDataDir: await snapshot(dataset, setup) });
    const run = await runScript(db, code);
    await db.close();
    reply = { id, error: null, ...run };
  } catch (err) {
    reply = { id, error: err instanceof Error ? err.message : String(err) };
  }
  (self as unknown as Worker).postMessage(reply);
};

(self as unknown as Worker).postMessage({ kind: "ready" });
