/**
 * Front End Development with React and Next.js — Chapter 9: Advanced React
 * (Dec 2026). Four lessons, each with a Warm-up and a Check, then the Unit
 * Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 9.
 *
 * React pages as in Chapters 7–8 (App.jsx, production React 19, no
 * StrictMode). Lesson 4 imports createPortal from react-dom, which the preview
 * provides since change F. Keys are what Chrome really renders and logs.
 *
 * Checks settle with message-channel ticks (SETTLE) and poll briefly (until)
 * for anything on a timer: Chrome slows timers in an off-screen preview.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const jsx = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your component is rendered, the checker clicks and types the way a user would, and looks at the page and the console. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

/** The Chapter 8 check helpers: settle, click, type, btn(text), lines() (the console), until(f, ms). */
const SETTLE =
  "const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); " +
  "const settle = async () => { for (let i = 0; i < 5; i++) await tick(); }; " +
  "const click = async (el) => { el.click(); await settle(); }; " +
  'const type = async (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, v); el.dispatchEvent(new Event("input", { bubbles: true })); await settle(); }; ' +
  "const btn = (t) => [...document.querySelectorAll(\"button\")].find((b) => b.textContent.trim() === t); " +
  "const lines = () => logs.map((l) => l.text); " +
  "const until = async (f, ms = 3500) => { const end = Date.now() + ms; while (Date.now() < end) { if (f()) return true; await wait(50); } return f(); };";
const chk = (body: string) => SETTLE + " " + body;
const q = (body: string) => `await (async () => { ${SETTLE} ${body} })()`;
const clicksThenLog = (...buttons: string[]) => q(`const n = logs.length; ${buttons.map((b) => `await click(btn(${JSON.stringify(b)}));`).join(" ")} return lines().slice(n).join("\\n");`);
const texts = (sel: string) => `[...document.querySelectorAll(${JSON.stringify(sel)})].map((e) => e.textContent).join(", ")`;

// ───────────────────────────────────────────────────────────── Lesson 1

const SHOP_CSS = css(`
header { display: flex; gap: 12px; align-items: center; border-bottom: 1px solid #e2e8f0; margin-bottom: 8px; }
.course { display: flex; gap: 8px; align-items: center; margin: 4px 0; }
`) + "\n";
const SHOP_TOP = jsx(`
import { createContext, useContext, useReducer } from "react";

const COURSES = [
  { id: "py", title: "Python Basics" },
  { id: "web", title: "HTML and CSS" },
];
`);
const SHOP_LIST = jsx(`
      {COURSES.map((c) => (
        <div className="course" key={c.id}>
          <span>{c.title}</span>
          <button onClick={() => dispatch({ type: "add", id: c.id })}>Add {c.title}</button>
        </div>
      ))}
      <p id="items">In cart: {cart.join(", ") || "nothing"}</p>
`);
const REDUCER_0 = jsx(`
// Step 1: handle the "add" and "remove" actions
function cartReducer(cart, action) {
  return cart;
}
`);
const REDUCER_1 = jsx(`
function cartReducer(cart, action) {
  switch (action.type) {
    case "add":
      return cart.includes(action.id) ? cart : [...cart, action.id];
    case "remove":
      return cart.filter((id) => id !== action.id);
    default:
      return cart;
  }
}
`);
const REDUCER_3 = jsx(`
function cartReducer(cart, action) {
  switch (action.type) {
    case "add":
      return cart.includes(action.id) ? cart : [...cart, action.id];
    case "remove":
      return cart.filter((id) => id !== action.id);
    case "clear":
      return [];
    default:
      return cart;
  }
}
`);
const HEADER_0 = jsx(`
function Header() {
  // Step 2: show how many courses are in the cart
  return (
    <header>
      <h1>Shop</h1>
    </header>
  );
}
`);
const HEADER_2 = jsx(`
const CartContext = createContext([]);

function Header() {
  const cart = useContext(CartContext);
  return (
    <header>
      <h1>Shop</h1>
      <span id="count">{cart.length} in cart</span>
    </header>
  );
}
`);
const HEADER_3 = jsx(`
const CartContext = createContext(null);

function Header() {
  const { cart, dispatch } = useContext(CartContext);
  return (
    <header>
      <h1>Shop</h1>
      <span id="count">{cart.length} in cart</span>
      <button onClick={() => dispatch({ type: "clear" })}>Clear cart</button>
    </header>
  );
}
`);
const shopApp = (open: string, close: string) => {
  const main = ["<main>", "  <Header />", ...SHOP_LIST.split("\n").map((l) => l.slice(4)), "</main>"];
  const body = open ? [open, ...main.map((l) => "  " + l), close] : main;
  return ["export default function App() {", "  const [cart, dispatch] = useReducer(cartReducer, []);", "  return (", ...body.map((l) => "    " + l), "  );", "}"].join("\n");
};
const shop = (reducer: string, header: string, open: string, close: string) => SHOP_TOP + "\n\n" + reducer + "\n\n" + header + "\n\n" + shopApp(open, close) + "\n";
const SHOP_0 = shop(REDUCER_0, HEADER_0, "", "");
const SHOP_1 = shop(REDUCER_1, HEADER_0, "", "");
const SHOP_2 = shop(REDUCER_1, HEADER_2, "<CartContext value={cart}>", "</CartContext>");
const SHOP_3 = shop(REDUCER_3, HEADER_3, "<CartContext value={{ cart, dispatch }}>", "</CartContext>");

const L1: LessonSource = {
  title: "1. Context and useReducer",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Chapter 7 passed data down with props, and lifted state up when two components needed it. In a real app the same data (the signed-in user, the theme, the cart) is needed in many places, often far apart, and the state behind it changes in many ways. This lesson covers the two tools React gives you for that: **context**, which hands a value to every component below it without props, and **`useReducer`**, which gathers all the ways state can change into one function.",
      "",
      "**You will learn:**",
      "- prop drilling, and when it becomes a problem",
      "- `createContext`, a provider and `useContext`",
      "- who re-renders when a context value changes",
      "- `useReducer`: reducers, actions and `dispatch`",
      "- combining the two: shared state with a reducer behind a context",
      "",
      "## Prop drilling",
      "",
      "Say `App` knows the user's language and a button five levels down needs it. With props, every component on the way must accept `lang` and pass it on, even the ones that never use it. That's **prop drilling**. For two levels it's fine, and often the clearest code. When many distant components need the same value, it becomes noise, and every component in the middle changes whenever the value's shape does.",
      "",
      "## Context",
      "",
      "```jsx",
      "import { createContext, useContext } from \"react\";",
      "",
      "const LangContext = createContext(\"en\");      // 1. create it, with a default",
      "",
      "<LangContext value=\"id\">                       {/* 2. provide a value */}",
      "  <Page />",
      "</LangContext>",
      "",
      "const lang = useContext(LangContext);          // 3. read it, anywhere below",
      "```",
      "",
      "A component reads the value of the **nearest provider above it**. With no provider above, it gets the default passed to `createContext`. In React 19 the context itself is the provider (`<LangContext value=…>`); older code writes `<LangContext.Provider value=…>`, which still works."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Button({ children }) {
  const theme = useContext(ThemeContext);
  return <button className={theme}>{children} ({theme})</button>;
}

function Toolbar() {
  // Toolbar doesn't know about the theme at all
  return (
    <div>
      <Button>Save</Button> <Button>Share</Button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <>
      <ThemeContext value={theme}>
        <Toolbar />
      </ThemeContext>
      <p>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Switch theme</button>
      </p>
      <p>Outside any provider: <Button>Help</Button></p>
    </>
  );
}
`),
        "styles.css": css(`
.dark { background: #1e293b; color: white; }
`) + "\n",
      },
    },
    md(
      "When the provider's `value` changes, **every component that reads that context re-renders**, wherever it is, even inside a component that otherwise wouldn't. That's what makes context work, and also its cost: a context holding something that changes many times a second (a mouse position, the text in a box) re-renders all its readers each time. Keep such values local, and split unrelated values into separate contexts (`ThemeContext`, `UserContext`) so a change to one doesn't wake the readers of the other.",
      "",
      "## useReducer",
      "",
      "When a piece of state changes in several ways (add, remove, clear, undo), the `set` calls end up scattered across event handlers. A **reducer** puts every change in one place: a pure function that takes the current state and an **action** (an object describing what happened) and returns the next state.",
      "",
      "```jsx",
      "function counterReducer(count, action) {",
      "  switch (action.type) {",
      "    case \"increment\": return count + action.by;",
      "    case \"reset\":     return 0;",
      "    default:          return count;",
      "  }",
      "}",
      "",
      "const [count, dispatch] = useReducer(counterReducer, 0);",
      "dispatch({ type: \"increment\", by: 5 });",
      "```",
      "",
      "Event handlers now only describe *what happened*; the reducer decides *how state changes*. Like any state update, the reducer must **not change** the old state: return a new array or object. Returning the same object tells React nothing changed, and it skips the render. A bonus: a reducer is a plain function, so you can test it without React at all."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useReducer } from "react";

function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, { id: Date.now(), text: action.text, done: false }];
    case "toggled":
      return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "cleared":
      return tasks.filter((t) => !t.done);
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

export default function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <main>
      <button onClick={() => dispatch({ type: "added", text: "Read chapter " + (tasks.length + 1) })}>Add task</button>{" "}
      <button onClick={() => dispatch({ type: "cleared" })}>Clear done</button>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: "toggled", id: t.id })} /> {t.text}
            </label>
          </li>
        ))}
      </ul>
    </main>
  );
}
`),
      },
    },
    md(
      "Choose `useState` for independent values that change simply, and `useReducer` when several values change together, or one value changes in many named ways. `dispatch` is the same function on every render, so it's safe to pass down.",
      "",
      "## Reducer + context",
      "",
      "Put the two together and you have app-wide state without a library: the reducer owns the logic, the context hands out the state and `dispatch` to any component that needs them. You'll build exactly that now. Chapter 10 compares it with state libraries such as Zustand.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A course cart",
      intro: "You'll build a small cart of courses: a reducer for every way the cart changes, a context so the header can show the cart without props, and a Clear button in the header that dispatches through the same context. " + WEB_TAIL,
      starterFiles: { "App.jsx": SHOP_0, "styles.css": SHOP_CSS },
      steps: [
        {
          title: "A reducer",
          instructions: "Make `cartReducer` handle two actions. `add` puts `action.id` at the end of the cart, unless it's already there. `remove` takes it out. Anything else returns the cart unchanged. Return new arrays: never `push`.",
          hints: ["`switch (action.type) { case \"add\": ... case \"remove\": ... default: return cart; }`", "add: `cart.includes(action.id) ? cart : [...cart, action.id]`", "remove: `cart.filter((id) => id !== action.id)`"],
          domChecks: [
            { test: chk('await click(btn("Add Python Basics")); return $("#items").textContent === "In cart: py";'), message: "Adding Python Basics should show In cart: py" },
            { test: chk('await click(btn("Add Python Basics")); return $("#items").textContent === "In cart: py";'), message: "Adding the same course twice should keep it in the cart once" },
            { test: chk('await click(btn("Add HTML and CSS")); return $("#items").textContent === "In cart: py, web";'), message: "Adding HTML and CSS next should show In cart: py, web" },
          ],
          solution: { "App.jsx": SHOP_1, "styles.css": SHOP_CSS },
        },
        {
          title: "Share the cart through context",
          instructions: "Create `const CartContext = createContext([]);` above `Header`. In `App`, wrap everything in `<CartContext value={cart}>`. In `Header`, read the cart with `useContext(CartContext)` and show `<span id=\"count\">` with the number of courses and ` in cart` (`2 in cart`).",
          hints: ["`<CartContext value={cart}> ... </CartContext>` around the `<main>`", "In Header: `const cart = useContext(CartContext);`", "`<span id=\"count\">{cart.length} in cart</span>`"],
          codeChecks: [
            { pattern: "createContext\\(", message: "Create the context with createContext" },
            { pattern: "useContext\\(\\s*CartContext\\s*\\)", message: "Read it in Header with useContext(CartContext)" },
          ],
          domChecks: [
            { test: chk('return $("#count")?.textContent === "0 in cart";'), message: "The header should show 0 in cart at first" },
            { test: chk('await click(btn("Add Python Basics")); return $("#count")?.textContent === "1 in cart";'), message: "After adding a course the header should show 1 in cart" },
          ],
          solution: { "App.jsx": SHOP_2, "styles.css": SHOP_CSS },
        },
        {
          title: "Clear from the header",
          instructions: "Add a `clear` action that empties the cart. The header needs `dispatch` as well as the cart, so make the context value an object, `{ cart, dispatch }`, and read both in `Header`. Add a `Clear cart` button there that dispatches `{ type: \"clear\" }`.",
          hints: ["In the reducer: `case \"clear\": return [];`", "`<CartContext value={{ cart, dispatch }}>`", "In Header: `const { cart, dispatch } = useContext(CartContext);`"],
          domChecks: [
            { test: chk('await click(btn("Add Python Basics")); await click(btn("Add HTML and CSS")); return $("#count")?.textContent === "2 in cart";'), message: "Adding both courses should show 2 in cart" },
            { test: chk('await click(btn("Clear cart")); return $("#count")?.textContent === "0 in cart" && $("#items").textContent === "In cart: nothing";'), message: "Clear cart should empty the cart" },
          ],
          solution: { "App.jsx": SHOP_3, "styles.css": SHOP_CSS },
        },
      ],
    },
    md(
      "One detail in step 3: `{{ cart, dispatch }}` is a new object on every render of `App`, so every reader re-renders whenever `App` does. Here `App` only renders when the cart changes, so it doesn't matter. In a bigger app you'd keep the object the same between renders with `useMemo` (lesson 3), or put `dispatch` in a second context of its own, since it never changes."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "What do the two `<p>` elements show?",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext } from "react";

const LangContext = createContext("en");

function Label() {
  return <p>{useContext(LangContext)}</p>;
}

export default function App() {
  return (
    <>
      <Label />
      <LangContext value="id">
        <Label />
      </LangContext>
    </>
  );
}
`),
      },
      expression: texts("p"),
      options: ["en, id", "id, id", "en, en", ", id"],
      explanation: "The first Label has no provider above it, so it gets the default, en. The second reads the provider around it.",
      hints: ["Which provider is above each Label?", "What does useContext return when there's no provider?"],
    },
    {
      kind: "choice",
      prompt: "What does `useReducer(reducer, initial)` return?",
      options: ["The current state and a dispatch function", "The reducer and the initial state", "A setter like useState's and nothing else", "The next state after running the reducer once"],
      answer: 0,
      explanation: "const [state, dispatch] = useReducer(reducer, initial). Calling dispatch(action) runs the reducer and re-renders with the result.",
      hints: ["It's destructured like useState.", "How do you send an action?"],
    },
    {
      kind: "output",
      code: js(`
function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return { ...state, n: state.n + action.by };
    default:
      return state;
  }
}
const s0 = { n: 1 };
const s1 = reducer(s0, { type: "inc", by: 2 });
const s2 = reducer(s1, { type: "oops" });
console.log(s0.n, s1.n, s2 === s1);
`),
      options: ["1 3 true", "3 3 true", "1 3 false", "3 3 false"],
      explanation: "The reducer returns a new object for inc, leaving s0 alone, and returns the same state for an unknown action.",
      hints: ["Does the spread change s0?", "What does the default case return?"],
    },
    {
      kind: "choice",
      prompt: "What is prop drilling?",
      options: [
        "Passing a prop through components that don't use it, only to reach one further down",
        "Reading a prop that a parent never passed",
        "Changing a prop inside a child component",
        "Passing too many props to one component",
      ],
      answer: 0,
      explanation: "The middle components only forward the value. Context lets the distant component read it directly.",
      hints: ["Think of a value travelling down many levels.", "Who uses the prop along the way?"],
    },
    {
      kind: "pageQuery",
      prompt: "What does the `<p>` show?",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext } from "react";

const Theme = createContext("system");

function Swatch() {
  return <p>{useContext(Theme)}</p>;
}

export default function App() {
  return (
    <Theme value="light">
      <section>
        <Theme value="dark">
          <Swatch />
        </Theme>
      </section>
    </Theme>
  );
}
`),
      },
      expression: '$("p").textContent',
      options: ["dark", "light", "system", "light dark"],
      explanation: "A component reads the nearest provider above it: the inner one, dark.",
      hints: ["There are two providers above Swatch.", "Which one is closer?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Switch\" twice. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext, useState } from "react";

const SizeContext = createContext("medium");

function Text() {
  return <p>Size: {useContext(SizeContext)}</p>;
}

export default function App() {
  const [big, setBig] = useState(false);
  return (
    <SizeContext value={big ? "large" : "small"}>
      <button onClick={() => setBig(!big)}>Switch</button>
      <Text />
    </SizeContext>
  );
}
`),
      },
      expression: q('await click(btn("Switch")); await click(btn("Switch")); return $("p").textContent;'),
      options: ["Size: small", "Size: large", "Size: medium", "Size: "],
      explanation: "Two switches bring big back to false. Text re-renders each time the provider's value changes and reads the latest one.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Add\" three times, then \"Undo\". What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useReducer } from "react";

function reducer(stack, action) {
  if (action.type === "add") return [...stack, stack.length + 1];
  if (action.type === "undo") return stack.slice(0, -1);
  return stack;
}

export default function App() {
  const [stack, dispatch] = useReducer(reducer, []);
  return (
    <>
      <button onClick={() => dispatch({ type: "add" })}>Add</button>
      <button onClick={() => dispatch({ type: "undo" })}>Undo</button>
      <p>{stack.join(" ")}</p>
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click(btn("Add")); await click(btn("Undo")); return $("p").textContent;'),
      options: ["1 2", "1 2 3", "1", "2 3"],
      explanation: "Each add pushes the next number into a new array; undo returns a copy without the last one.",
    },
    {
      kind: "pageQuery",
      prompt: "`Panel` is wrapped in `memo` and has no props. The checker presses \"Toggle\" (outside it). What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { createContext, memo, useContext, useState } from "react";

const Theme = createContext("light");

function ThemedButton() {
  console.log("render ThemedButton");
  return <button>{useContext(Theme)}</button>;
}

const Panel = memo(function Panel() {
  console.log("render Panel");
  return <ThemedButton />;
});

export default function App() {
  const [dark, setDark] = useState(false);
  return (
    <Theme value={dark ? "dark" : "light"}>
      <button onClick={() => setDark(!dark)}>Toggle</button>
      <Panel />
    </Theme>
  );
}
`),
      },
      expression: clicksThenLog("Toggle"),
      options: ["render ThemedButton", "render Panel\nrender ThemedButton", "render Panel", "(nothing)"],
      explanation: "memo stops Panel from re-rendering (its props didn't change), but ThemedButton reads the context, so React re-renders it directly when the value changes.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Add should show 1, but the number stays at 0. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useReducer } from "react";
function reducer(list, action) {
  if (action.type === "add") { list.push(action.item); return list; }
  return list;
}
export default function App() {
  const [list, dispatch] = useReducer(reducer, []);
  return <><button onClick={() => dispatch({ type: "add", item: "x" })}>Add</button><p>{list.length}</p></>;
}
`),
      },
      wrongLine: 3,
      fixed: '  if (action.type === "add") return [...list, action.item];',
      check: chk('await click(btn("Add")); return $("p").textContent === "1";'),
      explanation: "push changes the old array and the reducer returns that same array, so React sees no change and skips the render. Return a new array.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the label reads the theme from the provider.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext } from "react";

const Theme = [___]("light");

function Label() {
  const theme = [___](Theme);
  return <p>{theme}</p>;
}

export default function App() {
  return (
    <Theme value="dark">
      <Label />
    </Theme>
  );
}
`),
      },
      answers: [["createContext"], ["useContext"]],
      check: 'return $("p")?.textContent === "dark";',
      explanation: "createContext makes the context (with a default); useContext reads the nearest provider's value.",
    },
    {
      kind: "multi",
      prompt: "Which of these are true about context?",
      options: [
        "Every component that reads a context re-renders when its provider's value changes",
        "A component with no provider above it gets the default value from createContext",
        "Context replaces props: a component shouldn't receive props once it uses context",
        "Passing a new object as value on every render makes the readers re-render whenever the provider renders",
      ],
      answer: [0, 1, 3],
      explanation: "Context is for values many distant components need; props are still the normal way to pass data. A new object each render counts as a changed value.",
    },
    {
      kind: "choice",
      prompt: "A form has eight fields, a Reset button, and an Undo button that restores the previous values. Why might `useReducer` suit it better than eight `useState` calls?",
      options: [
        "All the ways the form's state changes live in one pure function, driven by named actions",
        "useReducer renders faster than useState",
        "useState can't hold objects",
        "useReducer saves the state between page reloads",
      ],
      answer: 0,
      explanation: "With related values and several kinds of change (edit, reset, undo), one reducer is easier to follow and to test than updates spread across handlers.",
    },
    {
      kind: "choice",
      prompt: "In React 19, how do you provide a context value?",
      options: [
        "<ThemeContext value=\"dark\">…</ThemeContext>, or the older <ThemeContext.Provider value=\"dark\">",
        "useContext(ThemeContext, \"dark\")",
        "createContext(\"dark\") inside the component",
        "ThemeContext.value = \"dark\"",
      ],
      answer: 0,
      explanation: "The context object is itself a provider component in React 19; .Provider still works for older code.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const HOOKS_CSS = css(`
section { border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; margin: 8px 0; }
`) + "\n";
const HOOKS_TOP = 'import { useEffect, useState } from "react";';
const H_TOGGLE = jsx(`
function useToggle(initial) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((v) => !v);
  return [on, toggle];
}
`);
const H_COUNTER = jsx(`
function useCounter(initial, max) {
  const [count, setCount] = useState(initial);
  const inc = () => setCount((c) => Math.min(c + 1, max));
  const reset = () => setCount(initial);
  return { count, inc, reset };
}
`);
const H_ASYNC = jsx(`
function useAsync(load) {
  const [state, setState] = useState({ status: "loading", data: null });
  useEffect(() => {
    let ignore = false;
    load().then((data) => {
      if (!ignore) setState({ status: "done", data });
    });
    return () => {
      ignore = true;
    };
  }, [load]);
  return state;
}
`);
const LOAD_TUTORS = jsx(`
// A pretend request: resolves with two names after 50 ms
const loadTutors = () => new Promise((resolve) => setTimeout(() => resolve(["Rina", "Budi"]), 50));
`);
const DETAILS_0 = jsx(`
function Details() {
  // Step 1: replace this with useToggle(false)
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} details</button>
      {open && <p id="details">8 lessons, 4 weeks</p>}
    </section>
  );
}
`);
const DETAILS_1 = jsx(`
function Details() {
  const [open, toggle] = useToggle(false);
  return (
    <section>
      <button onClick={toggle}>{open ? "Hide" : "Show"} details</button>
      {open && <p id="details">8 lessons, 4 weeks</p>}
    </section>
  );
}
`);
const SEATS_0 = jsx(`
function Seats() {
  // Step 2: useCounter(0, 5) here
  return (
    <section>
      <p id="seats">Seats: 0</p>
    </section>
  );
}
`);
const SEATS_2 = jsx(`
function Seats() {
  const { count, inc, reset } = useCounter(0, 5);
  return (
    <section>
      <p id="seats">Seats: {count}</p>
      <button onClick={inc}>+1</button> <button onClick={reset}>Reset</button>
    </section>
  );
}
`);
const TUTORS_0 = jsx(`
function Tutors() {
  // Step 3: const { status, data } = useAsync(loadTutors);
  return <section>Tutors will go here</section>;
}
`);
const TUTORS_3 = jsx(`
function Tutors() {
  const { status, data } = useAsync(loadTutors);
  if (status === "loading") return <section id="status">Loading tutors…</section>;
  return (
    <section>
      <ul>
        {data.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </section>
  );
}
`);
const HOOKS_APP = jsx(`
export default function App() {
  return (
    <main>
      <Details />
      <Seats />
      <Tutors />
    </main>
  );
}
`);
const hooksFile = (hooks: string[], parts: string[]) => [HOOKS_TOP, LOAD_TUTORS, ...hooks, ...parts, HOOKS_APP].join("\n\n") + "\n";
const HOOKS_0 = hooksFile(["// Step 1: write useToggle here"], [DETAILS_0, SEATS_0, TUTORS_0]);
const HOOKS_1 = hooksFile([H_TOGGLE], [DETAILS_1, SEATS_0, TUTORS_0]);
const HOOKS_2 = hooksFile([H_TOGGLE, H_COUNTER], [DETAILS_1, SEATS_2, TUTORS_0]);
const HOOKS_3 = hooksFile([H_TOGGLE, H_COUNTER, H_ASYNC], [DETAILS_1, SEATS_2, TUTORS_3]);

const L2: LessonSource = {
  title: "2. Custom Hooks",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "After a few components you notice the same few lines everywhere: a boolean with a toggle, a counter with limits, an effect that loads data with a loading flag and an ignore flag. A **custom hook** is how you name that logic once and reuse it. Most of the libraries in Chapter 10 (TanStack Query's `useQuery`, React Hook Form's `useForm`) are custom hooks too.",
      "",
      "**You will learn:**",
      "- the rules of hooks, and why they exist",
      "- writing a custom hook: a function whose name starts with `use`",
      "- what a custom hook shares (logic) and what it doesn't (state)",
      "- returning an array or an object",
      "",
      "## The rules of hooks",
      "",
      "React tells hooks apart by **the order in which they're called** on each render: the first `useState` call is slot 1, the second slot 2, and so on. So:",
      "",
      "1. **Only call hooks at the top level** of a component or a custom hook: never inside `if`, loops, nested functions or after an early `return`. Otherwise one render calls them in a different order than the next, and React mixes up their state.",
      "2. **Only call hooks from components or custom hooks**, not from ordinary functions or event handlers.",
      "",
      "Need a hook only sometimes? Call it every time and decide what to *do* with its value conditionally.",
      "",
      "## A custom hook",
      "",
      "A custom hook is just a function whose name starts with `use` and that calls other hooks. The `use` prefix tells React's tooling (and readers) that the rules of hooks apply inside it."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

// Is the browser online? Follows the window's online/offline events.
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

// Keeps the tab's title in step with a value.
function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

function StatusBar() {
  const online = useOnline();
  return <p>{online ? "✅ Online" : "❌ Offline"}</p>;
}

export default function App() {
  const [unread, setUnread] = useState(3);
  useDocumentTitle(unread + " unread");
  return (
    <main>
      <StatusBar />
      <button onClick={() => setUnread(unread + 1)}>New message ({unread})</button>
    </main>
  );
}
`),
      },
    },
    md(
      "`StatusBar` doesn't mention events or effects at all: it asks `useOnline()` a question and gets an answer. That's the point of a custom hook: components describe *what* they need, the hook hides *how*.",
      "",
      "## Logic is shared, state isn't",
      "",
      "Two components calling `useCounter()` each get **their own** count. A hook call is like copying its body into the component: the `useState` inside belongs to whichever component called it. To share the *same* state between components, you still lift it up or put it in context (lesson 1).",
      "",
      "## Arrays or objects?",
      "",
      "Return an **array** when there are one or two values that callers will want to name themselves, like `useState`: `const [open, toggleOpen] = useToggle()` and `const [muted, toggleMuted] = useToggle()` read well side by side. Return an **object** when there are more, so callers pick by name: `const { count, inc, reset } = useCounter()`.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A hooks toolbox",
      intro: "This page has three parts that each need a small piece of reusable logic. You'll write three custom hooks, `useToggle`, `useCounter` and `useAsync`, and use one in each part. " + WEB_TAIL,
      starterFiles: { "App.jsx": HOOKS_0, "styles.css": HOOKS_CSS },
      steps: [
        {
          title: "useToggle",
          instructions: "Write `useToggle(initial)`: it keeps a boolean in state and returns `[on, toggle]`, where `toggle` flips it. In `Details`, replace the `useState` with `const [open, toggle] = useToggle(false);` and give the button `onClick={toggle}`.",
          hints: ["`function useToggle(initial) { const [on, setOn] = useState(initial); ... }`", "`const toggle = () => setOn((v) => !v);` then `return [on, toggle];`"],
          codeChecks: [
            { pattern: "function\\s+useToggle\\s*\\(|const\\s+useToggle\\s*=", message: "Write a hook called useToggle" },
            { pattern: "useToggle\\(\\s*false\\s*\\)", message: "Use it in Details: useToggle(false)" },
          ],
          domChecks: [
            { test: chk('await click(btn("Show details")); return !!$("#details") && !!btn("Hide details");'), message: "Pressing Show details should show the details and change the button to Hide details" },
            { test: chk('await click(btn("Hide details")); return !$("#details");'), message: "Pressing Hide details should hide them again" },
          ],
          solution: { "App.jsx": HOOKS_1, "styles.css": HOOKS_CSS },
        },
        {
          title: "useCounter",
          instructions: "Write `useCounter(initial, max)`, returning `{ count, inc, reset }`: `inc` adds 1 but never goes above `max`, `reset` goes back to `initial`. In `Seats`, use `useCounter(0, 5)`: show `Seats: ` and the count in `#seats`, with a `+1` button and a `Reset` button.",
          hints: ["`const inc = () => setCount((c) => Math.min(c + 1, max));`", "`return { count, inc, reset };`", "In Seats: `const { count, inc, reset } = useCounter(0, 5);`"],
          codeChecks: [{ pattern: "function\\s+useCounter\\s*\\(|const\\s+useCounter\\s*=", message: "Write a hook called useCounter" }],
          domChecks: [
            { test: chk('for (let i = 0; i < 7; i++) await click(btn("+1")); return $("#seats").textContent === "Seats: 5";'), message: "Pressing +1 seven times should stop at Seats: 5" },
            { test: chk('await click(btn("Reset")); return $("#seats").textContent === "Seats: 0";'), message: "Reset should go back to Seats: 0" },
          ],
          solution: { "App.jsx": HOOKS_2, "styles.css": HOOKS_CSS },
        },
        {
          title: "useAsync",
          instructions: "Write `useAsync(load)`: state starts as `{ status: \"loading\", data: null }`; an effect calls `load()` and, when it resolves, sets `{ status: \"done\", data }`. Use the ignore flag from Chapter 8 in the cleanup. In `Tutors`, call `useAsync(loadTutors)`: show `<section id=\"status\">Loading tutors…</section>` while loading, then a `<ul>` with an `<li>` per name.",
          hints: [
            "`const [state, setState] = useState({ status: \"loading\", data: null });`",
            "In the effect: `load().then((data) => { if (!ignore) setState({ status: \"done\", data }); });`",
            "Dependencies: `[load]`. `loadTutors` is defined outside the component, so it's the same function every render.",
          ],
          codeChecks: [{ pattern: "function\\s+useAsync\\s*\\(|const\\s+useAsync\\s*=", message: "Write a hook called useAsync" }],
          domChecks: [
            { test: chk('return await until(() => document.querySelectorAll("li").length === 2);'), message: "The two tutors should appear in a list" },
            { test: chk('return !$("#status") && [...document.querySelectorAll("li")].map((l) => l.textContent).join() === "Rina,Budi";'), message: "Once loaded, the list should show Rina and Budi, and the loading message should be gone" },
          ],
          solution: { "App.jsx": HOOKS_3, "styles.css": HOOKS_CSS },
        },
      ],
    },
    md(
      "`useAsync` is a tiny version of what TanStack Query does (Chapter 10), which adds caching, retries, refetching and sharing results between components. Writing the small one first shows you what the big one is doing for you."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "Both buttons use the same custom hook. The checker presses the first button twice. What do the buttons say then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function useCount() {
  const [n, setN] = useState(0);
  return [n, () => setN(n + 1)];
}

function Counter() {
  const [n, add] = useCount();
  return <button onClick={add}>{n}</button>;
}

export default function App() {
  return (
    <>
      <Counter />
      <Counter />
    </>
  );
}
`),
      },
      expression: q('await click($("button")); await click($("button")); return ' + texts("button") + ";"),
      options: ["2, 0", "2, 2", "1, 1", "0, 0"],
      explanation: "Each Counter calls useCount itself, so each has its own state. A hook shares logic, not state.",
      hints: ["Where does the useState inside the hook belong?", "Two calls, two states."],
    },
    {
      kind: "choice",
      prompt: "Which of these breaks the rules of hooks?",
      options: [
        "if (user) { const [name] = useState(user.name); }",
        "const [a] = useState(1); const [b] = useState(2);",
        "function useTitle(t) { useEffect(() => { document.title = t; }, [t]); }",
        "const theme = useContext(ThemeContext); if (!theme) return null;",
      ],
      answer: 0,
      explanation: "A hook inside if is called on some renders and not others, so React's call order changes. The last one calls the hook first and returns early after it, which is fine.",
      hints: ["React tells hooks apart by the order they're called.", "Which one is called only sometimes?"],
    },
    {
      kind: "choice",
      prompt: "Why must a custom hook's name start with `use`?",
      options: [
        "It tells React's tooling and readers that the rules of hooks apply inside it",
        "React only runs functions whose names start with use",
        "Without it the function can't return an array",
        "It makes the hook's state shared between components",
      ],
      answer: 0,
      explanation: "The prefix is a convention the linter and React's tools rely on to check hook calls, and a signal to whoever reads the code.",
      hints: ["Would the code run without it?", "Who looks at the name?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses the button twice. What does it say then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function useToggle(initial) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(!on)];
}

export default function App() {
  const [sound, toggleSound] = useToggle(true);
  return <button onClick={toggleSound}>Sound {sound ? "on" : "off"}</button>;
}
`),
      },
      expression: q('await click($("button")); await click($("button")); return $("button").textContent;'),
      options: ["Sound on", "Sound off", "Sound true", "Sound "],
      explanation: "It starts on, the first press turns it off and the second back on.",
      hints: ["What's the initial value?", "Each press flips it."],
    },
    {
      kind: "choice",
      prompt: "What may a custom hook call?",
      options: [
        "Other hooks, built-in or custom, at its top level",
        "Only built-in hooks, never other custom hooks",
        "Nothing that has state",
        "Only useEffect",
      ],
      answer: 0,
      explanation: "Custom hooks are built from other hooks: useAsync uses useState and useEffect, and a useTutors hook could use useAsync.",
      hints: ["useAsync uses two built-in hooks.", "Could a hook use useAsync?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"+\" three times, then \"−\" once. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function useStepper(start, step) {
  const [value, setValue] = useState(start);
  return { value, up: () => setValue((v) => v + step), down: () => setValue((v) => v - step) };
}

export default function App() {
  const { value, up, down } = useStepper(10, 5);
  return (
    <>
      <button onClick={up}>+</button>
      <button onClick={down}>−</button>
      <p>{value}</p>
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click(btn("+")); await click(btn("−")); return $("p").textContent;'),
      options: ["20", "25", "15", "10"],
      explanation: "10, then +5 three times is 25, then −5 is 20.",
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
import { useEffect } from "react";

function useLog(name) {
  useEffect(() => {
    console.log("mounted", name);
  }, [name]);
}

function Widget({ name }) {
  useLog(name);
  return <p>{name}</p>;
}

export default function App() {
  return (
    <>
      <Widget name="A" />
      <Widget name="B" />
    </>
  );
}
`),
      },
      options: ["mounted A\nmounted B", "mounted B\nmounted A", "mounted A", "mounted B"],
      explanation: "Each Widget calls the hook, so each gets its own effect; siblings' effects run in order.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Show should show the name, but the page crashes instead. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
function useName() {
  const [name] = useState("Ana");
  return name;
}
export default function App() {
  const [show, setShow] = useState(false);
  const name = show ? useName() : "";
  return <><button onClick={() => setShow(true)}>Show</button><p>{show && name}</p></>;
}
`),
      },
      wrongLine: 8,
      fixed: "  const name = useName();",
      check: chk('await click(btn("Show")); return $("p")?.textContent === "Ana";'),
      explanation: "useName is only called once show is true, so the second render calls one more hook than the first and React stops. Call the hook every time; use its value conditionally.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gap with the hook's name so the button toggles the menu.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function [___](initial) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(!on)];
}

export default function App() {
  const [open, toggle] = useToggle(false);
  return (
    <>
      <button onClick={toggle}>Menu</button>
      {open && <nav>Home · Courses</nav>}
    </>
  );
}
`),
      },
      answers: [["useToggle"]],
      check: chk('await click(btn("Menu")); return !!$("nav");'),
      explanation: "The hook is declared as useToggle and called by that name; its use prefix marks it as a hook.",
    },
    {
      kind: "multi",
      prompt: "Which of these follow the rules of hooks?",
      options: [
        "Calling useState at the top of a component, before any return",
        "Calling useEffect inside a for loop over the props",
        "Calling a custom hook from another custom hook",
        "Calling useState inside an onClick handler",
      ],
      answer: [0, 2],
      explanation: "Hooks go at the top level of components and custom hooks, in the same order every render. Loops and handlers break that.",
    },
    {
      kind: "choice",
      prompt: "Two components on a page both call `useCart()`, a custom hook with `useState` inside. One adds an item. Does the other see it?",
      options: [
        "No: each call has its own state; share it by lifting it up or putting it in context",
        "Yes: components that use the same hook share its state",
        "Yes, but only after the page reloads",
        "Only if both components are inside the same <div>",
      ],
      answer: 0,
      explanation: "A custom hook reuses logic. Each call's useState belongs to the component that made it.",
    },
    {
      kind: "choice",
      prompt: "A hook returns two values that callers often rename, like `const [open, toggleOpen]` and `const [muted, toggleMuted]`. Which return shape suits it?",
      options: ["An array, so each caller names the values freely", "An object, so the names are fixed", "A single function that returns both", "A class instance"],
      answer: 0,
      explanation: "Arrays are destructured by position, so each caller chooses names. For many values, an object with clear names is easier.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Next\" twice. What is the page's tab title then?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

export default function App() {
  const [page, setPage] = useState(1);
  useDocumentTitle("Lesson " + page);
  return <button onClick={() => setPage(page + 1)}>Next</button>;
}
`),
      },
      expression: q('await click(btn("Next")); await click(btn("Next")); return document.title;'),
      options: ["Lesson 3", "Lesson 1", "Lesson 2", "Lesson 12"],
      explanation: "page goes 1, 2, 3; the hook's effect runs each time title changes.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const FAST_CSS = css(`
input { margin: 0 6px 6px 0; }
ul { padding-left: 18px; }
`) + "\n";
const FAST_TOP = jsx(`
import { memo, useCallback, useMemo, useState } from "react";

const COURSES = ["Algebra", "Biology", "Chemistry", "Drawing", "English", "French"].map((title, i) => ({ id: i + 1, title }));

function filterCourses(list, query) {
  console.log("filtering");
  return list.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));
}
`);
const ROW_PLAIN = jsx(`
// Step 1: wrap Row in memo
function Row({ course, onPick }) {
  console.log("render Row", course.id);
  return (
    <li>
      <button onClick={() => onPick(course.id)}>{course.title}</button>
    </li>
  );
}
`);
const ROW_MEMO = jsx(`
const Row = memo(function Row({ course, onPick }) {
  console.log("render Row", course.id);
  return (
    <li>
      <button onClick={() => onPick(course.id)}>{course.title}</button>
    </li>
  );
});
`);
const fastApp = (shown: string, pick: string) =>
  jsx(`
export default function App() {
  const [note, setNote] = useState("");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(null);
${shown}
${pick}
  return (
    <main>
      <input id="note" placeholder="Note to self" value={note} onChange={(e) => setNote(e.target.value)} />
      <input id="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {shown.map((c) => <Row key={c.id} course={c} onPick={pick} />)}
      </ul>
      <p id="picked">Picked: {picked ? COURSES.find((c) => c.id === picked).title : "none"}</p>
    </main>
  );
}
`);
const SHOWN_PLAIN = "  const shown = filterCourses(COURSES, query); // Step 3";
const SHOWN_MEMO = "  const shown = useMemo(() => filterCourses(COURSES, query), [query]);";
const PICK_PLAIN = "  const pick = (id) => setPicked(id); // Step 2";
const PICK_CB = "  const pick = useCallback((id) => setPicked(id), []);";
const fast = (row: string, shown: string, pick: string) => FAST_TOP + "\n\n" + row + "\n\n" + fastApp(shown, pick) + "\n";
const FAST_0 = fast(ROW_PLAIN, SHOWN_PLAIN, PICK_PLAIN);
const FAST_1 = fast(ROW_MEMO, SHOWN_PLAIN, PICK_PLAIN);
const FAST_2 = fast(ROW_MEMO, SHOWN_PLAIN, PICK_CB);
const FAST_3 = fast(ROW_MEMO, SHOWN_MEMO, PICK_CB);
/** Types into the note and returns the console lines that typing caused. */
const TYPE_NOTE = 'const n = lines().length; await type($("#note"), "hi"); const after = lines().slice(n);';

const L3: LessonSource = {
  title: "3. Performance",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "React is fast by default: rendering is calling functions, and the commit only touches the DOM that changed. But a big component tree re-rendering on every keystroke, or an expensive calculation repeated on every render, can make a page feel sluggish. This lesson shows the tools for skipping work, and, just as important, how to tell when you need them.",
      "",
      "**You will learn:**",
      "- `memo`: skip re-rendering a component whose props didn't change",
      "- why a new object or function as a prop defeats `memo`",
      "- `useCallback` and `useMemo`: keeping values the same between renders",
      "- the React Compiler, which adds most of this for you",
      "- measuring first: the React DevTools Profiler",
      "- cheaper fixes: moving state down, and passing children",
      "",
      "## memo",
      "",
      "Lesson 1 of Chapter 8: when a component renders, all its children render too. `memo` wraps a component so React **skips** re-rendering it when every prop is the same as last time (compared with `Object.is`):",
      "",
      "```jsx",
      "const Row = memo(function Row({ course }) {",
      "  return <li>{course.title}</li>;",
      "});",
      "```",
      "",
      "A memoized component still re-renders when its own state changes or a context it reads changes. `memo` only skips renders caused by the parent.",
      "",
      "## New objects and functions break memo",
      "",
      "```jsx",
      "<Row course={course} onPick={(id) => setPicked(id)} />",
      "```",
      "",
      "That arrow function is created fresh on every render of the parent, so `onPick` is never the same as last time, and `memo` never skips. The same goes for `style={{ … }}`, `options={[…]}` and any object or array written inline. Type in the note box below and watch the console: every row re-renders, even though `Row` is wrapped in `memo`."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { memo, useState } from "react";

const Row = memo(function Row({ title, onPick }) {
  console.log("render Row", title);
  return <li><button onClick={onPick}>{title}</button></li>;
});

export default function App() {
  const [note, setNote] = useState("");
  const [picked, setPicked] = useState("none");
  return (
    <main>
      <input placeholder="Type here" value={note} onChange={(e) => setNote(e.target.value)} />
      <ul>
        {["Algebra", "Biology", "Chemistry"].map((t) => (
          <Row key={t} title={t} onPick={() => setPicked(t)} />
        ))}
      </ul>
      <p>Picked: {picked}</p>
    </main>
  );
}
`),
      },
    },
    md(
      "## useCallback and useMemo",
      "",
      "Both keep a value the same between renders until one of its dependencies changes (dependencies work exactly as for effects):",
      "",
      "```jsx",
      "const pick = useCallback((id) => setPicked(id), []);           // the same function every render",
      "const shown = useMemo(() => filterCourses(all, query), [query]); // recalculated only when query changes",
      "```",
      "",
      "`useCallback(fn, deps)` keeps a **function**; `useMemo(() => value, deps)` keeps the **result** of a calculation. Use them for two reasons only: to give a `memo` child props that stay the same, and to skip a calculation that is genuinely slow (sorting or filtering thousands of items). Wrapping everything \"just in case\" adds code and comparisons, and gains nothing.",
      "",
      "Like any dependency list, leave a value out and you get an old one: a `useCallback` with `[]` that reads `name` will always see the first `name`.",
      "",
      "## The React Compiler",
      "",
      "Since late 2025 the **React Compiler** is stable. It's a build step (in Next.js, `reactCompiler: true` in the config) that analyses your components and adds the memoization for you, more precisely than you would by hand. In a project that uses it, most `memo`, `useMemo` and `useCallback` calls become unnecessary. You still need to understand them: they're in most existing code, and the compiler only works if your components follow the rules (pure rendering, the rules of hooks). The preview in this course doesn't run the compiler, so here you add memoization by hand.",
      "",
      "## Measure first",
      "",
      "Don't guess which component is slow. The **React DevTools** browser extension has a **Profiler** tab: record yourself using the page, and it shows every render, which components rendered, how long each took, and *why* (\"props changed: onPick\"). Its option \"Highlight updates when components render\" flashes each component as it renders. Profile a production build when you can: development mode is much slower and exaggerates everything. (React's `<Profiler>` component reports the same timings in code, but only in development and profiling builds.)",
      "",
      "Often the best fix isn't memoization at all:",
      "",
      "- **Move state down.** If only a search box uses `query`, keep `query` in a `SearchBox` component, not in `App`. Typing then re-renders the search box, not the whole page.",
      "- **Pass children.** A component that takes `children` and re-renders doesn't re-render those children: they were created by its parent.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A faster course list",
      intro: "This list logs every render of a row and every time it filters. Typing in the note box shouldn't need either, but right now it does both. You'll fix it in three steps, watching the console. " + WEB_TAIL,
      starterFiles: { "App.jsx": FAST_0, "styles.css": FAST_CSS },
      steps: [
        {
          title: "memo the rows",
          instructions: "Wrap `Row` in `memo`: `const Row = memo(function Row({ course, onPick }) { ... });`. Then type in the note box: the rows still re-render. Why? The next step fixes it.",
          hints: ["`const Row = memo(function Row(...) { ... });` (don't forget the closing `)`)"],
          codeChecks: [{ pattern: "memo\\(\\s*function\\s+Row|memo\\(\\s*\\(", message: "Wrap Row in memo(...)" }],
          domChecks: [
            { test: chk('return document.querySelectorAll("li").length === 6;'), message: "All six courses should still show" },
            { test: chk('await click(btn("Biology")); return $("#picked").textContent === "Picked: Biology";'), message: "Clicking a course should still pick it" },
          ],
          solution: { "App.jsx": FAST_1, "styles.css": FAST_CSS },
        },
        {
          title: "A stable onPick",
          instructions: "`pick` is a new function on every render of `App`, so `memo` sees a changed prop. Wrap it in `useCallback` with an empty dependency list (it only uses `setPicked`, which never changes). Now typing in the note shouldn't log any `render Row`.",
          hints: ["`const pick = useCallback((id) => setPicked(id), []);`"],
          codeChecks: [{ pattern: "useCallback\\(", message: "Wrap pick in useCallback" }],
          domChecks: [
            { test: chk(TYPE_NOTE + ' return !after.some((l) => l.startsWith("render Row"));'), message: "Typing in the note shouldn't re-render any row" },
            { test: chk('await click(btn("Chemistry")); return $("#picked").textContent === "Picked: Chemistry";'), message: "Clicking a course should still pick it" },
          ],
          solution: { "App.jsx": FAST_2, "styles.css": FAST_CSS },
        },
        {
          title: "Filter only when the search changes",
          instructions: "Typing in the note still logs `filtering`: `filterCourses` runs on every render. Wrap it in `useMemo` so it runs again only when `query` changes.",
          hints: ["`const shown = useMemo(() => filterCourses(COURSES, query), [query]);`"],
          codeChecks: [{ pattern: "useMemo\\(", message: "Wrap the filtering in useMemo" }],
          domChecks: [
            { test: chk(TYPE_NOTE + ' return !after.includes("filtering");'), message: "Typing in the note shouldn't filter again" },
            { test: chk('const n = lines().length; await type($("#search"), "en"); return lines().slice(n).includes("filtering") && document.querySelectorAll("li").length === 2;'), message: "Typing in the search should still filter (en matches French and English)" },
          ],
          solution: { "App.jsx": FAST_3, "styles.css": FAST_CSS },
        },
      ],
    },
    md(
      "Six rows filter instantly, so in a real app none of this would be worth it: the Profiler would show nothing to fix. The same steps matter when there are thousands of rows, or each row is expensive to render. Measure first, then reach for the smallest fix."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "`Child` is wrapped in `memo`. The checker presses \"+1\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { memo, useState } from "react";

const Child = memo(function Child({ label }) {
  console.log("render Child");
  return <p>{label}</p>;
});

export default function App() {
  const [n, setN] = useState(0);
  console.log("render App");
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Child label="Hello" />
    </>
  );
}
`),
      },
      expression: clicksThenLog("+1"),
      options: ["render App", "render App\nrender Child", "render Child", "(nothing)"],
      explanation: "App re-renders, but Child's only prop is the same string, so memo skips it.",
      hints: ["Which component's state changed?", "Did any of Child's props change?"],
    },
    {
      kind: "choice",
      prompt: "What does wrapping a component in `memo` do?",
      options: [
        "React skips re-rendering it when its parent renders and all its props are the same as last time",
        "React never re-renders it again",
        "It caches the component's state between page loads",
        "It makes the component render on a background thread",
      ],
      answer: 0,
      explanation: "memo only skips renders caused by the parent with unchanged props. Its own state and contexts still re-render it.",
      hints: ["What does memo compare?", "Does it stop every render?"],
    },
    {
      kind: "output",
      code: js(`
const make = () => (x) => x * 2;
const a = make();
const b = make();
console.log(a === b, a(2) === b(2), [1] === [1]);
`),
      options: ["false true false", "true true false", "false true true", "true true true"],
      explanation: "Each call makes a new function: same code, different object. That's why a function written in a component is new every render.",
      hints: ["Are two functions made separately the same object?", "Do they return the same value?"],
    },
    {
      kind: "choice",
      prompt: "What is `useMemo` for?",
      options: [
        "Keeping the result of a calculation between renders until a dependency changes",
        "Memoizing a whole component",
        "Storing a value that survives page reloads",
        "Running code after the component renders",
      ],
      answer: 0,
      explanation: "useMemo(() => compute(), deps) reruns compute only when deps change. memo is for components; useEffect runs after rendering.",
      hints: ["memo is for components; what is useMemo for?", "Think of an expensive filter or sort."],
    },
    {
      kind: "choice",
      prompt: "What does the React Compiler do?",
      options: [
        "At build time, adds memoization to components automatically, so most manual memo/useMemo/useCallback becomes unnecessary",
        "Translates React into plain HTML so no JavaScript runs",
        "Checks your types like TypeScript",
        "Runs your components on the server",
      ],
      answer: 0,
      explanation: "It's a build step that memoizes for you, as long as your components follow React's rules.",
      hints: ["It's about the last few hooks you learned.", "When does it run: build time or click time?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "`Card` is wrapped in `memo`. The checker presses \"+1\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { memo, useState } from "react";

const Card = memo(function Card({ style }) {
  console.log("render Card");
  return <div style={style}>Card</div>;
});

export default function App() {
  const [n, setN] = useState(0);
  console.log("render App");
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Card style={{ color: "teal" }} />
    </>
  );
}
`),
      },
      expression: clicksThenLog("+1"),
      options: ["render App\nrender Card", "render App", "render Card", "render Card\nrender App"],
      explanation: "The style object is written inline, so it's a new object on every render: memo sees a changed prop and renders Card.",
    },
    {
      kind: "pageQuery",
      prompt: "`Item` is wrapped in `memo`. The checker presses \"+1\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { memo, useCallback, useState } from "react";

const Item = memo(function Item({ onSelect }) {
  console.log("render Item");
  return <button onClick={onSelect}>Select</button>;
});

export default function App() {
  const [n, setN] = useState(0);
  const [selected, setSelected] = useState(false);
  const select = useCallback(() => setSelected(true), []);
  console.log("render App");
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Item onSelect={select} />
      {selected && <p>Selected</p>}
    </>
  );
}
`),
      },
      expression: clicksThenLog("+1"),
      options: ["render App", "render App\nrender Item", "render Item", "(nothing)"],
      explanation: "useCallback hands Item the same function every render, so memo can skip it.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Like\" three times, then \"Sort\" once. How many times has \"sorting\" been logged in total (including the first render)?",
      files: {
        "App.jsx": jsx(`
import { useMemo, useState } from "react";

const SCORES = [70, 95, 82];

export default function App() {
  const [likes, setLikes] = useState(0);
  const [desc, setDesc] = useState(false);
  const sorted = useMemo(() => {
    console.log("sorting");
    return [...SCORES].sort((a, b) => (desc ? b - a : a - b));
  }, [desc]);
  return (
    <>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <button onClick={() => setDesc(!desc)}>Sort</button>
      <p>{sorted.join(" ")} · {likes} likes</p>
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click(btn("Like")); await click(btn("Sort")); return String(lines().filter((l) => l === "sorting").length);'),
      options: ["2", "5", "1", "4"],
      explanation: "Once on the first render, once when desc changed. The Like renders reuse the stored result.",
    },
    {
      kind: "pageMistake",
      prompt: "Typing \"Ana\" and pressing Send should show Ana, but the page shows nothing. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useCallback, useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [sent, setSent] = useState("");
  const send = useCallback(() => setSent(name), []);
  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={send}>Send</button><p>{sent}</p>
    </>
  );
}
`),
      },
      wrongLine: 5,
      fixed: "  const send = useCallback(() => setSent(name), [name]);",
      check: chk('await type($("input"), "Ana"); await click(btn("Send")); return $("p").textContent === "Ana";'),
      explanation: "With [] the callback is made once, when name was empty, and keeps that value. name must be a dependency.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so typing in the box doesn't re-render the rows.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { memo, useCallback, useState } from "react";

const Row = [___](function Row({ title, onOpen }) {
  console.log("render Row");
  return <li onClick={onOpen}>{title}</li>;
});

export default function App() {
  const [text, setText] = useState("");
  const open = [___](() => console.log("open"), []);
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ul>
        <Row title="Algebra" onOpen={open} />
        <Row title="Biology" onOpen={open} />
      </ul>
    </>
  );
}
`),
      },
      answers: [["memo"], ["useCallback"]],
      check: chk('const n = lines().length; await type($("input"), "x"); return !lines().slice(n).includes("render Row");'),
      explanation: "memo lets Row skip renders with unchanged props, and useCallback keeps onOpen the same function between renders.",
    },
    {
      kind: "multi",
      prompt: "A component is wrapped in `memo`. Which of these still make it re-render?",
      options: [
        "Its parent passes a new inline object as a prop",
        "Its own state changes",
        "A context it reads changes",
        "Its parent re-renders and passes the same string and number props",
      ],
      answer: [0, 1, 2],
      explanation: "memo only skips renders caused by the parent when every prop is Object.is-equal to last time.",
    },
    {
      kind: "choice",
      prompt: "A page feels slow when you type in its search box. What should you do first?",
      options: [
        "Record it in the React DevTools Profiler to see which components render and how long they take",
        "Wrap every component in memo",
        "Wrap every function in useCallback",
        "Rewrite the page without React",
      ],
      answer: 0,
      explanation: "Measure first: the Profiler shows what's slow and why it rendered. Then apply the smallest fix that helps.",
    },
    {
      kind: "choice",
      prompt: "Only `SearchBox` uses the `query` state, but `query` lives in `App`, so every keystroke re-renders the whole page. What's the simplest fix?",
      options: [
        "Move the query state down into SearchBox",
        "Wrap App in memo",
        "Put query in a ref",
        "Store query in a context",
      ],
      answer: 0,
      explanation: "State lives as low as it can: in SearchBox, a keystroke re-renders only SearchBox. No memoization needed.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const PAGE_CSS = css(`
.modal { position: fixed; inset: 20% 15%; background: white; border: 1px solid #94a3b8; border-radius: 8px; padding: 16px; box-shadow: 0 10px 30px #0003; }
.loading { color: #64748b; }
form { margin-top: 12px; display: flex; gap: 6px; }
`) + "\n";
const PAGE_TOP = jsx(`
import { Suspense, lazy, useActionState, useState } from "react";
import { createPortal } from "react-dom";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function ReviewsList() {
  return (
    <ul className="reviews">
      <li>Clear and fun</li>
      <li>Great exercises</li>
    </ul>
  );
}
`);
const LAZY_0 = "// Step 2: a Reviews component that loads lazily, after a pretend 300 ms download";
const LAZY_2 = "const Reviews = lazy(() => wait(300).then(() => ({ default: ReviewsList })));";
const MODAL_0 = jsx(`
function Modal({ children, onClose }) {
  // Step 1: render this into document.body with createPortal
  return (
    <div className="modal">
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  );
}
`);
const MODAL_1 = jsx(`
function Modal({ children, onClose }) {
  return createPortal(
    <div className="modal">
      {children}
      <button onClick={onClose}>Close</button>
    </div>,
    document.body
  );
}
`);
const ENROLL = jsx(`
async function enroll(previous, formData) {
  await wait(200); // a pretend request
  const name = formData.get("name");
  return name ? "Enrolled " + name + "!" : "Please enter your name";
}
`);
const pageApp = (action: string, reviews: string, form: string) =>
  jsx(`
export default function App() {
  const [open, setOpen] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
${action}
  return (
    <main>
      <h1>Python Basics</h1>
      <button onClick={() => setOpen(true)}>Course details</button>
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <p>8 lessons, 4 weeks</p>
        </Modal>
      )}
      <button onClick={() => setShowReviews(true)}>Show reviews</button>
${reviews}
${form}
    </main>
  );
}
`);
const ACTION_0 = "  // Step 3: const [message, formAction, isPending] = useActionState(enroll, \"\");";
const ACTION_3 = '  const [message, formAction, isPending] = useActionState(enroll, "");';
const REVIEWS_0 = "      {showReviews && <ReviewsList />}";
const REVIEWS_2 = jsx(`
      {showReviews && (
        <Suspense fallback={<p className="loading">Loading reviews…</p>}>
          <Reviews />
        </Suspense>
      )}
`);
const FORM_0 = "      {/* Step 3: an enrol form */}";
const FORM_3 = jsx(`
      <form action={formAction}>
        <input name="name" placeholder="Your name" />
        <button disabled={isPending}>{isPending ? "Enrolling…" : "Enroll"}</button>
      </form>
      <p className="message">{message}</p>
`);
const coursePage = (lazyLine: string, modal: string, action: string, reviews: string, form: string) =>
  [PAGE_TOP, lazyLine, modal, ENROLL, pageApp(action, reviews, form)].join("\n\n") + "\n";
const PAGE_0 = coursePage(LAZY_0, MODAL_0, ACTION_0, REVIEWS_0, FORM_0);
const PAGE_1 = coursePage(LAZY_0, MODAL_1, ACTION_0, REVIEWS_0, FORM_0);
const PAGE_2 = coursePage(LAZY_2, MODAL_1, ACTION_0, REVIEWS_2, FORM_0);
const PAGE_3 = coursePage(LAZY_2, MODAL_1, ACTION_3, REVIEWS_2, FORM_3);

const L4: LessonSource = {
  title: "4. Suspense, Transitions, Portals and Actions",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "The last group of tools is about things that take time, or don't fit neatly in the component tree: code that hasn't downloaded yet, updates that make typing feel slow, dialogs that must sit above everything else, and forms that send data and wait for an answer. React 19 has a feature for each, and Next.js (Chapters 11 and 12) is built on them.",
      "",
      "**You will learn:**",
      "- `Suspense` and `lazy`: showing a fallback while something loads",
      "- `use(promise)`: reading a promise's value inside Suspense",
      "- transitions: `useTransition` and `useDeferredValue`",
      "- portals: rendering into another part of the page",
      "- Actions: `<form action>`, `useActionState`, `useFormStatus`, `useOptimistic`",
      "",
      "## Suspense and lazy",
      "",
      "`<Suspense fallback={…}>` marks a part of the page that may not be ready yet. While anything inside it is still loading (it *suspends*), React shows the fallback instead, and swaps in the real content when it's ready. Everything outside the boundary stays on screen and usable.",
      "",
      "`lazy` makes a component that loads on first use, so its code isn't in the first download (*code splitting*). In a real project it's `lazy(() => import(\"./Reviews\"))`; here the editors fake the download with a promise:",
      "",
      "```jsx",
      "const Reviews = lazy(() => import(\"./Reviews\"));",
      "",
      "<Suspense fallback={<p>Loading reviews…</p>}>",
      "  <Reviews />",
      "</Suspense>",
      "```",
      "",
      "React 19's `use(promise)` lets a component read a promise's result. The component suspends until the promise settles, so the nearest `Suspense` shows its fallback (and a rejected promise goes to the nearest error boundary, Chapter 8). The promise must be created *outside* the render, by a parent, a library or the framework, not inside the component that reads it: a new promise on every render would never settle in time. In Next.js, a server component passes such promises down for you.",
      "",
      "Press the button and watch the fallback appear first:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { Suspense, use, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Made outside any component, as a framework or data library would
const loadTutor = (id) => wait(800).then(() => ({ id, name: id === 1 ? "Rina" : "Budi" }));

function Tutor({ promise }) {
  const tutor = use(promise);
  return <p>Tutor #{tutor.id}: {tutor.name}</p>;
}

export default function App() {
  const [promise, setPromise] = useState(() => loadTutor(1));
  return (
    <main>
      <button onClick={() => setPromise(loadTutor(2))}>Load tutor 2</button>
      <Suspense fallback={<p>Loading tutor…</p>}>
        <Tutor promise={promise} />
      </Suspense>
    </main>
  );
}
`),
      },
    },
    md(
      "## Transitions",
      "",
      "Some updates are urgent (the letter you just typed must appear now) and some aren't (the list of results filtered by that letter can follow a moment later). A **transition** marks an update as not urgent: React works on it in the background, keeps the page responsive, and abandons it if a newer update comes along.",
      "",
      "```jsx",
      "const [isPending, startTransition] = useTransition();",
      "",
      "function selectTab(tab) {",
      "  startTransition(() => setTab(tab));   // the slow tab renders in the background",
      "}",
      "```",
      "",
      "While it's pending, the old screen stays visible (instead of a Suspense fallback flashing in), and `isPending` lets you dim it or show a small spinner.",
      "",
      "`useDeferredValue(value)` does the same from the other side: it gives you a copy of a value that lags behind during busy moments. Type in the box below: the input stays smooth because the slow list renders with the deferred text, catching up when React has time."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { memo, useDeferredValue, useState } from "react";

// Deliberately slow: about 1 ms per item
const SlowList = memo(function SlowList({ text }) {
  const items = [];
  for (let i = 0; i < 250; i++) {
    const start = performance.now();
    while (performance.now() - start < 1) {}
    items.push(<li key={i}>{text} #{i + 1}</li>);
  }
  return <ul>{items}</ul>;
});

export default function App() {
  const [text, setText] = useState("");
  const deferred = useDeferredValue(text);
  return (
    <main>
      <input placeholder="Type quickly" value={text} onChange={(e) => setText(e.target.value)} />
      <p style={{ opacity: text !== deferred ? 0.5 : 1 }}>Results for “{deferred}”</p>
      <SlowList text={deferred} />
    </main>
  );
}
`),
      },
    },
    md(
      "## Portals",
      "",
      "A dialog, a tooltip or a dropdown should sit on top of everything, but if it's rendered deep inside a card with `overflow: hidden`, CSS clips it. `createPortal(children, domNode)` (from `react-dom`) renders children into a **different DOM node**, usually `document.body`, while they stay in the same place in the **React tree**: they still read the context and props of where they're written, and their events still **bubble to their React parents**, not their DOM parents.",
      "",
      "## Actions",
      "",
      "In React 19, a `<form>` can take a function as its `action`. React calls it with the form's `FormData` when the form is submitted, cancels the browser's own page reload, and treats the whole thing as a transition. `useActionState` wraps such a function and gives you its latest result and whether it's still running:",
      "",
      "```jsx",
      "async function subscribe(previousState, formData) {",
      "  const res = await fetch(\"/api/subscribe\", { method: \"POST\", body: formData });",
      "  return res.ok ? \"Subscribed!\" : \"Something went wrong\";",
      "}",
      "",
      "const [message, formAction, isPending] = useActionState(subscribe, \"\");",
      "<form action={formAction}>…</form>",
      "```",
      "",
      "Two more hooks go with Actions: `useFormStatus()` (from `react-dom`) lets a button *inside* a form know whether that form is submitting, without props; and `useOptimistic` shows the expected result immediately (a like counted, a message in the list) while the request is still on its way, rolling back automatically if it fails. In Next.js, the action can be a **Server Action** that runs on the server (Chapter 12).",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A course page",
      intro: "You'll finish a course page with three of these features: a details dialog rendered through a portal, reviews that load lazily behind a Suspense fallback, and an enrol form driven by an Action. " + WEB_TAIL,
      starterFiles: { "App.jsx": PAGE_0, "styles.css": PAGE_CSS },
      steps: [
        {
          title: "A dialog in a portal",
          instructions: "Make `Modal` return `createPortal(<div className=\"modal\">…</div>, document.body)`, so the dialog is a child of `<body>` instead of being inside `<main>`.",
          hints: ["`return createPortal(<div className=\"modal\">...</div>, document.body);`", "The JSX is the first argument, `document.body` the second: mind the comma after the closing `</div>`."],
          codeChecks: [{ pattern: "createPortal\\(", message: "Use createPortal in Modal" }],
          domChecks: [
            { test: chk('await click(btn("Course details")); const m = $(".modal"); return !!m && m.parentElement === document.body;'), message: "The dialog (.modal) should be a direct child of <body>" },
            { test: chk('await click(btn("Close")); return !$(".modal");'), message: "Close should remove the dialog" },
          ],
          solution: { "App.jsx": PAGE_1, "styles.css": PAGE_CSS },
        },
        {
          title: "Lazy reviews",
          instructions: "Make `const Reviews = lazy(() => wait(300).then(() => ({ default: ReviewsList })));`, a pretend 300 ms download. When `showReviews` is true, render `<Reviews />` inside `<Suspense fallback={<p className=\"loading\">Loading reviews…</p>}>`.",
          hints: ["lazy expects a promise of a module: an object with a `default` export.", "`{showReviews && (<Suspense fallback={...}><Reviews /></Suspense>)}`"],
          codeChecks: [{ pattern: "lazy\\(", message: "Make Reviews with lazy(...)" }],
          domChecks: [
            { test: chk('await click(btn("Show reviews")); return !!$(".loading") && !$(".reviews");'), message: "Right after Show reviews, the fallback (.loading) should show" },
            { test: chk('return await until(() => document.querySelectorAll(".reviews li").length === 2 && !$(".loading"));'), message: "Then the two reviews should replace the fallback" },
          ],
          solution: { "App.jsx": PAGE_2, "styles.css": PAGE_CSS },
        },
        {
          title: "Enrol with an Action",
          instructions: "In `App`, call `useActionState(enroll, \"\")`. Add a `<form action={formAction}>` with an `<input name=\"name\">` and a button that says `Enroll`, or `Enrolling…` and is disabled while pending. Below the form, show the message in `<p className=\"message\">`.",
          hints: ["`const [message, formAction, isPending] = useActionState(enroll, \"\");`", "`<button disabled={isPending}>{isPending ? \"Enrolling…\" : \"Enroll\"}</button>`", "enroll reads the name with `formData.get(\"name\")`, so the input needs `name=\"name\"`."],
          codeChecks: [{ pattern: "useActionState\\(\\s*enroll", message: "Call useActionState(enroll, \"\")" }],
          domChecks: [
            { test: chk('await type($("input[name=name]"), "Dewi"); await click(btn("Enroll")); return !!btn("Enrolling…") && btn("Enrolling…").disabled;'), message: "While enrolling, the button should say Enrolling… and be disabled" },
            { test: chk('return await until(() => $(".message")?.textContent === "Enrolled Dewi!");'), message: "Then the message should say Enrolled Dewi!" },
          ],
          solution: { "App.jsx": PAGE_3, "styles.css": PAGE_CSS },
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
      prompt: "Is the tooltip inside `#root`?",
      files: {
        "App.jsx": jsx(`
import { createPortal } from "react-dom";

export default function App() {
  return (
    <main>
      <p>Hover me</p>
      {createPortal(<div className="tip">A tooltip</div>, document.body)}
    </main>
  );
}
`),
      },
      expression: 'String(document.getElementById("root").contains(document.querySelector(".tip")))',
      options: ["false", "true"],
      explanation: "createPortal renders into the node you give it, here document.body, outside #root.",
      hints: ["Where does createPortal put its children?", "#root is where App is rendered."],
    },
    {
      kind: "choice",
      prompt: "What does `<Suspense fallback={<Spinner />}>` do?",
      options: [
        "Shows Spinner in place of its children while something inside is still loading",
        "Shows Spinner when a child throws an error",
        "Shows Spinner for one second on every render",
        "Delays rendering its children until the user scrolls to them",
      ],
      answer: 0,
      explanation: "Suspense handles waiting; errors are handled by error boundaries.",
      hints: ["Suspense is about waiting.", "Which tool catches errors?"],
    },
    {
      kind: "choice",
      prompt: "What does `startTransition(() => setTab(\"reports\"))` tell React?",
      options: [
        "This update isn't urgent: render it in the background and keep the page responsive meanwhile",
        "Animate the change with a CSS transition",
        "Run the update on the server",
        "Apply the update before any other pending update",
      ],
      answer: 0,
      explanation: "Transitions mark updates as non-urgent, so typing and clicking stay snappy while a slow screen renders.",
      hints: ["Urgent vs not urgent.", "Is it about animation?"],
    },
    {
      kind: "pageQuery",
      prompt: "The button is rendered through a portal into `document.body`. The checker presses it once. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
import { createPortal } from "react-dom";

export default function App() {
  const [clicks, setClicks] = useState(0);
  return (
    <div onClick={() => setClicks(clicks + 1)}>
      <p>Clicks seen by the div: {clicks}</p>
      {createPortal(<button>Inside a portal</button>, document.body)}
    </div>
  );
}
`),
      },
      expression: q('await click(btn("Inside a portal")); return $("p").textContent;'),
      options: ["Clicks seen by the div: 1", "Clicks seen by the div: 0", "Clicks seen by the div: 2", "Clicks seen by the div: "],
      explanation: "Events from a portal bubble through the React tree, so the div's onClick hears the click even though the button isn't inside the div in the DOM.",
      hints: ["Where is the button in the React tree?", "Do portal events follow the DOM or the React tree?"],
    },
    {
      kind: "choice",
      prompt: "A component made with `lazy` is rendered with no `Suspense` anywhere above it. What's wrong?",
      options: [
        "React has nowhere to show a fallback while it loads; there must be a Suspense boundary above",
        "Nothing: lazy components never suspend",
        "lazy only works inside forms",
        "It loads twice",
      ],
      answer: 0,
      explanation: "A lazy component suspends while its code loads, and React needs a Suspense boundary above it to show something meanwhile.",
      hints: ["A lazy component suspends at first.", "Who decides what shows meanwhile?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Open\" and looks straight away. What does `<main>` show at that moment?",
      files: {
        "App.jsx": jsx(`
import { Suspense, lazy, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const Chart = lazy(() => wait(300).then(() => ({ default: () => <p>Chart</p> })));

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      {open ? (
        <Suspense fallback={<p>Loading…</p>}>
          <Chart />
        </Suspense>
      ) : (
        <button onClick={() => setOpen(true)}>Open</button>
      )}
    </main>
  );
}
`),
      },
      expression: q('await click(btn("Open")); return $("main").textContent;'),
      options: ["Loading…", "Chart", "Open", "Loading…Chart"],
      explanation: "Chart's code is still 'downloading' for 300 ms, so the Suspense boundary shows its fallback first.",
    },
    {
      kind: "pageQuery",
      prompt: "What does `<main>` show once the page has loaded and settled?",
      files: {
        "App.jsx": jsx(`
import { Suspense, use } from "react";

const tutorPromise = new Promise((resolve) => setTimeout(() => resolve("Rina"), 50));

function Tutor() {
  const name = use(tutorPromise);
  return <p>{name}</p>;
}

export default function App() {
  return (
    <main>
      <Suspense fallback={<p>Loading…</p>}>
        <Tutor />
      </Suspense>
    </main>
  );
}
`),
      },
      expression: q('await until(() => $("main").textContent !== "Loading…"); return $("main").textContent;'),
      options: ["Rina", "Loading…", "[object Promise]", "undefined"],
      explanation: "Tutor suspends until the promise resolves (50 ms), then React renders it with the value.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Like\" and looks straight away, while the pretend request (300 ms) is still running. What does the button say at that moment?",
      files: {
        "App.jsx": jsx(`
import { useOptimistic, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [likes, setLikes] = useState(0);
  const [shown, addOptimistic] = useOptimistic(likes, (current, n) => current + n);
  async function like() {
    addOptimistic(1);
    await wait(300);
    setLikes((l) => l + 1);
  }
  return (
    <form action={like}>
      <button>Like ({shown})</button>
    </form>
  );
}
`),
      },
      expression: q('await click($("button")); return $("button").textContent;'),
      options: ["Like (1)", "Like (0)", "Like (2)", "Like ()"],
      explanation: "useOptimistic shows the expected result at once, while the action is still running; the real state catches up when it finishes.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Help should open a dialog on top of the page, but the page crashes. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
import { createPortal } from "react-dom";
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <main>
      <button onClick={() => setOpen(true)}>Help</button>
      {open && createPortal(<div className="dialog">Help text</div>, "body")}
    </main>
  );
}
`),
      },
      wrongLine: 8,
      fixed: '      {open && createPortal(<div className="dialog">Help text</div>, document.body)}',
      check: chk('await click(btn("Help")); return $(".dialog")?.parentElement === document.body;'),
      explanation: "createPortal needs a DOM node to render into, such as document.body, not a selector string.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so a fallback shows while the reviews load.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { Suspense, lazy } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const Reviews = lazy(() => wait(100).then(() => ({ default: () => <ul><li>Great course</li></ul> })));

export default function App() {
  return (
    <main>
      <[___] fallback={<p className="loading">Loading…</p>}>
        <Reviews />
      </[___]>
    </main>
  );
}
`),
      },
      answers: [["Suspense"], ["Suspense"]],
      check: chk('return await until(() => !!$("li"));'),
      explanation: "A Suspense boundary with a fallback goes around the lazy component.",
    },
    {
      kind: "multi",
      prompt: "Which of these are part of React 19's Actions?",
      options: ["A <form> whose action is a function", "useActionState", "useOptimistic", "useLayoutEffect"],
      answer: [0, 1, 2],
      explanation: "Form actions, useActionState, useFormStatus and useOptimistic work together for submitting data. useLayoutEffect is an effect hook.",
    },
    {
      kind: "choice",
      prompt: "A search box filters a big, slow list. Which hook lets the input stay smooth while the list renders a slightly older search text?",
      options: ["useDeferredValue", "useMemo", "useRef", "useId"],
      answer: 0,
      explanation: "useDeferredValue(text) lags behind during busy moments, so the slow list renders in the background while typing stays urgent.",
    },
    {
      kind: "choice",
      prompt: "A dialog is rendered with `createPortal` into `document.body`. Where do click events inside it bubble?",
      options: [
        "Through its React parents, as if it were rendered where it's written",
        "Only through <body> and <html>",
        "Nowhere: portals stop events",
        "To the first form on the page",
      ],
      answer: 0,
      explanation: "A portal changes where the DOM goes, not where the component sits in the React tree, so events and context follow the React tree.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "pageQuery",
    prompt: "What do the three `<p>` elements show, in order?",
    files: {
      "App.jsx": jsx(`
import { createContext, useContext } from "react";

const Lang = createContext("en");

function Word() {
  return <p>{useContext(Lang)}</p>;
}

export default function App() {
  return (
    <Lang value="id">
      <Word />
      <Lang value="fr">
        <Word />
      </Lang>
      <Word />
    </Lang>
  );
}
`),
    },
    expression: texts("p"),
    options: ["id, fr, id", "id, fr, fr", "en, fr, en", "fr, fr, fr"],
    explanation: "Each Word reads the nearest provider above it. The third is outside the inner provider again, so it gets id.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+\" twice, \"×2\" once, then \"+\" once. What does the `<p>` show then?",
    files: {
      "App.jsx": jsx(`
import { useReducer } from "react";

function reducer(n, action) {
  switch (action) {
    case "add":
      return n + 1;
    case "double":
      return n * 2;
    default:
      return n;
  }
}

export default function App() {
  const [n, dispatch] = useReducer(reducer, 1);
  return (
    <>
      <button onClick={() => dispatch("add")}>+</button>
      <button onClick={() => dispatch("double")}>×2</button>
      <p>{n}</p>
    </>
  );
}
`),
    },
    expression: q('await click(btn("+")); await click(btn("+")); await click(btn("×2")); await click(btn("+")); return $("p").textContent;'),
    options: ["7", "6", "9", "5"],
    explanation: "1 → 2 → 3, doubled to 6, then 7. An action can be anything; here it's a plain string.",
  },
  {
    kind: "choice",
    prompt: "When is `useReducer` a better fit than `useState`?",
    options: [
      "When state changes in several named ways, or several values change together",
      "Whenever the state is a number",
      "Whenever the component has more than one child",
      "Only in class components",
    ],
    answer: 0,
    explanation: "A reducer gathers the ways state changes into one pure function. For one simple value, useState is clearer.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

function useGreeting(name) {
  const [text] = useState("Hi " + name);
  useEffect(() => {
    console.log("greet", text);
  }, [text]);
  return text;
}

function Badge({ name }) {
  const text = useGreeting(name);
  console.log("render", text);
  return <p>{text}</p>;
}

export default function App() {
  return (
    <>
      <Badge name="Ana" />
      <Badge name="Budi" />
    </>
  );
}
`),
    },
    options: ["render Hi Ana\nrender Hi Budi\ngreet Hi Ana\ngreet Hi Budi", "render Hi Ana\ngreet Hi Ana\nrender Hi Budi\ngreet Hi Budi", "greet Hi Ana\ngreet Hi Budi\nrender Hi Ana\nrender Hi Budi", "render Hi Budi\nrender Hi Ana\ngreet Hi Budi\ngreet Hi Ana"],
    explanation: "A custom hook runs as part of its component: both components render first, then the effects run after the commit, in order.",
  },
  {
    kind: "pageQuery",
    prompt: "`Box` is wrapped in `memo`. The checker presses \"+1\". What does the console show for that click?",
    files: {
      "App.jsx": jsx(`
import { memo, useState } from "react";

const Box = memo(function Box({ items }) {
  console.log("render Box");
  return <p>{items.length} items</p>;
});

export default function App() {
  const [n, setN] = useState(0);
  console.log("render App");
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Box items={["a", "b"]} />
    </>
  );
}
`),
    },
    expression: clicksThenLog("+1"),
    options: ["render App\nrender Box", "render App", "render Box", "(nothing)"],
    explanation: "[\"a\", \"b\"] written inline is a new array every render, so memo sees a changed prop.",
  },
  {
    kind: "pageQuery",
    prompt: "`List` is wrapped in `memo`. The checker types \"x\" in the box. What does the console show for that?",
    files: {
      "App.jsx": jsx(`
import { memo, useCallback, useMemo, useState } from "react";

const List = memo(function List({ items, onPick }) {
  console.log("render List");
  return <ul>{items.map((i) => <li key={i} onClick={() => onPick(i)}>{i}</li>)}</ul>;
});

export default function App() {
  const [text, setText] = useState("");
  const items = useMemo(() => ["Algebra", "Biology"], []);
  const pick = useCallback((i) => console.log("picked", i), []);
  console.log("render App");
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <List items={items} onPick={pick} />
    </>
  );
}
`),
    },
    expression: q('const n = logs.length; await type($("input"), "x"); return lines().slice(n).join("\\n");'),
    options: ["render App", "render App\nrender List", "render List", "(nothing)"],
    explanation: "items and pick keep their identity between renders, so memo skips List.",
  },
  {
    kind: "choice",
    prompt: "Why must hooks be called in the same order on every render?",
    options: [
      "React matches each hook call to its stored state by its position in the call order",
      "Hooks are sorted alphabetically before they run",
      "The browser runs hooks in a fixed order",
      "Otherwise the component can't receive props",
    ],
    answer: 0,
    explanation: "React keeps a list of hook slots per component. Calling one conditionally shifts all the later ones.",
  },
  {
    kind: "pageQuery",
    prompt: "Where does the `.toast` element end up: what is its parent's tag name?",
    files: {
      "App.jsx": jsx(`
import { createPortal } from "react-dom";

export default function App() {
  return (
    <main>
      <section>
        {createPortal(<div className="toast">Saved</div>, document.body)}
      </section>
    </main>
  );
}
`),
    },
    expression: '$(".toast").parentElement.tagName',
    options: ["BODY", "SECTION", "MAIN", "DIV"],
    explanation: "createPortal renders into the node it's given, here document.body.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Show\" and looks straight away. What does `<main>` show at that moment?",
    files: {
      "App.jsx": jsx(`
import { Suspense, lazy, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const Map = lazy(() => wait(300).then(() => ({ default: () => <p>Map</p> })));

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <main>
      <h2>Campus</h2>
      <button onClick={() => setShow(true)}>Show</button>
      {show && (
        <Suspense fallback={<p>Loading map…</p>}>
          <Map />
        </Suspense>
      )}
    </main>
  );
}
`),
    },
    expression: q('await click(btn("Show")); return [...document.querySelectorAll("main > *")].map((e) => e.textContent).join(" | ");'),
    options: ["Campus | Show | Loading map…", "Loading map…", "Campus | Show | Map", "Campus | Show"],
    explanation: "Only the inside of the Suspense boundary is replaced by its fallback; the heading and button outside stay.",
  },
  {
    kind: "choice",
    prompt: "What does `useTransition` give you?",
    options: [
      "isPending and startTransition, to run an update as non-urgent and know while it's in progress",
      "A CSS animation between two states",
      "A way to run code after every render",
      "The previous value of a state variable",
    ],
    answer: 0,
    explanation: "const [isPending, startTransition] = useTransition(); updates inside startTransition don't block typing and clicking.",
  },
  {
    kind: "multi",
    prompt: "Which of these keep a value the same between renders (until its dependencies change)?",
    options: ["useMemo", "useCallback", "useRef", "a const declared inside the component"],
    answer: [0, 1, 2],
    explanation: "useMemo and useCallback keep a value until a dependency changes; a ref keeps the same object for the component's whole life. A plain const is made fresh each render.",
  },
  {
    kind: "pageMistake",
    prompt: "The page should show 0, but it crashes as soon as it loads. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useReducer } from "react";
function reducer(state, action) {
  switch (action.type) {
    case "add": return { count: state.count + 1 };
  }
}
export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined);
  return <><button onClick={() => dispatch({ type: "add" })}>+</button><p>{state.count}</p></>;
}
`),
    },
    wrongLine: 8,
    fixed: "  const [state, dispatch] = useReducer(reducer, { count: 0 });",
    check: chk('await click(btn("+")); return $("p")?.textContent === "1";'),
    explanation: "useReducer's second argument is the initial state; with undefined, state.count throws on the first render.",
  },
  {
    kind: "pageMistake",
    prompt: "Changing the level should change the list, but it stays on the first level. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useMemo, useState } from "react";
const ALL = [{ t: "Add", level: 1 }, { t: "Sets", level: 2 }];
export default function App() {
  const [level, setLevel] = useState(1);
  const shown = useMemo(() => ALL.filter((x) => x.level === level), []);
  return (
    <>
      <button onClick={() => setLevel(2)}>Level 2</button>
      <p>{shown.map((x) => x.t).join()}</p>
    </>
  );
}
`),
    },
    wrongLine: 5,
    fixed: "  const shown = useMemo(() => ALL.filter((x) => x.level === level), [level]);",
    check: chk('await click(btn("Level 2")); return $("p").textContent === "Sets";'),
    explanation: "The calculation uses level, so level must be a dependency; with [] the first result is kept forever.",
  },
  {
    kind: "pageMistake",
    prompt: "Typing a name should change the tab's title, but the page crashes as soon as a letter is typed. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  if (name) useEffect(() => { document.title = name; }, [name]);
  return <><input onChange={(e) => setName(e.target.value)} /><p>Hello {name}</p></>;
}
`),
    },
    wrongLine: 4,
    fixed: "  useEffect(() => { if (name) document.title = name; }, [name]);",
    check: chk('await type($("input"), "Ana"); return $("p")?.textContent === "Hello Ana" && document.title === "Ana";'),
    explanation: "The hook is only called once name isn't empty, so the second render has one more hook than the first. Call it every time and put the condition inside the effect.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the buttons change the count through the reducer.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useReducer } from "react";

function reducer(count, action) {
  return action.type === "up" ? count + 1 : count - 1;
}

export default function App() {
  const [count, dispatch] = [___](reducer, 0);
  return (
    <>
      <button onClick={() => [___]({ type: "up" })}>Up</button>
      <p>{count}</p>
    </>
  );
}
`),
    },
    answers: [["useReducer"], ["dispatch"]],
    check: chk('await click(btn("Up")); await click(btn("Up")); return $("p").textContent === "2";'),
    explanation: "useReducer(reducer, initial) returns the state and dispatch; dispatch(action) runs the reducer.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gap so the form's result shows after it's submitted.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useActionState } from "react";

async function save(previous, formData) {
  return "Saved " + formData.get("title");
}

export default function App() {
  const [message, formAction] = [___](save, "");
  return (
    <form action={formAction}>
      <input name="title" defaultValue="Notes" />
      <button>Save</button>
      <p>{message}</p>
    </form>
  );
}
`),
    },
    answers: [["useActionState"]],
    check: chk('await click(btn("Save")); return await until(() => $("p").textContent === "Saved Notes");'),
    explanation: "useActionState wraps an action and gives back its latest result and a function to pass to <form action>.",
  },
  {
    kind: "write",
    prompt: "Write the reducer `todos(state, action)` for a to-do list (an array of `{ id, text, done }`). `added` appends `{ id: action.id, text: action.text, done: false }`; `toggled` flips `done` on the item with `action.id`; `deleted` removes it. Any other action returns `state` itself. Never change `state`.",
    starter: "function todos(state, action) {\n  \n}\n",
    solution: js(`
function todos(state, action) {
  switch (action.type) {
    case "added":
      return [...state, { id: action.id, text: action.text, done: false }];
    case "toggled":
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "deleted":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}
`),
    tests: [
      { call: 'let s = todos([], { type: "added", id: 1, text: "Read" }); s = todos(s, { type: "added", id: 2, text: "Write" }); s = todos(s, { type: "toggled", id: 1 }); console.log(JSON.stringify(s));' },
      { call: 'const s0 = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: true }]; const s1 = todos(s0, { type: "deleted", id: 1 }); console.log(JSON.stringify(s1), s0.length, todos(s1, { type: "nope" }) === s1);' },
      { call: 'const s0 = [{ id: 1, text: "a", done: false }]; todos(s0, { type: "toggled", id: 1 }); console.log(s0[0].done);', hidden: true },
    ],
    explanation: "Each case returns a new array (map, filter, spread), copying only the item that changes; the default returns the same state so React can skip the render.",
  },
  {
    kind: "write",
    prompt: "`memo` compares props with a shallow comparison. Write `shallowEqual(a, b)`: `true` if both objects have the same keys and every key's values are equal by `Object.is`.",
    starter: "function shallowEqual(a, b) {\n  \n}\n",
    solution: js(`
function shallowEqual(a, b) {
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.hasOwn(b, k) && Object.is(a[k], b[k]));
}
`),
    tests: [
      { call: 'const f = () => 1; console.log(shallowEqual({ x: 1, f }, { x: 1, f }), shallowEqual({ x: 1 }, { x: 2 }), shallowEqual({ s: [1] }, { s: [1] }));' },
      { call: "console.log(shallowEqual({ a: 1 }, { a: 1, b: 2 }), shallowEqual({}, {}), shallowEqual({ n: NaN }, { n: NaN }));" },
      { call: "console.log(shallowEqual({ a: undefined }, { b: undefined }));", hidden: true },
    ],
    explanation: "Same key count, every key present in both, values compared with Object.is. That's why a new array or function as a prop counts as a change.",
  },
  {
    kind: "output",
    code: js(`
function reducer(state, action) {
  if (action.type === "rename") {
    state.name = action.name;
    return state;
  }
  return state;
}
const before = { name: "Ana" };
const after = reducer(before, { type: "rename", name: "Budi" });
console.log(after === before, before.name);
`),
    options: ["true Budi", "false Ana", "true Ana", "false Budi"],
    explanation: "The reducer changed the old object and returned it. React compares with Object.is, sees the same object and skips the render: the bug from lesson 1.",
  },
  {
    kind: "choice",
    prompt: "A project turns on the React Compiler. What happens to the code you write?",
    options: [
      "You mostly stop writing memo, useMemo and useCallback; the compiler memoizes components that follow React's rules",
      "You must rewrite components as classes",
      "Hooks are no longer allowed",
      "Context stops working",
    ],
    answer: 0,
    explanation: "The compiler adds memoization at build time. Your components still have to be pure and follow the rules of hooks.",
  },
  {
    kind: "choice",
    prompt: "Which tool tells you which components rendered during an interaction, how long each took, and why?",
    options: ["The Profiler tab of React DevTools", "The browser's Network tab", "console.time in every component", "The Elements tab"],
    answer: 0,
    explanation: "Record in the Profiler, then read each commit: what rendered, how long, and which props or state changed.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"Ana\", presses \"Join\" and waits for the pretend request to finish. What does the `<p>` show then?",
    files: {
      "App.jsx": jsx(`
import { useActionState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function join(count, formData) {
  await wait(100);
  return formData.get("name") ? count + 1 : count;
}

export default function App() {
  const [count, formAction, isPending] = useActionState(join, 10);
  return (
    <form action={formAction}>
      <input name="name" />
      <button>Join</button>
      <p>{isPending ? "…" : count + " joined"}</p>
    </form>
  );
}
`),
    },
    expression: q('await type($("input"), "Ana"); await click(btn("Join")); await until(() => $("p").textContent !== "…"); return $("p").textContent;'),
    options: ["11 joined", "10 joined", "1 joined", "…"],
    explanation: "The action receives the previous result (10) and the form data; it returns 11, which becomes the new state.",
  },
  {
    kind: "choice",
    prompt: "What is `useOptimistic` for?",
    options: [
      "Showing the expected result straight away while an action is still running, then falling back to the real state",
      "Retrying a failed request automatically",
      "Skipping renders that wouldn't change the page",
      "Loading code before it's needed",
    ],
    answer: 0,
    explanation: "A like, a sent message, a ticked box appear at once; when the action ends, the real state takes over (and the optimistic value disappears if it failed).",
  },
  {
    kind: "pageQuery",
    prompt: "The theme and the user are in two separate contexts. The checker presses \"Rename\". What does the console show for that click?",
    files: {
      "App.jsx": jsx(`
import { createContext, memo, useContext, useState } from "react";

const Theme = createContext("light");
const User = createContext("Ana");

const ThemeLabel = memo(function ThemeLabel() {
  console.log("render ThemeLabel");
  return <p>{useContext(Theme)}</p>;
});

const UserLabel = memo(function UserLabel() {
  console.log("render UserLabel");
  return <p>{useContext(User)}</p>;
});

export default function App() {
  const [user, setUser] = useState("Ana");
  return (
    <Theme value="dark">
      <User value={user}>
        <button onClick={() => setUser("Budi")}>Rename</button>
        <ThemeLabel />
        <UserLabel />
      </User>
    </Theme>
  );
}
`),
    },
    expression: clicksThenLog("Rename"),
    options: ["render UserLabel", "render ThemeLabel\nrender UserLabel", "render ThemeLabel", "(nothing)"],
    explanation: "Only the User context changed, so only its reader re-renders; memo keeps ThemeLabel from re-rendering with App.",
  },
  {
    kind: "choice",
    prompt: "What must the function passed to `lazy` return?",
    options: [
      "A promise of a module whose default export is the component, such as import(\"./Chart\")",
      "The component itself",
      "A string with the file's path",
      "A Suspense element",
    ],
    answer: 0,
    explanation: "lazy(() => import(\"./Chart\")) uses the module's default export. For a named export, map it: .then((m) => ({ default: m.Chart })).",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+2\" once. What does the `<p>` show then?",
    files: {
      "App.jsx": jsx(`
import { useReducer, useState } from "react";

export default function App() {
  const [a, setA] = useState(0);
  const [b, dispatch] = useReducer((n) => n + 1, 0);
  function bump() {
    setA(a + 1);
    setA(a + 1);
    dispatch();
    dispatch();
  }
  return (
    <>
      <button onClick={bump}>+2</button>
      <p>a={a} b={b}</p>
    </>
  );
}
`),
    },
    expression: q('await click(btn("+2")); return $("p").textContent;'),
    options: ["a=1 b=2", "a=2 b=2", "a=1 b=1", "a=2 b=1"],
    explanation: "setA(a + 1) twice sets the same value (a is 0 in this render). Each dispatch queues an action, and the reducer runs them in turn on the latest state.",
  },
  {
    kind: "pageQuery",
    prompt: "`Card` is wrapped in `memo`. The checker presses \"+1\". What does the console show for that click?",
    files: {
      "App.jsx": jsx(`
import { memo, useState } from "react";

const Card = memo(function Card({ children }) {
  console.log("render Card");
  return <div className="card">{children}</div>;
});

export default function App() {
  const [n, setN] = useState(0);
  console.log("render App");
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <Card>
        <p>Same text</p>
      </Card>
    </>
  );
}
`),
    },
    expression: clicksThenLog("+1"),
    options: ["render App\nrender Card", "render App", "render Card", "(nothing)"],
    explanation: "children is a prop too: <p>Same text</p> creates a new element object on every render of App, so memo sees a change.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"+1\" twice. How many times has \"computing\" been logged in total (including the first render)?",
    files: {
      "App.jsx": jsx(`
import { useMemo, useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  const options = { sort: "asc" };
  const result = useMemo(() => {
    console.log("computing");
    return options.sort.toUpperCase();
  }, [options]);
  return (
    <>
      <button onClick={() => setN(n + 1)}>+1</button>
      <p>{result} {n}</p>
    </>
  );
}
`),
    },
    expression: q('await click(btn("+1")); await click(btn("+1")); return String(lines().filter((l) => l === "computing").length);'),
    options: ["3", "1", "2", "0"],
    explanation: "options is a new object every render, so the dependency always changes and useMemo recomputes every time: the memo does nothing.",
  },
  {
    kind: "pageQuery",
    prompt: "`Row` is wrapped in `memo` with a custom comparison. The checker presses \"Rename\". What does the `<li>` show then?",
    files: {
      "App.jsx": jsx(`
import { memo, useState } from "react";

const Row = memo(
  function Row({ id, title }) {
    return <li>#{id} {title}</li>;
  },
  (prev, next) => prev.id === next.id
);

export default function App() {
  const [title, setTitle] = useState("Algebra");
  return (
    <>
      <button onClick={() => setTitle("Geometry")}>Rename</button>
      <ul>
        <Row id={1} title={title} />
      </ul>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Rename")); return $("li").textContent;'),
    options: ["#1 Algebra", "#1 Geometry", "#1 ", "#Geometry"],
    explanation: "The second argument to memo says when props count as equal. Comparing only id tells React the rename doesn't matter, so the row shows a stale title: a custom comparison must check every prop the component uses.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Tutor 1\" and then straight away \"Tutor 2\", and waits half a second. Tutor 1's request is the slower one. What does the `<p>` show then?",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fetchTutor = (id) => wait(id === 1 ? 300 : 20).then(() => "Tutor " + id + " loaded");

function useTutor(id) {
  const [text, setText] = useState("Pick a tutor");
  useEffect(() => {
    if (!id) return;
    let ignore = false;
    fetchTutor(id).then((t) => {
      if (!ignore) setText(t);
    });
    return () => {
      ignore = true;
    };
  }, [id]);
  return text;
}

export default function App() {
  const [id, setId] = useState(null);
  const text = useTutor(id);
  return (
    <>
      <button onClick={() => setId(1)}>Tutor 1</button>
      <button onClick={() => setId(2)}>Tutor 2</button>
      <p>{text}</p>
    </>
  );
}
`),
    },
    expression: q('await click(btn("Tutor 1")); await click(btn("Tutor 2")); await wait(500); await until(() => $("p").textContent !== "Pick a tutor"); return $("p").textContent;'),
    options: ["Tutor 2 loaded", "Tutor 1 loaded", "Pick a tutor", "Tutor 1 loadedTutor 2 loaded"],
    explanation: "When id changes, the cleanup sets ignore for the first request, so its late answer is dropped. The custom hook carries that protection for every component that uses it.",
  },
  {
    kind: "pageQuery",
    prompt: "The dialog is rendered through a portal into `document.body`. What does it show?",
    files: {
      "App.jsx": jsx(`
import { createContext, useContext } from "react";
import { createPortal } from "react-dom";

const Lang = createContext("en");

function Dialog() {
  return createPortal(<div className="dialog">{useContext(Lang)}</div>, document.body);
}

export default function App() {
  return (
    <Lang value="id">
      <main>
        <Dialog />
      </main>
    </Lang>
  );
}
`),
    },
    expression: '$(".dialog").textContent',
    options: ["id", "en", "", "undefined"],
    explanation: "A portal moves the DOM, not the component: Dialog is still inside the Lang provider in the React tree.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Save\" and looks straight away, while the pretend request (300 ms) is running. What does the button say at that moment?",
    files: {
      "App.jsx": jsx(`
import { useFormStatus } from "react-dom";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}

export default function App() {
  async function save() {
    await wait(300);
  }
  return (
    <form action={save}>
      <SubmitButton />
    </form>
  );
}
`),
    },
    expression: q('await click(btn("Save")); return $("button").textContent;'),
    options: ["Saving…", "Save", "Saved", ""],
    explanation: "useFormStatus reads the status of the form the component is inside, so the button knows the form is submitting without any props.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"abc\" in the counter's box, presses \"Toggle theme\", then reads the box. What does the box hold then?",
    files: {
      "App.jsx": jsx(`
import { Suspense, lazy, useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);
  const Notes = lazy(() => Promise.resolve({ default: () => <input id="notes" /> }));
  return (
    <main className={dark ? "dark" : ""}>
      <button onClick={() => setDark(!dark)}>Toggle theme</button>
      <Suspense fallback={<p>Loading…</p>}>
        <Notes />
      </Suspense>
    </main>
  );
}
`),
    },
    expression: q('await until(() => !!$("#notes")); $("#notes").value = "abc"; await click(btn("Toggle theme")); await until(() => !!$("#notes")); return JSON.stringify($("#notes").value);'),
    options: ['""', '"abc"', "null", '"abcabc"'],
    explanation: "lazy is called inside the component, so every render makes a new component type: React unmounts the old input and mounts a new, empty one. Call lazy once, at the top level of a module.",
  },
  {
    kind: "choice",
    prompt: "One context holds `{ user, theme, setTheme }`. Changing the theme re-renders every component that shows the user. What's the usual fix?",
    options: [
      "Split it into separate contexts, such as UserContext and ThemeContext, so each change wakes only its own readers",
      "Wrap the provider in memo",
      "Read the context with useRef instead of useContext",
      "Put the context inside a useEffect",
    ],
    answer: 0,
    explanation: "Every reader of a context re-renders when its value changes. Values that change separately belong in separate contexts.",
  },
  {
    kind: "choice",
    prompt: "A reducer and context hold the app's cart. Many buttons only dispatch and never show the cart. How can they avoid re-rendering whenever the cart changes?",
    options: [
      "Provide dispatch in a second context of its own; it never changes, so its readers don't re-render",
      "Call useReducer again inside each button",
      "Pass the cart as a prop instead",
      "Make dispatch a global variable that changes on each action",
    ],
    answer: 0,
    explanation: "dispatch keeps its identity for the component's life. A DispatchContext holding only dispatch never changes value, so the buttons don't re-render with the cart.",
  },
  {
    kind: "choice",
    prompt: "Why must the promise passed to `use(promise)` not be created inside the component that reads it?",
    options: [
      "Each render would create a new, pending promise, so the component would suspend again and again",
      "use only accepts promises from fetch",
      "Promises can't be created in functions",
      "It would make the component a server component",
    ],
    answer: 0,
    explanation: "When the promise settles React renders again; a fresh promise made in that render is pending again. Create it outside (a parent, a cache, the framework) and pass it in.",
  },
  {
    kind: "choice",
    prompt: "Which is the same as `useCallback(fn, deps)`?",
    options: ["useMemo(() => fn, deps)", "useMemo(fn, deps)", "useRef(fn)", "useEffect(fn, deps)"],
    answer: 0,
    explanation: "useCallback keeps the function itself; useMemo(fn, deps) would call fn and keep its result.",
  },
  {
    kind: "choice",
    prompt: "A dashboard's tab switch renders a heavy chart and freezes the buttons for half a second. Which change lets the old tab stay interactive while the new one renders?",
    options: [
      "Wrap the setTab call in startTransition",
      "Wrap the setTab call in setTimeout(…, 0)",
      "Move the chart into a portal",
      "Read the tab with useContext",
    ],
    answer: 0,
    explanation: "A transition renders the new tab in the background, interruptibly, and keeps showing the old one (with isPending for a hint) until it's ready.",
  },
  {
    kind: "choice",
    prompt: "A tab's content suspends while it loads. Switching tabs with a plain setTab replaces the page with the Suspense fallback; switching inside startTransition doesn't. What does the user see instead?",
    options: [
      "The old tab stays on screen (isPending is true) until the new one is ready",
      "A blank page",
      "Both tabs at once",
      "An error boundary",
    ],
    answer: 0,
    explanation: "In a transition React won't hide content that's already shown behind a fallback; it keeps the old screen and swaps when the new one is ready.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { createContext, memo, useContext, useEffect, useState } from "react";

const Count = createContext(0);

const Shell = memo(function Shell() {
  console.log("render Shell");
  return <Display />;
});

function Display() {
  const n = useContext(Count);
  console.log("render Display", n);
  return <p>{n}</p>;
}

export default function App() {
  const [n, setN] = useState(0);
  useEffect(() => setN(1), []);
  return (
    <Count value={n}>
      <Shell />
    </Count>
  );
}
`),
    },
    options: ["render Shell\nrender Display 0\nrender Display 1", "render Shell\nrender Display 0\nrender Shell\nrender Display 1", "render Shell\nrender Display 1", "render Display 0\nrender Shell\nrender Display 1"],
    explanation: "After the effect sets n to 1, memo skips Shell (no props changed), but Display reads the context and re-renders on its own.",
  },
  {
    kind: "multi",
    prompt: "Which of these are true about portals?",
    options: [
      "The children are placed in a different DOM node, usually document.body",
      "The children still read contexts from where the portal is written",
      "Events from inside bubble through the React parents",
      "The children are rendered in a separate browser window",
    ],
    answer: [0, 1, 2],
    explanation: "A portal only changes where the DOM goes; the React tree, context and event bubbling stay where the portal is written.",
  },
  {
    kind: "output",
    code: js(`
function combine(reducers) {
  return (state, action) => {
    const next = {};
    for (const key in reducers) next[key] = reducers[key](state[key], action);
    return next;
  };
}
const count = (n, a) => (a.type === "inc" ? n + 1 : n);
const log = (l, a) => [...l, a.type];
const root = combine({ count, log });
let s = { count: 0, log: [] };
s = root(s, { type: "inc" });
s = root(s, { type: "noop" });
console.log(s.count, s.log.join(","));
`),
    options: ["1 inc,noop", "2 inc,noop", "1 inc", "0 inc,noop"],
    explanation: "Each action goes to every slice: count only reacts to inc, log records every action.",
  },
  {
    kind: "pageMistake",
    prompt: "The header should show Ana, but it shows Guest. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { createContext, useContext } from "react";
const UserContext = createContext("Guest");
function Header() {
  return <h1>{useContext(UserContext)}</h1>;
}
export default function App() {
  return (
    <>
      <Header /><UserContext value="Ana"><main>Welcome</main></UserContext>
    </>
  );
}
`),
    },
    wrongLine: 9,
    fixed: '      <UserContext value="Ana"><Header /><main>Welcome</main></UserContext>',
    check: chk('return $("h1")?.textContent === "Ana";'),
    explanation: "Header is outside the provider, so it reads the default. A component must be inside the provider to see its value.",
  },
  {
    kind: "pageMistake",
    prompt: "The help panel should appear after a moment, but the page crashes instead. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { Suspense, lazy } from "react";
function HelpPanel() {
  return <p className="help">Ask your tutor</p>;
}
const Help = lazy(() => Promise.resolve(HelpPanel));
export default function App() {
  return <Suspense fallback={<p>Loading…</p>}><Help /></Suspense>;
}
`),
    },
    wrongLine: 5,
    fixed: "const Help = lazy(() => Promise.resolve({ default: HelpPanel }));",
    check: chk('return await until(() => !!$(".help"));'),
    explanation: "lazy expects a module object and renders its default export; resolving with the component itself gives React nothing to render.",
  },
  {
    kind: "pageMistake",
    prompt: "Typing in the box shouldn't re-render the `memo` row, but it does. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { memo, useCallback, useState } from "react";
const Row = memo(function Row({ onOpen }) { console.log("render Row"); return <li onClick={onOpen}>Open</li>; });
export default function App() {
  const [text, setText] = useState("");
  const open = useCallback(() => console.log("open"), []);
  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <ul><Row onOpen={() => open()} /></ul>
    </>
  );
}
`),
    },
    wrongLine: 9,
    fixed: "      <ul><Row onOpen={open} /></ul>",
    check: chk('const n = lines().length; await type($("input"), "x"); return !lines().slice(n).includes("render Row");'),
    explanation: "useCallback keeps open stable, but wrapping it in a new arrow function in the JSX creates a new prop every render. Pass open itself.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the menu is rendered straight into `<body>`.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { [___] } from "react-dom";

export default function App() {
  return (
    <main>
      {createPortal(<nav className="menu">Home · Courses</nav>, document.[___])}
    </main>
  );
}
`),
    },
    answers: [["createPortal"], ["body"]],
    check: 'return $(".menu")?.parentElement === document.body;',
    explanation: "createPortal comes from react-dom and takes the element and the DOM node to render it into.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the like count shows straight away while the request is still running.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { [___], useState } from "react";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const [likes, setLikes] = useState(5);
  const [shown, addLike] = [___](likes, (current, n) => current + n);
  async function like() {
    addLike(1);
    await wait(300);
    setLikes((l) => l + 1);
  }
  return (
    <form action={like}>
      <button>♥ {shown}</button>
    </form>
  );
}
`),
    },
    answers: [["useOptimistic"], ["useOptimistic"]],
    check: chk('await click($("button")); return $("button").textContent === "♥ 6";'),
    explanation: "useOptimistic(state, update) gives the value to show and a function that applies an optimistic update during the action.",
  },
  {
    kind: "write",
    prompt: "Write `memoOne(fn)`, which returns a function that behaves like `fn` but remembers only its last call: if called again with the same arguments (same number, each equal by `Object.is`), it returns the last result without calling `fn`. This is how `useMemo` treats its dependencies.",
    starter: "function memoOne(fn) {\n  \n}\n",
    solution: js(`
function memoOne(fn) {
  let lastArgs = null;
  let lastResult;
  return (...args) => {
    if (lastArgs && lastArgs.length === args.length && args.every((a, i) => Object.is(a, lastArgs[i]))) {
      return lastResult;
    }
    lastArgs = args;
    lastResult = fn(...args);
    return lastResult;
  };
}
`),
    tests: [
      { call: "let calls = 0; const sq = memoOne((x) => { calls++; return x * x; }); console.log(sq(3), sq(3), sq(4), sq(3), calls);" },
      { call: "let calls = 0; const add = memoOne((a, b) => { calls++; return a + b; }); add(1, 2); add(1, 2); add(1); console.log(calls);" },
      { call: "let calls = 0; const f = memoOne((o) => { calls++; return o; }); f({}); f({}); f(NaN); f(NaN); console.log(calls);", hidden: true },
    ],
    explanation: "Keep the last arguments and result; compare position by position with Object.is. A new object each call never matches, which is why inline objects defeat memoization.",
  },
  {
    kind: "write",
    prompt: "Write `combineReducers(reducers)`: given an object of reducers, return one reducer for an object state where each key is handled by the reducer of the same name. If no slice changed (each returned its old value), return the old state itself.",
    starter: "function combineReducers(reducers) {\n  \n}\n",
    solution: js(`
function combineReducers(reducers) {
  return (state, action) => {
    let changed = false;
    const next = {};
    for (const key of Object.keys(reducers)) {
      next[key] = reducers[key](state[key], action);
      if (!Object.is(next[key], state[key])) changed = true;
    }
    return changed ? next : state;
  };
}
`),
    tests: [
      { call: 'const root = combineReducers({ n: (n, a) => (a.type === "inc" ? n + 1 : n), last: (l, a) => a.type }); console.log(JSON.stringify(root({ n: 0, last: "" }, { type: "inc" })));' },
      { call: 'const root = combineReducers({ n: (n, a) => (a.type === "inc" ? n + 1 : n) }); const s = { n: 2 }; console.log(root(s, { type: "other" }) === s, root(s, { type: "inc" }).n);' },
      { call: 'const root = combineReducers({ a: (x) => x, b: (x, act) => (act.type === "b" ? [...x, 1] : x) }); const s = { a: [1], b: [] }; const t = root(s, { type: "b" }); console.log(t === s, t.a === s.a, t.b.length);', hidden: true },
    ],
    explanation: "Every action goes to every slice. Returning the same state when nothing changed lets React (and memo) skip work.",
  },
  {
    kind: "write",
    prompt: "Write `undoable(reducer)`, which wraps a reducer to add undo. The new state is `{ past, present }` (`past` is an array of earlier presents). An action `{ type: \"undo\" }` goes back one step (does nothing if `past` is empty); any other action runs `reducer(present, action)` and, if the result differs (`Object.is`), pushes the old present onto `past`.",
    starter: "function undoable(reducer) {\n  \n}\n",
    solution: js(`
function undoable(reducer) {
  return (state, action) => {
    const { past, present } = state;
    if (action.type === "undo") {
      if (past.length === 0) return state;
      return { past: past.slice(0, -1), present: past[past.length - 1] };
    }
    const next = reducer(present, action);
    if (Object.is(next, present)) return state;
    return { past: [...past, present], present: next };
  };
}
`),
    tests: [
      { call: 'const r = undoable((n, a) => (a.type === "add" ? n + a.by : n)); let s = { past: [], present: 0 }; s = r(s, { type: "add", by: 5 }); s = r(s, { type: "add", by: 2 }); s = r(s, { type: "undo" }); console.log(s.present, JSON.stringify(s.past));' },
      { call: 'const r = undoable((n, a) => (a.type === "add" ? n + 1 : n)); const s = { past: [], present: 0 }; console.log(r(s, { type: "undo" }) === s, r(s, { type: "other" }) === s);' },
      { call: 'const r = undoable((n) => n + 1); let s = { past: [], present: 0 }; for (let i = 0; i < 3; i++) s = r(s, { type: "x" }); s = r(s, { type: "undo" }); s = r(s, { type: "undo" }); console.log(s.present, s.past.length);', hidden: true },
    ],
    explanation: "A reducer that wraps a reducer: it keeps the history around the inner state without the inner reducer knowing. Returning the same state for no-ops keeps renders cheap.",
  },
];

export const FULLSTACK_CH9: JsChapter = {
  chapterTitle: "Chapter 9: Advanced React",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
