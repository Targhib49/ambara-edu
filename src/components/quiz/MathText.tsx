import katex from "katex";

/**
 * Text with inline maths between dollars: `luas $\pi r^2$ cm²`.
 *
 * Deliberately **not** Markdown. Prompts across the courses are plain prose
 * that happens to contain underscores (`data_nilai`), asterisks and
 * backticks; running them through Markdown would italicise half a Python
 * identifier. So only `$…$` spans are touched, and everything outside them is
 * rendered as the text it is. The exceptions are code: a fenced block (see
 * `splitCode`) is shown as a block, `name` between backticks inline.
 *
 * A span KaTeX can't parse is left as written, dollars and all, rather than
 * throwing — a mistyped formula should look wrong, not take down the page.
 */
export function MathText({ text, className }: { text: string; className?: string }) {
  // An option that is a picture (TIU figural items): `figure:/figures/…svg`.
  const optionFigure = figureSrc(text.startsWith("figure:") ? text.slice("figure:".length) : null);
  if (optionFigure) return <Figure src={optionFigure} className={className} small />;
  const segments = splitCode(text);
  if (segments.length === 1 && segments[0].kind === "text") return <InlineMath text={text} className={className} />;
  return (
    <span className={className}>
      {segments.map((segment, i) =>
        segment.kind === "figure" ? (
          <Figure key={i} src={segment.value} />
        ) : segment.kind === "code" ? (
          // A <code> laid out as a block, not a <pre>: prompts are rendered inside <p>.
          <code
            key={i}
            className="my-2 block overflow-x-auto whitespace-pre rounded-md bg-zinc-900 px-3 py-2.5 font-mono text-[13px] font-normal leading-relaxed text-zinc-100"
          >
            {segment.value}
          </code>
        ) : (
          // A prompt long enough to carry code is usually laid out in lines — a list of
          // requirements, say — so its line breaks are kept. Other prompts are untouched.
          <InlineMath key={i} text={segment.value} className="block whitespace-pre-line" />
        )
      )}
    </span>
  );
}

type Segment = { kind: "text" | "code" | "figure"; value: string };

/**
 * A figure's address, if it is one the app serves itself: a file under
 * /figures/ in `public` (the CPNS figural items are SVGs drawn by script).
 * Anything else, an outside address included, is refused and shown as text.
 */
export function figureSrc(path: string | null): string | null {
  if (!path) return null;
  const p = path.trim();
  return /^\/figures\/[\w\-/]+\.(svg|png|jpg)$/.test(p) && !p.includes("..") ? p : null;
}

function Figure({ src, className, small }: { src: string; className?: string; small?: boolean }) {
  return (
    // A plain <img>: the figures are small static SVGs, nothing for next/image to optimise.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={`${small ? "inline-block h-16 w-auto align-middle" : "my-2 block h-auto max-h-56 w-auto max-w-full"} rounded-md bg-white ${className ?? ""}`}
    />
  );
}

/**
 * Pulls out fenced code blocks — three backticks on their own line, an
 * optional language after the opening ones. It is the one piece of Markdown
 * a prompt understands, because a program cannot be read with its line breaks
 * and indentation collapsed. Single backticks mark inline code (InlineCode).
 */
export function splitCode(text: string): Segment[] {
  const segments: Segment[] = [];
  const fence = /(^|\n)```([^\n`]*)\n([\s\S]*?)\n```(?=\n|$)/g;
  let last = 0;
  for (const match of text.matchAll(fence)) {
    const before = text.slice(last, match.index).trim();
    if (before) segments.push({ kind: "text", value: before });
    // ```figure with a path under /figures/ is a picture (TIU figural items).
    const src = match[2].trim() === "figure" ? figureSrc(match[3]) : null;
    segments.push(src ? { kind: "figure", value: src } : { kind: "code", value: match[3] });
    last = match.index + match[0].length;
  }
  const rest = text.slice(last).trim();
  if (rest || segments.length === 0) segments.push({ kind: "text", value: segments.length ? rest : text });
  return segments;
}

function InlineMath({ text, className }: { text: string; className?: string }) {
  const parts = splitMath(text);
  if (parts.length === 1 && parts[0].kind === "text") {
    return className ? <span className={className}><InlineCode text={text} /></span> : <InlineCode text={text} />;
  }
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.kind === "math" ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(part.value) }} />
        ) : (
          <span key={i}>
            <InlineCode text={part.value} />
          </span>
        )
      )}
    </span>
  );
}

/**
 * `code` between single backticks on one line, shown as code — Python
 * prompts name variables and calls all the time. A lone backtick stays as
 * written.
 */
function InlineCode({ text }: { text: string }) {
  if (!text.includes("`")) return <>{text}</>;
  const pieces = text.split(/`([^`\n]+)`/);
  if (pieces.length === 1) return <>{text}</>;
  return (
    <>
      {pieces.map((piece, i) =>
        i % 2 === 1 ? (
          // pre-wrap: spaces inside code count ("[abc  ]" vs "[abc     ]" are different answers).
          <code key={i} className="whitespace-pre-wrap rounded bg-surface-sunken px-1 py-0.5 font-mono text-[0.9em] text-ink">
            {piece}
          </code>
        ) : (
          piece
        )
      )}
    </>
  );
}

type Part = { kind: "text" | "math"; value: string };

/** Splits on single dollars, honouring `\$` as a literal dollar sign. */
export function splitMath(text: string): Part[] {
  const parts: Part[] = [];
  let buffer = "";
  let mathStart = -1;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\" && text[i + 1] === "$") {
      // An escaped dollar is content, wherever it appears.
      buffer += "$";
      i++;
      continue;
    }
    if (ch !== "$") {
      buffer += ch;
      continue;
    }
    if (mathStart < 0) {
      if (buffer) parts.push({ kind: "text", value: buffer });
      buffer = "";
      mathStart = i;
    } else {
      parts.push({ kind: "math", value: buffer });
      buffer = "";
      mathStart = -1;
    }
  }
  // An unclosed dollar means the author meant a dollar sign, not maths.
  if (buffer) parts.push({ kind: "text", value: mathStart >= 0 ? `$${buffer}` : buffer });
  return parts.length ? parts : [{ kind: "text", value: "" }];
}

function renderMath(latex: string): string {
  try {
    return katex.renderToString(latex, { throwOnError: true, displayMode: false });
  } catch {
    return escapeHtml(`$${latex}$`);
  }
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
