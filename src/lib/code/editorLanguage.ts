"use client";

import type { Extension } from "@codemirror/state";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { sql, PostgreSQL } from "@codemirror/lang-sql";

/** CodeMirror highlighting for a language name or a file name (index.html, App.jsx, style.css…). */
export function editorLanguage(language: string): Extension {
  const name = language.toLowerCase();
  if (name === "sql" || name.endsWith(".sql")) return sql({ dialect: PostgreSQL });
  if (name === "cpp" || /\.(cpp|cc|h|hpp)$/.test(name)) return cpp();
  if (name === "python" || name.endsWith(".py")) return python();
  if (name === "html" || name.endsWith(".html")) return html();
  if (name === "css" || name.endsWith(".css")) return css();
  if (name === "typescript" || name.endsWith(".ts")) return javascript({ typescript: true });
  if (name.endsWith(".tsx")) return javascript({ typescript: true, jsx: true });
  if (name === "react" || name.endsWith(".jsx")) return javascript({ jsx: true });
  return javascript();
}
