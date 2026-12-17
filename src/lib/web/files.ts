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

export const WEB_FILE_NAME = /^[A-Za-z0-9_-]+\.(html|css|js|jsx|ts|tsx)$/;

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

const lineCount = (s: string) => s.split("\n").length;

/**
 * The whole page for the preview frame. `compiledApp` holds App.jsx already
 * turned into CommonJS JavaScript by the caller (sucrase jsx + imports).
 */
export function buildSrcdoc(
  files: WebFiles,
  mode: WebMode,
  opts: { token: string; inspectSource: string; reactRuntime?: string; compiledApp?: string; tailwindRuntime?: string }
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
<script>
(function () {
  var R = window.__ambaraReact;
  if (!R) throw new Error("React couldn't load. Check your connection and press Run.");
  var mods = { react: R.react, "react/jsx-runtime": R.jsxRuntime, "react-dom/client": R.reactDomClient };
  var module = { exports: {} };
  function require(name) {
    if (name in mods) return mods[name];
    throw new Error("Only react can be imported here, not '" + name + "'.");
  }
  new Function("require", "module", "exports", ${scriptJson(opts.compiledApp ?? "")})(require, module, module.exports);
  var App = module.exports.default;
  if (typeof App !== "function") throw new Error("App.jsx must end with: export default function App() { ... }");
  R.reactDomClient.createRoot(document.getElementById("root")).render(R.react.createElement(App));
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
