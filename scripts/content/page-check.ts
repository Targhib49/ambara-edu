/**
 * The page checker for the Full Stack course builders: loads a web exercise
 * into real (headless) Chrome exactly as the site does — buildSrcdoc() in a
 * sandboxed iframe with the same bridge — and runs domChecks through the same
 * postMessage protocol WebWorkbench uses. So a check that passes here passes
 * for a student, and a page question's key is what Chrome really renders.
 *
 * Uses the installed Google Chrome through puppeteer-core (no browser
 * download). Set CHROME_PATH to use another Chrome or Chromium.
 */
import fs from "fs";
import path from "path";
import puppeteer, { type Browser, type Page } from "puppeteer-core";
import { transform } from "sucrase";
import { buildSrcdoc, libGroups, reactEntry, reactTestFile, type WebFiles } from "../../src/lib/web/files";

const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.resolve(__dirname, "../..");
const INSPECT = fs.readFileSync(path.join(ROOT, "public/js-inspect.js"), "utf8");
const TAILWIND = fs.readFileSync(path.join(ROOT, "public/vendor/tailwind-browser.js"), "utf8");
const vendor = (name: string) => fs.readFileSync(path.join(ROOT, "public/vendor", name), "utf8");
const REACT = vendor("react-runtime.js");
const REACT_DEV = vendor("react-runtime-dev.js");
const TOKEN = "page-check";
/** The editor's preview pane is about this wide on a laptop; Phone mode is 375. */
export const DESKTOP_WIDTH = 640;

let browser: Promise<Browser> | null = null;
let host: Promise<Page> | null = null;
let checks = 0;
export const pageCheckCount = () => checks;

async function hostPage(): Promise<Page> {
  if (!host) {
    host = (async () => {
      browser ??= puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-first-run", "--no-default-browser-check"] });
      const page = await (await browser).newPage();
      await page.setContent("<!doctype html><html><body></body></html>");
      return page;
    })();
  }
  return host;
}

export async function closePageChecker() {
  if (browser) await (await browser).close();
  browser = null;
  host = null;
}

export type PageRun = {
  results: { ok: boolean; detail?: string }[];
  /** What the page printed to its console while loading and during the checks. */
  logs: string[];
  /** Uncaught errors, as the editor's console shows them. */
  errors: string[];
};

/**
 * Loads the page in a fresh sandboxed iframe and runs `tests` (domCheck
 * bodies: async functions of document, $, $$, wait, logs that fail by
 * throwing or returning false).
 */
export async function checkPage(files: WebFiles, tests: string[], opts: { tailwind?: boolean; width?: number } = {}): Promise<PageRun> {
  checks++;
  const page = await hostPage();
  // A page with App.jsx (or App.tsx) runs in React mode, as in the editor:
  // the entry compiled by sucrase the way WebWorkbench compiles it.
  // A test file (App.test.jsx) runs after the page loads, with React's
  // development build (act()), as in the editor.
  const entry = reactEntry(files);
  const testFile = entry ? reactTestFile(files) : null;
  let compiledApp: string | undefined;
  let compiledTest: string | undefined;
  try {
    const compile = (name: string) =>
      transform(files[name], {
        transforms: name.endsWith(".tsx") ? ["typescript", "jsx", "imports"] : ["jsx", "imports"],
        jsxRuntime: "automatic",
        production: true,
        disableESTransforms: true,
      }).code;
    if (entry) compiledApp = compile(entry);
    if (testFile) compiledTest = compile(testFile);
  } catch (err) {
    const text = err instanceof Error ? err.message.replace(/^Error transforming[^:]*:\s*/, "") : String(err);
    return { results: tests.map(() => ({ ok: false, detail: `SyntaxError: ${text}` })), logs: [], errors: [`SyntaxError: ${text}`] };
  }
  const srcdoc = buildSrcdoc(files, entry ? "react" : "web", {
    token: TOKEN,
    inspectSource: INSPECT,
    tailwindRuntime: opts.tailwind ? TAILWIND : undefined,
    reactRuntime: entry ? (testFile ? REACT_DEV : REACT) : undefined,
    libRuntimes: libGroups(compiledApp, compiledTest).map((g) => vendor(`lib-${g}.js`)),
    compiledApp,
    compiledTest,
  });
  // Sent as text: tsx's compiled functions reference helpers the page doesn't have.
  const args = JSON.stringify([srcdoc, tests, TOKEN, opts.width ?? DESKTOP_WIDTH]);
  return page.evaluate(`(${IN_PAGE})(...${args})`) as Promise<PageRun>;
}

/** Runs in the host page: one sandboxed iframe, the editor's protocol. */
const IN_PAGE = `async function (srcdoc, tests, token, width) {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts allow-forms allow-modals");
  frame.style.width = width + "px";
  frame.style.height = "480px";
  const logs = [];
  const errors = [];
  let onLoaded = () => {};
  let onResult = () => {};
  const listener = (event) => {
    const m = event.data;
    if (event.source !== frame.contentWindow || !m || m.__ambara !== token) return;
    if (m.type === "console") logs.push(m.text);
    else if (m.type === "error") errors.push(m.text);
    else if (m.type === "loaded") onLoaded();
    else if (m.type === "checkResult") onResult(m.results);
  };
  window.addEventListener("message", listener);
  const loaded = new Promise((r) => { onLoaded = r; setTimeout(r, 6000); });
  frame.srcdoc = srcdoc;
  document.body.appendChild(frame);
  await loaded;
  // As WebWorkbench does: give the page (and Tailwind) a moment to settle.
  await new Promise((r) => setTimeout(r, 250));
  const results = await new Promise((resolve) => {
    onResult = resolve;
    setTimeout(() => resolve(tests.map(() => ({ ok: false, detail: "the page didn't answer in time" }))), 8000);
    frame.contentWindow.postMessage({ __ambara: token, type: "check", id: 1, tests }, "*");
  });
  window.removeEventListener("message", listener);
  frame.remove();
  return { results, logs, errors };
}`;

/** The value of a JS expression evaluated inside the loaded page, as a string (e.g. a computed style). */
export async function queryPage(files: WebFiles, expression: string, opts: { tailwind?: boolean; width?: number } = {}): Promise<{ value: string | null; errors: string[] }> {
  const marker = "\u0000Q\u0000";
  const run = await checkPage(files, [`const __v = await (async () => (${expression}))(); console.log(${JSON.stringify(marker)} + String(__v));`], opts);
  const line = run.logs.find((l) => l.startsWith(marker));
  const fail = run.results[0] && !run.results[0].ok ? [`the expression threw: ${run.results[0].detail ?? ""}`] : [];
  return { value: line === undefined ? null : line.slice(marker.length), errors: [...run.errors, ...fail] };
}
