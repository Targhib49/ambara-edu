/**
 * Front End Development with React and Next.js — Chapter 7: React
 * Fundamentals (Dec 2026). Four lessons, each with a Warm-up and a Check,
 * then the Unit Test and the Challenge Test. Built by
 * scripts/setup-fullstack-chapter.ts 7.
 *
 * Every React page here is App.jsx (+ styles.css): the page checker and the
 * site run it in the preview's React mode (React 19, production build, no
 * StrictMode). Keys are what Chrome renders; plain-JS questions come from Node.
 *
 * Checks pause between interactions with message-channel ticks (SETTLE), not
 * timers: Chrome slows timers in an off-screen preview, and React commits a
 * click's update in a microtask, so a few ticks are enough.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const jsx = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your component is rendered, the checker clicks and types the way a user would, and looks at the page. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

/**
 * Check helpers, put in front of every check that interacts: `settle()` lets
 * React finish an update; `click(el)` and `type(el, text)` act like a user
 * (type sets the value the way the browser does, so React's onChange runs).
 */
const SETTLE =
  "const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); " +
  "const settle = async () => { for (let i = 0; i < 5; i++) await tick(); }; " +
  "const click = async (el) => { el.click(); await settle(); }; " +
  'const type = async (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, v); el.dispatchEvent(new Event("input", { bubbles: true })); await settle(); };';
/** A check body with the helpers in front. */
const chk = (body: string) => SETTLE + " " + body;
/** A pageQuery expression that may interact: the body ends with `return …`. */
const q = (body: string) => `await (async () => { ${SETTLE} ${body} })()`;
/** The text of every element matching a selector, joined by ", ". */
const texts = (sel: string) => `[...document.querySelectorAll(${JSON.stringify(sel)})].map((e) => e.textContent).join(", ")`;

// ───────────────────────────────────────────────────────────── Lesson 1

const CARD_CSS = css(`
.card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; max-width: 320px; }
.card h2 { margin: 0 0 4px; }
.badge { background: #dbeafe; color: #1d4ed8; border-radius: 999px; padding: 2px 8px; font-size: 12px; }
`) + "\n";
const CARD_DATA = jsx(`
const course = { title: "React Fundamentals", lessons: 4, isNew: true };
`);
const CARD_0 = CARD_DATA + "\n\n" + jsx(`
export default function App() {
  // Step 1: show the title in an <h2> and "4 lessons" in a <p>
  return <div className="card"></div>;
}
`) + "\n";
const CARD_1 = CARD_DATA + "\n\n" + jsx(`
export default function App() {
  return (
    <div className="card">
      <h2>{course.title}</h2>
      <p>{course.lessons} lessons</p>
    </div>
  );
}
`) + "\n";
const CARD_2 = CARD_DATA + "\n\n" + jsx(`
export default function App() {
  return (
    <div className="card">
      <h2>{course.title}</h2>
      {course.isNew && <span className="badge">New</span>}
      <p>{course.lessons} lessons</p>
    </div>
  );
}
`) + "\n";
const CARD_3 = CARD_DATA + "\n\n" + jsx(`
function Badge() {
  return <span className="badge">New</span>;
}

export default function App() {
  return (
    <div className="card">
      <h2>{course.title}</h2>
      {course.isNew && <Badge />}
      <p>{course.lessons} lessons</p>
    </div>
  );
}
`) + "\n";

const L1: LessonSource = {
  title: "1. JSX and Components",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "In Chapter 5 you built a to-do list by hand: every time the data changed, your code found the right elements and changed them. That works for a small page and becomes a tangle in a big one. **React** turns it around: you describe what the page should look like *for the current data*, and React works out which DOM changes to make. This lesson covers the two building blocks: **components** and **JSX**.",
      "",
      "**You will learn:**",
      "- what a component is, and how `App.jsx` becomes a page",
      "- JSX: HTML-like syntax inside JavaScript, and its rules",
      "- putting values in JSX with `{ }`",
      "- showing things only sometimes (conditional rendering)",
      "- splitting a page into components",
      "",
      "## A component is a function",
      "",
      "A React **component** is a function whose name starts with a capital letter and that returns what to show. The editors in this chapter run `App.jsx`: its `export default` function is the page.",
      "",
      "```jsx",
      "export default function App() {",
      "  return <h1>Hello, React</h1>;",
      "}",
      "```",
      "",
      "That `<h1>` inside JavaScript is **JSX**. It isn't HTML and it isn't a string: a compiler turns it into function calls, roughly `jsx(\"h1\", { children: \"Hello, React\" })`, which build objects describing the elements. React then makes the real DOM from those objects.",
      "",
      "A component can use other components as if they were tags. Change the text below and watch the preview:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
function Header() {
  return (
    <header>
      <h1>AmbaraEdu</h1>
      <p>Learn to build for the web</p>
    </header>
  );
}

function Footer() {
  return <footer>© 2026 AmbaraEdu</footer>;
}

export default function App() {
  return (
    <main>
      <Header />
      <p>Welcome back! You have 2 lessons to finish.</p>
      <Footer />
    </main>
  );
}
`),
        "styles.css": css(`
header { border-bottom: 1px solid #e2e8f0; margin-bottom: 12px; }
footer { color: #64748b; font-size: 12px; margin-top: 12px; }
`) + "\n",
      },
    },
    md(
      "Capital letters matter: `<Header />` means \"your component\", `<header>` means \"the HTML element\". A component called `header` would be treated as an HTML tag and never run.",
      "",
      "## The rules of JSX",
      "",
      "1. **Return one element.** Two siblings need a parent: a `<div>`, or an empty **fragment** `<>...</>`, which adds nothing to the page.",
      "2. **Close every tag**, including empty ones: `<img />`, `<br />`, `<input />`.",
      "3. **camelCase attributes**: `className` instead of `class`, `htmlFor` instead of `for`, `onClick`, `tabIndex`.",
      "4. **`{ }` puts JavaScript in**: any *expression* (a value, a calculation, a function call), but not statements like `if` or `for`.",
      "5. **`style` takes an object**: `style={{ color: \"red\", fontSize: 14 }}` (outer braces: JavaScript; inner: the object).",
      "",
      "## Values in JSX"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
const student = { first: "Dewi", last: "Lestari", score: 87 };

function grade(score) {
  return score >= 85 ? "A" : score >= 70 ? "B" : "C";
}

export default function App() {
  const name = student.first + " " + student.last;
  return (
    <>
      <h2>{name}</h2>
      <p>Score: {student.score} / 100</p>
      <p>Grade: {grade(student.score)}</p>
      <p style={{ color: student.score >= 70 ? "green" : "red" }}>
        {student.score >= 70 ? "Passed" : "Not yet"}
      </p>
      <label htmlFor="note">Note</label> <input id="note" placeholder="Write a note" />
    </>
  );
}
`),
      },
    },
    md(
      "Inside `{ }` you can call functions and use the ternary `? :`. Text from `{ }` is always inserted as **text**, never as HTML, so a value containing `<b>` shows the characters: React protects you from the XSS problem in Chapter 5 by default.",
      "",
      "## Showing something only sometimes",
      "",
      "Because `if` can't go inside JSX, there are three patterns:",
      "",
      "```jsx",
      "{isAdmin && <button>Delete</button>}        // shown only when isAdmin is true",
      "{isOnline ? <span>Online</span> : <span>Away</span>}  // one or the other",
      "",
      "if (!user) return <p>Please sign in</p>;    // an early return, before the main JSX",
      "```",
      "",
      "Watch out with `&&` and numbers: `{count && <p>{count} new</p>}` shows a **0** on the page when `count` is 0, because `0 && ...` is `0`, and React renders numbers. Write `{count > 0 && ...}`. (`false`, `null` and `undefined` render nothing.)",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A course card",
      intro: "You'll build a small course card from data, with a badge that only appears for new courses. " + WEB_TAIL,
      starterFiles: { "App.jsx": CARD_0, "styles.css": CARD_CSS },
      steps: [
        {
          title: "Title and lessons",
          instructions: "Inside the card, show `course.title` in an `<h2>`, then a `<p>` with the number of lessons followed by ` lessons` (`4 lessons`). The return now has several lines, so wrap it in brackets: `return ( ... );`.",
          hints: ["`<h2>{course.title}</h2>`", "`<p>{course.lessons} lessons</p>`"],
          domChecks: [
            { test: 'return $(".card h2").textContent === "React Fundamentals";', message: "The card's <h2> should say React Fundamentals" },
            { test: 'return $(".card p").textContent === "4 lessons";', message: "The card's <p> should say 4 lessons" },
          ],
          solution: { "App.jsx": CARD_1, "styles.css": CARD_CSS },
        },
        {
          title: "A New badge",
          instructions: "Between the title and the lessons, show `<span className=\"badge\">New</span>`, but only when `course.isNew` is true.",
          hints: ["Use `&&`: `{course.isNew && ...}`"],
          domChecks: [{ test: 'const b = $(".card .badge"); return !!b && b.textContent === "New";', message: "A new course should show a badge (class badge) that says New" }],
          codeChecks: [{ pattern: "course\\.isNew\\s*(&&|\\?)", message: "Show the badge only when course.isNew is true (use && or ? :)" }],
          solution: { "App.jsx": CARD_2, "styles.css": CARD_CSS },
        },
        {
          title: "A Badge component",
          instructions: "Move the badge into its own component: a function `Badge` that returns the `<span>`. Use it in the card as `<Badge />`.",
          hints: ["`function Badge() { return <span className=\"badge\">New</span>; }`", "In the card: `{course.isNew && <Badge />}`"],
          codeChecks: [
            { pattern: "function\\s+Badge\\s*\\(|const\\s+Badge\\s*=", message: "Write a component called Badge" },
            { pattern: "<Badge\\s*/>", message: "Use it in the card as <Badge />" },
          ],
          domChecks: [{ test: 'const b = $(".card .badge"); return !!b && b.textContent === "New";', message: "The badge should still show New" }],
          solution: { "App.jsx": CARD_3, "styles.css": CARD_CSS },
        },
      ],
    },
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "What does the `<h1>` show?",
      files: {
        "App.jsx": jsx(`
const user = { name: "Rina", unread: 3 };

export default function App() {
  return <h1>Hi {user.name}, {user.unread + 1} new</h1>;
}
`),
      },
      expression: 'document.querySelector("h1").textContent',
      options: ["Hi Rina, 4 new", "Hi Rina, 31 new", "Hi {user.name}, {user.unread + 1} new", "Hi user.name, 4 new"],
      explanation: "{ } evaluates JavaScript: user.name is Rina and 3 + 1 is 4.",
      hints: ["What happens to code inside { } in JSX?", "unread is a number."],
    },
    {
      kind: "choice",
      prompt: "Which attribute gives a JSX element a CSS class?",
      options: ["className", "class", "cssClass", "styleClass"],
      answer: 0,
      explanation: "JSX uses the DOM property names: className (class is a reserved word in JavaScript).",
      hints: ["JSX attributes are camelCase DOM names.", "In Chapter 5 you set el.____ = \"...\"."],
    },
    {
      kind: "pageQuery",
      prompt: "How many `<li>` elements does this page show?",
      files: {
        "App.jsx": jsx(`
function Item() {
  return <li>Lesson</li>;
}

export default function App() {
  return (
    <ul>
      <Item />
      <Item />
      <item />
    </ul>
  );
}
`),
      },
      expression: 'document.querySelectorAll("li").length',
      options: ["2", "3", "0", "1"],
      explanation: "<Item /> is the component (twice). Lower-case <item /> is treated as an unknown HTML tag, so it renders an empty <item> element, not an li.",
      hints: ["Does the case of the first letter matter?", "<item> isn't the component."],
    },
    {
      kind: "choice",
      prompt: "A component should return a heading and a paragraph side by side, with no extra wrapper element in the page. What do you return?",
      options: ["<><h1>Title</h1><p>Text</p></>", "<h1>Title</h1><p>Text</p>", "[<h1>Title</h1>, <p>Text</p>] with no keys", "<div hidden><h1>Title</h1><p>Text</p></div>"],
      answer: 0,
      explanation: "A fragment <>…</> groups them without adding an element. Two siblings on their own are a syntax error.",
      hints: ["JSX must return one thing.", "Which wrapper adds nothing to the page?"],
    },
    {
      kind: "pageQuery",
      prompt: "What does the page show?",
      files: {
        "App.jsx": jsx(`
const messages = [];

export default function App() {
  return <p>Inbox {messages.length && "(new)"}</p>;
}
`),
      },
      expression: 'document.querySelector("p").textContent',
      options: ["Inbox 0", "Inbox ", "Inbox (new)", "Inbox false"],
      explanation: "messages.length is 0, and 0 && … is 0, which React renders. Write messages.length > 0 && … instead.",
      hints: ["What is 0 && \"anything\" in JavaScript?", "React renders numbers, but not false."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "What does the `<p>` show?",
      files: {
        "App.jsx": jsx(`
const comment = "<b>Great</b> lesson";

export default function App() {
  return <p>{comment}</p>;
}
`),
      },
      expression: 'document.querySelector("p").textContent + " | b elements: " + document.querySelectorAll("b").length',
      options: ["<b>Great</b> lesson | b elements: 0", "Great lesson | b elements: 1", "Great lesson | b elements: 0", "{comment} | b elements: 0"],
      explanation: "React inserts { } values as text, never as HTML, so the tags show as characters and no <b> element is made.",
    },
    {
      kind: "pageMistake",
      prompt: "This component should show a heading and a welcome line, but the page doesn't build. One line is wrong. Which one?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
export default function App() {
  const name = "Budi";
  return <h1>Hi {name}</h1><p>Welcome back</p>;
}
`),
      },
      wrongLine: 3,
      fixed: "  return <><h1>Hi {name}</h1><p>Welcome back</p></>;",
      check: 'return $("h1")?.textContent === "Hi Budi" && $("p")?.textContent === "Welcome back";',
      explanation: "A component returns one element; wrap the two siblings in a fragment.",
    },
    {
      kind: "pageQuery",
      prompt: "What does the page show?",
      files: {
        "App.jsx": jsx(`
const user = null;

export default function App() {
  if (!user) return <p>Please sign in</p>;
  return <p>Hello {user.name}</p>;
}
`),
      },
      expression: 'document.querySelector("p").textContent',
      options: ["Please sign in", "Hello ", "Hello null", "(an error)"],
      explanation: "The early return runs first, so user.name is never read.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the label is tied to the input and the text is green.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
export default function App() {
  return (
    <>
      <label [___]="email">Email</label>
      <input id="email" />
      <p style={{ [___]: "green" }}>Looks good</p>
    </>
  );
}
`),
      },
      answers: [["htmlFor"], ["color"]],
      check: 'return $("label").htmlFor === "email" && getComputedStyle($("p")).color === "rgb(0, 128, 0)";',
      explanation: "for is htmlFor in JSX; style takes an object with CSS property names in camelCase (color has none to change).",
    },
    {
      kind: "multi",
      prompt: "Which of these can go inside `{ }` in JSX?",
      options: ["price * 2", "isOpen ? \"Open\" : \"Closed\"", "formatDate(today)", "if (isOpen) { \"Open\" }"],
      answer: [0, 1, 2],
      explanation: "{ } takes expressions (anything that produces a value). if is a statement.",
    },
    {
      kind: "pageQuery",
      prompt: "How many elements are directly inside `<main>`?",
      files: {
        "App.jsx": jsx(`
function Stats() {
  return (
    <>
      <p>Lessons: 8</p>
      <p>Quizzes: 4</p>
    </>
  );
}

export default function App() {
  return (
    <main>
      <h1>Progress</h1>
      <Stats />
    </main>
  );
}
`),
      },
      expression: 'document.querySelector("main").children.length',
      options: ["3", "2", "4", "1"],
      explanation: "A fragment leaves no element behind: main holds the h1 and the two p elements.",
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
function Line({ n }) {
  console.log("line", n);
  return <p>{n}</p>;
}

export default function App() {
  console.log("app");
  return (
    <div>
      <Line n={1} />
      <Line n={2} />
    </div>
  );
}
`),
      },
      options: ["app\nline 1\nline 2", "line 1\nline 2\napp", "app", "line 1\napp\nline 2"],
      explanation: "React calls App first; its JSX names Line twice, and React then calls each Line in order.",
    },
    {
      kind: "choice",
      prompt: "What does JSX turn into before the browser runs it?",
      options: ["Function calls that create objects describing elements", "An HTML string that is put into innerHTML", "A separate .html file", "CSS"],
      answer: 0,
      explanation: "A compiler (here sucrase, in a real project usually SWC or Babel) turns each tag into a call like jsx(\"h1\", props).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const COURSES_CSS = css(`
.grid { display: flex; gap: 12px; flex-wrap: wrap; }
.course { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; width: 160px; }
.course h3 { margin: 0 0 4px; }
.level { color: #64748b; font-size: 12px; }
.panel { border-left: 4px solid #2563eb; padding: 4px 12px; margin-top: 12px; }
`) + "\n";
const COURSES_0 = jsx(`
// Step 1: write a CourseCard component that takes title and lessons props

export default function App() {
  return (
    <div className="grid">
      {/* Step 1: three CourseCards here */}
    </div>
  );
}
`) + "\n";
const COURSES_1 = jsx(`
function CourseCard({ title, lessons }) {
  return (
    <div className="course">
      <h3>{title}</h3>
      <p>{lessons} lessons</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="grid">
      <CourseCard title="HTML" lessons={4} />
      <CourseCard title="CSS" lessons={4} />
      <CourseCard title="React" lessons={6} />
    </div>
  );
}
`) + "\n";
const COURSES_2 = jsx(`
function CourseCard({ title, lessons, level = "Beginner" }) {
  return (
    <div className="course">
      <h3>{title}</h3>
      <p>{lessons} lessons</p>
      <p className="level">{level}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="grid">
      <CourseCard title="HTML" lessons={4} />
      <CourseCard title="CSS" lessons={4} />
      <CourseCard title="React" lessons={6} level="Intermediate" />
    </div>
  );
}
`) + "\n";
const COURSES_3 = jsx(`
function CourseCard({ title, lessons, level = "Beginner" }) {
  return (
    <div className="course">
      <h3>{title}</h3>
      <p>{lessons} lessons</p>
      <p className="level">{level}</p>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Panel title="Your courses">
      <div className="grid">
        <CourseCard title="HTML" lessons={4} />
        <CourseCard title="CSS" lessons={4} />
        <CourseCard title="React" lessons={6} level="Intermediate" />
      </div>
    </Panel>
  );
}
`) + "\n";

const L2: LessonSource = {
  title: "2. Props",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A component that always shows the same thing isn't much use. **Props** (short for properties) are how a parent passes data into a component, the way attributes configure an HTML element. One `CourseCard` component can then show any course.",
      "",
      "**You will learn:**",
      "- passing props, and reading them with destructuring",
      "- strings, numbers, objects and functions as props",
      "- default values",
      "- `children`: whatever is between the opening and closing tag",
      "- why a component must never change its props",
      "",
      "## Passing and reading props",
      "",
      "Props are written like attributes. Strings go in quotes; anything else (numbers, booleans, objects, arrays, functions) goes in `{ }`. The component receives them all in **one object**, usually unpacked straight away with destructuring:",
      "",
      "```jsx",
      "<Avatar name=\"Dewi\" size={48} online={true} />",
      "",
      "function Avatar({ name, size, online }) { ... }   // the same as (props) => props.name …",
      "```"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
function Avatar({ name, size, online }) {
  const initials = name.split(" ").map((part) => part[0]).join("");
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, outline: online ? "3px solid #22c55e" : "none" }}
    >
      {initials}
    </span>
  );
}

export default function App() {
  return (
    <div className="row">
      <Avatar name="Dewi Lestari" size={48} online={true} />
      <Avatar name="Budi Santoso" size={36} online={false} />
      <Avatar name="Rina" size={24} online />
    </div>
  );
}
`),
        "styles.css": css(`
.row { display: flex; gap: 12px; align-items: center; }
.avatar { display: inline-grid; place-items: center; border-radius: 50%; background: #dbeafe; color: #1e3a8a; font-size: 12px; }
`) + "\n",
      },
    },
    md(
      "A prop written with no value (`online`) is `true`. A number in `style` such as `width: 48` means pixels.",
      "",
      "## Default values",
      "",
      "A prop the parent leaves out is `undefined`. Give it a default in the destructuring: `function Button({ label, kind = \"primary\" })`.",
      "",
      "## children",
      "",
      "Whatever you put **between** a component's tags arrives as the special prop `children`. That's how you build wrappers (cards, panels, layouts, dialogs) that don't need to know what they contain:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
function Alert({ kind = "info", children }) {
  return <div className={"alert " + kind}>{children}</div>;
}

export default function App() {
  return (
    <>
      <Alert>Your next session is on Monday at 10:00.</Alert>
      <Alert kind="warning">
        <strong>Payment due.</strong> Please pay by Friday.
      </Alert>
    </>
  );
}
`),
        "styles.css": css(`
.alert { padding: 8px 12px; border-radius: 6px; margin-bottom: 8px; }
.info { background: #dbeafe; }
.warning { background: #fef3c7; }
`) + "\n",
      },
    },
    md(
      "## Props are read-only",
      "",
      "A component must treat its props as **read-only**: never assign to them or change an object or array it was given. React components are meant to be **pure**: the same props give the same output, and rendering changes nothing outside. Changing a prop object would also change the parent's data behind React's back, and the page would get out of step with it. When a value needs to change, that's **state**, next lesson.",
      "",
      "Data flows **down**: parent to child, through props. To let a child tell the parent something (a click, a choice), the parent passes a **function** as a prop and the child calls it, which is also next lesson.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "Course cards",
      intro: "You'll write one card component and use it for three courses, then wrap them in a panel. " + WEB_TAIL,
      starterFiles: { "App.jsx": COURSES_0, "styles.css": COURSES_CSS },
      steps: [
        {
          title: "One component, three cards",
          instructions: "Write `CourseCard({ title, lessons })` returning a `<div className=\"course\">` with the title in an `<h3>` and `<p>{lessons} lessons</p>`. Use it three times inside the grid: HTML with 4 lessons, CSS with 4, React with 6 (pass the numbers in `{ }`).",
          hints: ["`function CourseCard({ title, lessons }) { return ( ... ); }`", "`<CourseCard title=\"HTML\" lessons={4} />`"],
          codeChecks: [{ pattern: "function\\s+CourseCard\\s*\\(|const\\s+CourseCard\\s*=", message: "Write a component called CourseCard" }],
          domChecks: [
            { test: `return ${texts(".grid .course h3")} === "HTML, CSS, React";`, message: "The grid should show three cards titled HTML, CSS and React (each a div with class course)" },
            { test: `return ${texts(".grid .course p")} === "4 lessons, 4 lessons, 6 lessons";`, message: "Under the titles: 4 lessons, 4 lessons and 6 lessons" },
          ],
          solution: { "App.jsx": COURSES_1, "styles.css": COURSES_CSS },
        },
        {
          title: "A level with a default",
          instructions: "Add a `level` prop, shown in a `<p className=\"level\">` under the lessons. It defaults to `\"Beginner\"`; give only the React card `level=\"Intermediate\"`.",
          hints: ["`function CourseCard({ title, lessons, level = \"Beginner\" })`"],
          domChecks: [{ test: `return ${texts(".course .level")} === "Beginner, Beginner, Intermediate";`, message: "The levels should read Beginner, Beginner, Intermediate" }],
          codeChecks: [{ pattern: "level\\s*=\\s*[\"']Beginner[\"']", message: "Give level the default \"Beginner\" in CourseCard's props" }],
          solution: { "App.jsx": COURSES_2, "styles.css": COURSES_CSS },
        },
        {
          title: "A panel with children",
          instructions: "Write `Panel({ title, children })` that returns `<section className=\"panel\">` with the title in an `<h2>` and then `children`. In `App`, wrap the grid in `<Panel title=\"Your courses\"> ... </Panel>`.",
          hints: ["`{children}` goes where the content should appear.", "The grid div goes between `<Panel ...>` and `</Panel>`."],
          domChecks: [
            { test: 'return $("section.panel > h2").textContent === "Your courses";', message: "A section with class panel should start with an h2 saying Your courses" },
            { test: 'return $$("section.panel .grid .course").length === 3;', message: "The three cards should be inside the panel" },
          ],
          solution: { "App.jsx": COURSES_3, "styles.css": COURSES_CSS },
        },
      ],
    },
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "What does the page show?",
      files: {
        "App.jsx": jsx(`
function Price({ amount, currency }) {
  return <p>{currency} {amount * 2}</p>;
}

export default function App() {
  return <Price amount="50" currency="IDR" />;
}
`),
      },
      expression: 'document.querySelector("p").textContent',
      options: ["IDR 100", "IDR 5050", "IDR NaN", "IDR 50"],
      explanation: "amount arrives as the string \"50\", but * converts strings to numbers, so 50 * 2 = 100. (Pass numbers as {50} anyway.)",
      hints: ["amount is a string here.", "What does * do with \"50\"?"],
    },
    {
      kind: "choice",
      prompt: "How do you pass the number 3 as the prop `count`?",
      options: ["count={3}", "count=\"3\" (it's the same)", "count=3", "{count: 3}"],
      answer: 0,
      explanation: "Anything that isn't a plain string goes in { }. count=\"3\" passes the text \"3\".",
      hints: ["Quotes make a string.", "Which brackets put JavaScript into JSX?"],
    },
    {
      kind: "pageQuery",
      prompt: "What does the page show?",
      files: {
        "App.jsx": jsx(`
function Greeting({ name = "friend" }) {
  return <p>Hello, {name}!</p>;
}

export default function App() {
  return (
    <>
      <Greeting name="Sari" />
      <Greeting />
    </>
  );
}
`),
      },
      expression: '[...document.querySelectorAll("p")].map((p) => p.textContent).join(" / ")',
      options: ["Hello, Sari! / Hello, friend!", "Hello, Sari! / Hello, !", "Hello, Sari! / Hello, undefined!", "Hello, friend! / Hello, friend!"],
      explanation: "The second Greeting gets no name, so the default \"friend\" is used.",
      hints: ["Which Greeting has no name?", "Look at the destructuring."],
    },
    {
      kind: "choice",
      prompt: "`<Card>Hello <b>there</b></Card>`: how does Card get \"Hello there\" with the bold part?",
      options: ["From the children prop", "From props.text", "From props.innerHTML", "It can't: Card must take a prop such as text=\"…\""],
      answer: 0,
      explanation: "Everything between the tags arrives as children.",
      hints: ["The content sits between the tags.", "It's a special prop name."],
    },
    {
      kind: "choice",
      prompt: "Which way does data flow between React components through props?",
      options: ["From parent to child", "From child to parent", "Both ways, automatically", "Between siblings directly"],
      answer: 0,
      explanation: "Props go down. A child talks back by calling a function the parent passed it.",
      hints: ["Who writes <Child prop=… />?", "The parent decides the child's props."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "What does the list show?",
      files: {
        "App.jsx": jsx(`
function Tag({ label, active }) {
  return <li>{label}{active ? " ✓" : ""}</li>;
}

export default function App() {
  return (
    <ul>
      <Tag label="HTML" active />
      <Tag label="CSS" active={false} />
      <Tag label="JS" active="no" />
    </ul>
  );
}
`),
      },
      expression: '[...document.querySelectorAll("li")].map((li) => li.textContent).join(", ")',
      options: ["HTML ✓, CSS, JS ✓", "HTML ✓, CSS, JS", "HTML, CSS, JS", "HTML ✓, CSS ✓, JS ✓"],
      explanation: "A prop with no value is true. \"no\" is a non-empty string, which is truthy, so JS gets a tick too.",
    },
    {
      kind: "pageMistake",
      prompt: "Each card should show its own title, but the page crashes instead. One line is wrong. Which one?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
function Card(title) {
  return <h3>{title}</h3>;
}

export default function App() {
  return (
    <>
      <Card title="Math" />
      <Card title="Python" />
    </>
  );
}
`),
      },
      wrongLine: 1,
      fixed: "function Card({ title }) {",
      check: 'return [...document.querySelectorAll("h3")].map((h) => h.textContent).join(",") === "Math,Python";',
      explanation: "The component gets one props object. As written, the parameter called title is the whole props object, and React can't render an object as a child, so it throws. Destructure it: ({ title }).",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so Box shows whatever is put between its tags, with a default heading.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
function Box({ heading = "Note", [___] }) {
  return (
    <div className="box">
      <h4>{heading}</h4>
      {[___]}
    </div>
  );
}

export default function App() {
  return <Box><p>Bring a calculator.</p></Box>;
}
`),
      },
      answers: [["children"], ["children"]],
      check: 'return $(".box h4").textContent === "Note" && $(".box p").textContent === "Bring a calculator.";',
      explanation: "The content between the tags arrives as children, and you render it with {children}.",
    },
    {
      kind: "multi",
      prompt: "Which are fine things to pass as props?",
      options: ["A number: size={48}", "An object: user={{ name: \"Ana\" }}", "A function: onSave={handleSave}", "JSX: icon={<Star />}"],
      answer: [0, 1, 2, 3],
      explanation: "Props can be any JavaScript value, JSX included.",
    },
    {
      kind: "choice",
      prompt: "Inside a component, `props.user.name = props.user.name.trim();` tidies a name before showing it. What's wrong with it?",
      options: ["It changes the parent's object: props must be treated as read-only", "Nothing, it's a normal way to clean data", "trim() doesn't work on props", "It only works in class components"],
      answer: 0,
      explanation: "Compute a new value instead: const name = props.user.name.trim(); and show that.",
    },
    {
      kind: "pageQuery",
      prompt: "What does the page show?",
      files: {
        "App.jsx": jsx(`
function Stars({ count, max = 5 }) {
  return <p>{"★".repeat(count) + "☆".repeat(max - count)}</p>;
}

export default function App() {
  return <Stars count={3} />;
}
`),
      },
      expression: 'document.querySelector("p").textContent',
      options: ["★★★☆☆", "★★★", "☆☆☆☆☆", "★★★★★"],
      explanation: "max defaults to 5: three filled stars, then 5 - 3 empty ones.",
    },
    {
      kind: "pageConsole",
      files: {
        "App.jsx": jsx(`
function Show(props) {
  console.log(Object.keys(props).join(","));
  return null;
}

export default function App() {
  return (
    <Show id={7} label="x">
      text
    </Show>
  );
}
`),
      },
      options: ["id,label,children", "id,label", "children", "id,label,text"],
      explanation: "Every attribute is a prop, and the content between the tags is the children prop. (A component may return null to show nothing.)",
    },
    {
      kind: "pageQuery",
      prompt: "What is the `<button>`'s class?",
      files: {
        "App.jsx": jsx(`
function Button({ kind = "primary", children }) {
  return <button className={"btn btn-" + kind}>{children}</button>;
}

export default function App() {
  return <Button kind={undefined}>Save</Button>;
}
`),
      },
      expression: 'document.querySelector("button").className',
      options: ["btn btn-primary", "btn btn-undefined", "btn btn-", "btn"],
      explanation: "A default is used when the prop is undefined, whether it was left out or passed as undefined. (null would not use the default.)",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const SEATS_CSS = css(`
.stepper { display: inline-flex; gap: 8px; align-items: center; }
.stepper button { width: 32px; height: 32px; }
#seats { min-width: 2ch; text-align: center; font-size: 20px; }
`) + "\n";
const SEATS_0 = jsx(`
import { useState } from "react";

export default function App() {
  // Step 1: keep the number of seats in state, starting at 1
  return (
    <div>
      <h2>Book a group session</h2>
      <div className="stepper">
        <button id="minus">−</button>
        <span id="seats">1</span>
        <button id="plus">+</button>
      </div>
    </div>
  );
}
`) + "\n";
const SEATS_1 = jsx(`
import { useState } from "react";

export default function App() {
  const [seats, setSeats] = useState(1);
  return (
    <div>
      <h2>Book a group session</h2>
      <div className="stepper">
        <button id="minus" onClick={() => setSeats(seats - 1)}>−</button>
        <span id="seats">{seats}</span>
        <button id="plus" onClick={() => setSeats(seats + 1)}>+</button>
      </div>
    </div>
  );
}
`) + "\n";
const SEATS_2 = jsx(`
import { useState } from "react";

export default function App() {
  const [seats, setSeats] = useState(1);
  return (
    <div>
      <h2>Book a group session</h2>
      <div className="stepper">
        <button id="minus" disabled={seats === 1} onClick={() => setSeats(seats - 1)}>−</button>
        <span id="seats">{seats}</span>
        <button id="plus" disabled={seats === 5} onClick={() => setSeats(seats + 1)}>+</button>
      </div>
    </div>
  );
}
`) + "\n";
const SEATS_3 = jsx(`
import { useState } from "react";

function Stepper({ value, onChange }) {
  return (
    <div className="stepper">
      <button id="minus" disabled={value === 1} onClick={() => onChange(value - 1)}>−</button>
      <span id="seats">{value}</span>
      <button id="plus" disabled={value === 5} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

export default function App() {
  const [seats, setSeats] = useState(1);
  return (
    <div>
      <h2>Book a group session</h2>
      <Stepper value={seats} onChange={setSeats} />
      <p id="total">Total: IDR {seats * 50000}</p>
    </div>
  );
}
`) + "\n";

const L3: LessonSource = {
  title: "3. State and Events",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Props come from the parent and don't change inside a component. But pages are full of things that change: a counter, an open menu, what's typed in a box. That's **state**: data a component remembers between renders. When it changes, React renders the component again and updates the page for you. No more finding elements by hand.",
      "",
      "**You will learn:**",
      "- handling events in JSX: `onClick`, `onChange`…",
      "- `useState`: reading and setting state",
      "- what a re-render is, and why state is a snapshot",
      "- updating objects in state without changing them",
      "- lifting state up so two components can share it",
      "",
      "## Events in JSX",
      "",
      "Attach a handler with a camelCase prop: `onClick`, `onChange`, `onSubmit`, `onKeyDown`. Pass the **function**, don't call it: `onClick={save}` or `onClick={() => save(id)}`, never `onClick={save()}`, which would run during rendering. The handler gets an event object like in Chapter 5 (`e.target`, `e.preventDefault()`).",
      "",
      "## useState",
      "",
      "A normal variable doesn't help: it's created fresh every time the function runs, and changing it doesn't tell React to render again. `useState` gives you a value that React keeps, and a function to change it:",
      "",
      "```jsx",
      "import { useState } from \"react\";",
      "",
      "const [count, setCount] = useState(0);  // 0 is the starting value",
      "```"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);
  const [open, setOpen] = useState(false);
  console.log("render, likes =", likes);

  return (
    <div>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"} details</button>
      {open && <p>This lesson has 4 parts and takes about 40 minutes.</p>}
    </div>
  );
}
`),
      },
    },
    md(
      "Click the buttons and watch the console under the preview: every `set…` call makes React run `App` again (a **re-render**). This time `useState` hands back the new value, React compares the new JSX with the old, and changes only what's different in the DOM.",
      "",
      "Hooks (functions starting with `use`) have two rules: call them only **at the top level of a component** (not inside `if`, loops or handlers), and only **in components** (or other hooks). React tells hooks apart by the order they're called in.",
      "",
      "## State is a snapshot",
      "",
      "Inside one render, `likes` is a fixed number. Calling `setLikes` doesn't change it on the spot; it asks for a new render with a new value. So three `setLikes(likes + 1)` in one click all compute `0 + 1`. When the new value depends on the old one, pass an **updater function**: React calls it with the latest value, in order."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [score, setScore] = useState(0);

  function addThreeWrong() {
    setScore(score + 1);
    setScore(score + 1);
    setScore(score + 1);
    console.log("right after the calls, score is still", score);
  }

  function addThree() {
    setScore((s) => s + 1);
    setScore((s) => s + 1);
    setScore((s) => s + 1);
  }

  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={addThreeWrong}>+3 (snapshot)</button>
      <button onClick={addThree}>+3 (updater)</button>
      <button onClick={() => setScore(0)}>Reset</button>
    </div>
  );
}
`),
      },
    },
    md(
      "## Objects and arrays: replace, don't change",
      "",
      "React decides whether to re-render by checking if the new state **is a different value** (`Object.is`). If you change an object in place and set the same object again, React sees nothing new and the page doesn't update. Always make a **new** object with the change, using spread:",
      "",
      "```jsx",
      "const [user, setUser] = useState({ name: \"Dewi\", likes: 0 });",
      "",
      "user.likes++; setUser(user);                     // ✗ same object: no update",
      "setUser({ ...user, likes: user.likes + 1 });     // ✓ a new object",
      "```",
      "",
      "The spread copies every property, then the ones after it override. Arrays are the same: next lesson shows adding, removing and changing items.",
      "",
      "## Lifting state up",
      "",
      "State belongs to one component. When two components need the same value, move the state up to their **closest common parent**, and pass it down: the value as a prop, and a function to change it as another prop. The child calls the function; the parent's state changes; both children re-render with the new value. This \"props down, events up\" pattern is how React apps share data.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A seat picker",
      intro: "You'll build the seat picker from a booking page: a counter with limits, then a separate component that shares its value with a price. " + WEB_TAIL,
      starterFiles: { "App.jsx": SEATS_0, "styles.css": SEATS_CSS },
      steps: [
        {
          title: "Count the seats",
          instructions: "Add `const [seats, setSeats] = useState(1);`, show `seats` in `#seats`, and make **+** add one and **−** take one away (`onClick`).",
          hints: ["`<span id=\"seats\">{seats}</span>`", "`<button id=\"plus\" onClick={() => setSeats(seats + 1)}>+</button>`"],
          domChecks: [
            { test: chk('await click($("#plus")); await click($("#plus")); return $("#seats").textContent === "3";'), message: "Clicking + twice should show 3" },
            { test: chk('await click($("#minus")); return $("#seats").textContent === "2";'), message: "Then clicking − should show 2" },
          ],
          solution: { "App.jsx": SEATS_1, "styles.css": SEATS_CSS },
        },
        {
          title: "Between 1 and 5",
          instructions: "A booking needs 1 to 5 seats. Disable **−** when `seats` is 1 and **+** when it's 5, with the `disabled` prop.",
          hints: ["`disabled={seats === 1}` on the minus button.", "`disabled={seats === 5}` on the plus button."],
          domChecks: [
            { test: chk('if (!$("#minus").disabled) return false; await click($("#minus")); return $("#seats").textContent === "1";'), message: "At 1 seat, − should be disabled" },
            { test: chk('for (let i = 0; i < 6; i++) await click($("#plus")); return $("#seats").textContent === "5" && $("#plus").disabled && !$("#minus").disabled;'), message: "+ should stop at 5 (disabled there), and − should work again" },
          ],
          solution: { "App.jsx": SEATS_2, "styles.css": SEATS_CSS },
        },
        {
          title: "Lift the state up",
          instructions: "Move the buttons and the number into a component `Stepper({ value, onChange })` that has **no state of its own**: it shows `value` and calls `onChange(value + 1)` / `onChange(value - 1)`. Keep `seats` in `App`, render `<Stepper value={seats} onChange={setSeats} />`, and under it a `<p id=\"total\">` with `Total: IDR ` and `seats * 50000`.",
          hints: ["Copy the stepper's JSX into Stepper and replace seats with value, and setSeats(...) with onChange(...).", "`<p id=\"total\">Total: IDR {seats * 50000}</p>`"],
          codeChecks: [
            { pattern: "function\\s+Stepper\\s*\\(\\s*\\{[^}]*value[^}]*onChange|function\\s+Stepper\\s*\\(\\s*\\{[^}]*onChange[^}]*value", message: "Write Stepper({ value, onChange })" },
            { pattern: "<Stepper[^>]*value=\\{\\s*seats\\s*\\}", message: "Render <Stepper value={seats} onChange={setSeats} /> in App" },
          ],
          domChecks: [
            { test: chk('if ($("#total").textContent !== "Total: IDR 50000") return false; await click($("#plus")); await click($("#plus")); return $("#seats").textContent === "3" && $("#total").textContent === "Total: IDR 150000";'), message: "The total should follow the seats: IDR 50000 for 1, IDR 150000 for 3" },
          ],
          solution: { "App.jsx": SEATS_3, "styles.css": SEATS_CSS },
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
      prompt: "The checker clicks the button three times. What does it show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n, setN] = useState(10);
  return <button onClick={() => setN(n - 2)}>{n}</button>;
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click($("button")); return $("button").textContent;'),
      options: ["4", "10", "8", "-6"],
      explanation: "Each click renders again with n two lower: 8, 6, 4.",
      hints: ["Start at 10.", "Each click takes 2 away."],
    },
    {
      kind: "choice",
      prompt: "A component uses `let count = 0;` and a button does `count++`. Why doesn't the number on the page change?",
      options: ["Changing a normal variable doesn't make React render again, and it resets to 0 on every render", "count++ only works on state", "The button needs type=\"button\"", "Numbers can't be shown in JSX"],
      answer: 0,
      explanation: "Use useState: React keeps the value between renders and re-renders when you set it.",
      hints: ["What makes React run the component again?", "Where does a local variable go between renders?"],
    },
    {
      kind: "choice",
      prompt: "Which button calls `remove(id)` when clicked?",
      options: ["<button onClick={() => remove(id)}>", "<button onClick={remove(id)}>", "<button onclick=\"remove(id)\">", "<button onClick=remove(id)>"],
      answer: 0,
      explanation: "The prop needs a function. remove(id) without the arrow runs during rendering.",
      hints: ["Pass a function, don't call one.", "JSX event props are camelCase."],
    },
    {
      kind: "pageQuery",
      prompt: "The checker clicks the button once. What does it show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  function handle() {
    setN(n + 5);
    setN(n + 1);
  }
  return <button onClick={handle}>{n}</button>;
}
`),
      },
      expression: q('await click($("button")); return $("button").textContent;'),
      options: ["1", "6", "5", "0"],
      explanation: "Both calls use the snapshot n = 0; the last one wins, so the new value is 0 + 1.",
      hints: ["What is n during this click?", "Which call comes last?"],
    },
    {
      kind: "output",
      code: js(`
const user = { name: "Dewi", likes: 4 };
const next = { ...user, likes: user.likes + 1 };
console.log(user.likes, next.likes, next.name, user === next);
`),
      options: ["4 5 Dewi false", "5 5 Dewi true", "4 5 undefined false", "4 5 Dewi true"],
      explanation: "The spread makes a new object with name copied and likes replaced; the original is untouched.",
      hints: ["Does spread change user?", "Are user and next the same object?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker clicks \"+3\" once. What does the page show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  function plusThree() {
    setN((x) => x + 1);
    setN(n + 1);
    setN((x) => x + 1);
  }
  return <button onClick={plusThree}>{n}</button>;
}
`),
      },
      expression: q('await click($("button")); return $("button").textContent;'),
      options: ["2", "3", "1", "0"],
      explanation: "In order: x + 1 gives 1; then n + 1 uses the snapshot 0, giving 1; then x + 1 gives 2.",
    },
    {
      kind: "pageMistake",
      prompt: "Clicking the button should add a like, but the number never changes. One line is wrong. Which one?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [post, setPost] = useState({ title: "Hello", likes: 0 });
  return (
    <button onClick={() => { post.likes += 1; setPost(post); }}>
      {post.likes} likes
    </button>
  );
}
`),
      },
      wrongLine: 6,
      fixed: "    <button onClick={() => setPost({ ...post, likes: post.likes + 1 })}>",
      check: chk('await click($("button")); return $("button").textContent === "1 likes";'),
      explanation: "Setting the same object (changed in place) looks like no change to React. Make a new object with spread.",
    },
    {
      kind: "pageMistake",
      prompt: "This page should start at 0 and count clicks, but it crashes instead. One line is wrong. Which one?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return <button onClick={setCount(count + 1)}>{count}</button>;
}
`),
      },
      wrongLine: 5,
      fixed: "  return <button onClick={() => setCount(count + 1)}>{count}</button>;",
      check: chk('if ($("button").textContent !== "0") return false; await click($("button")); return $("button").textContent === "1";'),
      explanation: "setCount(count + 1) runs during rendering, which renders again, which calls it again… React stops with \"Too many re-renders\". Pass a function instead.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the button shows and hides the answer.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [shown, setShown] = [___](false);
  return (
    <>
      <button onClick={() => setShown([___])}>Toggle</button>
      {shown && <p id="answer">42</p>}
    </>
  );
}
`),
      },
      answers: [["useState"], ["!shown", "shown === false", "shown ? false : true"]],
      check: chk('if ($("#answer")) return false; await click($("button")); if (!$("#answer")) return false; await click($("button")); return !$("#answer");'),
      explanation: "useState(false) starts hidden; setShown(!shown) flips it each click.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker clicks the first counter twice and the second once. What do they show?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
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
      expression: q('const b = $$("button"); await click(b[0]); await click(b[0]); await click(b[1]); return $$("button").map((x) => x.textContent).join(", ");'),
      options: ["2, 1", "3, 3", "2, 2", "1, 1"],
      explanation: "Each Counter on the page has its own state.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker clicks \"A\" twice, then \"B\" once. What does the page show?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

function Vote({ label, onVote }) {
  return <button onClick={() => onVote(label)}>{label}</button>;
}

export default function App() {
  const [votes, setVotes] = useState({ A: 0, B: 0 });
  function vote(label) {
    setVotes({ ...votes, [label]: votes[label] + 1 });
  }
  return (
    <>
      <Vote label="A" onVote={vote} />
      <Vote label="B" onVote={vote} />
      <p>A {votes.A}, B {votes.B}</p>
    </>
  );
}
`),
      },
      expression: q('const b = $$("button"); await click(b[0]); await click(b[0]); await click(b[1]); return $("p").textContent;'),
      options: ["A 2, B 1", "A 0, B 1", "A 2, B 0", "A 1, B 1"],
      explanation: "The state lives in App; each Vote calls the function it was given. Each update spreads the whole object, so earlier votes stay.",
    },
    {
      kind: "multi",
      prompt: "Which of these update `const [user, setUser] = useState({ name: \"Ana\", age: 20 })` correctly?",
      options: ["setUser({ ...user, age: 21 })", "setUser((u) => ({ ...u, age: u.age + 1 }))", "user.age = 21; setUser(user)", "setUser({ age: 21 })  // and keep the name"],
      answer: [0, 1],
      explanation: "Both make a new object with every field. Changing user in place isn't seen; { age: 21 } replaces the whole object and loses name.",
    },
    {
      kind: "choice",
      prompt: "Where may you call `useState`?",
      options: ["At the top level of a component, every render, in the same order", "Inside an if, when you only sometimes need the state", "Inside an event handler, when the click happens", "In any function, if it's in App.jsx"],
      answer: 0,
      explanation: "React matches hook calls by their order, so they must run the same way on every render.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const TODO_CSS = css(`
form { display: flex; gap: 8px; margin-bottom: 8px; }
li { display: flex; gap: 8px; align-items: center; }
.done span { text-decoration: line-through; color: #94a3b8; }
.delete { border: 0; background: none; color: #b91c1c; cursor: pointer; }
`) + "\n";
const TODO_HEAD = jsx(`
import { useState } from "react";

let nextId = 3;
const START = [
  { id: 1, text: "Read lesson 4", done: false },
  { id: 2, text: "Finish the warm-up", done: true },
];
`);
const TODO_0 = TODO_HEAD + "\n\n" + jsx(`
export default function App() {
  const [todos, setTodos] = useState(START);
  return (
    <div>
      <h2>To-do</h2>
      {/* Step 1: show the todos as <li> items in <ul id="todos"> */}
    </div>
  );
}
`) + "\n";
const TODO_LIST = jsx(`
      <ul id="todos">
        {todos.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <span>{t.text}</span>
          </li>
        ))}
      </ul>
`);
const TODO_1 = TODO_HEAD + "\n\n" + jsx(`
export default function App() {
  const [todos, setTodos] = useState(START);
  return (
    <div>
      <h2>To-do</h2>
${TODO_LIST}
    </div>
  );
}
`) + "\n";
const TODO_FORM = jsx(`
  const [text, setText] = useState("");

  function add(e) {
    e.preventDefault();
    const clean = text.trim();
    if (clean === "") return;
    setTodos([...todos, { id: nextId++, text: clean, done: false }]);
    setText("");
  }
`);
const TODO_FORM_JSX = jsx(`
      <form onSubmit={add}>
        <input id="new" value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button>Add</button>
      </form>
`);
const TODO_2 = TODO_HEAD + "\n\n" + jsx(`
export default function App() {
  const [todos, setTodos] = useState(START);
${TODO_FORM}
  return (
    <div>
      <h2>To-do</h2>
${TODO_FORM_JSX}
${TODO_LIST}
    </div>
  );
}
`) + "\n";
const TODO_3 = TODO_HEAD + "\n\n" + jsx(`
export default function App() {
  const [todos, setTodos] = useState(START);
${TODO_FORM}
  function toggle(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <div>
      <h2>To-do</h2>
${TODO_FORM_JSX}
      <ul id="todos">
        {todos.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            <span>{t.text}</span>
            <button className="delete" onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
`) + "\n";
const TODO_4 = TODO_3.replace(
  "      </ul>\n    </div>",
  "      </ul>\n      <p id=\"left\">{todos.filter((t) => !t.done).length} left</p>\n    </div>",
);
/**
 * Adds a task like a user: types into #new and submits. If the student's
 * handler didn't cancel the submit, says so (and cancels it, so the preview
 * doesn't navigate away).
 */
const ADD_TODO =
  'const add = async (t) => { await type($("#new"), t); let reloads = false; const spy = (e) => { if (!e.defaultPrevented) { reloads = true; e.preventDefault(); } }; window.addEventListener("submit", spy); $("form").requestSubmit(); window.removeEventListener("submit", spy); if (reloads) throw new Error("The form reloaded the page: call e.preventDefault() first in your submit handler"); await settle(); };';

const L4: LessonSource = {
  title: "4. Lists, Keys and Forms",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Most of what apps show is lists: lessons, messages, students, search results. And most of what users do is fill in forms. This lesson turns arrays into elements, explains the `key` that React asks for, and shows how React handles inputs and forms.",
      "",
      "**You will learn:**",
      "- rendering a list with `map`, and filtering it",
      "- what `key` is for, and why the index is a risky key",
      "- adding, removing and changing items in state without changing the array",
      "- controlled inputs and form submission",
      "",
      "## From array to elements",
      "",
      "JSX can contain an **array of elements**, so `map` an array of data into an array of JSX. Each item needs a `key`: a value that identifies it among its siblings, usually its id from the database:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
const lessons = [
  { id: 101, title: "JSX and Components", minutes: 35, done: true },
  { id: 102, title: "Props", minutes: 30, done: true },
  { id: 103, title: "State and Events", minutes: 45, done: false },
  { id: 104, title: "Lists, Keys and Forms", minutes: 50, done: false },
];

export default function App() {
  const left = lessons.filter((l) => !l.done);
  return (
    <>
      <h2>Chapter 7</h2>
      <ol>
        {lessons.map((l) => (
          <li key={l.id}>
            {l.title} ({l.minutes} min){l.done && " ✓"}
          </li>
        ))}
      </ol>
      <p>{left.length} left, about {left.reduce((sum, l) => sum + l.minutes, 0)} minutes.</p>
    </>
  );
}
`),
      },
    },
    md(
      "## Why keys?",
      "",
      "When a list changes, React compares the old and new lists to decide what to keep, move, add or remove. The `key` tells it which old item is which new item. With a stable id, a removed item's element is removed and the rest are kept with everything inside them (typed text, focus, their own state).",
      "",
      "Using the **array index** as the key works only while the list never reorders, inserts or removes. Otherwise, after removing the first item, the element that had key `0` is reused for what used to be item 1, and anything React doesn't control inside it stays behind. Type something in the **first** box, then press *Remove first* in both lists:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

const START = [
  { id: "a", name: "Rina" },
  { id: "b", name: "Budi" },
  { id: "c", name: "Sari" },
];

function NotesList({ useIndex }) {
  const [people, setPeople] = useState(START);
  return (
    <div className="box">
      <h3>key = {useIndex ? "index" : "id"}</h3>
      {people.map((p, i) => (
        <p key={useIndex ? i : p.id}>
          {p.name}: <input placeholder={"note for " + p.name} />
        </p>
      ))}
      <button onClick={() => setPeople(people.slice(1))}>Remove first</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <NotesList useIndex={true} />
      <NotesList useIndex={false} />
    </div>
  );
}
`),
        "styles.css": css(`
.row { display: flex; gap: 16px; }
.box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; }
input { width: 110px; }
`) + "\n",
      },
    },
    md(
      "With index keys, your note for Rina ends up next to Budi. Keys must be **unique among siblings** and **stable**: don't use `Math.random()` either (a new key every render throws everything away each time). In your own projects React's development build warns in the console when a key is missing; this preview runs the production build, which stays quiet.",
      "",
      "## Changing arrays in state",
      "",
      "As with objects: never `push`, `splice` or assign into the state array. Make a new array:",
      "",
      "| to… | write |",
      "|---|---|",
      "| add | `setItems([...items, newItem])` |",
      "| remove | `setItems(items.filter((it) => it.id !== id))` |",
      "| change one | `setItems(items.map((it) => it.id === id ? { ...it, done: true } : it))` |",
      "| sort | `setItems([...items].sort(compare))` (copy first: `sort` changes the array) |"
    ),
    { kind: "example", code: js(`
const todos = [{ id: 1, text: "Read", done: false }, { id: 2, text: "Practise", done: false }];

const added = [...todos, { id: 3, text: "Review", done: false }];
const removed = todos.filter((t) => t.id !== 1);
const toggled = todos.map((t) => (t.id === 2 ? { ...t, done: true } : t));

console.log(todos.length, added.length, removed.length);
console.log(toggled[1].done, todos[1].done);
console.log(toggled[0] === todos[0], toggled[1] === todos[1]);
`) },
    md(
      "The unchanged item is the **same object** in the new array; only the changed one is new. That's exactly what React needs to see what changed.",
      "",
      "## Controlled inputs",
      "",
      "In React, an input's value usually lives in state: `value={text}` shows the state, and `onChange` updates it on every keystroke. The input is **controlled**: the state is the single source of truth, so you can read it, clear it (`setText(\"\")`) or change it from code at any time. (For checkboxes, use `checked={...}` instead of `value`.)",
      "",
      "A form works as in Chapter 5, with `onSubmit` on the `<form>` and `e.preventDefault()` first. Type in the search box:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

const TUTORS = ["Rina (Math)", "Budi (Python)", "Sari (CSS)", "Dewi (Math)", "Agus (React)"];

export default function App() {
  const [query, setQuery] = useState("");
  const found = TUTORS.filter((t) => t.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tutors" />
      <button onClick={() => setQuery("")} disabled={query === ""}>Clear</button>
      <ul>
        {found.map((t) => <li key={t}>{t}</li>)}
      </ul>
      {found.length === 0 && <p>No tutor matches "{query}".</p>}
    </>
  );
}
`),
      },
    },
    md(
      "Notice what isn't in state: `found` is **calculated** from `query` during rendering. Don't put something in state that you can compute from other state or props: two copies of the truth drift apart.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A React to-do list",
      intro: "You'll rebuild Chapter 5's to-do list in React: the list comes from state, and adding, ticking and deleting only change the state. " + WEB_TAIL,
      starterFiles: { "App.jsx": TODO_0, "styles.css": TODO_CSS },
      steps: [
        {
          title: "Show the list",
          instructions: "Under the heading, render `<ul id=\"todos\">` with one `<li>` per todo, using `todos.map`. Give each `<li>` the key `t.id` and the class `done` when `t.done` is true, and put the text in a `<span>`.",
          hints: ["`{todos.map((t) => ( <li key={t.id} ...> ... </li> ))}`", "`className={t.done ? \"done\" : \"\"}`"],
          codeChecks: [{ pattern: "key=\\{\\s*t\\.id\\s*\\}|key=\\{\\s*\\w+\\.id\\s*\\}", message: "Give each <li> its todo's id as the key" }],
          domChecks: [
            { test: `return ${texts("#todos li span")} === "Read lesson 4, Finish the warm-up";`, message: "#todos should list Read lesson 4 and Finish the warm-up, each text in a <span>" },
            { test: 'const li = $$("#todos li"); return !li[0].classList.contains("done") && li[1].classList.contains("done");', message: "Only the finished todo should have the class done" },
          ],
          solution: { "App.jsx": TODO_1, "styles.css": TODO_CSS },
        },
        {
          title: "Add with a form",
          instructions: "Above the list, add a `<form onSubmit={add}>` with a controlled `<input id=\"new\">` (state `text`) and an **Add** button. In `add`: `e.preventDefault()`, trim the text, ignore it if empty, add `{ id: nextId++, text, done: false }` to the end with a new array, and clear the input.",
          hints: ["`const [text, setText] = useState(\"\");` and `<input id=\"new\" value={text} onChange={(e) => setText(e.target.value)} />`", "`setTodos([...todos, { id: nextId++, text: clean, done: false }]);`", "Then `setText(\"\");`"],
          domChecks: [
            { test: chk(ADD_TODO + ' await add("  Practise keys "); return ' + texts("#todos li span") + ' === "Read lesson 4, Finish the warm-up, Practise keys";'), message: "Submitting should add the trimmed task at the end of the list" },
            { test: chk('return $("#new").value === "";'), message: "Clear the input after adding (setText(\"\"))" },
            { test: chk(ADD_TODO + ' await add("   "); return $$("#todos li").length === 3;'), message: "A task of only spaces shouldn't be added" },
          ],
          solution: { "App.jsx": TODO_2, "styles.css": TODO_CSS },
        },
        {
          title: "Tick and delete",
          instructions: "In each item, before the text, add `<input type=\"checkbox\" checked={t.done} onChange={() => toggle(t.id)} />`, and after it a `<button className=\"delete\" onClick={() => remove(t.id)}>✕</button>`. Write `toggle` with `map` (flip `done` on the matching todo, in a new object) and `remove` with `filter`.",
          hints: ["`setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));`", "`setTodos(todos.filter((t) => t.id !== id));`"],
          domChecks: [
            { test: chk('await click($$("#todos li input[type=checkbox]")[0]); const li = $$("#todos li"); return li[0].classList.contains("done") && $$("#todos li input[type=checkbox]")[0].checked;'), message: "Ticking the first task should mark it done" },
            { test: chk('await click($$("#todos li .delete")[1]); return ' + texts("#todos li span") + ' === "Read lesson 4";'), message: "Clicking ✕ on the second task should remove it" },
          ],
          solution: { "App.jsx": TODO_3, "styles.css": TODO_CSS },
        },
        {
          title: "Tasks left",
          instructions: "Under the list, add `<p id=\"left\">` showing how many todos aren't done, like `1 left`. Calculate it while rendering; don't add new state for it.",
          hints: ["`{todos.filter((t) => !t.done).length} left`"],
          domChecks: [
            { test: chk('if ($("#left").textContent !== "1 left") return false; await click($$("#todos li input[type=checkbox]")[0]); return $("#left").textContent === "0 left";'), message: "#left should say 1 left at the start, and 0 left after ticking the first task" },
          ],
          solution: { "App.jsx": TODO_4, "styles.css": TODO_CSS },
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
      prompt: "What does the list show?",
      files: {
        "App.jsx": jsx(`
const prices = [12000, 5000, 30000];

export default function App() {
  return (
    <ul>
      {prices.filter((p) => p >= 10000).map((p) => <li key={p}>{p / 1000}k</li>)}
    </ul>
  );
}
`),
      },
      expression: texts("li"),
      options: ["12k, 30k", "12k, 5k, 30k", "5k", "12000, 30000"],
      explanation: "filter keeps 12000 and 30000; map turns each into an li showing thousands.",
      hints: ["Which prices are at least 10000?", "p / 1000 then k."],
    },
    {
      kind: "choice",
      prompt: "What's the best key for a list of students loaded from the database?",
      options: ["Each student's id", "The array index", "Math.random()", "The student's first name"],
      answer: 0,
      explanation: "An id is unique and stays with the student. Names can repeat; indexes shift; random keys change every render.",
      hints: ["A key must be unique and stable.", "Two students can share a name."],
    },
    {
      kind: "output",
      code: js(`
const items = ["a", "b", "c"];
const next = items.filter((x) => x !== "b");
console.log(items.length, next.length, next.join(""));
`),
      options: ["3 2 ac", "2 2 ac", "3 3 abc", "3 2 b"],
      explanation: "filter returns a new array and leaves the original alone.",
      hints: ["Does filter change items?", "Which item is left out?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"Dewi\" in the box. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value.toUpperCase())} />
      <p>{name.length} letters: {name}</p>
    </>
  );
}
`),
      },
      expression: q('await type($("input"), "Dewi"); return $("p").textContent;'),
      options: ["4 letters: DEWI", "4 letters: Dewi", "0 letters: ", "DEWI"],
      explanation: "onChange stores the upper-case text in state, and both the input and the p show the state.",
      hints: ["What does onChange store?", "length of \"DEWI\"."],
    },
    {
      kind: "choice",
      prompt: "A page shows `items.length` and also keeps `const [count, setCount] = useState(items.length)`. Why is that a bad idea?",
      options: ["count is a second copy of something you can calculate, and it can fall out of step with items", "useState can't hold numbers", "It makes the page re-render forever", "Nothing: it's a good way to cache the length"],
      answer: 0,
      explanation: "Calculate it while rendering: items.length is always right.",
      hints: ["Can you work it out from items?", "Two copies of the truth…"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker clicks \"Remove\" on the second item. What does the list show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([{ id: 1, t: "HTML" }, { id: 2, t: "CSS" }, { id: 3, t: "JS" }]);
  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>
          {it.t} <button onClick={() => setItems(items.filter((x) => x.id === it.id))}>Remove</button>
        </li>
      ))}
    </ul>
  );
}
`),
      },
      expression: q('await click($$("li button")[1]); return [...document.querySelectorAll("li")].map((li) => li.firstChild.textContent.trim()).join(", ");'),
      options: ["CSS", "HTML, JS", "HTML, CSS, JS", "(nothing)"],
      explanation: "The filter keeps only the clicked item (=== instead of !==), so CSS is the only one left.",
    },
    {
      kind: "pageMistake",
      prompt: "Clicking \"Add\" should add \"New\" to the list, but nothing appears. One line is wrong. Which one?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [items, setItems] = useState(["One"]);
  return (
    <>
      <button onClick={() => { items.push("New"); setItems(items); }}>Add</button>
      <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
    </>
  );
}
`),
      },
      wrongLine: 7,
      fixed: '      <button onClick={() => setItems([...items, "New"])}>Add</button>',
      check: chk('await click($("button")); return $$("li").length === 2;'),
      explanation: "push changes the same array, so setItems gets the same value and React skips the render. Make a new array.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the input is controlled by `email`.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  return (
    <>
      <input value={email} [___]={(e) => setEmail(e.target.[___])} />
      <p>{email}</p>
    </>
  );
}
`),
      },
      answers: [["onChange", "onInput"], ["value"]],
      check: chk('await type($("input"), "a@b.co"); return $("p").textContent === "a@b.co";'),
      explanation: "onChange runs on each keystroke (in React it fires like the input event), and e.target.value is the new text.",
    },
    {
      kind: "output",
      code: js(`
const tasks = [{ id: 1, done: false }, { id: 2, done: false }];
const next = tasks.map((t) => (t.id === 1 ? { ...t, done: true } : t));
console.log(next[0].done, tasks[0].done, next[1] === tasks[1]);
`),
      options: ["true false true", "true true true", "true false false", "false false true"],
      explanation: "Only the matching task is copied with done changed; the other is the same object, and the original array is unchanged.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"x\" in the first box, then clicks \"Drop first\". Which name is the box with \"x\" next to now?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [names, setNames] = useState(["Ana", "Budi", "Citra"]);
  return (
    <>
      {names.map((n, i) => (
        <p key={i}>
          <span>{n}</span> <input />
        </p>
      ))}
      <button onClick={() => setNames(names.slice(1))}>Drop first</button>
    </>
  );
}
`),
      },
      expression: q('const box = $("p input"); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(box, "x"); await click($("button")); const p = $$("p").find((el) => el.querySelector("input").value === "x"); return p ? p.querySelector("span").textContent : "(gone)";'),
      options: ["Budi", "Ana", "(gone)", "Citra"],
      explanation: "With index keys, the first <p> (key 0) is kept and now shows Budi; the uncontrolled input inside it keeps its \"x\". With id keys, Ana's row (and her \"x\") would have been removed.",
    },
    {
      kind: "multi",
      prompt: "Which of these return a new array and leave `items` unchanged?",
      options: ["[...items, x]", "items.filter(f)", "items.map(f)", "items.sort(compare)"],
      answer: [0, 1, 2],
      explanation: "sort changes the array it's called on (and returns it). Copy first: [...items].sort(compare).",
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"a\" in the box and submits the form. What does the page show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState([]);
  function send(e) {
    e.preventDefault();
    setSent([...sent, text]);
    setText("");
  }
  return (
    <form onSubmit={send}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{sent.length} sent: {sent.join(",")} | box: "{text}"</p>
    </form>
  );
}
`),
      },
      expression: q('await type($("input"), "a"); $("form").requestSubmit(); await settle(); return $("p").textContent;'),
      options: ['1 sent: a | box: ""', '1 sent: a | box: "a"', '0 sent:  | box: "a"', '1 sent:  | box: ""'],
      explanation: "send adds the text to the list and clears the controlled input in the same update.",
    },
    {
      kind: "choice",
      prompt: "A list shows search results filtered from `products` by `query` (both in state). Where should the filtered list live?",
      options: ["Calculated while rendering: const shown = products.filter(...)", "In its own state, updated in the input's onChange", "In a global variable", "In the key of each item"],
      answer: 0,
      explanation: "It can be worked out from state, so calculate it; extra state would need keeping in sync.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "pageQuery",
    prompt: "What does the page show?",
    files: {
      "App.jsx": jsx(`
const cart = { items: 3, total: 45000 };

export default function App() {
  return <p>{cart.items} items, IDR {cart.total / 1000}k{cart.items > 2 && " (free delivery)"}</p>;
}
`),
    },
    expression: 'document.querySelector("p").textContent',
    options: ["3 items, IDR 45k (free delivery)", "3 items, IDR 45k", "3 items, IDR 45000 (free delivery)", "3 items, IDR 45ktrue"],
    explanation: "3 > 2 is true, so && gives the string, which is shown.",
  },
  {
    kind: "choice",
    prompt: "Why must component names start with a capital letter?",
    options: ["JSX treats lower-case tags as HTML elements and capitalised ones as components", "It's only a style convention", "Lower-case functions can't return JSX", "Capital letters make components faster"],
    answer: 0,
    explanation: "<card /> becomes an HTML <card> element; <Card /> calls your function.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the page show?",
    files: {
      "App.jsx": jsx(`
function Status({ online }) {
  if (online) return <span>● Online</span>;
  return null;
}

export default function App() {
  return (
    <p>
      Rina <Status online={true} /> · Budi <Status online={false} />
    </p>
  );
}
`),
    },
    expression: 'document.querySelector("p").textContent',
    options: ["Rina ● Online · Budi ", "Rina ● Online · Budi null", "Rina ● Online · Budi ● Online", "Rina  · Budi "],
    explanation: "A component that returns null renders nothing.",
  },
  {
    kind: "pageMistake",
    prompt: "The image should have a 4px rounded corner, but the page doesn't build. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
export default function App() {
  return (
    <figure>
      <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Logo" style="border-radius: 4px" />
      <figcaption>Logo</figcaption>
    </figure>
  );
}
`),
    },
    wrongLine: 4,
    fixed: '      <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Logo" style={{ borderRadius: 4 }} />',
    check: 'return $("img") !== null && $("img").style.borderRadius === "4px";',
    explanation: "In JSX, style takes an object with camelCase names: style={{ borderRadius: 4 }}. A string makes React throw.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the page show?",
    files: {
      "App.jsx": jsx(`
function Label({ text, upper }) {
  return <b>{upper ? text.toUpperCase() : text}</b>;
}

export default function App() {
  return (
    <p>
      <Label text="new" upper /> <Label text="sale" />
    </p>
  );
}
`),
    },
    expression: 'document.querySelector("p").textContent',
    options: ["NEW sale", "new sale", "NEW SALE", "new SALE"],
    explanation: "upper with no value is true for the first Label; the second gets undefined.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so Card shows its title prop and the content between its tags.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{[___]}</h3>
      {[___]}
    </div>
  );
}

export default function App() {
  return <Card title="Python"><p>8 lessons</p></Card>;
}
`),
    },
    answers: [["title"], ["children"]],
    check: 'return $(".card h3").textContent === "Python" && $(".card p").textContent === "8 lessons";',
    explanation: "Props are read by name; the content between the tags is children.",
  },
  {
    kind: "choice",
    prompt: "A child component needs to tell its parent that the user picked a colour. How?",
    options: ["The parent passes a function prop (e.g. onPick) and the child calls it", "The child changes its props.colour", "The child sets the parent's state variable directly", "The child returns the colour from its render"],
    answer: 0,
    explanation: "Props go down; events come up through functions the parent provides.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
function Item({ name, price }) {
  console.log(name + ": " + typeof price);
  return null;
}

export default function App() {
  return (
    <>
      <Item name="pen" price={5000} />
      <Item name="book" price="25000" />
    </>
  );
}
`),
    },
    options: ["pen: number\nbook: string", "pen: number\nbook: number", "pen: string\nbook: string", "pen: undefined\nbook: string"],
    explanation: "{5000} passes a number; quotes pass a string.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the button four times. What does it show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

const SIZES = ["S", "M", "L"];

export default function App() {
  const [i, setI] = useState(0);
  return <button onClick={() => setI((i + 1) % SIZES.length)}>Size {SIZES[i]}</button>;
}
`),
    },
    expression: q('for (let k = 0; k < 4; k++) await click($("button")); return $("button").textContent;'),
    options: ["Size M", "Size S", "Size L", "Size undefined"],
    explanation: "i goes 1, 2, 0, 1: % wraps it round the three sizes.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the button once. What does it show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n, setN] = useState(1);
  function grow() {
    setN((x) => x * 2);
    setN((x) => x * 2);
    setN((x) => x + 1);
  }
  return <button onClick={grow}>{n}</button>;
}
`),
    },
    expression: q('await click($("button")); return $("button").textContent;'),
    options: ["5", "3", "2", "4"],
    explanation: "Updaters run in order on the latest value: 1 → 2 → 4 → 5.",
  },
  {
    kind: "pageMistake",
    prompt: "Typing a name should update the greeting, but the box ignores every key. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  return (
    <>
      <input value={name} />
      <p>Hello, {name || "stranger"}!</p>
    </>
  );
}
`),
    },
    wrongLine: 7,
    fixed: "      <input value={name} onChange={(e) => setName(e.target.value)} />",
    check: chk('await type($("input"), "Sari"); return $("p").textContent === "Hello, Sari!";'),
    explanation: "A value without onChange is read-only: React keeps resetting it to the state. Update the state in onChange.",
  },
  {
    kind: "output",
    code: js(`
const settings = { theme: "light", size: 14, lang: "id" };
const next = { ...settings, size: 16, theme: "dark" };
const back = { theme: "light", ...next };
console.log(next.theme, next.size, back.theme, Object.keys(back).length);
`),
    options: ["dark 16 dark 3", "dark 16 light 3", "light 16 dark 3", "dark 16 dark 4"],
    explanation: "Later properties win: in back, next's theme (dark) comes after the light one.",
  },
  {
    kind: "multi",
    prompt: "Which of these make React render a component again?",
    options: ["Its state is set to a new value", "Its parent renders again", "A normal variable inside it changes", "Its state is set to the very same value (Object.is)"],
    answer: [0, 1],
    explanation: "Setting new state, or the parent re-rendering, renders it again. Plain variables aren't watched, and setting the same value is skipped.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks \"Celsius → Fahrenheit\". What do the two boxes show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Reading({ label, value }) {
  return <p>{label}: {value}</p>;
}

export default function App() {
  const [c, setC] = useState(20);
  return (
    <>
      <Reading label="C" value={c} />
      <Reading label="F" value={c * 9 / 5 + 32} />
      <button onClick={() => setC(c + 5)}>Celsius → Fahrenheit</button>
    </>
  );
}
`),
    },
    expression: q('await click($("button")); return $$("p").map((p) => p.textContent).join(" | ");'),
    options: ["C: 25 | F: 77", "C: 20 | F: 68", "C: 25 | F: 68", "C: 20 | F: 77"],
    explanation: "Both Readings get their value from the one state in App, so both follow it: 25 °C is 77 °F.",
  },
  {
    kind: "choice",
    prompt: "What's wrong with `if (loggedIn) { const [name, setName] = useState(\"\"); }` in a component?",
    options: ["Hooks must be called at the top level, the same way every render", "useState needs a number", "name is shadowed by the if", "Nothing, if loggedIn never changes"],
    answer: 0,
    explanation: "React matches hooks by call order; a conditional hook shifts the order when the condition changes.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the list show?",
    files: {
      "App.jsx": jsx(`
const scores = [{ id: 1, name: "Ana", score: 78 }, { id: 2, name: "Budi", score: 91 }, { id: 3, name: "Citra", score: 85 }];

export default function App() {
  const ranked = [...scores].sort((a, b) => b.score - a.score);
  return (
    <ol>
      {ranked.map((s) => <li key={s.id}>{s.name}</li>)}
    </ol>
  );
}
`),
    },
    expression: texts("li"),
    options: ["Budi, Citra, Ana", "Ana, Budi, Citra", "Ana, Citra, Budi", "Citra, Budi, Ana"],
    explanation: "b.score - a.score sorts from the highest score down; the copy keeps scores itself unchanged.",
  },
  {
    kind: "pageMistake",
    prompt: "Ticking a box should mark only that task done, but ticking \"Write\" makes its text disappear instead. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";
export default function App() {
  const [tasks, setTasks] = useState([{ id: 1, text: "Read", done: false }, { id: 2, text: "Write", done: false }]);
  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? t.done = !t.done : t)));
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id} className={t.done ? "done" : ""}><input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}</li>
      ))}
    </ul>
  );
}
`),
    },
    wrongLine: 4,
    fixed: "  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));",
    check: chk('await click($$("input")[1]); const li = $$("li"); return li.length === 2 && !li[0].classList.contains("done") && li[1].classList.contains("done");'),
    explanation: "The map should return a new task object. As written it changes the task in place and puts true (the assignment's value) into the array instead of the task.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so each tutor is a list item with a proper key.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
const tutors = [{ id: "t1", name: "Rina" }, { id: "t2", name: "Budi" }];

export default function App() {
  return (
    <ul>
      {tutors.[___]((t) => <li [___]={t.id}>{t.name}</li>)}
    </ul>
  );
}
`),
    },
    answers: [["map"], ["key"]],
    check: 'return [...document.querySelectorAll("li")].map((li) => li.textContent).join(",") === "Rina,Budi";',
    explanation: "map turns each tutor into an li; key identifies it among its siblings.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"py\" into the search box. What does the list show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

const COURSES = ["Python Basics", "HTML", "Advanced Python", "CSS"];

export default function App() {
  const [q, setQ] = useState("");
  const shown = COURSES.filter((c) => c.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <input value={q} onChange={(e) => setQ(e.target.value)} />
      <ul>{shown.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}
`),
    },
    expression: q('await type($("input"), "py"); return [...document.querySelectorAll("li")].map((li) => li.textContent).join(", ");'),
    options: ["Python Basics, Advanced Python", "Python Basics", "Python Basics, HTML, Advanced Python, CSS", "(nothing)"],
    explanation: "Both Python courses contain \"py\" once lower-cased; the list is recalculated from the query on every render.",
  },
  {
    kind: "choice",
    prompt: "Why use the index as a key only for lists that never reorder, insert or remove?",
    options: ["After a change, the same index points at a different item, so React keeps the wrong element (and its inner state) for it", "Indexes aren't allowed as keys", "Indexes make lists render twice", "Indexes are slower to compare than ids"],
    answer: 0,
    explanation: "A key should stay with its item. An index stays with the position.",
  },
  {
    kind: "write",
    prompt: "Write `addItem(list, item)` that returns a new array with `item` at the end, leaving `list` unchanged.",
    starter: "function addItem(list, item) {\n  \n}\n",
    solution: js(`
function addItem(list, item) {
  return [...list, item];
}
`),
    tests: [
      { call: 'const a = ["x"]; const b = addItem(a, "y"); console.log(b, a, a === b);' },
      { call: "console.log(addItem([], 1));" },
      { call: 'const a = [{ id: 1 }]; const b = addItem(a, { id: 2 }); console.log(b.length, a.length, b[0] === a[0]);', hidden: true },
    ],
    explanation: "Spread the old items into a new array and put the new one last. push would change list.",
  },
  {
    kind: "write",
    prompt: "Write `removeById(list, id)` that returns a new array without the object whose `id` is `id`.",
    starter: "function removeById(list, id) {\n  \n}\n",
    solution: js(`
function removeById(list, id) {
  return list.filter((x) => x.id !== id);
}
`),
    tests: [
      { call: "console.log(removeById([{ id: 1 }, { id: 2 }, { id: 3 }], 2));" },
      { call: "const a = [{ id: 1 }]; console.log(removeById(a, 1), a.length);" },
      { call: "console.log(removeById([{ id: 5 }], 9));", hidden: true },
    ],
    explanation: "filter keeps every item whose id differs.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"Hi\" and submits the form. What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [draft, setDraft] = useState("");
  const [log, setLog] = useState([]);
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (draft) setLog([draft, ...log]); setDraft(""); }}>
      <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      <p>{log.length ? log.join(" / ") : "empty"}</p>
    </form>
  );
}
`),
    },
    expression: q('await type($("input"), "Hi"); $("form").requestSubmit(); await settle(); return $("p").textContent + " | " + JSON.stringify($("input").value);'),
    options: ['Hi | ""', 'empty | "Hi"', 'Hi | "Hi"', 'empty | ""'],
    explanation: "The submit puts the draft first in the log and clears the box.",
  },
  {
    kind: "output",
    code: js(`
const list = [3, 1, 2];
const sorted = [...list].sort((a, b) => a - b);
const oops = list.sort((a, b) => a - b);
console.log(sorted.join(""), oops === list, list.join(""));
`),
    options: ["123 true 123", "123 false 312", "123 true 312", "321 true 123"],
    explanation: "Sorting the copy leaves list alone; list.sort then sorts list itself and returns the same array.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [items] = useState(["a", "b"]);
  const upper = items.map((x) => x.toUpperCase());
  console.log(items.join(""), upper.join(""), items === upper);
  return null;
}
`),
    },
    options: ["ab AB false", "AB AB true", "ab AB true", "AB ab false"],
    explanation: "map builds a new array and leaves the state array unchanged.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)


const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageQuery",
    prompt: "What does the page show?",
    files: {
      "App.jsx": jsx(`
const counts = { unread: 0, drafts: 2 };

export default function App() {
  return (
    <p>
      {counts.unread && "Unread: " + counts.unread}
      {counts.drafts && " Drafts: " + counts.drafts}
    </p>
  );
}
`),
    },
    expression: 'document.querySelector("p").textContent',
    options: ["0 Drafts: 2", " Drafts: 2", "Unread: 0 Drafts: 2", "0"],
    explanation: "0 && … is 0, which React renders; 2 && … is the string. Compare with > 0 to hide zero counts.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
function Row({ label }) {
  console.log("row " + label);
  return <li>{label}</li>;
}

function List({ items }) {
  console.log("list");
  return <ul>{items.map((x) => <Row key={x} label={x} />)}</ul>;
}

export default function App() {
  console.log("app");
  return (
    <>
      <List items={["a", "b"]} />
      <Row label="c" />
    </>
  );
}
`),
    },
    options: ["app\nlist\nrow a\nrow b\nrow c", "app\nlist\nrow c\nrow a\nrow b", "app\nrow c\nlist\nrow a\nrow b", "list\nrow a\nrow b\napp\nrow c"],
    explanation: "React renders parents before children, going through the tree in order: App, then List and its rows, then the last Row.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the page show?",
    files: {
      "App.jsx": jsx(`
function Price({ value, currency = "IDR", decimals = 0 }) {
  return <span>{currency} {value.toFixed(decimals)}</span>;
}

export default function App() {
  return (
    <p>
      <Price value={2.5} currency={null} /> | <Price value={2.5} decimals={1} />
    </p>
  );
}
`),
    },
    expression: 'document.querySelector("p").textContent',
    options: [" 3 | IDR 2.5", "IDR 3 | IDR 2.5", "null 3 | IDR 2.5", " 2 | IDR 2.5"],
    explanation: "A default applies only to undefined: null is kept, and React renders null as nothing. (2.5).toFixed(0) rounds to \"3\".",
  },
  {
    kind: "pageMistake",
    prompt: "Clicking a card should select it, but clicking does nothing. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";
function Card({ name, selected, onSelect }) {
  return <div className={selected ? "card on" : "card"} onClick={onSelect}>{name}</div>;
}
export default function App() {
  const [picked, setPicked] = useState(null);
  return ["Math", "Python"].map((n) => (
    <Card key={n} name={n} selected={picked === n} onSelect={() => setPicked} />
  ));
}
`),
    },
    wrongLine: 8,
    fixed: "    <Card key={n} name={n} selected={picked === n} onSelect={() => setPicked(n)} />",
    check: chk('await click($$(".card")[1]); return $$(".card")[1].classList.contains("on") && !$$(".card")[0].classList.contains("on");'),
    explanation: "() => setPicked only returns the setter without calling it. Call it with the card's name: () => setPicked(n). (A component may return an array of elements, as App does here.)",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the inner button once. What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [log, setLog] = useState([]);
  const add = (x) => setLog((l) => [...l, x]);
  return (
    <div onClick={() => add("div")}>
      <button onClick={() => add("button")}>inner</button>
      <p>{log.join(" > ")}</p>
    </div>
  );
}
`),
    },
    expression: q('await click($("button")); return $("p").textContent;'),
    options: ["button > div", "button", "div > button", "div"],
    explanation: "React events bubble like DOM events: the button's handler runs, then the div's. The updater form keeps both entries.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the button once. What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n, setN] = useState(0);
  function click() {
    setN(n + 1);
    setN((x) => x * 10);
    setN(n + 2);
    setN((x) => x + 3);
  }
  return <button onClick={click}>{n}</button>;
}
`),
    },
    expression: q('await click($("button")); return $("button").textContent;'),
    options: ["5", "13", "2", "10"],
    explanation: "In order: 0 + 1 = 1, then 1 × 10 = 10, then n + 2 with the snapshot n = 0 gives 2, then 2 + 3 = 5.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"Ana\" in \"name\" and \"ana@x.id\" in \"email\". What does the `<pre>` show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", role: "student" });
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  return (
    <>
      <input name="name" value={form.name} onChange={change} />
      <input name="email" value={form.email} onChange={change} />
      <pre>{JSON.stringify(form)}</pre>
    </>
  );
}
`),
    },
    expression: q('const [a, b] = $$("input"); await type(a, "Ana"); await type(b, "ana@x.id"); return $("pre").textContent;'),
    options: ['{"name":"Ana","email":"ana@x.id","role":"student"}', '{"email":"ana@x.id"}', '{"name":"Ana","email":"ana@x.id"}', '{"name":"","email":"ana@x.id","role":"student"}'],
    explanation: "One handler for every field: [e.target.name] picks the field to replace, and the spread keeps the others.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"x\" in the first box, then clicks \"Shuffle\" (which only re-renders). Is the \"x\" still there?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [, setTick] = useState(0);
  const rows = ["Ana", "Budi"];
  return (
    <>
      {rows.map((r) => (
        <p key={r + Math.random()}>
          {r} <input />
        </p>
      ))}
      <button onClick={() => setTick((t) => t + 1)}>Shuffle</button>
    </>
  );
}
`),
    },
    expression: q('Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call($("input"), "x"); await click($("button")); return $$("input").some((i) => i.value === "x") ? "kept" : "lost";'),
    options: ["lost", "kept"],
    explanation: "A random key is new on every render, so React throws the old rows away and makes new ones, empty inputs and all.",
  },
  {
    kind: "multi",
    prompt: "A shop page has `products` in state and a `category` filter in state. Which should not be extra state?",
    options: ["The filtered list of products", "The number of products shown", "Whether the \"no results\" message shows", "The category the user picked"],
    answer: [0, 1, 2],
    explanation: "Those three can be calculated from products and category while rendering. The picked category is real input, so it is state.",
  },
  {
    kind: "pageMistake",
    prompt: "The total should be the sum of the prices (75000), but the page shows a long string of digits. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
function Total({ prices }) {
  const sum = prices.reduce((a, b) => a + b, "");
  return <p>Total: {sum}</p>;
}

export default function App() {
  return <Total prices={[25000, 50000]} />;
}
`),
    },
    wrongLine: 2,
    fixed: "  const sum = prices.reduce((a, b) => a + b, 0);",
    check: 'return $("p").textContent === "Total: 75000";',
    explanation: "Starting the reduce with \"\" makes every + join text. Start with 0.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks \"Add\" twice. How many `<li>` are there then, and what do they say?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

let nextId = 1;

export default function App() {
  const [items, setItems] = useState([]);
  function add() {
    const id = nextId++;
    setItems((list) => [...list, { id, label: "Item " + id }]);
  }
  return (
    <>
      <button onClick={add}>Add</button>
      <ul>{items.map((it) => <li key={it.id}>{it.label}</li>)}</ul>
    </>
  );
}
`),
    },
    expression: q('await click($("button")); await click($("button")); return $$("li").length + ": " + $$("li").map((li) => li.textContent).join(", ");'),
    options: ["2: Item 1, Item 2", "1: Item 2", "2: Item 1, Item 1", "0: "],
    explanation: "Each click takes the next id and appends a new item to the latest list.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so ticking the box flips `agreed`, and the button only works once it's ticked.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [agreed, setAgreed] = useState(false);
  return (
    <>
      <input type="checkbox" [___]={agreed} onChange={() => setAgreed(!agreed)} />
      <button [___]={!agreed}>Continue</button>
    </>
  );
}
`),
    },
    answers: [["checked"], ["disabled"]],
    check: chk('if (!$("button").disabled) return false; await click($("input")); return $("input").checked && !$("button").disabled;'),
    explanation: "A checkbox is controlled with checked; disabled turns the button off while agreed is false.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks \"Next\" three times. What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

const QUESTIONS = ["2 + 2?", "3 × 3?", "10 − 4?"];

export default function App() {
  const [i, setI] = useState(0);
  const done = i >= QUESTIONS.length;
  return (
    <>
      <p>{done ? "Finished!" : "Q" + (i + 1) + ": " + QUESTIONS[i]}</p>
      <button disabled={done} onClick={() => setI(i + 1)}>Next</button>
    </>
  );
}
`),
    },
    expression: q('for (let k = 0; k < 3; k++) await click($("button")); return $("p").textContent + " | " + ($("button").disabled ? "disabled" : "enabled");'),
    options: ["Finished! | disabled", "Q3: 10 − 4? | enabled", "Q3: 10 − 4? | disabled", "Finished! | enabled"],
    explanation: "After three clicks i is 3, which is the number of questions, so done is true.",
  },
  {
    kind: "output",
    code: js(`
const state = { user: { name: "Ana", tags: ["a"] }, page: 1 };
const next = { ...state, user: { ...state.user, tags: [...state.user.tags, "b"] } };
console.log(state.user.tags.length, next.user.tags.length, state.user === next.user, state.page === next.page);
`),
    options: ["1 2 false true", "2 2 true true", "1 2 true true", "1 2 false false"],
    explanation: "Each level that changes is copied (state, user, tags); the original keeps its one tag. page is a number, copied as is.",
  },
  {
    kind: "output",
    code: js(`
const state = { user: { name: "Ana" }, page: 1 };
const shallow = { ...state };
shallow.user.name = "Budi";
shallow.page = 2;
console.log(state.user.name, state.page);
`),
    options: ["Budi 1", "Ana 1", "Budi 2", "Ana 2"],
    explanation: "Spread copies only one level: shallow.user is the same object as state.user, so changing its name changes both. That's why nested state needs each level copied.",
  },
  {
    kind: "write",
    prompt: "Write `toggleDone(todos, id)` that returns a new array where the todo with that `id` has `done` flipped (in a new object), and every other todo is the same object as before.",
    starter: "function toggleDone(todos, id) {\n  \n}\n",
    solution: js(`
function toggleDone(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}
`),
    tests: [
      { call: "console.log(toggleDone([{ id: 1, done: false }, { id: 2, done: true }], 2));" },
      { call: "const a = [{ id: 1, done: false }, { id: 2, done: false }]; const b = toggleDone(a, 1); console.log(a[0].done, b[0].done, a[1] === b[1], a === b);" },
      { call: "console.log(toggleDone([{ id: 3, done: true, text: \"x\" }], 3));", hidden: true },
    ],
    explanation: "map over the todos; copy the matching one with done flipped, and return the others unchanged.",
  },
  {
    kind: "write",
    prompt: "Write `updateField(obj, key, value)` that returns a new object like `obj` but with `key` set to `value`, without changing `obj`.",
    starter: "function updateField(obj, key, value) {\n  \n}\n",
    solution: js(`
function updateField(obj, key, value) {
  return { ...obj, [key]: value };
}
`),
    tests: [
      { call: 'console.log(updateField({ name: "Ana", age: 20 }, "age", 21));' },
      { call: 'const o = { a: 1 }; const p = updateField(o, "b", 2); console.log(o, p, o === p);' },
      { call: 'console.log(updateField({}, "x", null));', hidden: true },
    ],
    explanation: "Spread the object, then a computed key [key] sets the one field.",
  },
  {
    kind: "fix",
    prompt: "`moveUp(list, index)` should return a new array with the item at `index` swapped with the one before it (unchanged if `index` is 0), leaving `list` alone. It changes `list`. Fix it.",
    starter: js(`
function moveUp(list, index) {
  if (index === 0) return list;
  const copy = list;
  [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
  return copy;
}
`) + "\n",
    solution: js(`
function moveUp(list, index) {
  if (index === 0) return list;
  const copy = [...list];
  [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
  return copy;
}
`),
    tests: [
      { call: 'const a = ["x", "y", "z"]; const b = moveUp(a, 2); console.log(b, a);' },
      { call: 'const a = [1, 2]; console.log(moveUp(a, 0), moveUp(a, 1), a);' },
      { call: 'const a = ["p", "q", "r"]; const b = moveUp(a, 1); console.log(b, a, a === b);', hidden: true },
    ],
    explanation: "const copy = list doesn't copy: it's the same array. Spread it into a new one first.",
  },
  {
    kind: "pageMistake",
    prompt: "Typing in the box should filter the list, but the list stays complete whatever you type. One line is wrong. Which one?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";
const ALL = ["red", "green", "blue"];
export default function App() {
  const [q, setQ] = useState("");
  const [shown] = useState(ALL.filter((c) => c.includes(q)));
  return (
    <>
      <input value={q} onChange={(e) => setQ(e.target.value)} />
      <ul>{shown.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}
`),
    },
    wrongLine: 5,
    fixed: "  const shown = ALL.filter((c) => c.includes(q));",
    check: chk('await type($("input"), "re"); return [...document.querySelectorAll("li")].map((li) => li.textContent).join(",") === "red,green";'),
    explanation: "useState uses its argument only on the first render, so shown never changes. The filtered list isn't state: calculate it every render.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks \"Like\" on Budi's post twice. What does the page show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Post({ post, onLike }) {
  return (
    <li>
      {post.author}: {post.likes} <button onClick={() => onLike(post.id)}>Like</button>
    </li>
  );
}

export default function App() {
  const [posts, setPosts] = useState([
    { id: 1, author: "Ana", likes: 0 },
    { id: 2, author: "Budi", likes: 5 },
  ]);
  function like(id) {
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));
  }
  return <ul>{posts.map((p) => <Post key={p.id} post={p} onLike={like} />)}</ul>;
}
`),
    },
    expression: q('const b = $$("li button")[1]; await click(b); await click($$("li button")[1]); return $$("li").map((li) => li.firstChild.textContent + li.childNodes[1].textContent + li.childNodes[2].textContent).join(" | ");'),
    options: ["Ana: 0 | Budi: 7", "Ana: 0 | Budi: 6", "Ana: 2 | Budi: 5", "Ana: 1 | Budi: 6"],
    explanation: "The state lives in App; Post calls like with its id, and map makes a new object for Budi's post only.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks \"Remove first\". What text do the rows show then, and which row's box has \"x\" (typed into Ana's row before the click)?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [people, setPeople] = useState([{ id: 1, n: "Ana" }, { id: 2, n: "Budi" }, { id: 3, n: "Citra" }]);
  return (
    <>
      {people.map((p) => (
        <p key={p.id}>
          <span>{p.n}</span> <input />
        </p>
      ))}
      <button onClick={() => setPeople(people.slice(1))}>Remove first</button>
    </>
  );
}
`),
    },
    expression: q('Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call($("p input"), "x"); await click($("button")); const names = $$("p span").map((s) => s.textContent).join(","); const withX = $$("p").find((p) => p.querySelector("input").value === "x"); return names + " | x in: " + (withX ? withX.querySelector("span").textContent : "none");'),
    options: ["Budi,Citra | x in: none", "Budi,Citra | x in: Budi", "Ana,Budi | x in: Ana", "Budi,Citra | x in: Citra"],
    explanation: "With id keys, Ana's whole row (and the \"x\" in it) is removed; Budi's and Citra's rows are kept as they were.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so submitting doesn't reload the page and the new tag is added to the end with a new array.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [tags, setTags] = useState(["html"]);
  const [text, setText] = useState("");
  function submit(e) {
    e.[___]();
    setTags([[___]tags, text]);
    setText("");
  }
  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>{tags.join(" ")}</p>
    </form>
  );
}
`),
    },
    answers: [["preventDefault"], ["..."]],
    check: chk('await type($("input"), "css"); let reloads = false; const spy = (e) => { if (!e.defaultPrevented) { reloads = true; e.preventDefault(); } }; window.addEventListener("submit", spy); $("form").requestSubmit(); window.removeEventListener("submit", spy); await settle(); return !reloads && $("p").textContent === "html css";'),
    explanation: "preventDefault stops the reload; the spread copies the old tags into the new array.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export default function App() {
  const [n] = useState(() => {
    console.log("starting value computed");
    return 1;
  });
  console.log("render with", n);
  return null;
}
`),
    },
    options: ["starting value computed\nrender with 1", "render with 1", "render with 1\nstarting value computed", "starting value computed"],
    explanation: "useState can take a function that computes the starting value. React calls it on the first render only, before the rest of the component runs.",
  },
];

CHALLENGE.push(
  {
    kind: "pageQuery",
    prompt: "The checker clicks the counter twice, then clicks \"Switch\". What does the counter show then?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

function Counter() {
  const [n, setN] = useState(0);
  return <button id="count" onClick={() => setN(n + 1)}>{n}</button>;
}

export default function App() {
  const [user, setUser] = useState("ana");
  return (
    <>
      <Counter key={user} />
      <button id="switch" onClick={() => setUser(user === "ana" ? "budi" : "ana")}>Switch</button>
    </>
  );
}
`),
    },
    expression: q('await click($("#count")); await click($("#count")); await click($("#switch")); return $("#count").textContent;'),
    options: ["0", "2", "1"],
    explanation: "A different key makes React treat it as a different component: the old Counter and its state are thrown away and a new one starts at 0. Changing a key on purpose is how you reset a component.",
  },
  {
    kind: "output",
    code: js(`
const scores = [3, 1, 2];
const sorted = scores.toSorted((a, b) => a - b);
const fixed = scores.with(0, 9);
console.log(scores.join(""), sorted.join(""), fixed.join(""));
`),
    options: ["312 123 912", "123 123 912", "312 123 312", "912 123 912"],
    explanation: "toSorted and with return new arrays and leave the original alone, which is handy for state.",
  },
);

export const FULLSTACK_CH7: JsChapter = {
  chapterTitle: "Chapter 7: React Fundamentals",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
