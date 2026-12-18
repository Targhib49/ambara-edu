import { z } from "zod";

/**
 * Files for the web editor (CODE_EDITOR language "web" or "react") and the
 * guided web exercises. A web page is index.html + style.css + script.js (any
 * of them); a React exercise is App.jsx (or App.tsx) + an optional styles.css.
 *
 * The page runs in a sandboxed iframe with an opaque origin (srcdoc, no
 * allow-same-origin): it can't read the site's cookies, storage or DOM. The
 * only line out is postMessage, which the parent checks by source and token.
 */

/** A plain name and extension; React test files add ".test" (App.test.jsx). */
export const WEB_FILE_NAME = /^[A-Za-z0-9_-]+(\.test)?\.(html|css|js|jsx|ts|tsx)$/;

export const webFilesSchema = z
  .record(z.string().regex(WEB_FILE_NAME), z.string().max(20_000))
  .refine((files) => Object.keys(files).length >= 1 && Object.keys(files).length <= 6, "between 1 and 6 files");

export type WebFiles = z.infer<typeof webFilesSchema>;
export type WebMode = "web" | "react";

/** Default file order for tabs. */
export function sortedFileNames(files: WebFiles): string[] {
  const rank = (n: string) => (/\.html$/.test(n) ? 0 : /^App\./.test(n) ? 1 : /\.css$/.test(n) ? 3 : 2);
  return Object.keys(files).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

/** The file React mode renders. */
export function reactEntry(files: WebFiles): string | null {
  return ["App.jsx", "App.tsx", "App.js"].find((n) => n in files) ?? null;
}

/** A test file React mode runs after the page has loaded (with React Testing Library and a small Vitest-style runner). */
export function reactTestFile(files: WebFiles): string | null {
  return ["App.test.jsx", "App.test.tsx", "App.test.js"].find((n) => n in files) ?? null;
}

/**
 * Libraries a React page may import, and the vendor group that holds each
 * (public/vendor/lib-<group>.js, built by scripts/build-preview-vendor.mjs).
 * `react-dom` (createPortal) is always there, in the React runtime itself.
 */
export const PREVIEW_LIBS: Record<string, string> = {
  "@tanstack/react-query": "query",
  zustand: "zustand",
  "react-hook-form": "forms",
  zod: "forms",
  "@hookform/resolvers/zod": "forms",
  "@testing-library/react": "testing",
  "@testing-library/user-event": "testing",
};

/** The library groups some compiled code needs (sucrase turns each import into require("…")). */
export function libGroups(...compiled: (string | undefined)[]): string[] {
  const groups = new Set<string>();
  for (const code of compiled) {
    for (const m of (code ?? "").matchAll(/require\(\s*['"]([^'"]+)['"]\s*\)/g)) {
      const group = PREVIEW_LIBS[m[1]];
      if (group) groups.add(group);
    }
  }
  return [...groups].sort();
}

/** Messages the page sends up. */
export type PreviewMessage =
  | { type: "console"; stream: "stdout" | "stderr"; text: string }
  | { type: "error"; text: string }
  | { type: "loaded" }
  | { type: "checkResult"; id: number; results: { ok: boolean; detail?: string }[] };

function scriptJson(value: unknown): string {
  // Safe inside a <script>: no "</script>" or "<!--" can appear.
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

/**
 * The bridge that runs first in the page: console and errors go to the parent,
 * formatted the way Node prints them (js-inspect.js), and check requests from
 * the parent run against the live page.
 */
function bridge(token: string, inspectSource: string, lineOffsetRef: string): string {
  // The formatter is inlined (one line, so line numbers stay countable): the
  // sandboxed page sends no cookies, and inlining needs no network at all.
  return `<script>${inspectSource.replace(/\n/g, " ").replace(/<\/script/gi, "<\\/script")}</script>
<script>(function(){
var T=${scriptJson(token)},logs=[],OFF=${lineOffsetRef};
function send(m){m.__ambara=T;parent.postMessage(m,"*");}
function fmt(a){try{return self.__jsInspect.format(a);}catch(e){return a.map(String).join(" ");}}
["log","info","debug","warn","error","table","dir"].forEach(function(k){var o=console[k];console[k]=function(){var a=[].slice.call(arguments),t=fmt(a),s=(k==="warn"||k==="error")?"stderr":"stdout";logs.push({stream:s,text:t});send({type:"console",stream:s,text:t});try{o.apply(console,arguments);}catch(e){}};});
function where(line){if(!OFF||!line)return "";var n=line-OFF.start;return n>0?" ("+OFF.file+" line "+n+")":"";}
window.addEventListener("error",function(e){var er=e.error;send({type:"error",text:"Uncaught "+(er&&er.name?er.name+": "+er.message:e.message)+where(e.lineno)});});
window.addEventListener("unhandledrejection",function(e){var r=e.reason;send({type:"error",text:"Uncaught (in promise) "+(r&&r.name?r.name+": "+r.message:String(r))});});
window.addEventListener("load",function(){send({type:"loaded"});});
var AF=Object.getPrototypeOf(async function(){}).constructor;
var running=null;
window.addEventListener("pagehide",function(){if(!running)return;var r=running;running=null;var left=r.tests.length-r.out.length;for(var k=0;k<left;k++)r.out.push({ok:false,detail:"The page reloaded during the check: a form was sent or a link was followed. Did you call e.preventDefault()?"});send({type:"checkResult",id:r.id,results:r.out});});
window.addEventListener("message",async function(e){var d=e.data;if(!d||d.__ambara!==T||d.type!=="check")return;var out=[];running={id:d.id,tests:d.tests,out:out};
for(var i=0;i<d.tests.length;i++){try{var f=new AF("document","$","$$","wait","logs",d.tests[i]);var r=await f(document,function(s){return document.querySelector(s);},function(s){return [].slice.call(document.querySelectorAll(s));},function(ms){return new Promise(function(res){setTimeout(res,ms);});},logs);out.push({ok:r!==false});}catch(err){out.push({ok:false,detail:err&&err.message?String(err.message):String(err)});}}
if(!running)return;running=null;send({type:"checkResult",id:d.id,results:out});});
})();</script>`;
}

function stripLinks(html: string, files: WebFiles): string {
  let out = html;
  for (const name of Object.keys(files)) {
    const n = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out
      .replace(new RegExp(`<script[^>]*\\ssrc=["']?(?:\\./)?${n}["']?[^>]*>\\s*</script>`, "gi"), "")
      .replace(new RegExp(`<link[^>]*\\shref=["']?(?:\\./)?${n}["']?[^>]*>`, "gi"), "");
  }
  return out;
}

/**
 * A small Vitest-style runner for a React page's test file, inlined as text
 * (plain ES2017, no helpers). test/it/describe/expect/vi/beforeEach/afterEach
 * are globals in the test file and also importable from "vitest". expect has
 * the common matchers plus a few jest-dom ones (toBeInTheDocument,
 * toHaveTextContent, toBeDisabled, toHaveValue…). Each test is cleaned up
 * with React Testing Library's cleanup(), and the page's own #root is out of
 * the document while tests run; results go to the console:
 * "✓ name", "✗ name — why", then "Tests: N passed, M failed".
 */
const TEST_RUNNER = [
  "async function (code, require, mods) {",
  "var tests = [], prefix = [], before = [], after = [];",
  "function show(v) { try { return self.__jsInspect.format([v]); } catch (e) { return String(v); } }",
  "function fail(msg) { var e = new Error(msg); e.name = 'AssertionError'; throw e; }",
  "function eq(a, b) { if (Object.is(a, b)) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false; var ka = Object.keys(a), kb = Object.keys(b); if (ka.length !== kb.length) return false; return ka.every(function (k) { return Object.prototype.hasOwnProperty.call(b, k) && eq(a[k], b[k]); }); }",
  "function text(el) { return ((el && el.textContent) || '').replace(/\\s+/g, ' ').trim(); }",
  "function isMock(f) { return typeof f === 'function' && !!f.mock; }",
  "function expect(actual) {",
  "  function make(neg) {",
  "    function check(ok, yes, no) { if (neg ? ok : !ok) fail(neg ? no : yes); }",
  "    var a = show(actual);",
  "    return {",
  "      toBe: function (x) { check(Object.is(actual, x), 'expected ' + a + ' to be ' + show(x), 'expected ' + a + ' not to be ' + show(x)); },",
  "      toEqual: function (x) { check(eq(actual, x), 'expected ' + a + ' to equal ' + show(x), 'expected ' + a + ' not to equal ' + show(x)); },",
  "      toBeTruthy: function () { check(!!actual, 'expected ' + a + ' to be truthy', 'expected ' + a + ' not to be truthy'); },",
  "      toBeFalsy: function () { check(!actual, 'expected ' + a + ' to be falsy', 'expected ' + a + ' not to be falsy'); },",
  "      toBeNull: function () { check(actual === null, 'expected ' + a + ' to be null', 'expected it not to be null'); },",
  "      toBeUndefined: function () { check(actual === undefined, 'expected ' + a + ' to be undefined', 'expected it not to be undefined'); },",
  "      toBeDefined: function () { check(actual !== undefined, 'expected a value, got undefined', 'expected ' + a + ' to be undefined'); },",
  "      toBeGreaterThan: function (n) { check(actual > n, 'expected ' + a + ' to be greater than ' + n, 'expected ' + a + ' not to be greater than ' + n); },",
  "      toBeLessThan: function (n) { check(actual < n, 'expected ' + a + ' to be less than ' + n, 'expected ' + a + ' not to be less than ' + n); },",
  "      toContain: function (x) { check(actual != null && actual.indexOf(x) !== -1, 'expected ' + a + ' to contain ' + show(x), 'expected ' + a + ' not to contain ' + show(x)); },",
  "      toHaveLength: function (n) { check(actual != null && actual.length === n, 'expected length ' + n + ', got ' + (actual == null ? actual : actual.length), 'expected length not to be ' + n); },",
  "      toMatch: function (re) { var s = String(actual); check(typeof re === 'string' ? s.indexOf(re) !== -1 : re.test(s), 'expected ' + a + ' to match ' + show(re), 'expected ' + a + ' not to match ' + show(re)); },",
  "      toThrow: function (x) { var threw = false, err; try { actual(); } catch (e) { threw = true; err = e; } var m = err && err.message; var ok = threw && (x === undefined || (typeof x === 'string' ? String(m).indexOf(x) !== -1 : x instanceof RegExp ? x.test(m) : true)); check(ok, 'expected the function to throw' + (x === undefined ? '' : ' ' + show(x)) + (threw ? ', it threw ' + show(m) : ''), 'expected the function not to throw'); },",
  "      toBeInTheDocument: function () { check(!!actual && document.body.contains(actual), 'expected the element to be in the document', 'expected the element not to be in the document'); },",
  "      toHaveTextContent: function (t) { var s = text(actual); check(t instanceof RegExp ? t.test(s) : s.indexOf(t) !== -1, 'expected the text ' + show(s) + ' to contain ' + show(t), 'expected the text ' + show(s) + ' not to contain ' + show(t)); },",
  "      toBeDisabled: function () { check(!!actual && actual.disabled === true, 'expected the element to be disabled', 'expected the element not to be disabled'); },",
  "      toBeEnabled: function () { check(!!actual && !actual.disabled, 'expected the element to be enabled', 'expected the element to be disabled'); },",
  "      toBeChecked: function () { check(!!actual && actual.checked === true, 'expected the element to be checked', 'expected the element not to be checked'); },",
  "      toHaveValue: function (v) { var got = actual && actual.value; check(got === String(v), 'expected the value ' + show(v) + ', got ' + show(got), 'expected the value not to be ' + show(v)); },",
  "      toHaveBeenCalled: function () { check(isMock(actual) && actual.mock.calls.length > 0, 'expected the mock to have been called', 'expected the mock not to have been called'); },",
  "      toHaveBeenCalledTimes: function (n) { var c = isMock(actual) ? actual.mock.calls.length : 0; check(c === n, 'expected ' + n + ' call(s), got ' + c, 'expected not ' + n + ' call(s)'); },",
  "      toHaveBeenCalledWith: function () { var args = [].slice.call(arguments); check(isMock(actual) && actual.mock.calls.some(function (c) { return eq(c, args); }), 'expected a call with ' + show(args) + ', got ' + (isMock(actual) ? show(actual.mock.calls) : 'no mock'), 'expected no call with ' + show(args)); }",
  "    };",
  "  }",
  "  var r = make(false); r.not = make(true); return r;",
  "}",
  "var vi = { fn: function (impl) { var f = function () { var args = [].slice.call(arguments); f.mock.calls.push(args); var r = impl ? impl.apply(this, args) : undefined; f.mock.results.push({ type: 'return', value: r }); return r; }; f.mock = { calls: [], results: [] }; f.mockImplementation = function (g) { impl = g; return f; }; f.mockReturnValue = function (v) { impl = function () { return v; }; return f; }; f.mockResolvedValue = function (v) { impl = function () { return Promise.resolve(v); }; return f; }; return f; } };",
  "function describe(name, fn) { prefix.push(name); try { fn(); } finally { prefix.pop(); } }",
  "function test(name, fn) { tests.push({ name: prefix.concat([name]).join(' > '), fn: fn }); }",
  "var api = { test: test, it: test, describe: describe, expect: expect, vi: vi, beforeEach: function (f) { before.push(f); }, afterEach: function (f) { after.push(f); } };",
  "mods.vitest = api;",
  "try { new Function('require', 'module', 'exports', 'test', 'it', 'describe', 'expect', 'vi', 'beforeEach', 'afterEach', code)(require, { exports: {} }, {}, test, test, describe, expect, vi, api.beforeEach, api.afterEach); }",
  "catch (e) { console.error('✗ The test file could not run: ' + (e && e.message ? e.message : e)); console.log('Tests: 0 passed, 1 failed'); return; }",
  "var passed = 0, failed = 0, rtl = mods['@testing-library/react'];",
  "// The page's own App leaves the document while tests run, so screen only finds what a test renders.",
  "var root = document.getElementById('root'), home = root && root.parentNode, next = root && root.nextSibling;",
  "if (home) home.removeChild(root);",
  "for (var i = 0; i < tests.length; i++) {",
  "  var t = tests[i];",
  "  try {",
  "    for (var b = 0; b < before.length; b++) await before[b]();",
  "    await Promise.race([Promise.resolve().then(t.fn), new Promise(function (_, no) { setTimeout(function () { no(new Error('the test took longer than 5 seconds')); }, 5000); })]);",
  "    passed++; console.log('✓ ' + t.name);",
  "  } catch (e) { failed++; console.error('✗ ' + t.name + ' — ' + (e && e.message ? e.message : String(e))); }",
  "  finally { try { for (var f = 0; f < after.length; f++) await after[f](); if (rtl && rtl.cleanup) rtl.cleanup(); } catch (e) {} }",
  "}",
  "if (home) home.insertBefore(root, next && next.parentNode === home ? next : home.firstChild);",
  "console.log('Tests: ' + passed + ' passed, ' + failed + ' failed');",
  "}",
].join("\n");

const lineCount = (s: string) => s.split("\n").length;

/**
 * The whole page for the preview frame. `compiledApp` holds App.jsx already
 * turned into CommonJS JavaScript by the caller (sucrase jsx + imports).
 */
export function buildSrcdoc(
  files: WebFiles,
  mode: WebMode,
  opts: {
    token: string;
    inspectSource: string;
    /** public/vendor/react-runtime.js, or react-runtime-dev.js for a page with a test file. */
    reactRuntime?: string;
    /** public/vendor/lib-<group>.js for each libGroups() group. */
    libRuntimes?: string[];
    compiledApp?: string;
    /** The test file (reactTestFile), compiled like App. */
    compiledTest?: string;
    tailwindRuntime?: string;
  }
): string {
  const css = Object.keys(files)
    .filter((n) => n.endsWith(".css"))
    .map((n) => files[n])
    .join("\n");
  // Tailwind's browser build (public/vendor/tailwind-browser.js), inlined like
  // React: it reads the page's class names and adds the CSS they need.
  const tailwind = opts.tailwindRuntime ? `<script>${opts.tailwindRuntime.replace(/<\/script/gi, "<\\/script")}</script>` : "";
  const head = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${tailwind}`;

  if (mode === "react") {
    // React is inlined (public/vendor/react-runtime.js, built from the app's
    // own React by scripts/build-preview-vendor.mjs), so the page makes no
    // network requests at all. App.jsx arrives as CommonJS (sucrase "imports").
    return `${head}
${bridge(opts.token, opts.inspectSource, "null")}
<style>${css}</style>
<script>${(opts.reactRuntime ?? "").replace(/<\/script/gi, "<\\/script")}</script>
</head><body><div id="root"></div>
${/* In the body: React Testing Library binds screen to document.body when it loads. */ ""}
${(opts.libRuntimes ?? []).map((lib) => `<script>${lib.replace(/<\/script/gi, "<\\/script")}</script>`).join("\n")}
<script>
(function () {
  var R = window.__ambaraReact;
  if (!R) throw new Error("React couldn't load. Check your connection and press Run.");
  var mods = { react: R.react, "react/jsx-runtime": R.jsxRuntime, "react-dom": R.reactDom, "react-dom/client": R.reactDomClient };
  var libs = window.__ambaraLibs || {};
  for (var k in libs) mods[k] = libs[k];
  var module = { exports: {} };
  function require(name) {
    if (name in mods) return mods[name];
    throw new Error("Only react, react-dom and ${Object.keys(PREVIEW_LIBS).join(", ")} can be imported here, not '" + name + "'.");
  }
  new Function("require", "module", "exports", ${scriptJson(opts.compiledApp ?? "")})(require, module, module.exports);
  var App = module.exports.default;
  if (typeof App !== "function") throw new Error("App.jsx must end with: export default function App() { ... }");
  R.reactDomClient.createRoot(document.getElementById("root")).render(R.react.createElement(App));
  ${opts.compiledTest !== undefined ? `mods["./App"] = mods["./App.jsx"] = mods["./App.tsx"] = module.exports;
  setTimeout(function () { (${TEST_RUNNER})(${scriptJson(opts.compiledTest)}, require, mods); }, 0);` : ""}
})();
</script></body></html>`;
  }

  const html = stripLinks(files["index.html"] ?? "", files);
  const js = Object.keys(files)
    .filter((n) => n.endsWith(".js"))
    .map((n) => files[n])
    .join("\n");
  const jsName = Object.keys(files).find((n) => n.endsWith(".js")) ?? "script.js";
  // Line numbers in errors are counted from the top of this document; the
  // bridge turns them back into the student's script.js line.
  const before = `${head}\n__BRIDGE__\n<style>${css}</style>\n</head><body>\n${html}\n<script>\n`;
  // Replacer functions, not strings: a "$$" in the bridge must stay "$$".
  const start = lineCount(before.replace("__BRIDGE__", () => bridge(opts.token, opts.inspectSource, "null"))) - 1;
  const doc = before.replace("__BRIDGE__", () => bridge(opts.token, opts.inspectSource, scriptJson({ start, file: jsName })));
  return `${doc}${js.replace(/<\/script/gi, "<\\/script")}\n</script></body></html>`;
}
