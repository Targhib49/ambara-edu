/**
 * Front End Development with React and Next.js — Chapter 8: The React
 * Component Lifecycle (Dec 2026). Four lessons, each with a Warm-up and a
 * Check, then the Unit Test and the Challenge Test. Built by
 * scripts/setup-fullstack-chapter.ts 8.
 *
 * Same React pages as Chapter 7 (App.jsx in the preview's React mode: React 19,
 * production build, no StrictMode). Lifecycle questions read the console:
 * `logs` in a check body is the page's console, so a pageQuery can click and
 * then return what was logged. Keys are what Chrome really logs.
 *
 * Timers: Chrome slows timers in an off-screen preview, so checks that wait
 * for an interval poll (UNTIL) for a few seconds instead of waiting a fixed
 * time; clicks and typing settle with message-channel ticks (SETTLE).
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const jsx = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your component is rendered, the checker clicks and types the way a user would, and looks at the page and the console. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

/**
 * Check helpers, put in front of every check: `settle()` lets React finish an
 * update; `click(el)` and `type(el, text)` act like a user; `btn(text)` finds
 * a button by its text; `lines()` is the console so far, one string per log;
 * `until(f, ms)` polls f until it's true (for timers, which Chrome slows in an
 * off-screen preview).
 */
const SETTLE =
  "const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); " +
  "const settle = async () => { for (let i = 0; i < 5; i++) await tick(); }; " +
  "const click = async (el) => { el.click(); await settle(); }; " +
  'const type = async (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, v); el.dispatchEvent(new Event("input", { bubbles: true })); await settle(); }; ' +
  "const btn = (t) => [...document.querySelectorAll(\"button\")].find((b) => b.textContent.trim() === t); " +
  "const lines = () => logs.map((l) => l.text); " +
  "const until = async (f, ms = 3500) => { const end = Date.now() + ms; while (Date.now() < end) { if (f()) return true; await wait(50); } return f(); };";
/** A check body with the helpers in front. */
const chk = (body: string) => SETTLE + " " + body;
/** A pageQuery expression that may interact: the body ends with `return …`. */
const q = (body: string) => `await (async () => { ${SETTLE} ${body} })()`;
/** A pageQuery expression: click these buttons (by text) in turn, then return the console lines logged since the page loaded, one per line. */
const clicksThenLog = (...buttons: string[]) => q(`const n = logs.length; ${buttons.map((b) => `await click(btn(${JSON.stringify(b)}));`).join(" ")} return lines().slice(n).join("\\n");`);

// ───────────────────────────────────────────────────────────── Lesson 1

const NOTES_CSS = css(`
nav { display: flex; gap: 6px; margin-bottom: 8px; }
nav button.on { background: #1d4ed8; color: white; }
.notes textarea { width: 100%; height: 80px; }
`) + "\n";
const NOTES_TOP = jsx(`
import { useState } from "react";

const STUDENTS = ["Ana", "Bima", "Citra"];
`);
const NOTES_APP = (notesTag: string) =>
  jsx(`
export default function App() {
  const [student, setStudent] = useState(STUDENTS[0]);
  return (
    <main>
      <nav>
        {STUDENTS.map((s) => (
          <button key={s} className={s === student ? "on" : ""} onClick={() => setStudent(s)}>
            {s}
          </button>
        ))}
      </nav>
      ${notesTag}
    </main>
  );
}
`);
const NOTES_0 =
  NOTES_TOP +
  "\n\n" +
  jsx(`
function Notes({ student }) {
  const [draft, setDraft] = useState("");
  return (
    <div className="notes">
      {/* Step 1: a heading <h3> that says "Notes for " and the student's name */}
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </div>
  );
}
`) +
  "\n\n" +
  NOTES_APP("<Notes student={student} />") +
  "\n";
const NOTES_1 =
  NOTES_TOP +
  "\n\n" +
  jsx(`
function Notes({ student }) {
  const [draft, setDraft] = useState("");
  return (
    <div className="notes">
      <h3>Notes for {student}</h3>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </div>
  );
}
`) +
  "\n\n" +
  NOTES_APP("<Notes student={student} />") +
  "\n";
const NOTES_2 =
  NOTES_TOP +
  "\n\n" +
  jsx(`
function Notes({ student }) {
  const [draft, setDraft] = useState("");
  console.log("render Notes", student);
  return (
    <div className="notes">
      <h3>Notes for {student}</h3>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </div>
  );
}
`) +
  "\n\n" +
  NOTES_APP("<Notes student={student} />") +
  "\n";
const NOTES_3 = NOTES_2.replace("<Notes student={student} />", "<Notes key={student} student={student} />");

const L1: LessonSource = {
  title: "1. Render and Commit",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "In Chapter 7 you wrote components and gave them state, and the page simply kept up. This chapter looks underneath: **when** React calls your components, what it does with what they return, and what happens to a component's state as it appears, changes and disappears. That's the **component lifecycle**, and knowing it is what lets you explain the strange bugs: text that stays in a box when it should clear, a timer that keeps ticking after its component is gone, a page that goes blank.",
      "",
      "**You will learn:**",
      "- the three steps of every screen update: trigger, render, commit",
      "- why rendering must be *pure*",
      "- when a component re-renders, and what happens to its children",
      "- how React decides whether to keep a component's state (reconciliation)",
      "- resetting a component on purpose with `key`",
      "",
      "## Trigger, render, commit",
      "",
      "Every change on screen goes through three steps:",
      "",
      "1. **Trigger.** Something asks for an update: the first load (React calls `createRoot(...).render(<App />)` for you here), or a `set` function from `useState`.",
      "2. **Render.** React **calls your components** to find out what the page should look like now. Nothing on screen changes yet: rendering only *calculates* JSX.",
      "3. **Commit.** React compares the new result with the previous one and changes **only the DOM that differs**. Then the browser paints.",
      "",
      "\"Render\" in React means step 2: calling your function. It doesn't mean \"draw on the screen\". A component can render and change nothing on screen, because its JSX came out the same.",
      "",
      "The three words for a component's life are **mount** (it appears and its first render is committed), **update** (it renders again while on screen) and **unmount** (it's removed). Watch the console as you press the button:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Child() {
  console.log("render Child");
  return <p>I'm the child. I have no props.</p>;
}

export default function App() {
  const [count, setCount] = useState(0);
  console.log("render App, count =", count);
  return (
    <main>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      <Child />
    </main>
  );
}
`),
      },
    },
    md(
      "Each click logs both lines again. Setting `count` re-renders `App`, and **when a component renders, every component inside it renders too**, even `Child`, whose props didn't change. That's usually fine: rendering is just calling functions, and the commit step still only touches the DOM that changed. (Chapter 9 shows how to skip renders when one is truly slow.)",
      "",
      "## Rendering must be pure",
      "",
      "Because React may call your component whenever it likes, and as often as it likes, a component must behave like a math function: **same props and state in, same JSX out**, and nothing else changed along the way. While rendering, a component must not:",
      "",
      "- change variables or objects that existed before the render (a counter outside the component, a prop's array),",
      "- change the DOM itself, start timers or send requests,",
      "- call a `set` function unconditionally (that triggers another render, which calls it again: React stops with *Too many re-renders*).",
      "",
      "Those **side effects** belong in event handlers (Chapter 7) or in effects (the next lesson). A local variable created *during* the render is fine to change: it's new each time.",
      "",
      "## Keep or reset: reconciliation",
      "",
      "After a render, React has a new tree of elements and the old one. It walks them side by side and, for each **position** in the tree, asks: *is it the same type of component as last time?*",
      "",
      "- **Same type at the same position**: React keeps the component (and its state and DOM) and just updates it.",
      "- **A different type** (`<Counter>` became `<p>`, or `<div>` became `<section>` around it): React unmounts the old one, state and all, and mounts a fresh one.",
      "- **A different `key`**: treated as a different component, so it's reset too.",
      "",
      "Try it: raise both counters, then press the toggle. The left one keeps its number even though it now shows a different label; the right one starts over."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Counter({ label }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{label}: {n}</button>;
}

export default function App() {
  const [math, setMath] = useState(true);
  const subject = math ? "Math" : "Python";
  return (
    <main>
      <p>
        {/* same type, same position: state is kept */}
        <Counter label={subject} />{" "}
        {/* a new key when the subject changes: state is reset */}
        <Counter key={subject} label={subject} />
      </p>
      <button onClick={() => setMath(!math)}>Switch subject</button>
    </main>
  );
}
`),
      },
    },
    md(
      "React can't see that you *meant* a different counter: same type, same place, so it's the same component to React. That's why `key` exists outside lists too: **change a component's key to say \"this is a different one now, start fresh\"**. A profile page keyed by the user id, a form keyed by the record it edits, a quiz keyed by the question: each resets cleanly when the key changes.",
      "",
      "This is also why keys matter in lists (Chapter 7): with a stable `key`, React matches each item to its old self even when the list is reordered, so each item keeps its own state and DOM.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A notes pad per student",
      intro: "You'll build a notes pad for a tutor with three students, watch it render in the console, then fix a lifecycle bug: a half-written note for one student staying on screen after you switch to another. " + WEB_TAIL,
      starterFiles: { "App.jsx": NOTES_0, "styles.css": NOTES_CSS },
      steps: [
        {
          title: "A heading",
          instructions: "In `Notes`, above the textarea, show an `<h3>` with `Notes for ` and the student's name (`Notes for Ana`). Then press the student buttons: the heading follows, because `App` re-renders `Notes` with a new `student` prop.",
          hints: ["`<h3>Notes for {student}</h3>`"],
          domChecks: [
            { test: chk('return $(".notes h3")?.textContent === "Notes for Ana";'), message: "The heading should say Notes for Ana at first" },
            { test: chk('await click(btn("Bima")); return $(".notes h3")?.textContent === "Notes for Bima";'), message: "After pressing Bima, the heading should say Notes for Bima" },
          ],
          solution: { "App.jsx": NOTES_1, "styles.css": NOTES_CSS },
        },
        {
          title: "Log each render",
          instructions: "At the top of `Notes` (before the `return`), add `console.log(\"render Notes\", student);`. Open the console under the preview, then type in the box and press the buttons: every keystroke and every switch is a new render of `Notes`.",
          hints: ["`console.log(\"render Notes\", student);` goes inside the function, before `return`."],
          domChecks: [
            { test: chk('return lines().includes("render Notes Ana");'), message: "The first render should log render Notes Ana" },
            { test: chk('const n = lines().length; await type($("textarea"), "h"); return lines().slice(n).includes("render Notes Ana");'), message: "Typing in the box should log render Notes Ana again" },
            { test: chk('await click(btn("Citra")); return lines().at(-1) === "render Notes Citra";'), message: "After pressing Citra, the last log should be render Notes Citra" },
          ],
          solution: { "App.jsx": NOTES_2, "styles.css": NOTES_CSS },
        },
        {
          title: "A fresh pad for each student",
          instructions: "Type something for Ana, then press Bima: Ana's text is still there. `Notes` is the same type in the same place, so React keeps its state. Give it a `key` that changes with the student, `<Notes key={student} student={student} />`, so each switch mounts a fresh pad.",
          hints: ["The key is the student's name.", "`<Notes key={student} student={student} />`"],
          codeChecks: [{ pattern: "<Notes[^>]*key=\\{\\s*student\\s*\\}", message: "Give <Notes> the key {student}" }],
          domChecks: [
            { test: chk('await type($("textarea"), "Practice fractions"); await click(btn("Bima")); return $("textarea").value === "";'), message: "After typing for Ana and pressing Bima, the box should be empty" },
            { test: chk('await type($("textarea"), "x"); return $(".notes h3").textContent === "Notes for Bima" && $("textarea").value === "x";'), message: "Typing should still work after switching" },
          ],
          solution: { "App.jsx": NOTES_3, "styles.css": NOTES_CSS },
        },
      ],
    },
    md(
      "Notice what the fix costs: switching back to Ana gives an *empty* pad, because her `Notes` was unmounted and its state is gone. If the notes should survive a switch, the state must live **above** the component that disappears, in `App`, as an object keyed by student (lifting state up, Chapter 7). Choosing *where state lives* is choosing *how long it lives*."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "The checker presses the button once. Which lines does the console show after that click?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Footer() {
  console.log("Footer");
  return <footer>© 2026</footer>;
}

export default function App() {
  const [likes, setLikes] = useState(0);
  console.log("App");
  return (
    <>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <Footer />
    </>
  );
}
`),
      },
      expression: clicksThenLog("Like"),
      options: ["App\nFooter", "App", "Footer", "Footer\nApp"],
      explanation: "Setting state re-renders App, and rendering App renders everything inside it, Footer included, even with no props.",
      hints: ["Which component's state changed?", "When a component renders, what happens to the components inside it?"],
    },
    {
      kind: "choice",
      prompt: "In React, what happens during the render step?",
      options: [
        "React calls your components to work out what the page should look like",
        "React changes the DOM to match the new JSX",
        "The browser paints the new pixels on the screen",
        "React runs the event handler that asked for the update",
      ],
      answer: 0,
      explanation: "Render means calling the components. Changing the DOM is the commit step, and painting is the browser's job afterwards.",
      hints: ["Render, then commit.", "Which of these is \"calling your function\"?"],
    },
    {
      kind: "choice",
      prompt: "Which component isn't pure?",
      options: [
        "let shown = 0; function Tag({ name }) { shown++; return <b>{name}</b>; }",
        "function Tag({ name }) { const upper = name.toUpperCase(); return <b>{upper}</b>; }",
        "function Tag({ name }) { return <b>{name.length > 5 ? \"long\" : name}</b>; }",
        "function Tag({ name }) { const parts = []; parts.push(name); return <b>{parts}</b>; }",
      ],
      answer: 0,
      explanation: "It changes a variable that lives outside the component, so the result depends on how many times React happened to call it. Changing a variable created inside the render (parts) is fine.",
      hints: ["Pure: same input, same output, nothing outside changed.", "Which one changes something that existed before the render?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Math: 0\" twice, then \"Switch\". What does the first button say then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Counter({ label }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{label}: {n}</button>;
}

export default function App() {
  const [math, setMath] = useState(true);
  return (
    <>
      {math ? <Counter label="Math" /> : <Counter label="Python" />}
      <button onClick={() => setMath(!math)}>Switch</button>
    </>
  );
}
`),
      },
      expression: q('await click(btn("Math: 0")); await click(btn("Math: 1")); await click(btn("Switch")); return $("button").textContent;'),
      options: ["Python: 2", "Python: 0", "Math: 2", "Python: 1"],
      explanation: "Both branches put a Counter in the same place, so to React it's the same component: it keeps n = 2 and only the label prop changes.",
      hints: ["Is it the same type of component, in the same position?", "State is kept when React thinks it's the same component."],
    },
    {
      kind: "choice",
      prompt: "A `Header` component has no props and no state. Its parent `App` sets some state. Does `Header` render again?",
      options: [
        "Yes: when a component renders, the components inside it render too",
        "No: a component only renders when its own props change",
        "No: components without state never render again",
        "Only if Header calls useState",
      ],
      answer: 0,
      explanation: "A re-render goes down the whole tree below the component that changed. The commit step then leaves Header's DOM alone if its output is the same.",
      hints: ["Rendering App means calling App, which names Header in its JSX.", "Does React look at props before calling a child?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Math: 0\" twice, then \"Switch\". What does the first button say then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Counter({ label }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{label}: {n}</button>;
}

export default function App() {
  const [subject, setSubject] = useState("Math");
  return (
    <>
      <Counter key={subject} label={subject} />
      <button onClick={() => setSubject("Python")}>Switch</button>
    </>
  );
}
`),
      },
      expression: q('await click(btn("Math: 0")); await click(btn("Math: 1")); await click(btn("Switch")); return $("button").textContent;'),
      options: ["Python: 0", "Python: 2", "Math: 2", "Math: 0"],
      explanation: "The key changed from Math to Python, so React treats it as a different Counter: the old one is unmounted and a fresh one starts at 0.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Count: 0\" three times, then \"Change layout\". What does the counter button say then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Count: {n}</button>;
}

export default function App() {
  const [wide, setWide] = useState(false);
  return (
    <>
      {wide ? <section><Counter /></section> : <div><Counter /></div>}
      <button onClick={() => setWide(true)}>Change layout</button>
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click($("button")); await click(btn("Change layout")); return $("button").textContent;'),
      options: ["Count: 0", "Count: 3", "Count: 1", "Change layout"],
      explanation: "The element around Counter changed type (div became section), so React unmounts the whole old subtree, Counter included, and mounts new ones.",
    },
    {
      kind: "pageQuery",
      prompt: "What do the three `<span>`s show when the page loads?",
      files: {
        "App.jsx": jsx(`
let made = 0;

function Ticket() {
  made = made + 1;
  return <span>#{made} </span>;
}

export default function App() {
  return (
    <p>
      <Ticket />
      <Ticket />
      <Ticket />
    </p>
  );
}
`),
      },
      expression: '[...document.querySelectorAll("span")].map((s) => s.textContent.trim()).join(", ")',
      options: ["#1, #2, #3", "#1, #1, #1", "#3, #3, #3", "#0, #1, #2"],
      explanation: "It looks like it works: each call bumps made. But the component isn't pure: on any re-render the numbers would jump to 4, 5, 6. Numbers like these belong in data or props.",
    },
    {
      kind: "pageMistake",
      prompt: "Switching to Budi should clear the draft, but the old text stays in the box. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
function Draft() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}
export default function App() {
  const [to, setTo] = useState("Rina");
  return <><button onClick={() => setTo("Budi")}>Budi</button><Draft /></>;
}
`),
      },
      wrongLine: 8,
      fixed: '  return <><button onClick={() => setTo("Budi")}>Budi</button><Draft key={to} /></>;',
      check: chk('await type($("input"), "Hello"); await click(btn("Budi")); return $("input").value === "";'),
      explanation: "Draft stays the same type in the same place, so React keeps its state. Keying it by the recipient makes each switch mount a fresh Draft.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gap so the form starts empty again whenever \"Next\" moves to another record.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}

export default function App() {
  const [id, setId] = useState(1);
  return (
    <>
      <button onClick={() => setId(id + 1)}>Next</button>
      <Form [___]={id} />
    </>
  );
}
`),
      },
      answers: [["key"]],
      check: chk('await type($("input"), "Dewi"); await click(btn("Next")); return $("input").value === "";'),
      explanation: "A new key means a new component to React, so the form's state starts over.",
    },
    {
      kind: "multi",
      prompt: "Which of these make a component render again?",
      options: [
        "Its own state is set to a new value",
        "Its parent renders",
        "A variable declared outside all components changes",
        "Its ref's current is changed",
      ],
      answer: [0, 1],
      explanation: "Setting state and a parent's render cause renders. React doesn't watch ordinary variables or refs: changing them shows nothing until something else renders.",
    },
    {
      kind: "choice",
      prompt: "`App` re-renders every second to update a clock. Below the clock is an `<input>` the user is typing in. Why doesn't the text in the input disappear each second?",
      options: [
        "Commit only changes the DOM that differs, so the same input element stays on the page",
        "React saves and restores every input's text after each render",
        "Inputs are never rendered again once they're on the page",
        "The browser blocks React from changing inputs that have focus",
      ],
      answer: 0,
      explanation: "The input is the same type in the same place, so React keeps the real DOM element, with whatever the user typed in it.",
    },
    {
      kind: "choice",
      prompt: "This component crashes with \"Too many re-renders\". Why?\n\n```jsx\nfunction Score() {\n  const [score, setScore] = useState(0);\n  setScore(10);\n  return <p>{score}</p>;\n}\n```",
      options: [
        "Calling setScore during the render triggers another render, which calls it again, forever",
        "useState can't start at 0 when it's later set to 10",
        "A component may only call one hook",
        "setScore must be awaited",
      ],
      answer: 0,
      explanation: "Setting state is a trigger. Doing it while rendering asks for another render, which does it again. Set state in an event handler or an effect, or start with useState(10).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const TIMER_CSS = css(`
#time { font-size: 32px; font-variant-numeric: tabular-nums; }
`) + "\n";
const TIMER_TOP = 'import { useEffect, useState } from "react";';
const TIMER_FN_0 = jsx(`
function Timer() {
  const [seconds, setSeconds] = useState(0);
  return <p id="time">{seconds} s</p>;
}
`);
const TIMER_FN_2 = jsx(`
function Timer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    console.log("timer started");
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  }, []);
  return <p id="time">{seconds} s</p>;
}
`);
const TIMER_FN_3 = jsx(`
function Timer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    console.log("timer started");
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(id);
      console.log("timer stopped");
    };
  }, []);
  return <p id="time">{seconds} s</p>;
}
`);
const TIMER_APP_0 = jsx(`
export default function App() {
  // Step 1: a show state, and a button that hides and shows the timer
  return (
    <main>
      <h1>Focus timer</h1>
      <Timer />
    </main>
  );
}
`);
const TIMER_APP_1 = jsx(`
export default function App() {
  const [show, setShow] = useState(true);
  return (
    <main>
      <h1>Focus timer</h1>
      <button onClick={() => setShow(!show)}>{show ? "Hide timer" : "Show timer"}</button>
      {show && <Timer />}
    </main>
  );
}
`);
const timerFile = (fn: string, app: string) => TIMER_TOP + "\n\n" + fn + "\n\n" + app + "\n";
const TIMER_0 = timerFile(TIMER_FN_0, TIMER_APP_0);
const TIMER_1 = timerFile(TIMER_FN_0, TIMER_APP_1);
const TIMER_2 = timerFile(TIMER_FN_2, TIMER_APP_1);
const TIMER_3 = timerFile(TIMER_FN_3, TIMER_APP_1);

const L2: LessonSource = {
  title: "2. Effects and Cleanup",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Rendering must be pure, yet real components need to *do* things: start a timer, listen for the window resizing, set the tab's title, load data. These are **side effects**: they reach outside React. Some happen because the user did something, and those go in event handlers. The rest happen because the component is *on the screen*, and those go in an **effect**.",
      "",
      "**You will learn:**",
      "- `useEffect`: code that runs after React commits",
      "- the dependency array: every render, once, or when values change",
      "- cleanup: undoing an effect before it runs again and when the component unmounts",
      "- why development mode runs effects twice (StrictMode)",
      "- when you don't need an effect at all",
      "",
      "## useEffect runs after the commit",
      "",
      "```jsx",
      "import { useEffect } from \"react\";",
      "",
      "useEffect(() => {",
      "  // runs after React has updated the page",
      "});",
      "```",
      "",
      "React renders, commits the DOM, lets the browser paint, and **then** runs your effects. So inside an effect the page is already up to date, and a slow effect doesn't hold up what the user sees. Watch the order in the console:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Child() {
  console.log("render Child");
  useEffect(() => {
    console.log("effect Child");
  });
  return <p>Child</p>;
}

export default function App() {
  const [n, setN] = useState(0);
  console.log("render App");
  useEffect(() => {
    console.log("effect App");
  });
  return (
    <main>
      <button onClick={() => setN(n + 1)}>Render again ({n})</button>
      <Child />
    </main>
  );
}
`),
      },
    },
    md(
      "Renders go **top down** (App, then Child), and effects go **bottom up**: a child's effect runs before its parent's, so when a parent's effect runs, everything inside it is already set up.",
      "",
      "## The dependency array",
      "",
      "Running every effect after every render is usually too often. The second argument says when to run it:",
      "",
      "| You write | The effect runs |",
      "|---|---|",
      "| `useEffect(fn)` | after **every** render |",
      "| `useEffect(fn, [])` | once, after the **first** render (on mount) |",
      "| `useEffect(fn, [a, b])` | after the first render, then after any render where `a` or `b` changed |",
      "",
      "React compares each dependency with its value from the previous render using `Object.is` (like `===`). List **every** prop, state or variable from the component that the effect reads. Leaving one out means the effect keeps using an old value; Next.js and most editors warn you about it.",
      "",
      "Press the two buttons and see which effects run:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const [views, setViews] = useState(0);

  useEffect(() => {
    console.log("every render");
  });
  useEffect(() => {
    console.log("only on mount");
  }, []);
  useEffect(() => {
    console.log("likes changed to", likes);
    document.title = likes + " likes";
  }, [likes]);

  return (
    <main>
      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>{" "}
      <button onClick={() => setViews(views + 1)}>View ({views})</button>
    </main>
  );
}
`),
      },
    },
    md(
      "## Cleanup",
      "",
      "An effect that starts something must be able to stop it. **Return a function** from the effect, and React calls it:",
      "",
      "- **before the effect runs again** (because a dependency changed), to undo the old run, and",
      "- **when the component unmounts**.",
      "",
      "```jsx",
      "useEffect(() => {",
      "  const onResize = () => setWidth(window.innerWidth);",
      "  window.addEventListener(\"resize\", onResize);      // set up",
      "  return () => window.removeEventListener(\"resize\", onResize);  // clean up",
      "}, []);",
      "```",
      "",
      "Every *subscribe* needs an *unsubscribe*: `setInterval` / `clearInterval`, `addEventListener` / `removeEventListener`, opening a connection / closing it. Without cleanup, a component that mounts ten times leaves ten timers or listeners running, still calling `set` functions on components that no longer exist.",
      "",
      "Here the effect depends on `room`, so changing the room cleans up the old run before starting the new one. Hide the component to see the last cleanup:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Chat({ room }) {
  useEffect(() => {
    console.log("join", room);
    return () => console.log("leave", room);
  }, [room]);
  return <p>You're in the {room} room.</p>;
}

export default function App() {
  const [room, setRoom] = useState("math");
  const [show, setShow] = useState(true);
  return (
    <main>
      <button onClick={() => setRoom(room === "math" ? "python" : "math")}>Change room</button>{" "}
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"} chat</button>
      {show && <Chat room={room} />}
    </main>
  );
}
`),
      },
    },
    md(
      "The cleanup of a run sees **that run's** values: `leave math` comes before `join python`, because each effect remembers the `room` from the render that created it.",
      "",
      "## Loading data in an effect",
      "",
      "Fetching when a component appears is a classic effect, with one trap: if the input changes quickly, an older, slower request can finish last and overwrite the newer answer. Cleanup fixes that with a flag:",
      "",
      "```jsx",
      "useEffect(() => {",
      "  let ignore = false;",
      "  fetch(`/api/tutors/${id}`)",
      "    .then((res) => res.json())",
      "    .then((data) => {",
      "      if (!ignore) setTutor(data);  // only the latest request may set state",
      "    });",
      "  return () => { ignore = true; };",
      "}, [id]);",
      "```",
      "",
      "(In Next.js, which this course reaches in Chapters 11 and 12, most data is loaded on the server instead, without effects.)",
      "",
      "## StrictMode runs effects twice in development",
      "",
      "Next.js and Vite projects wrap the app in `<StrictMode>`. In **development** only, StrictMode mounts every component, immediately unmounts it, and mounts it again, so each effect runs, cleans up, and runs again. It also calls components twice while rendering. That's on purpose: an effect with missing cleanup misbehaves visibly (two timers, two connections) while you're still writing it, instead of months later.",
      "",
      "So if you see `timer started` twice in a project's console, it's StrictMode, and the fix is a correct cleanup, not removing StrictMode. In production it doesn't happen. The preview in this course runs React's production build, so you see each effect once here.",
      "",
      "## You might not need an effect",
      "",
      "Effects are for syncing with things **outside** React. They aren't for calculating values from props or state. This is a common mistake:",
      "",
      "```jsx",
      "// ✗ an extra state, an extra render, and a moment where it's wrong",
      "const [fullName, setFullName] = useState(\"\");",
      "useEffect(() => setFullName(first + \" \" + last), [first, last]);",
      "",
      "// ✓ just calculate it while rendering",
      "const fullName = first + \" \" + last;",
      "```",
      "",
      "Likewise, things the user did (submitting, clicking Buy) belong in the event handler, not in an effect that watches state.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A focus timer",
      intro: "You'll build a study timer that can be hidden and shown, start it with an effect, and give the effect a cleanup so a hidden timer really stops. The checker reads the console, so keep the log messages exactly as given. " + WEB_TAIL,
      starterFiles: { "App.jsx": TIMER_0, "styles.css": TIMER_CSS },
      steps: [
        {
          title: "Hide and show",
          instructions: "In `App`, add a `show` state that starts `true`. Add a button that toggles it and says `Hide timer` while the timer shows and `Show timer` while it's hidden. Show `<Timer />` only when `show` is true. Hiding unmounts the timer; showing mounts a new one.",
          hints: ["`const [show, setShow] = useState(true);`", "`<button onClick={() => setShow(!show)}>{show ? \"Hide timer\" : \"Show timer\"}</button>`", "`{show && <Timer />}`"],
          domChecks: [
            { test: chk('return !!$("#time") && !!btn("Hide timer");'), message: "At first the timer should show, with a Hide timer button" },
            { test: chk('await click(btn("Hide timer")); return !$("#time") && !!btn("Show timer");'), message: "Pressing Hide timer should remove the timer and change the button to Show timer" },
            { test: chk('await click(btn("Show timer")); return $("#time")?.textContent === "0 s";'), message: "Pressing Show timer should bring back a timer at 0 s" },
          ],
          solution: { "App.jsx": TIMER_1, "styles.css": TIMER_CSS },
        },
        {
          title: "Start counting",
          instructions: "In `Timer`, add an effect that logs `timer started` and starts `setInterval` to add 1 to `seconds` every 1000 ms. Use the updater form, `setSeconds((s) => s + 1)`, and keep the id the interval returns: `const id = setInterval(...)`. It should run once, when the timer mounts. What do you pass as the second argument?",
          hints: ["`useEffect(() => { ... }, []);`", "Without `[]`, every tick re-renders `Timer`, which runs the effect again and starts another interval."],
          domChecks: [
            { test: chk('return await until(() => $("#time").textContent !== "0 s", 3000);'), message: "The timer should start counting (it still shows 0 s)" },
            // runs after the check above, on the same page: the first tick (and with no [], the effect's second run) has happened
            { test: chk('await settle(); return lines().filter((l) => l === "timer started").length === 1;'), message: "timer started should be logged once: the effect should run only on mount (give it an empty dependency array)" },
          ],
          solution: { "App.jsx": TIMER_2, "styles.css": TIMER_CSS },
        },
        {
          title: "Stop when hidden",
          instructions: "Hide the timer: nothing stops the interval, which keeps calling `setSeconds` on a component that's gone. Return a cleanup function from the effect that calls `clearInterval(id)` and logs `timer stopped`.",
          hints: ["`return () => { clearInterval(id); console.log(\"timer stopped\"); };`", "The return goes inside the effect, after `setInterval`."],
          codeChecks: [{ pattern: "clearInterval\\(\\s*id\\s*\\)", message: "Call clearInterval(id) in the cleanup" }],
          domChecks: [
            {
              test: chk('let cleared = false; const orig = window.clearInterval; window.clearInterval = (id) => { cleared = true; return orig(id); }; await click(btn("Hide timer")); window.clearInterval = orig; return cleared && lines().includes("timer stopped");'),
              message: "Hiding the timer should call clearInterval and log timer stopped",
            },
            { test: chk('await click(btn("Show timer")); return lines().filter((l) => l === "timer started").length === 2;'), message: "Showing it again should start a new timer (timer started logged again)" },
          ],
          solution: { "App.jsx": TIMER_3, "styles.css": TIMER_CSS },
        },
      ],
    },
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
import { useEffect } from "react";

export default function App() {
  console.log("render");
  useEffect(() => {
    console.log("effect");
  }, []);
  return <h1>Hello</h1>;
}
`),
      },
      options: ["render\neffect", "effect\nrender", "render", "render\neffect\nrender"],
      explanation: "React renders (calling App), commits the <h1>, and only then runs the effect.",
      hints: ["Does an effect run during the render or after?", "[] runs it once, after the first render."],
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
import { useEffect } from "react";

function Child() {
  console.log("render Child");
  useEffect(() => console.log("effect Child"), []);
  return <p>Child</p>;
}

export default function App() {
  console.log("render App");
  useEffect(() => console.log("effect App"), []);
  return <Child />;
}
`),
      },
      options: [
        "render App\nrender Child\neffect Child\neffect App",
        "render App\nrender Child\neffect App\neffect Child",
        "render App\neffect App\nrender Child\neffect Child",
        "render Child\nrender App\neffect Child\neffect App",
      ],
      explanation: "Rendering goes top down; once everything is committed, effects run bottom up, children first.",
      hints: ["All the rendering happens before any effect.", "Which effects run first, the parent's or the child's?"],
    },
    {
      kind: "choice",
      prompt: "What does the empty array do in `useEffect(fn, [])`?",
      options: [
        "Runs the effect once, after the component's first render",
        "Runs the effect after every render",
        "Never runs the effect",
        "Runs the effect before the first render",
      ],
      answer: 0,
      explanation: "No dependencies means nothing can change, so after the mount it never needs to run again.",
      hints: ["The array lists what the effect depends on.", "If nothing is listed, when could it need to run again?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Add\" twice. What does the console show for those two clicks?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("count is", count);
  }, [count]);
  return <button onClick={() => setCount(count + 1)}>Add</button>;
}
`),
      },
      expression: clicksThenLog("Add", "Add"),
      options: ["count is 1\ncount is 2", "count is 0\ncount is 1", "count is 2", "count is 1"],
      explanation: "count changes on each click, so the effect runs after each of those renders with the new value.",
      hints: ["The effect depends on count.", "It logs after the render, so which value does it see?"],
    },
    {
      kind: "choice",
      prompt: "When does React call the cleanup function an effect returns?",
      options: [
        "Before the effect runs again, and when the component unmounts",
        "Right after the effect finishes",
        "Only when the whole page is closed",
        "Before every render, whether or not the effect will run again",
      ],
      answer: 0,
      explanation: "Cleanup undoes one run of the effect: before the next run replaces it, and once more when the component goes away.",
      hints: ["Cleanup undoes what the effect set up.", "When must a timer stop?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"b+\", then \"a+\", then \"b+\". What does the console show for those clicks?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  useEffect(() => {
    console.log("effect, a =", a);
  }, [a]);
  return (
    <>
      <button onClick={() => setA(a + 1)}>a+</button>
      <button onClick={() => setB(b + 1)}>b+</button>
    </>
  );
}
`),
      },
      expression: clicksThenLog("b+", "a+", "b+"),
      options: ["effect, a = 1", "effect, a = 0\neffect, a = 1\neffect, a = 1", "effect, a = 1\neffect, a = 1", "effect, a = 0\neffect, a = 1"],
      explanation: "Every click re-renders, but the effect only runs when a has changed since the last render: once, after a+.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"+1\" once. What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log("start", n);
    return () => console.log("stop", n);
  }, [n]);
  return <button onClick={() => setN(n + 1)}>+1</button>;
}
`),
      },
      expression: clicksThenLog("+1"),
      options: ["stop 0\nstart 1", "start 1\nstop 0", "start 1", "stop 1\nstart 1"],
      explanation: "Before running the effect for n = 1, React cleans up the run for n = 0, and that cleanup still sees its own n, 0.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Hide\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Banner() {
  console.log("render Banner");
  useEffect(() => {
    console.log("mounted");
    return () => console.log("unmounted");
  }, []);
  return <p>Sale today</p>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return <>{show && <Banner />}<button onClick={() => setShow(false)}>Hide</button></>;
}
`),
      },
      expression: clicksThenLog("Hide"),
      options: ["unmounted", "render Banner\nunmounted", "unmounted\nmounted", "mounted\nunmounted"],
      explanation: "Banner isn't rendered again: it's removed, and React runs its cleanup.",
    },
    {
      kind: "pageMistake",
      prompt: "The tab's title should follow the count (\"1 new\", \"2 new\"…), but it stays at \"0 new\". Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = count + " new";
  }, []);
  return <button onClick={() => setCount(count + 1)}>Add</button>;
}
`),
      },
      wrongLine: 6,
      fixed: "  }, [count]);",
      check: chk('await click($("button")); await click($("button")); return document.title === "2 new";'),
      explanation: "The effect reads count, so count must be in its dependencies. With [] it only ran once, with 0.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gap so the resize listener is removed when the component unmounts.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Width() {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.[___]("resize", onResize);
  }, []);
  return <p>{w}px wide</p>;
}

export default function App() {
  const [show, setShow] = useState(true);
  return <>{show && <Width />}<button onClick={() => setShow(false)}>Hide</button></>;
}
`),
      },
      answers: [["removeEventListener"]],
      check: chk('let removed = null; const orig = window.removeEventListener; window.removeEventListener = function (t, f, o) { removed = t; return orig.call(this, t, f, o); }; await click(btn("Hide")); window.removeEventListener = orig; return removed === "resize";'),
      explanation: "Every addEventListener in an effect needs a removeEventListener with the same function in its cleanup.",
    },
    {
      kind: "multi",
      prompt: "Which of these belong in an effect?",
      options: [
        "Starting a timer while the component is on screen",
        "Listening for the window's resize event",
        "Working out fullName from first and last",
        "Setting document.title to match some state",
      ],
      answer: [0, 1, 3],
      explanation: "Effects sync with things outside React: timers, listeners, the tab title. A value calculated from props or state is just calculated while rendering.",
    },
    {
      kind: "choice",
      prompt: "In a Next.js project in development, the console shows `connected` twice when a chat component appears. What's going on?",
      options: [
        "StrictMode mounts, unmounts and mounts the component again in development to check the effect's cleanup",
        "The effect is missing its dependency array",
        "Next.js always renders every component twice, in production too",
        "The browser ran the script twice",
      ],
      answer: 0,
      explanation: "It's a development-only check. With a correct cleanup (disconnect), the second mount leaves one connection, just as in production.",
    },
    {
      kind: "choice",
      prompt: "This effect runs after every render, even though `id` hasn't changed. Why?\n\n```jsx\nconst options = { id, limit: 10 };\nuseEffect(() => {\n  load(options);\n}, [options]);\n```",
      options: [
        "options is a new object on every render, and Object.is says a new object is a different value",
        "Effects with objects in their dependencies always run every time",
        "load is missing from the dependencies",
        "limit should be a string",
      ],
      answer: 0,
      explanation: "Dependencies are compared with Object.is, which compares objects by identity. Depend on id instead, or create the object inside the effect.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const WATCH_CSS = css(`
#time { font-size: 32px; font-variant-numeric: tabular-nums; }
button { margin-right: 6px; }
`) + "\n";
const watch = (refLine: string, start: string, stop: string, reset: string) =>
  jsx(`
import { useRef, useState } from "react";

export default function App() {
  const [ms, setMs] = useState(0);
${refLine}

  function start() {
${start}
  }

  function stop() {
${stop}
  }

  function reset() {
${reset}
  }

  return (
    <main>
      <p id="time">{(ms / 1000).toFixed(1)} s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </main>
  );
}
`) + "\n";
const W_REF = "  const timer = useRef(null);";
const W_START = "    timer.current = setInterval(() => setMs((m) => m + 100), 100);";
const W_START_GUARD = "    if (timer.current !== null) return;\n" + W_START;
const W_STOP = "    clearInterval(timer.current);";
const W_STOP_NULL = W_STOP + "\n    timer.current = null;";
const WATCH_0 = watch("  // Step 1: a ref to keep the interval's id", "    // Step 1: add 100 to ms every 100 ms", "    // Step 2", "    // Step 3");
const WATCH_1 = watch(W_REF, W_START, "    // Step 2", "    // Step 3");
const WATCH_2 = watch(W_REF, W_START, W_STOP, "    // Step 3");
const WATCH_3 = watch(W_REF, W_START_GUARD, W_STOP_NULL, "    stop();\n    setMs(0);");
const MOVING = 'await until(() => $("#time").textContent !== "0.0 s", 1500)';
/**
 * Counts the intervals the page starts and clears (global setInterval and
 * clearInterval are looked up when called, so the student's code goes through
 * these). "Stopped" means none is left running: no waiting on timers, which
 * Chrome slows in an off-screen preview.
 */
const SPY =
  "let started = 0; const running = new Set(); const si = window.setInterval; const ci = window.clearInterval; " +
  "window.setInterval = (...a) => { const id = si(...a); started++; running.add(id); return id; }; " +
  "window.clearInterval = (id) => { running.delete(id); return ci(id); };";

const L3: LessonSource = {
  title: "3. Refs",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "State is React's memory for things on screen: change it and the component renders again. Sometimes a component needs to remember something that **isn't** on screen, such as a timer's id, or needs to reach a real DOM element to focus it or measure it. Both jobs belong to a **ref**.",
      "",
      "**You will learn:**",
      "- `useRef`: a box that survives renders without causing them",
      "- refs to DOM elements: focusing, measuring, reading inputs",
      "- when `ref.current` is set during the lifecycle",
      "- choosing between a ref and state",
      "- passing a ref to your own component (React 19)",
      "",
      "## A box that survives renders",
      "",
      "```jsx",
      "import { useRef } from \"react\";",
      "",
      "const clicks = useRef(0);   // { current: 0 }",
      "clicks.current = clicks.current + 1;",
      "```",
      "",
      "`useRef(initial)` returns a plain object `{ current: initial }`, and it's **the same object on every render**. You can read and change `.current` freely, and React doesn't notice: **changing a ref doesn't render anything**. Press both buttons below. The ref counts every click, but the page only catches up when something renders:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useRef, useState } from "react";

export default function App() {
  const clicks = useRef(0);
  const [, setShown] = useState(0);
  return (
    <main>
      <p>The ref says {clicks.current}</p>
      <button onClick={() => { clicks.current += 1; console.log("ref is now", clicks.current); }}>
        Count in the ref
      </button>{" "}
      <button onClick={() => setShown((n) => n + 1)}>Render now</button>
    </main>
  );
}
`),
      },
    },
    md(
      "Reading a ref while rendering, as that `<p>` does, is only for demonstrating: the screen can be out of date, as you just saw. The rule is **read and write refs in event handlers and effects, not while rendering**. Anything the page shows belongs in state.",
      "",
      "| | State | Ref |",
      "|---|---|---|",
      "| Changing it renders the component | yes | no |",
      "| Kept between renders | yes | yes |",
      "| Read it while rendering | yes | avoid |",
      "| Typical use | what's on screen | timer ids, DOM elements, values for handlers |",
      "",
      "## Refs to DOM elements",
      "",
      "Give an element `ref={myRef}` and, once React has created it, `myRef.current` **is** that DOM element, with all of Chapter 5's properties and methods: `focus()`, `scrollIntoView()`, `getBoundingClientRect()`, `value`."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useEffect, useRef, useState } from "react";

export default function App() {
  const search = useRef(null);
  const box = useRef(null);
  const [height, setHeight] = useState(null);

  console.log("while rendering, search.current is", search.current);

  useEffect(() => {
    console.log("in the effect, search.current is", search.current.tagName);
    setHeight(box.current.getBoundingClientRect().height);
  }, []);

  return (
    <main>
      <input ref={search} placeholder="Search lessons" />{" "}
      <button onClick={() => search.current.focus()}>Focus search</button>
      <div ref={box} style={{ padding: 12, border: "1px solid #94a3b8", marginTop: 8 }}>
        I'm a box. My height is {height}px.
      </div>
    </main>
  );
}
`),
      },
    },
    md(
      "The console shows **when** a DOM ref is filled in. During the first render, `search.current` is `null`: the element doesn't exist yet. React sets the ref during the **commit**, before effects run, so effects and event handlers can use it. When the element is removed, React sets the ref back to `null`.",
      "",
      "Refs can also read an input without state (an *uncontrolled* input): `nameRef.current.value` in the submit handler. Controlled inputs (Chapter 7) are the usual choice in React, because the value is always in state; an uncontrolled one is fine when you only need the value at the end.",
      "",
      "## A ref passed to your own component",
      "",
      "In React 19, `ref` is an ordinary prop for your own components, so a component can hand it to the element inside:",
      "",
      "```jsx",
      "function SearchBox({ ref, ...props }) {",
      "  return <input ref={ref} className=\"search\" {...props} />;",
      "}",
      "",
      "<SearchBox ref={searchRef} placeholder=\"Search\" />",
      "```",
      "",
      "Older code (React 18 and before) wraps such components in `forwardRef(...)` to do the same thing. You'll see it in existing projects, and it still works.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A stopwatch",
      intro: "A stopwatch needs both kinds of memory: the time on screen is state, and the id of the interval that ticks it is a ref, because Stop needs it later and it's never shown. " + WEB_TAIL,
      starterFiles: { "App.jsx": WATCH_0, "styles.css": WATCH_CSS },
      steps: [
        {
          title: "Start",
          instructions: "Make a ref `timer` with `useRef(null)`. In `start`, start an interval that adds 100 to `ms` every 100 ms (use the updater form), and keep its id in `timer.current`.",
          hints: ["`const timer = useRef(null);` at the top of `App`", "`timer.current = setInterval(() => setMs((m) => m + 100), 100);`"],
          codeChecks: [{ pattern: "useRef\\(", message: "Make a ref with useRef" }],
          domChecks: [{ test: chk(`await click(btn("Start")); return ${MOVING};`), message: "After pressing Start the time should start going up" }],
          solution: { "App.jsx": WATCH_1, "styles.css": WATCH_CSS },
        },
        {
          title: "Stop",
          instructions: "In `stop`, clear the interval whose id is in the ref. Why couldn't the id be a plain `let id` inside `App`? Each render calls `App` again, and a new `let` starts empty.",
          hints: ["`clearInterval(timer.current);`"],
          domChecks: [
            {
              test: chk(`${SPY} await click(btn("Start")); await click(btn("Stop")); return started > 0 && running.size === 0;`),
              message: "After pressing Stop the time should stay still",
            },
          ],
          solution: { "App.jsx": WATCH_2, "styles.css": WATCH_CSS },
        },
        {
          title: "Start twice, and Reset",
          instructions: "Press Start twice, then Stop: it keeps going! The second Start overwrote the ref, so the first interval's id is lost. Make `start` do nothing while a timer runs (`if (timer.current !== null) return;`), and have `stop` set `timer.current = null` after clearing. Then make `reset` stop the watch and set `ms` to 0.",
          hints: ["`if (timer.current !== null) return;` at the start of `start`", "In `stop`, after `clearInterval`: `timer.current = null;`", "`reset`: call `stop()`, then `setMs(0)`."],
          domChecks: [
            {
              test: chk(`${SPY} await click(btn("Start")); await click(btn("Start")); await click(btn("Stop")); return started > 0 && running.size === 0;`),
              message: "Pressing Start twice then Stop should still stop the time",
            },
            {
              test: chk(`${SPY} await click(btn("Start")); await ${MOVING}; await click(btn("Reset")); return running.size === 0 && $("#time").textContent === "0.0 s";`),
              message: "Reset should stop the watch and show 0.0 s",
            },
            { test: chk(`await click(btn("Start")); return ${MOVING};`), message: "After Reset, Start should work again" },
          ],
          solution: { "App.jsx": WATCH_3, "styles.css": WATCH_CSS },
        },
      ],
    },
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "The checker presses the button three times. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useRef } from "react";

export default function App() {
  const count = useRef(0);
  return (
    <>
      <p>{count.current}</p>
      <button onClick={() => { count.current += 1; }}>Add</button>
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click(btn("Add")); return $("p").textContent;'),
      options: ["0", "3", "1", "NaN"],
      explanation: "The ref is 3 now, but changing a ref doesn't render, so the <p> still shows what the first render put there.",
      hints: ["Does changing a ref make the component render?", "What did the first render show?"],
    },
    {
      kind: "choice",
      prompt: "What does `useRef(0)` give you?",
      options: [
        "An object { current: 0 } that is the same object on every render",
        "The number 0, reset to 0 on every render",
        "A pair [value, setValue] like useState",
        "A DOM element",
      ],
      answer: 0,
      explanation: "A ref is a plain object whose current property you can change; React hands back the same object each render.",
      hints: ["You read it as ref.current.", "Is it new each render?"],
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
import { useEffect, useRef } from "react";

export default function App() {
  const box = useRef(null);
  console.log("render:", box.current);
  useEffect(() => {
    console.log("effect:", box.current.tagName);
  }, []);
  return <div ref={box}>Hi</div>;
}
`),
      },
      options: ["render: null\neffect: DIV", "render: DIV\neffect: DIV", "render: null\neffect: null", "effect: DIV\nrender: null"],
      explanation: "During the first render the div doesn't exist yet. React fills the ref in during the commit, before the effect runs.",
      hints: ["Has the <div> been created while App is still rendering?", "When are refs set: render, commit or effect?"],
    },
    {
      kind: "choice",
      prompt: "A component shows how many items are in a cart. Where should that number live?",
      options: ["In state, because it's shown on screen", "In a ref, because it changes often", "In a variable outside the component", "In a ref, then copied to the DOM by hand"],
      answer: 0,
      explanation: "Anything the page shows is state: setting it renders the new number. A ref would change without the screen following.",
      hints: ["Does the page need to update when it changes?", "Which one makes React render?"],
    },
    {
      kind: "choice",
      prompt: "In React 19, how does your own `TextField` component let its parent reach the `<input>` inside it?",
      options: [
        "Take ref as a prop and pass it on: function TextField({ ref }) { return <input ref={ref} />; }",
        "It can't: refs only work on HTML elements",
        "Return the input from a useRef call",
        "Use document.querySelector in the parent",
      ],
      answer: 0,
      explanation: "In React 19 ref is a normal prop for components. Older code used forwardRef for the same thing.",
      hints: ["In React 19, ref is just another prop.", "Where does the ref need to end up?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"+1\" twice. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useRef, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  const previous = useRef(null);
  useEffect(() => {
    previous.current = n;
  });
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <p>now {n}, before {String(previous.current)}</p>
    </>
  );
}
`),
      },
      expression: q('await click(btn("+1")); await click(btn("+1")); return $("p").textContent;'),
      options: ["now 2, before 1", "now 2, before 2", "now 2, before null", "now 2, before 0"],
      explanation: "The effect saves n after each render. When n = 2 renders, the ref still holds 1, saved after the previous render.",
    },
    {
      kind: "pageQuery",
      prompt: "What does the `<p>` show once the page has loaded?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useRef, useState } from "react";

export default function App() {
  const box = useRef(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    setH(box.current.offsetHeight);
  }, []);
  return (
    <>
      <div ref={box} style={{ height: 40, padding: 5 }}>box</div>
      <p>Height: {h}</p>
    </>
  );
}
`),
      },
      expression: '$("p").textContent',
      options: ["Height: 50", "Height: 40", "Height: 0", "Height: 45"],
      explanation: "After the commit the effect measures the real div: 40px of content plus 5px of padding top and bottom. Setting state then renders the number.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Focus should put the cursor in the search box, but it throws an error instead. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useRef } from "react";
export default function App() {
  const search = useRef(null);
  return (
    <>
      <input ref={search} placeholder="Search" />
      <button onClick={() => search.focus()}>Focus</button>
    </>
  );
}
`),
      },
      wrongLine: 7,
      fixed: "      <button onClick={() => search.current.focus()}>Focus</button>",
      check: chk('let focused = null; const orig = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function () { focused = this; return orig.call(this); }; await click(btn("Focus")); HTMLElement.prototype.focus = orig; return focused === $("input");'),
      explanation: "search is the ref object; the element is search.current.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so Stop stops the interval that Start began.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useRef, useState } from "react";

export default function App() {
  const [ticks, setTicks] = useState(0);
  const timer = [___](null);
  const start = () => {
    timer.current = setInterval(() => setTicks((t) => t + 1), 50);
  };
  const stop = () => clearInterval(timer.[___]);
  return (
    <>
      <p>{ticks}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}
`),
      },
      answers: [["useRef"], ["current"]],
      check: chk('await click(btn("Start")); await until(() => $("p").textContent !== "0"); await click(btn("Stop")); const a = $("p").textContent; await wait(400); return $("p").textContent === a;'),
      explanation: "The id lives in a ref so it survives the renders each tick causes; stop reads it from timer.current.",
    },
    {
      kind: "multi",
      prompt: "Which of these are true about refs?",
      options: [
        "Changing ref.current doesn't make the component render",
        "useRef returns the same object on every render",
        "A DOM ref is already filled in during the component's first render",
        "A ref is a good place for a timer's id",
      ],
      answer: [0, 1, 3],
      explanation: "A DOM ref is null during the first render; React fills it in during the commit.",
    },
    {
      kind: "choice",
      prompt: "A chat keeps a WebSocket connection object that the page never shows. The send handler needs it. Where should it live?",
      options: ["In a ref", "In state", "In a variable inside the component", "In the JSX as a hidden element"],
      answer: 0,
      explanation: "It must survive renders but isn't shown, so a ref. A variable inside the component would be new each render; state would cause pointless renders.",
    },
    {
      kind: "choice",
      prompt: "When does React set a DOM element's ref to that element?",
      options: [
        "During the commit, before effects run",
        "During the render, before the JSX is returned",
        "After all effects have run",
        "Only when the user first clicks the element",
      ],
      answer: 0,
      explanation: "The element is created in the commit, and the ref is filled in right then, so effects can already use it.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"Ana\" in the box and presses Save. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useRef, useState } from "react";

export default function App() {
  const nameRef = useRef(null);
  const [saved, setSaved] = useState("nothing");
  return (
    <>
      <input ref={nameRef} />
      <button onClick={() => setSaved(nameRef.current.value)}>Save</button>
      <p>Saved: {saved}</p>
    </>
  );
}
`),
      },
      expression: q('await type($("input"), "Ana"); await click(btn("Save")); return $("p").textContent;'),
      options: ["Saved: Ana", "Saved: nothing", "Saved: ", "Saved: undefined"],
      explanation: "An uncontrolled input: no state while typing, and the handler reads the value from the element through the ref.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const DASH_CSS = css(`
.sessions { padding-left: 18px; }
.fallback { background: #fee2e2; color: #991b1b; padding: 8px; border-radius: 6px; }
`) + "\n";
const DASH_TOP = jsx(`
import { Component } from "react";

const sessions = ["Mon 16:00 Math", "Wed 16:00 Python"];
const scores = null; // the scores didn't load

function Sessions() {
  return (
    <ul className="sessions">
      {sessions.map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
}

function Scores() {
  const average = scores.reduce((a, b) => a + b, 0) / scores.length;
  return <p className="scores">Average score: {average}</p>;
}
`);
const BOUNDARY = (didCatch: boolean) =>
  jsx(`
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }
${didCatch ? "\n  componentDidCatch(error) {\n    console.log(\"Caught: \" + error.message);\n  }\n" : ""}
  render() {
    if (this.state.failed) {
      return <p className="fallback">Something went wrong.</p>;
    }
    return this.props.children;
  }
}
`);
const DASH_APP = (body: string) =>
  jsx(`
export default function App() {
  return (
    <main>
      <h1>Dashboard</h1>
${body}
    </main>
  );
}
`);
const DASH_0 =
  DASH_TOP +
  "\n\n// Step 1: write an ErrorBoundary class here\n\n" +
  DASH_APP("      <Sessions />\n      {/* <Scores /> */}") +
  "\n";
const DASH_1 = DASH_TOP + "\n\n" + BOUNDARY(false) + "\n\n" + DASH_APP("      <ErrorBoundary>\n        <Sessions />\n        <Scores />\n      </ErrorBoundary>") + "\n";
const DASH_2 = DASH_TOP + "\n\n" + BOUNDARY(true) + "\n\n" + DASH_APP("      <ErrorBoundary>\n        <Sessions />\n        <Scores />\n      </ErrorBoundary>") + "\n";
const DASH_3 =
  DASH_TOP +
  "\n\n" +
  BOUNDARY(true) +
  "\n\n" +
  DASH_APP("      <ErrorBoundary>\n        <Sessions />\n      </ErrorBoundary>\n      <ErrorBoundary>\n        <Scores />\n      </ErrorBoundary>") +
  "\n";

const L4: LessonSource = {
  title: "4. Class Components and Error Boundaries",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Before hooks arrived in 2019, components with state were written as **classes**, with a method for each moment of the lifecycle. You won't write new ones, but plenty of existing code, tutorials and libraries use them, and the lifecycle methods are the clearest map of what you learned in lessons 1 to 3. One job still needs a class today: an **error boundary**, which stops one broken component from blanking the whole page.",
      "",
      "**You will learn:**",
      "- reading a class component: `this.props`, `this.state`, `this.setState`, `render`",
      "- the lifecycle methods and the hooks that replaced them",
      "- what happens when a component throws while rendering",
      "- writing an error boundary, and where to put boundaries",
      "",
      "## A class component",
      "",
      "A class component extends React's `Component` and has a `render` method that returns JSX. Props are `this.props`; state is one object, `this.state`, changed with `this.setState`, which **merges** the keys you pass into the existing state (unlike a `useState` setter, which replaces the value). Toggle the clock and watch the console:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { Component, useState } from "react";

class Clock extends Component {
  state = { seconds: 0, label: "Study time" };

  componentDidMount() {
    console.log("componentDidMount: start the timer");
    this.timer = setInterval(() => this.setState({ seconds: this.state.seconds + 1 }), 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("componentDidUpdate:", prevState.seconds, "→", this.state.seconds);
  }

  componentWillUnmount() {
    console.log("componentWillUnmount: stop the timer");
    clearInterval(this.timer);
  }

  render() {
    return <p>{this.state.label}: {this.state.seconds} s ({this.props.subject})</p>;
  }
}

export default function App() {
  const [show, setShow] = useState(true);
  return (
    <main>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"} clock</button>
      {show && <Clock subject="Math" />}
    </main>
  );
}
`),
      },
    },
    md(
      "`setState({ seconds: … })` left `label` alone: that's the merge. The timer id lives on `this.timer`, the class version of a ref.",
      "",
      "## Lifecycle methods and hooks",
      "",
      "| Class method | Runs | With hooks |",
      "|---|---|---|",
      "| `constructor` / `state = {…}` | before the first render | `useState(initial)` |",
      "| `render()` | every render | the function body |",
      "| `componentDidMount()` | after the first commit | `useEffect(fn, [])` |",
      "| `componentDidUpdate(prevProps, prevState)` | after each later commit | `useEffect(fn, [deps])` |",
      "| `componentWillUnmount()` | before it's removed | the cleanup function |",
      "",
      "The hook version keeps related code together: one effect both starts and stops the timer, where a class splits them across two methods (and often handles several unrelated things in each). One timing difference: `componentDidMount` and `componentDidUpdate` run during the commit, before the browser paints, while `useEffect` runs after the paint.",
      "",
      "## When a component throws",
      "",
      "If a component throws while rendering, React can't know what to show for it, so by default it **removes the whole app** from the page: a blank screen, with the error in the console. One missing piece of data in one corner shouldn't do that.",
      "",
      "An **error boundary** is a class component that catches errors thrown while rendering anything *inside* it, and shows a fallback instead. It needs two things:",
      "",
      "- `static getDerivedStateFromError(error)`: returns the state to switch to (for example `{ failed: true }`), so the next render shows the fallback.",
      "- optionally `componentDidCatch(error, info)`: a place to log the error or send it to an error-tracking service.",
      "",
      "There's no hook for this, which is why classes still matter. In real projects people often use the small `react-error-boundary` package, which wraps exactly this class. Next.js has its own version: an `error.js` file next to a page (Chapter 11)."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.log("logged for the developers:", error.message);
  }

  render() {
    if (this.state.error) return <p style={{ color: "crimson" }}>This part couldn't load.</p>;
    return this.props.children;
  }
}

function Profile({ user }) {
  return <p>Signed in as {user.name}</p>;
}

export default function App() {
  return (
    <main>
      <h1>My page</h1>
      <ErrorBoundary>
        <Profile user={null} />
      </ErrorBoundary>
      <p>The rest of the page still works.</p>
    </main>
  );
}
`),
      },
    },
    md(
      "A boundary catches errors thrown **while React is rendering, or running lifecycle methods and effects**, in the components below it. It does **not** catch:",
      "",
      "- errors in **event handlers** (they happen outside rendering; use `try`/`catch` there and set state to show a message),",
      "- errors in **asynchronous code** (`setTimeout`, a promise's `then`),",
      "- errors thrown by the boundary itself.",
      "",
      "Where to put them: around parts of the page that can fail on their own, such as each widget on a dashboard or each panel of a page, so the rest stays usable. To let the user **try again**, give the boundary a `key` and change it (lesson 1): the boundary and everything inside it mount fresh.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A dashboard that survives a crash",
      intro: "`Scores` throws when it renders, because the scores didn't load (`scores` is `null`), so it's commented out in `App`. Uncomment it (remove `{/*` and `*/}`) and the whole dashboard goes blank: React removes the entire app. You'll write an error boundary, log what it caught, then place boundaries so the working widget stays visible. " + WEB_TAIL,
      starterFiles: { "App.jsx": DASH_0, "styles.css": DASH_CSS },
      steps: [
        {
          title: "An error boundary",
          instructions: "Write a class `ErrorBoundary extends Component` with `state = { failed: false }`, a `static getDerivedStateFromError()` that returns `{ failed: true }`, and a `render()` that returns `<p className=\"fallback\">Something went wrong.</p>` when `this.state.failed`, and `this.props.children` otherwise. Put `<Scores />` back on the page (uncomment it) and wrap both widgets in the boundary. The page stays up, with the fallback in place of the widgets.",
          hints: [
            "`class ErrorBoundary extends Component { ... }`",
            "`static getDerivedStateFromError() { return { failed: true }; }`",
            "In `App`: `<ErrorBoundary><Sessions /><Scores /></ErrorBoundary>`",
          ],
          codeChecks: [
            { pattern: "class\\s+ErrorBoundary\\s+extends\\s+Component", message: "Write a class ErrorBoundary that extends Component" },
            { pattern: "static\\s+getDerivedStateFromError", message: "Give it a static getDerivedStateFromError method" },
          ],
          domChecks: [
            { test: chk('return $("h1")?.textContent === "Dashboard";'), message: "The page should show the Dashboard heading again" },
            { test: chk('return $(".fallback")?.textContent === "Something went wrong.";'), message: "The boundary should show <p className=\"fallback\">Something went wrong.</p>" },
          ],
          solution: { "App.jsx": DASH_1, "styles.css": DASH_CSS },
        },
        {
          title: "Log what was caught",
          instructions: "Add `componentDidCatch(error)` to the boundary, logging `\"Caught: \" + error.message`. In a real app, this is where you'd send the error to a tracking service.",
          hints: ["`componentDidCatch(error) { console.log(\"Caught: \" + error.message); }`"],
          domChecks: [
            { test: chk('return lines().some((l) => l.startsWith("Caught: ") && l.includes("reduce"));'), message: "The console should show Caught: followed by the error's message" },
          ],
          solution: { "App.jsx": DASH_2, "styles.css": DASH_CSS },
        },
        {
          title: "One boundary per widget",
          instructions: "The sessions list works, yet it's hidden too, because one boundary covers both widgets. Give each widget its own `<ErrorBoundary>`, so only the broken one shows the fallback.",
          hints: ["Two boundaries: `<ErrorBoundary><Sessions /></ErrorBoundary>` and `<ErrorBoundary><Scores /></ErrorBoundary>`"],
          codeChecks: [{ pattern: "(<ErrorBoundary>[\\s\\S]*){2}", message: "Use two <ErrorBoundary> elements, one per widget" }],
          domChecks: [
            { test: chk('return document.querySelectorAll(".sessions li").length === 2;'), message: "The two sessions should show" },
            { test: chk('return document.querySelectorAll(".fallback").length === 1;'), message: "Only the scores widget should show the fallback" },
          ],
          solution: { "App.jsx": DASH_3, "styles.css": DASH_CSS },
        },
      ],
    },
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "The checker presses the button three times. What does it say then?",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Counter extends Component {
  state = { count: 0 };
  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        Clicked {this.state.count} times
      </button>
    );
  }
}

export default function App() {
  return <Counter />;
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click($("button")); return $("button").textContent;'),
      options: ["Clicked 3 times", "Clicked 0 times", "Clicked 1 times", "Clicked times"],
      explanation: "this.setState works like a useState setter: the component renders again with the new state.",
      hints: ["What does this.setState do?", "Each click adds 1."],
    },
    {
      kind: "choice",
      prompt: "Which hook does the same job as `componentDidMount`?",
      options: ["useEffect(fn, [])", "useEffect(fn)", "useState(fn)", "useRef(fn)"],
      answer: 0,
      explanation: "componentDidMount runs once, after the first commit, like an effect with no dependencies.",
      hints: ["Mount happens once.", "Which dependency array means \"only once\"?"],
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Hello extends Component {
  constructor(props) {
    super(props);
    console.log("constructor");
  }
  componentDidMount() {
    console.log("mounted");
  }
  render() {
    console.log("render");
    return <h1>Hello</h1>;
  }
}

export default function App() {
  return <Hello />;
}
`),
      },
      options: ["constructor\nrender\nmounted", "render\nconstructor\nmounted", "constructor\nmounted\nrender", "mounted\nconstructor\nrender"],
      explanation: "React creates the instance (constructor), renders it, commits, and then calls componentDidMount.",
      hints: ["The object has to exist before it can render.", "Mounted means committed to the page."],
    },
    {
      kind: "choice",
      prompt: "Which of these can you still only write as a class component?",
      options: ["An error boundary", "A component with state", "A component that runs code after mounting", "A component that reads a DOM element"],
      answer: 0,
      explanation: "Hooks cover state, effects and refs. getDerivedStateFromError and componentDidCatch have no hook, so error boundaries are classes.",
      hints: ["Hooks replaced almost everything.", "Which lifecycle method has no hook?"],
    },
    {
      kind: "pageQuery",
      prompt: "`Chart` throws while rendering. What does `<main>` show? (Its children's text, separated by |.)",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Oops</p> : this.props.children;
  }
}

function Chart() {
  throw new Error("no data");
}

export default function App() {
  return (
    <main>
      <h1>Report</h1>
      <Boundary>
        <Chart />
      </Boundary>
    </main>
  );
}
`),
      },
      expression: '[...$("main").children].map((e) => e.textContent).join(" | ")',
      options: ["Report | Oops", "Oops", "Report", "Report | no data"],
      explanation: "The boundary catches Chart's error and shows its fallback in Chart's place. Everything outside the boundary is untouched.",
      hints: ["What does the boundary render after an error?", "Is the <h1> inside the boundary?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "`Buy` is inside an error boundary. The checker presses \"Buy\", whose handler throws. What does `<main>` show then?",
      expectError: true,
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Fallback</p> : this.props.children;
  }
}

function Buy() {
  return <button onClick={() => { throw new Error("card declined"); }}>Buy</button>;
}

export default function App() {
  return <main><Boundary><Buy /></Boundary></main>;
}
`),
      },
      expression: q('await click(btn("Buy")); return $("main").textContent;'),
      options: ["Buy", "Fallback", "card declined", "BuyFallback"],
      explanation: "Error boundaries catch errors thrown while rendering, not in event handlers. The error goes to the console and the button stays.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses the button once. What does it say then?",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Score extends Component {
  state = { name: "Ana", points: 1 };
  render() {
    return (
      <button onClick={() => this.setState({ points: this.state.points + 1 })}>
        {this.state.name}: {this.state.points}
      </button>
    );
  }
}

export default function App() {
  return <Score />;
}
`),
      },
      expression: q('await click($("button")); return $("button").textContent;'),
      options: ["Ana: 2", ": 2", "undefined: 2", "Ana: 1"],
      explanation: "this.setState merges: it changes points and keeps name. (A useState setter given an object would replace the whole value.)",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Like\" once. What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Likes extends Component {
  state = { n: 0 };
  componentDidUpdate(prevProps, prevState) {
    console.log("updated from", prevState.n, "to", this.state.n);
  }
  render() {
    return <button onClick={() => this.setState({ n: this.state.n + 1 })}>Like</button>;
  }
}

export default function App() {
  return <Likes />;
}
`),
      },
      expression: clicksThenLog("Like"),
      options: ["updated from 0 to 1", "updated from 1 to 1", "updated from 0 to 0", "updated from undefined to 1"],
      explanation: "componentDidUpdate runs after the update is committed: this.state is the new state and prevState the old one.",
    },
    {
      kind: "pageMistake",
      prompt: "This boundary should show \"Sorry\" instead of crashing, but the page goes blank. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";
class Boundary extends Component {
  state = { failed: false };
  getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <p>Sorry</p> : this.props.children; }
}
function Bad() { throw new Error("no data"); }
export default function App() {
  return <Boundary><Bad /></Boundary>;
}
`),
      },
      wrongLine: 4,
      fixed: "  static getDerivedStateFromError() { return { failed: true }; }",
      check: 'return $("p")?.textContent === "Sorry";',
      explanation: "React looks for getDerivedStateFromError on the class itself, so it must be static. Without it the class isn't an error boundary.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so this class component says hello to the name it's given.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { Component } from "react";

class Hello [___] Component {
  render() {
    return <h1>Hi {this.[___].name}</h1>;
  }
}

export default function App() {
  return <Hello name="Ana" />;
}
`),
      },
      answers: [["extends"], ["props"]],
      check: 'return $("h1")?.textContent === "Hi Ana";',
      explanation: "A class component extends Component, and reads its props from this.props.",
    },
    {
      kind: "multi",
      prompt: "A component inside an error boundary throws an error. In which of these places does the boundary catch it?",
      options: [
        "While the component is rendering",
        "In the component's useEffect",
        "In the component's onClick handler",
        "In a setTimeout callback the component started",
      ],
      answer: [0, 1],
      explanation: "Boundaries catch errors during rendering and in lifecycle methods and effects. Event handlers and asynchronous callbacks run outside React's rendering, so you handle those with try/catch.",
    },
    {
      kind: "choice",
      prompt: "In a hooks component, what does the job of `componentWillUnmount`?",
      options: ["The cleanup function an effect returns", "useEffect with no dependency array", "A useRef set to null", "The component's return statement"],
      answer: 0,
      explanation: "React calls an effect's cleanup when the component unmounts, which is when a class's componentWillUnmount ran.",
    },
    {
      kind: "choice",
      prompt: "An error boundary shows a fallback with a \"Try again\" button. What's a clean way to make the button try again?",
      options: [
        "Change the boundary's key, so it and everything inside it mount fresh",
        "Call the broken component's render method by hand",
        "Reload the whole browser tab",
        "Set the boundary's props.children to null",
      ],
      answer: 0,
      explanation: "A new key is a new component to React: the boundary's failed state is gone and its children get another chance to render.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
function Item({ name }) {
  console.log("Item", name);
  return <li>{name}</li>;
}

function List() {
  console.log("List");
  return (
    <ul>
      <Item name="a" />
      <Item name="b" />
    </ul>
  );
}

export default function App() {
  console.log("App");
  return <List />;
}
`),
    },
    options: ["App\nList\nItem a\nItem b", "Item a\nItem b\nList\nApp", "App\nItem a\nItem b\nList", "List\nItem a\nItem b\nApp"],
    explanation: "React renders top down: App first, then what App returned (List), then what List returned, in order.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Ana: 0\" twice, then \"Reverse\". What do the counter buttons say then, in order?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Counter({ name }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{name}: {n}</button>;
}

export default function App() {
  const [names, setNames] = useState(["Ana", "Budi"]);
  return (
    <>
      <ul>
        {names.map((name) => <li key={name}><Counter name={name} /></li>)}
      </ul>
      <button onClick={() => setNames([...names].reverse())}>Reverse</button>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Ana: 0")); await click(btn("Ana: 1")); await click(btn("Reverse")); return [...document.querySelectorAll("li button")].map((b) => b.textContent).join(", ");'),
    options: ["Budi: 0, Ana: 2", "Budi: 2, Ana: 0", "Ana: 2, Budi: 0", "Budi: 0, Ana: 0"],
    explanation: "Keyed by name, each Counter is matched to its old self after the reorder, so Ana's count moves with Ana.",
  },
  {
    kind: "pageQuery",
    prompt: "The same list, keyed by index this time. The checker presses \"Ana: 0\" twice, then \"Reverse\". What do the counter buttons say then, in order?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Counter({ name }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{name}: {n}</button>;
}

export default function App() {
  const [names, setNames] = useState(["Ana", "Budi"]);
  return (
    <>
      <ul>
        {names.map((name, i) => <li key={i}><Counter name={name} /></li>)}
      </ul>
      <button onClick={() => setNames([...names].reverse())}>Reverse</button>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Ana: 0")); await click(btn("Ana: 1")); await click(btn("Reverse")); return [...document.querySelectorAll("li button")].map((b) => b.textContent).join(", ");'),
    options: ["Budi: 2, Ana: 0", "Budi: 0, Ana: 2", "Ana: 2, Budi: 0", "Budi: 0, Ana: 0"],
    explanation: "With index keys, key 0 is still the first Counter, so its state (2) stays first, now labelled Budi. Stable ids as keys avoid this.",
  },
  {
    kind: "choice",
    prompt: "Which step of a React update changes the real DOM?",
    options: ["Commit", "Render", "Trigger", "Effect"],
    answer: 0,
    explanation: "Render calculates what the page should be; commit applies the differences to the DOM; effects run after that.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+\" twice. What does the console show for those clicks?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log("effect");
  });
  return <button onClick={() => setN(n + 1)}>+</button>;
}
`),
    },
    expression: clicksThenLog("+", "+"),
    options: ["effect\neffect", "effect", "effect\neffect\neffect", "(nothing)"],
    explanation: "With no dependency array, the effect runs after every render: one per click.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Toggle\" twice. What does the console show for those clicks?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Panel() {
  useEffect(() => {
    console.log("mount");
    return () => console.log("unmount");
  }, []);
  return <p>Panel</p>;
}

export default function App() {
  const [open, setOpen] = useState(true);
  return <>{open && <Panel />}<button onClick={() => setOpen(!open)}>Toggle</button></>;
}
`),
    },
    expression: clicksThenLog("Toggle", "Toggle"),
    options: ["unmount\nmount", "mount\nunmount", "unmount", "unmount\nmount\nunmount"],
    explanation: "The first toggle removes Panel (cleanup), the second mounts a new Panel (effect).",
  },
  {
    kind: "choice",
    prompt: "An effect uses the prop `userId` but its dependency array is `[]`. What goes wrong when `userId` changes?",
    options: [
      "The effect doesn't run again, so it keeps working with the first userId",
      "React throws an error about the missing dependency",
      "The effect runs on every render instead",
      "The component stops rendering",
    ],
    answer: 0,
    explanation: "React only re-runs an effect when a listed dependency changes. List everything the effect reads.",
  },
  {
    kind: "choice",
    prompt: "An effect fetches a tutor by `id`. The user clicks through ids quickly, and sometimes an older tutor ends up on screen. What's the usual fix?",
    options: [
      "In the cleanup, set a flag so a request that's been replaced doesn't set state",
      "Remove id from the dependency array",
      "Fetch in the render instead of an effect",
      "Use setTimeout to delay every request",
    ],
    answer: 0,
    explanation: "When id changes, the old run's cleanup sets ignore = true, so its late answer is dropped and only the latest request sets state.",
  },
  {
    kind: "choice",
    prompt: "A component has `items` (state) and `query` (state) and must show only the items that match the query. What's the best way?",
    options: [
      "Calculate const shown = items.filter(...) while rendering",
      "Keep shown in state and update it in an effect that depends on items and query",
      "Keep shown in a ref and update it in an effect",
      "Filter the items in the input's onChange and store them in items",
    ],
    answer: 0,
    explanation: "A value derived from props or state is calculated during the render. An effect would add an extra render and a moment where shown is out of date.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+1\", then \"Report\". What does the `<p>` show then?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useRef, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState("");
  const renders = useRef(0);
  useEffect(() => {
    renders.current += 1;
  });
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <button onClick={() => setMsg("renders: " + renders.current)}>Report</button>
      <p>{msg}</p>
    </>
  );
}
`),
    },
    expression: q('await click(btn("+1")); await click(btn("Report")); return $("p").textContent;'),
    options: ["renders: 2", "renders: 3", "renders: 1", "renders: 0"],
    explanation: "The first render and the +1 render each ran the effect: 2. Report reads the ref then; its own render bumps it to 3 afterwards, without changing the message.",
  },
  {
    kind: "choice",
    prompt: "A video player remembers the moment the user paused, only to send it to the server when the component unmounts. Nothing on screen shows it. What should hold it?",
    options: ["A ref", "State", "A variable declared inside the component", "A prop"],
    answer: 0,
    explanation: "It must survive renders but never changes the screen, so a ref. State would cause renders for nothing; a local variable is lost on each render.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { Component } from "react";

class Child extends Component {
  componentDidMount() {
    console.log("Child mounted");
  }
  render() {
    return <p>child</p>;
  }
}

class Parent extends Component {
  componentDidMount() {
    console.log("Parent mounted");
  }
  render() {
    return <Child />;
  }
}

export default function App() {
  return <Parent />;
}
`),
    },
    options: ["Child mounted\nParent mounted", "Parent mounted\nChild mounted", "Parent mounted", "Child mounted"],
    explanation: "As with effects, a child is mounted before its parent finishes mounting, so componentDidMount runs bottom up.",
  },
  {
    kind: "choice",
    prompt: "Which hook code does the same job as `componentDidUpdate`, checking whether `page` changed?",
    options: ["useEffect(fn, [page]), which also runs on mount", "useEffect(fn, [])", "useRef(page)", "useState(page)"],
    answer: 0,
    explanation: "An effect with page in its dependencies runs whenever page changes. Unlike componentDidUpdate, it also runs after the first render.",
  },
  {
    kind: "choice",
    prompt: "A dashboard has four independent widgets. Where do error boundaries help most?",
    options: [
      "Around each widget, so one failing widget leaves the others working",
      "One around the whole app only",
      "Inside every single component",
      "Around the event handlers",
    ],
    answer: 0,
    explanation: "A boundary replaces everything inside it with the fallback. Wrapping each independent part keeps a failure local.",
  },
  {
    kind: "output",
    code: js(`
console.log(Object.is(NaN, NaN), NaN === NaN, Object.is({}, {}), Object.is("a", "a"));
`),
    options: ["true false false true", "false false false true", "true false true true", "true true false true"],
    explanation: "Object.is is how React compares dependencies and state: like === except that NaN equals NaN. Two separate objects are never the same.",
  },
  {
    kind: "pageQuery",
    prompt: "What do the two widgets show? (Each `<section>`'s text, separated by |.)",
    files: {
      "App.jsx": jsx(`
import { Component } from "react";

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Unavailable</p> : this.props.children;
  }
}

function Weather({ data }) {
  return <p>{data.temp}°C</p>;
}

export default function App() {
  return (
    <>
      <section><Boundary><Weather data={{ temp: 31 }} /></Boundary></section>
      <section><Boundary><Weather data={null} /></Boundary></section>
    </>
  );
}
`),
    },
    expression: '[...document.querySelectorAll("section")].map((s) => s.textContent).join(" | ")',
    options: ["31°C | Unavailable", "Unavailable | Unavailable", "31°C | ", "Unavailable | 31°C"],
    explanation: "Each boundary only looks after what's inside it: the second Weather crashes and its boundary shows the fallback, the first is fine.",
  },
  {
    kind: "choice",
    prompt: "`App` renders `<Counter />` twice, side by side. You press the first one three times. What does the second one show?",
    options: ["0: each Counter has its own state", "3: components share the state of useState", "3: the second one copies the first", "It depends on the order of the useState calls"],
    answer: 0,
    explanation: "State belongs to one component at one place in the tree. Two Counters are two separate components with separate state.",
  },
  {
    kind: "pageMistake",
    prompt: "The number should keep going up, but it stops at 1. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";
export default function App() {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTicks(ticks + 1), 100);
    return () => clearInterval(id);
  }, []);
  return <p>{ticks}</p>;
}
`),
    },
    wrongLine: 5,
    fixed: "    const id = setInterval(() => setTicks((t) => t + 1), 100);",
    check: chk('return await until(() => Number($("p").textContent) >= 3, 3000);'),
    explanation: "The effect ran once, so its interval always sees ticks = 0 and keeps setting 1. The updater form gets the latest value each time.",
  },
  {
    kind: "pageMistake",
    prompt: "The number should go up every 100 ms, but it never leaves 0. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";
export default function App() {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTicks((t) => t + 1), 100);
    return clearInterval(id);
  }, []);
  return <p>{ticks}</p>;
}
`),
    },
    wrongLine: 6,
    fixed: "    return () => clearInterval(id);",
    check: chk('return await until(() => Number($("p").textContent) >= 2, 3000);'),
    explanation: "return clearInterval(id) calls it straight away, stopping the timer the moment it starts. The effect must return a function for React to call later.",
  },
  {
    kind: "pageMistake",
    prompt: "Pressing the button should count up, but it keeps saying \"Clicked 0\". Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { Component } from "react";
class Counter extends Component {
  state = { n: 0 };
  add = () => { this.state.n = this.state.n + 1; };
  render() {
    return <button onClick={this.add}>Clicked {this.state.n}</button>;
  }
}
export default function App() {
  return <Counter />;
}
`),
    },
    wrongLine: 4,
    fixed: "  add = () => { this.setState({ n: this.state.n + 1 }); };",
    check: chk('await click($("button")); return $("button").textContent === "Clicked 1";'),
    explanation: "Changing this.state directly doesn't tell React anything, so nothing renders. this.setState does.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gap so the tab's title follows the page number.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [page, setPage] = useState(1);
  useEffect(() => {
    document.title = "Page " + page;
  }, [[___]]);
  return <button onClick={() => setPage(page + 1)}>Next</button>;
}
`),
    },
    answers: [["page"]],
    check: chk('await click(btn("Next")); return document.title === "Page 2";'),
    explanation: "The effect reads page, so page is its dependency: it runs again whenever page changes.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gap so this class is an error boundary.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { Component } from "react";

class Boundary extends Component {
  state = { failed: false };
  static [___]() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Sorry</p> : this.props.children;
  }
}

function Broken() {
  throw new Error("oops");
}

export default function App() {
  return <Boundary><Broken /></Boundary>;
}
`),
    },
    answers: [["getDerivedStateFromError"]],
    check: 'return $("p")?.textContent === "Sorry";',
    explanation: "static getDerivedStateFromError turns a child's error into new state, so the boundary renders its fallback.",
  },
  {
    kind: "multi",
    prompt: "When does React run an effect's cleanup function?",
    options: [
      "When the component unmounts",
      "When a dependency changed and the effect is about to run again",
      "When the parent renders but the effect's dependencies are the same",
      "Whenever the user types in an unrelated input",
    ],
    answer: [0, 1],
    explanation: "Cleanup runs only when that run of the effect is being replaced or the component is going away.",
  },
  {
    kind: "write",
    prompt: "React decides whether to re-run an effect by comparing its dependency arrays. Write `depsChanged(prev, next)` that returns `true` if any position holds a different value, compared with `Object.is`. Both arrays have the same length.",
    starter: "function depsChanged(prev, next) {\n  \n}\n",
    solution: js(`
function depsChanged(prev, next) {
  return prev.some((value, i) => !Object.is(value, next[i]));
}
`),
    tests: [
      { call: 'console.log(depsChanged([1, "a"], [1, "a"]));' },
      { call: "console.log(depsChanged([1, 2], [1, 3]));" },
      { call: "console.log(depsChanged([NaN], [NaN]));" },
      { call: "console.log(depsChanged([{}], [{}]), depsChanged([], []));", hidden: true },
    ],
    explanation: "Any position that isn't Object.is-equal means the effect must run again. Two new objects are different even when they look alike.",
  },
  {
    kind: "write",
    prompt: "Effects subscribe and return a function that unsubscribes. Write `subscribe(listeners, fn)`: add `fn` to the Set `listeners`, and return a function that removes it.",
    starter: "function subscribe(listeners, fn) {\n  \n}\n",
    solution: js(`
function subscribe(listeners, fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
`),
    tests: [
      { call: "const s = new Set(); const f = () => {}; const off = subscribe(s, f); console.log(s.size, s.has(f)); off(); console.log(s.size);" },
      { call: "const s = new Set(); const a = () => 1; const b = () => 2; subscribe(s, a); const offB = subscribe(s, b); offB(); console.log(s.has(a), s.has(b));" },
      { call: "const s = new Set(); const off = subscribe(s, Math.max); console.log(typeof off); off(); off(); console.log(s.size);", hidden: true },
    ],
    explanation: "This is the shape of every effect with cleanup: set something up, and return the function that undoes it.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { useEffect } from "react";

function Part({ name }) {
  console.log("render", name);
  useEffect(() => console.log("effect", name), []);
  return <p>{name}</p>;
}

export default function App() {
  console.log("render App");
  useEffect(() => console.log("effect App"), []);
  return (
    <>
      <Part name="A" />
      <Part name="B" />
    </>
  );
}
`),
    },
    options: [
      "render App\nrender A\nrender B\neffect A\neffect B\neffect App",
      "render App\nrender A\nrender B\neffect App\neffect A\neffect B",
      "render App\nrender A\neffect A\nrender B\neffect B\neffect App",
      "render App\nrender A\nrender B\neffect B\neffect A\neffect App",
    ],
    explanation: "All rendering first, top down. Then effects, children before their parent, and siblings in order: A, B, then App.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+1\" once. Both components' effects depend on `n`. What does the console show for that click?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

function Child({ n }) {
  useEffect(() => {
    console.log("effect Child", n);
    return () => console.log("cleanup Child", n);
  }, [n]);
  return <p>{n}</p>;
}

export default function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log("effect App", n);
    return () => console.log("cleanup App", n);
  }, [n]);
  return <><button onClick={() => setN(n + 1)}>+1</button><Child n={n} /></>;
}
`),
    },
    expression: clicksThenLog("+1"),
    options: [
      "cleanup Child 0\ncleanup App 0\neffect Child 1\neffect App 1",
      "cleanup App 0\ncleanup Child 0\neffect App 1\neffect Child 1",
      "cleanup Child 0\neffect Child 1\ncleanup App 0\neffect App 1",
      "effect Child 1\neffect App 1\ncleanup Child 0\ncleanup App 0",
    ],
    explanation: "React first runs every cleanup of the effects that will re-run, then every new effect, children before parents in both passes.",
  },
  {
    kind: "choice",
    prompt: "An effect loads search results for `query`. Typing \"re\" then \"react\" quickly sometimes shows the results for \"re\". Why does setting an `ignore` flag in the cleanup fix it?",
    options: [
      "The \"re\" effect is cleaned up when query changes, so when its slow answer arrives it sees ignore = true and doesn't set state",
      "The flag cancels the network request for \"re\"",
      "The flag makes React wait for the first request before running the second effect",
      "The flag stops the component from rendering while requests are pending",
    ],
    answer: 0,
    explanation: "Each run has its own ignore variable. The request may still finish, but the replaced run no longer sets state, so only the latest query's results show.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Count: 0\" twice, then \"Note\". What does the counter button say then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Count: {n}</button>;
}

export default function App() {
  const [note, setNote] = useState(false);
  return (
    <>
      {note && <p>Remember to practise!</p>}
      <Counter />
      <button onClick={() => setNote(true)}>Note</button>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Count: 0")); await click(btn("Count: 1")); await click(btn("Note")); return $("button").textContent;'),
    options: ["Count: 2", "Count: 0", "Count: 1", "Note"],
    explanation: "{note && …} holds a place in the tree even when it's false, so Counter stays at the same position and keeps its state.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Count: 0\" twice, then \"Note\". What does the counter button say then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Count: {n}</button>;
}

export default function App() {
  const [note, setNote] = useState(false);
  return (
    <>
      {note ? (
        <div>
          <p>Remember to practise!</p>
          <Counter />
        </div>
      ) : (
        <Counter />
      )}
      <button onClick={() => setNote(true)}>Note</button>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Count: 0")); await click(btn("Count: 1")); await click(btn("Note")); return [...document.querySelectorAll("button")][0].textContent;'),
    options: ["Count: 0", "Count: 2", "Count: 1", "Note"],
    explanation: "At that position, a Counter became a <div>: a different type, so the old Counter is unmounted and the one inside the div starts fresh.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Like\" twice. How many times does the effect log?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const filter = { level: "beginner" };
  useEffect(() => {
    console.log("loading", filter.level);
  }, [filter]);
  return <button onClick={() => setLikes(likes + 1)}>Like</button>;
}
`),
    },
    expression: q('const n = logs.length; await click(btn("Like")); await click(btn("Like")); return String(lines().slice(n).filter((l) => l.startsWith("loading")).length);'),
    options: ["2", "0", "1", "4"],
    explanation: "filter is a new object every render, so Object.is sees a change each time and the effect re-runs on every render. Depend on filter.level, or make the object inside the effect.",
  },
  {
    kind: "output",
    code: js(`
const handlers = [];
function render(count) {
  handlers.push(() => count);
}
render(1);
render(2);
render(3);
console.log(handlers[0](), handlers[2]());
`),
    options: ["1 3", "3 3", "1 1", "undefined 3"],
    explanation: "Each render's functions capture that render's values. That's why an effect, its cleanup and a handler see the props and state of the render that made them.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses the button twice. What does the console show for those clicks?",
    files: {
      "App.jsx": jsx(`
import { useRef, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  const r = useRef(0);
  function add() {
    setN(n + 1);
    r.current += 1;
    console.log(n, r.current);
  }
  return <button onClick={add}>Add</button>;
}
`),
    },
    expression: clicksThenLog("Add", "Add"),
    options: ["0 1\n1 2", "1 1\n2 2", "0 1\n0 2", "1 1\n1 2"],
    explanation: "Inside a handler, n is the value from the render that made it: setN doesn't change it there. The ref changes at once, and the next render's handler sees the new n.",
  },
  {
    kind: "choice",
    prompt: "Why can't a stopwatch keep its interval id in `let id` inside the component?",
    options: [
      "Every render calls the component again, making a new id variable that starts empty",
      "let variables can't hold numbers returned by setInterval",
      "React forbids let inside components",
      "The id would be shown on screen",
    ],
    answer: 0,
    explanation: "Local variables live for one render. Starting the timer sets state, which renders, and Stop then reads a fresh, empty id. A ref keeps it across renders.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { Component, useEffect } from "react";

function Child() {
  console.log("Child render");
  useEffect(() => console.log("Child effect"), []);
  return <p>child</p>;
}

class Parent extends Component {
  componentDidMount() {
    console.log("Parent mounted");
  }
  render() {
    console.log("Parent render");
    return <Child />;
  }
}

export default function App() {
  return <Parent />;
}
`),
    },
    options: [
      "Parent render\nChild render\nParent mounted\nChild effect",
      "Parent render\nChild render\nChild effect\nParent mounted",
      "Parent render\nParent mounted\nChild render\nChild effect",
      "Child render\nParent render\nChild effect\nParent mounted",
    ],
    explanation: "componentDidMount runs during the commit, before the browser paints. useEffect waits until after the paint, so even the child's effect comes after the parent's componentDidMount.",
  },
  {
    kind: "choice",
    prompt: "What are the two methods of an error boundary for?",
    options: [
      "getDerivedStateFromError returns the state that shows the fallback; componentDidCatch is for side effects like logging",
      "getDerivedStateFromError logs the error; componentDidCatch shows the fallback",
      "Both do the same thing, and one is enough in every case",
      "componentDidCatch catches event-handler errors; getDerivedStateFromError catches render errors",
    ],
    answer: 0,
    explanation: "getDerivedStateFromError is pure: error in, state out, used to render the fallback. componentDidCatch runs after the commit, so it's where logging belongs.",
  },
  {
    kind: "pageQuery",
    prompt: "`Page` renders an error boundary around its content, but `Page` itself throws. How many elements are inside `#root` then?",
    expectError: true,
    files: {
      "App.jsx": jsx(`
import { Component } from "react";

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Fallback</p> : this.props.children;
  }
}

function Page({ user }) {
  const name = user.name;
  return <Boundary><h1>Hi {name}</h1></Boundary>;
}

export default function App() {
  return <Page user={null} />;
}
`),
    },
    expression: 'String(document.getElementById("root").children.length)',
    options: ["0", "1", "2", "3"],
    explanation: "A boundary only catches errors from the components inside it. Page throws before its boundary exists, nothing above catches it, and React removes the whole app.",
  },
  {
    kind: "choice",
    prompt: "A component loads data with `fetch(...).then(...)`, and the `then` callback throws. An error boundary surrounds the component. What happens?",
    options: [
      "The boundary doesn't see it: the error happens outside rendering, as an unhandled rejection",
      "The boundary shows its fallback",
      "React retries the fetch",
      "The whole app is removed from the page",
    ],
    answer: 0,
    explanation: "Asynchronous errors aren't caught by boundaries. Catch them (.catch or try/catch around await) and set state to show an error; you can also rethrow during render to hand it to a boundary.",
  },
  {
    kind: "choice",
    prompt: "In development with StrictMode, a component with `useEffect(() => { setInterval(tick, 1000); }, [])` counts up by 2 every second. In production it counts by 1. What's the right fix?",
    options: [
      "Keep the id and return () => clearInterval(id) from the effect",
      "Remove StrictMode from the project",
      "Change the dependency array to [tick]",
      "Make tick add 0.5 instead of 1",
    ],
    answer: 0,
    explanation: "StrictMode's extra mount-unmount-mount exposed the missing cleanup: the first interval was never cleared. With the cleanup, development behaves like production.",
  },
  {
    kind: "choice",
    prompt: "A quiz shows one question at a time. The `Answer` component holds the student's draft answer in state. The draft must survive moving to the next question and back. Where should it live?",
    options: [
      "In the parent that stays mounted, for example an object of drafts keyed by question id",
      "In Answer, with key={questionId}",
      "In Answer, with no key",
      "In a ref inside Answer",
    ],
    answer: 0,
    explanation: "State lives as long as its component. Answer is replaced as questions change, so the drafts must live above it. A key would make each question's draft reset, and no key would carry one draft across questions.",
  },
  {
    kind: "pageQuery",
    prompt: "The widget fails on its first try. The checker presses \"Retry\". What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { Component, useState } from "react";

let broken = true;

function Widget() {
  if (broken) throw new Error("not ready");
  return <p>Loaded</p>;
}

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <button onClick={this.props.onRetry}>Retry</button> : this.props.children;
  }
}

export default function App() {
  const [attempt, setAttempt] = useState(0);
  const retry = () => {
    broken = false;
    setAttempt(attempt + 1);
  };
  return <main><Boundary key={attempt} onRetry={retry}><Widget /></Boundary></main>;
}
`),
    },
    expression: q('await click(btn("Retry")); return $("main").textContent;'),
    options: ["Loaded", "Retry", "not ready", "LoadedRetry"],
    explanation: "A new key mounts a fresh Boundary (failed is false again), and this time Widget renders without throwing.",
  },
  {
    kind: "pageMistake",
    prompt: "Hiding the clock should log \"stopped\", but nothing appears. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { Component, useState } from "react";
class Clock extends Component {
  componentDidMount() { console.log("started"); }
  componentWillUnMount() { console.log("stopped"); }
  render() { return <p>tick</p>; }
}
export default function App() {
  const [on, setOn] = useState(true);
  return <>{on && <Clock />}<button onClick={() => setOn(false)}>Hide</button></>;
}
`),
    },
    wrongLine: 4,
    fixed: '  componentWillUnmount() { console.log("stopped"); }',
    check: chk('await click(btn("Hide")); return lines().includes("stopped");'),
    explanation: "React only calls methods with the exact names: componentWillUnmount, with a lower-case m. A misspelt one is just an unused method.",
  },
  {
    kind: "pageMistake",
    prompt: "The page should end up showing \"tutor 2\" after Next is pressed, but a slow, older request overwrites it. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";
export default function App() {
  const [id, setId] = useState(1);
  const [shown, setShown] = useState("");
  useEffect(() => {
    let ignore = false;
    const ms = id === 1 ? 300 : 10;
    setTimeout(() => { if (!ignore) setShown("tutor " + id); }, ms);
    return () => { ignore = false; };
  }, [id]);
  return <><button onClick={() => setId(2)}>Next</button><p>{shown}</p></>;
}
`),
    },
    wrongLine: 9,
    fixed: "    return () => { ignore = true; };",
    check: chk('await click(btn("Next")); await until(() => $("p").textContent === "tutor 2"); await wait(600); return $("p").textContent === "tutor 2";'),
    explanation: "The cleanup must mark the replaced run as ignored (true). Setting it to false changes nothing, so the slow request for tutor 1 still sets state last.",
  },
  {
    kind: "pageMistake",
    prompt: "Pressing Refresh shouldn't clear what's typed in the box, but it does. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";
function Field() {
  const [v, setV] = useState("");
  return <input value={v} onChange={(e) => setV(e.target.value)} />;
}
export default function App() {
  const [n, setN] = useState(0);
  return <><button onClick={() => setN(n + 1)}>Refresh {n}</button><Field key={Math.random()} /></>;
}
`),
    },
    wrongLine: 8,
    fixed: "  return <><button onClick={() => setN(n + 1)}>Refresh {n}</button><Field /></>;",
    check: chk('await type($("input"), "Ana"); await click($("button")); return $("input").value === "Ana";'),
    explanation: "A random key is a new key on every render, so Field is unmounted and mounted fresh each time. Keys must be stable.",
  },
  {
    kind: "multi",
    prompt: "Which of these reset a component's state?",
    options: [
      "Changing its key",
      "Rendering a different component type in its place",
      "Its parent rendering it again with new props",
      "Changing the element around it from <div> to <section>",
    ],
    answer: [0, 1, 3],
    explanation: "A new key, a new type at that position, or a new type of wrapper all unmount it. New props on the same component in the same place keep its state.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the class starts its timer when it appears and clears it when it's removed.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { Component, useState } from "react";

class Ticker extends Component {
  state = { n: 0 };
  componentDid[___]() {
    this.id = setInterval(() => this.setState({ n: this.state.n + 1 }), 50);
  }
  componentWill[___]() {
    clearInterval(this.id);
  }
  render() {
    return <p>{this.state.n}</p>;
  }
}

export default function App() {
  const [on, setOn] = useState(true);
  return <>{on && <Ticker />}<button onClick={() => setOn(false)}>Hide</button></>;
}
`),
    },
    answers: [["Mount"], ["Unmount"]],
    check: chk('await until(() => $("p").textContent !== "0"); let cleared = false; const orig = window.clearInterval; window.clearInterval = (id) => { cleared = true; return orig(id); }; await click(btn("Hide")); window.clearInterval = orig; return cleared;'),
    explanation: "componentDidMount starts the interval after the first commit; componentWillUnmount clears it before the component is removed.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gap so the effect measures the box's width.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useRef, useState } from "react";

export default function App() {
  const box = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    setW(box.current.[___]().width);
  }, []);
  return (
    <>
      <div ref={box} style={{ width: 200 }}>box</div>
      <p>Width: {w}</p>
    </>
  );
}
`),
    },
    answers: [["getBoundingClientRect"]],
    check: 'return $("p").textContent === "Width: 200";',
    explanation: "box.current is the div, and getBoundingClientRect() gives its size on the page once it's committed.",
  },
  {
    kind: "write",
    prompt: "With keys, React works out which list items are new and which are gone. Write `diffKeys(oldKeys, newKeys)` that returns `{ added, removed }`: the keys only in `newKeys` (in their order there) and the keys only in `oldKeys` (in their order there).",
    starter: "function diffKeys(oldKeys, newKeys) {\n  \n}\n",
    solution: js(`
function diffKeys(oldKeys, newKeys) {
  const before = new Set(oldKeys);
  const after = new Set(newKeys);
  return {
    added: newKeys.filter((k) => !before.has(k)),
    removed: oldKeys.filter((k) => !after.has(k)),
  };
}
`),
    tests: [
      { call: 'console.log(diffKeys(["a", "b", "c"], ["b", "c", "d"]));' },
      { call: 'console.log(diffKeys(["a", "b"], ["b", "a"]));' },
      { call: 'console.log(diffKeys([], ["x", "y"]), diffKeys(["x"], []));', hidden: true },
    ],
    explanation: "A Set of each side makes the lookups quick; filter keeps each list's order. Reordered keys are neither added nor removed: React keeps those components.",
  },
  {
    kind: "write",
    prompt: "Write `runEffects(effects)`: call each function in `effects` in order; some return a cleanup function. Return one function that calls all those cleanups in reverse order.",
    starter: "function runEffects(effects) {\n  \n}\n",
    solution: js(`
function runEffects(effects) {
  const cleanups = [];
  for (const effect of effects) {
    const cleanup = effect();
    if (typeof cleanup === "function") cleanups.push(cleanup);
  }
  return () => {
    for (let i = cleanups.length - 1; i >= 0; i--) cleanups[i]();
  };
}
`),
    tests: [
      { call: 'const log = []; const undo = runEffects([() => { log.push("a"); return () => log.push("undo a"); }, () => { log.push("b"); return () => log.push("undo b"); }]); log.push("|"); undo(); console.log(log.join(" "));' },
      { call: 'const log = []; const undo = runEffects([() => { log.push("x"); }, () => () => log.push("undo y")]); undo(); console.log(log.join(" "));' },
      { call: "const undo = runEffects([]); console.log(typeof undo, undo());", hidden: true },
    ],
    explanation: "Collect only the cleanups that are functions, and undo in reverse, the way you'd take things down in the opposite order you set them up.",
  },
  {
    kind: "write",
    prompt: "Write `createStore(initial)` returning `{ get, set, subscribe }`. `get()` returns the value; `set(v)` stores it and calls every listener with it, but only if it changed (`Object.is`); `subscribe(fn)` adds a listener and returns a function that removes it.",
    starter: "function createStore(initial) {\n  \n}\n",
    solution: js(`
function createStore(initial) {
  let value = initial;
  const listeners = new Set();
  return {
    get: () => value,
    set(v) {
      if (Object.is(v, value)) return;
      value = v;
      for (const fn of listeners) fn(v);
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
`),
    tests: [
      { call: "const s = createStore(1); const seen = []; s.subscribe((v) => seen.push(v)); s.set(2); s.set(2); s.set(3); console.log(s.get(), seen);" },
      { call: "const s = createStore(0); const seen = []; const off = s.subscribe((v) => seen.push(v)); s.set(1); off(); s.set(2); console.log(s.get(), seen);" },
      { call: "const s = createStore(NaN); let calls = 0; s.subscribe(() => calls++); s.set(NaN); s.set(5); console.log(calls, s.get());", hidden: true },
    ],
    explanation: "This is what a component subscribes to in an effect (and what useSyncExternalStore is built for): set skips unchanged values, like React's state, and subscribe returns its own cleanup.",
  },
];

export const FULLSTACK_CH8: JsChapter = {
  chapterTitle: "Chapter 8: The React Component Lifecycle",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
