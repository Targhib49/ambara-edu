/**
 * Front End Development with React and Next.js — Chapter 5: JavaScript in the
 * Browser (Dec 2026). Four lessons, each with a Warm-up and a Check, then the
 * Unit Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 5.
 *
 * DOM and event keys are what Chrome really does with the page (page-check.ts);
 * promise and error keys come from real Node, replayed in the app's runner.
 * The fetch pages carry a small pretend server (SERVER below) in index.html,
 * so they never touch the network: the preview has no backend, and checks
 * must give the same answer every time.
 */
import { md, js, ERROR, GUIDED_TAIL, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const html = js;
const css = js;
const SCRATCH_NOTE = "The box below runs JavaScript. Press **Run ▶** (or Ctrl/⌘ + Enter) and the output appears underneath.";

type Route = [status: number, body: unknown] | "offline";

/**
 * An inline script for index.html that answers fetch("/api/…") with canned
 * JSON after 20 ms. "offline" makes fetch reject, as a dropped connection does.
 * A 201 answers with its body merged with the request's JSON body.
 *
 * A comment above it lists the answers in plain words. Questions show only
 * the comment (fullstack-build.ts drops <script data-pretend-server>), so
 * the server's code doesn't bury the code the question is about.
 */
function SERVER(routes: Record<string, Route>): string {
  const answers = Object.entries(routes).map(([req, r]) =>
    r === "offline" ? `${req} → no answer (as if offline)` : `${req} → ${r[0]} ${JSON.stringify(r[1])}${r[0] === 201 ? ", plus the fields sent" : ""}`,
  );
  answers.push('anything else → 404 {"error":"Not found"}');
  return `<!-- Pretend server (answers after 20 ms):\n${answers.map((a) => "     " + a).join("\n")} -->\n` + js(`
<script data-pretend-server>
  // The pretend server itself: there is no real backend in this preview.
  (() => {
    const routes = ${JSON.stringify(routes)};
    window.fetch = async (url, options = {}) => {
      await new Promise((r) => setTimeout(r, 20));
      const route = routes[(options.method || "GET").toUpperCase() + " " + url];
      if (route === "offline") throw new TypeError("Failed to fetch");
      if (!route) return Response.json({ error: "Not found" }, { status: 404 });
      const body = route[0] === 201 && options.body ? { ...route[1], ...JSON.parse(options.body) } : route[1];
      return Response.json(body, { status: route[0] });
    };
  })();
</script>
`);
}

// ───────────────────────────────────────────────────────────── Lesson 1

const SESSIONS_HTML = html(`
<h1>This week</h1>
<p id="summary"></p>
<ul id="list"></ul>
`);
const SESSIONS_CSS = css(`
.paid { color: #15803d; }
.paid::after { content: " (paid)"; }
`) + "\n";
const SESSIONS_DATA = js(`
const sessions = [
  { day: "Mon", subject: "Math", paid: true },
  { day: "Wed", subject: "Python", paid: false },
  { day: "Fri", subject: "CSS", paid: true },
];
const list = document.querySelector("#list");
`);
const SESSIONS_1 = js(`
for (const s of sessions) {
  const li = document.createElement("li");
  li.textContent = s.day + ": " + s.subject;
  list.append(li);
}
`);
const SESSIONS_2 = js(`
for (const s of sessions) {
  const li = document.createElement("li");
  li.textContent = s.day + ": " + s.subject;
  if (s.paid) li.classList.add("paid");
  list.append(li);
}
`);
const SESSIONS_3 = SESSIONS_2 + "\n" + js(`
const paid = sessions.filter((s) => s.paid).length;
document.querySelector("#summary").textContent = paid + " of " + sessions.length + " paid";
`);

const L1: LessonSource = {
  title: "1. The DOM",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Everything a user sees on a web page is a tree of objects called the **DOM** (Document Object Model). JavaScript changes the page by changing that tree: adding a row, showing an error, ticking a box. React does the same thing for you later in the course, so knowing what it does underneath makes React much easier to understand.",
      "",
      "**You will learn:**",
      "- finding elements: `querySelector`, `querySelectorAll`, `closest`",
      "- reading and changing text, classes, attributes and styles",
      "- why `textContent` is safe and `innerHTML` can be dangerous",
      "- creating, adding and removing elements, and building a list from data",
      "",
      "## The tree",
      "",
      "The browser turns this HTML:",
      "",
      "```html",
      "<ul id=\"tutors\">",
      "  <li class=\"tutor\">Rina</li>",
      "  <li class=\"tutor away\">Budi</li>",
      "</ul>",
      "```",
      "",
      "into objects: a `ul` element with two `li` children, each with a text node inside. `document` is the root, and every element has properties (`id`, `className`, `textContent`, `children`, `parentElement`…) and methods.",
      "",
      "## Finding elements",
      "",
      "| call | returns |",
      "|---|---|",
      "| `document.querySelector(\"css selector\")` | the **first** match, or `null` |",
      "| `document.querySelectorAll(\"css selector\")` | **all** matches (a NodeList; may be empty) |",
      "| `document.getElementById(\"total\")` | the element with that id, or `null` |",
      "| `el.querySelector(...)` | searches only inside `el` |",
      "| `el.closest(\"selector\")` | `el` itself or its nearest ancestor that matches |",
      "",
      "The selectors are the CSS selectors from Chapter 3. A NodeList has `length`, `forEach` and indexes, but not `map` or `filter`: spread it into an array first with `[...list]`."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<ul id="tutors">
  <li class="tutor">Rina</li>
  <li class="tutor away">Budi</li>
  <li class="tutor">Sari</li>
</ul>
`),
        "script.js": js(`
const first = document.querySelector(".tutor");
console.log("first:", first.textContent);

const all = document.querySelectorAll(".tutor");
console.log("count:", all.length);

const names = [...all].map((li) => li.textContent);
console.log(names);

console.log(document.querySelector(".teacher"));
`),
      },
    },
    md(
      "The last line prints `null`: nothing matches `.teacher`. Reading a property of `null` throws (\"Cannot read properties of null\"), the most common DOM error there is. When an element may be missing, check first: `if (el) { ... }`, or `el?.textContent`.",
      "",
      "## Changing elements",
      "",
      "- **Text**: `el.textContent = \"Saved\"` replaces everything inside `el` with plain text.",
      "- **Classes**: `el.classList.add(\"done\")`, `.remove(\"done\")`, `.toggle(\"done\")`, `.contains(\"done\")`. Prefer classes over inline styles: the look stays in CSS.",
      "- **Attributes**: `el.setAttribute(\"href\", \"/help\")`, `el.getAttribute(\"href\")`, `el.removeAttribute(\"disabled\")`. Common ones are properties too: `link.href`, `img.src`, `input.value`, `button.disabled`.",
      "- **Data attributes**: `<li data-id=\"7\">` is read as `li.dataset.id`. It's always a **string**.",
      "- **Styles**: `el.style.color = \"red\"` sets an inline style (camelCase: `el.style.backgroundColor`)."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<p id="status">Not saved</p>
<a id="help" href="/help">Help</a>
<ul>
  <li data-id="7" data-price="50000">Math, 60 min</li>
</ul>
`),
        "style.css": css(`
.ok { color: #15803d; font-weight: bold; }
`) + "\n",
        "script.js": js(`
const status = document.querySelector("#status");
status.textContent = "Saved";
status.classList.add("ok");
console.log(status.className);

const help = document.querySelector("#help");
help.setAttribute("href", "/faq");
console.log(help.getAttribute("href"));

const li = document.querySelector("li");
console.log(li.dataset.id, typeof li.dataset.price);
console.log(Number(li.dataset.price) * 2);
`),
      },
    },
    md(
      "## textContent or innerHTML?",
      "",
      "`innerHTML` reads and writes the element's content **as HTML**: the browser parses the string and builds elements from it. `textContent` treats the string as **text**: a `<` is just a character.",
      "",
      "That makes `innerHTML` dangerous with anything a user typed. If a user's \"name\" is `<img src=x onerror=\"stealCookies()\">`, putting it into `innerHTML` runs their code in every visitor's browser. This attack is called **cross-site scripting (XSS)**. Use `textContent` (or `createElement`) for data, and keep `innerHTML` for HTML you wrote yourself.",
      "",
      "See the difference with a harmless string:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<p id="a"></p>
<p id="b"></p>
`),
        "script.js": js(`
const comment = "I <b>love</b> this course";
document.querySelector("#a").textContent = comment;
document.querySelector("#b").innerHTML = comment;
console.log(document.querySelectorAll("b").length);
`),
      },
    },
    md(
      "The first paragraph shows the tags as text; the second made a real `<b>` element.",
      "",
      "## Creating and removing elements",
      "",
      "```js",
      "const li = document.createElement(\"li\"); // a new, detached element",
      "li.textContent = \"Fri: CSS\";",
      "list.append(li);         // add as the last child (also: prepend, before, after)",
      "li.remove();             // take it out of the page",
      "list.replaceChildren();  // empty the list",
      "```",
      "",
      "A new element isn't on the page until you add it somewhere. The usual pattern is **render from data**: keep the data in an array, and build the elements from it. When the data changes, empty the container and build again. That's exactly the idea React automates in Chapter 7.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A session list from data",
      intro: "You'll turn an array of sessions into a list on the page, the way most pages show data from a server. " + "Do one step, then press **✓ Check step**: your page is loaded and checked. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.",
      starterFiles: {
        "index.html": SESSIONS_HTML,
        "style.css": SESSIONS_CSS,
        "script.js": SESSIONS_DATA + "\n\n// Step 1: add one <li> per session, like \"Mon: Math\"\n",
      },
      steps: [
        {
          title: "One item per session",
          instructions: "For each session, create an `<li>` whose text is the day, a colon and a space, and the subject (`Mon: Math`), and append it to `list`.",
          hints: ["`for (const s of sessions) { ... }`", "`const li = document.createElement(\"li\");` then `li.textContent = s.day + \": \" + s.subject;` and `list.append(li);`"],
          domChecks: [
            { test: 'const li = $$("#list li"); return li.length === 3;', message: "#list should have one <li> per session (3)" },
            { test: 'const li = $$("#list li"); return li[0].textContent === "Mon: Math" && li[1].textContent === "Wed: Python" && li[2].textContent === "Fri: CSS";', message: "The items should read Mon: Math, Wed: Python and Fri: CSS, in that order" },
          ],
          solution: { "index.html": SESSIONS_HTML, "style.css": SESSIONS_CSS, "script.js": SESSIONS_DATA + "\n\n" + SESSIONS_1 + "\n" },
        },
        {
          title: "Mark the paid ones",
          instructions: "Give the `<li>` of every paid session the class `paid` (the stylesheet already makes those green).",
          hints: ["Inside the loop, before appending: `if (s.paid) ...`", "`li.classList.add(\"paid\");`"],
          domChecks: [
            { test: 'const li = $$("#list li"); return li.length === 3 && li[0].classList.contains("paid") && !li[1].classList.contains("paid") && li[2].classList.contains("paid");', message: "Mon and Fri are paid and should have the class paid; Wed shouldn't" },
          ],
          solution: { "index.html": SESSIONS_HTML, "style.css": SESSIONS_CSS, "script.js": SESSIONS_DATA + "\n\n" + SESSIONS_2 + "\n" },
        },
        {
          title: "A summary line",
          instructions: "Set the text of `#summary` to how many sessions are paid out of how many there are: `2 of 3 paid`. Count from the data, so it stays right when the array changes.",
          hints: ["`sessions.filter((s) => s.paid).length` counts the paid ones.", "`document.querySelector(\"#summary\").textContent = paid + \" of \" + sessions.length + \" paid\";`"],
          domChecks: [{ test: 'return $("#summary").textContent === "2 of 3 paid";', message: "#summary should say 2 of 3 paid" }],
          solution: { "index.html": SESSIONS_HTML, "style.css": SESSIONS_CSS, "script.js": SESSIONS_DATA + "\n\n" + SESSIONS_3 + "\n" },
        },
      ],
    },
  ],
};

const TUTORS_HTML = html(`
<ul id="tutors">
  <li class="tutor" data-id="1">Rina</li>
  <li class="tutor away" data-id="2">Budi</li>
  <li class="tutor" data-id="3">Sari</li>
</ul>
`);

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "pageConsole",
      files: { "index.html": TUTORS_HTML, "script.js": 'console.log(document.querySelector(".tutor").textContent);' },
      options: ["Rina", "Budi", "Sari", "Rina,Budi,Sari"],
      explanation: "querySelector returns only the first match.",
      hints: ["querySelector or querySelectorAll?", "Which .tutor comes first in the page?"],
    },
    {
      kind: "choice",
      prompt: "You show a comment that a user typed. Which is safe?",
      options: ["el.textContent = comment", "el.innerHTML = comment", "el.innerHTML += comment", "document.write(comment)"],
      answer: 0,
      explanation: "textContent never parses HTML, so a comment containing tags or scripts stays plain text. The others let the comment run code (XSS).",
      hints: ["Which one treats the string as plain text?", "innerHTML parses the string as HTML."],
    },
    {
      kind: "pageQuery",
      prompt: "After this page loads, what is the button's `className`?",
      files: {
        "index.html": '<button class="btn">Save</button>',
        "script.js": js(`
const b = document.querySelector("button");
b.classList.add("primary");
b.classList.toggle("btn");
b.classList.toggle("loading");
`),
      },
      expression: 'document.querySelector("button").className',
      options: ["primary loading", "btn primary loading", "btn primary", "primary"],
      explanation: "add puts primary on; toggle takes btn off (it was there) and puts loading on (it wasn't).",
      hints: ["toggle removes a class that's there and adds one that isn't.", "Start with btn, then follow each line."],
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": '<ul id="list"><li>a</li></ul>',
        "script.js": js(`
const list = document.querySelector("#list");
const li = document.createElement("li");
li.textContent = "b";
console.log(list.children.length);
list.append(li);
console.log(list.children.length);
`),
      },
      options: ["1\n2", "2\n2", "1\n1", "0\n1"],
      explanation: "createElement makes a detached element; it joins the list only when appended.",
      hints: ["Is a new element on the page as soon as you create it?", "What does append do?"],
    },
    {
      kind: "choice",
      prompt: "What does `document.querySelector(\"#cart\")` return when no element has the id `cart`?",
      options: ["null", "undefined", "an empty NodeList", "It throws an error"],
      answer: 0,
      explanation: "No match gives null, and reading a property of null is what throws.",
      hints: ["It doesn't throw by itself.", "The value means \"no object\"."],
    },
  ],
  check: [
    {
      kind: "pageConsole",
      files: { "index.html": TUTORS_HTML, "script.js": 'const li = document.querySelector(".away");\nconsole.log(li.dataset.id + 1);' },
      options: ["21", "3", "NaN", "undefined1"],
      explanation: "dataset values are strings, so + joins \"2\" and 1 into \"21\". Use Number(li.dataset.id) for arithmetic.",
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": '<ul id="list"><li>a</li><li>b</li></ul>',
        "script.js": js(`
const list = document.querySelector("#list");
const found = list.querySelectorAll("li");
list.append(document.createElement("li"));
console.log(found.length, list.children.length);
`),
      },
      options: ["2 3", "3 3", "2 2", "3 2"],
      explanation: "querySelectorAll returns a snapshot taken when it ran; children is live and sees the new li.",
    },
    {
      kind: "pageQuery",
      prompt: "After this page loads, how many `<b>` elements are in the document?",
      files: {
        "index.html": '<p id="a"></p>\n<p id="b"></p>',
        "script.js": js(`
const msg = "<b>Sale</b> today";
document.querySelector("#a").textContent = msg;
document.querySelector("#b").textContent = msg;
`),
      },
      expression: 'document.querySelectorAll("b").length',
      options: ["0", "1", "2"],
      explanation: "textContent never creates elements: both paragraphs show the tags as text.",
    },
    {
      kind: "pageMistake",
      prompt: "This should list the three tutors. One line is wrong. Which one?",
      files: {
        "index.html": '<ul id="tutors"></ul>',
        "script.js": js(`
const names = ["Rina", "Budi", "Sari"];
const list = document.querySelector("#tutors");
for (const name of names) {
  const li = document.createElement("li");
  li.textContent = name;
  list.append(name.li);
}
`),
      },
      file: "script.js",
      wrongLine: 6,
      fixed: "  list.append(li);",
      check: 'return $$("#tutors li").length === 3;',
      explanation: "The element to add is li. name.li is undefined, and append(undefined) adds the text \"undefined\" instead of the item.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the box gets the class `hidden` and red text.",
      files: {
        "index.html": '<div id="box">Notice</div>',
        "script.js": js(`
const box = document.querySelector("#box");
box.classList.[___]("hidden");
box.[___].color = "red";
`),
      },
      file: "script.js",
      answers: [["add", "toggle"], ["style"]],
      check: 'const b = $("#box"); return b.classList.contains("hidden") && b.style.color === "red";',
      explanation: "classList.add (or toggle, since it isn't there yet) adds the class; el.style sets inline styles.",
    },
    {
      kind: "multi",
      prompt: "Which of these are safe ways to put text that a user typed onto the page?",
      options: ["el.textContent = text", "el.append(text)", "el.innerHTML = text", "el.insertAdjacentHTML(\"beforeend\", text)"],
      answer: [0, 1],
      explanation: "append with a string adds a text node; textContent sets text. innerHTML and insertAdjacentHTML parse the string as HTML.",
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": '<ul id="tasks">\n  <li>Read <button>Delete</button></li>\n</ul>',
        "script.js": js(`
const btn = document.querySelector("button");
console.log(btn.closest("li").tagName, btn.closest("ul").id);
`),
      },
      options: ["LI tasks", "li tasks", "BUTTON tasks", "LI null"],
      explanation: "closest walks up from the element to the nearest match. tagName is upper case for HTML elements.",
    },
    {
      kind: "pageQuery",
      prompt: "After this page loads, what does the list say?",
      files: {
        "index.html": '<ul id="list"><li>old</li></ul>',
        "script.js": js(`
const items = ["Math", "CSS"];
const list = document.querySelector("#list");
list.replaceChildren();
for (const item of items) {
  const li = document.createElement("li");
  li.textContent = item;
  list.prepend(li);
}
`),
      },
      expression: '[...document.querySelectorAll("#list li")].map((li) => li.textContent).join(", ")',
      options: ["CSS, Math", "Math, CSS", "old, Math, CSS", "old, CSS, Math"],
      explanation: "replaceChildren() empties the list; prepend puts each new item first, so CSS ends up before Math.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your page is loaded, the checker types and clicks the way a user would, and looks at the result. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

const TODO_HTML = html(`
<h1>To-do</h1>
<form id="add">
  <input id="task" placeholder="New task" />
  <button>Add</button>
</form>
<ul id="tasks"></ul>
<p id="left"></p>
`);
const TODO_CSS = css(`
#tasks li { display: flex; gap: 8px; align-items: center; }
.delete { border: 0; background: none; color: #b91c1c; cursor: pointer; }
`) + "\n";
const TODO_HEAD = js(`
const form = document.querySelector("#add");
const input = document.querySelector("#task");
const tasks = document.querySelector("#tasks");
`);
const TODO_1 = TODO_HEAD + "\n\n" + js(`
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = input.value;
  tasks.append(li);
  input.value = "";
});
`);
const TODO_2 = TODO_HEAD + "\n\n" + js(`
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  const li = document.createElement("li");
  li.textContent = text;
  tasks.append(li);
  input.value = "";
});
`);
const TODO_3 = TODO_HEAD + "\n\n" + js(`
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  const li = document.createElement("li");
  li.textContent = text;
  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "✕";
  li.append(del);
  tasks.append(li);
  input.value = "";
});

tasks.addEventListener("click", (e) => {
  const del = e.target.closest(".delete");
  if (del) del.closest("li").remove();
});
`);
const TODO_4 = TODO_HEAD + "\nconst left = document.querySelector(\"#left\");\n\n" + js(`
function updateLeft() {
  left.textContent = tasks.children.length + " left";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  const li = document.createElement("li");
  li.textContent = text;
  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "✕";
  li.append(del);
  tasks.append(li);
  input.value = "";
  updateLeft();
});

tasks.addEventListener("click", (e) => {
  const del = e.target.closest(".delete");
  if (del) {
    del.closest("li").remove();
    updateLeft();
  }
});
`);
/**
 * A check helper: adds a task the way a user would. A listener on window runs
 * after the student's (submit bubbles up to it): if their code didn't cancel
 * the submit, it says so and cancels it, so the preview doesn't navigate away.
 */
const ADD = 'const add = async (t) => { let reloads = false; const spy = (e) => { if (!e.defaultPrevented) { reloads = true; e.preventDefault(); } }; window.addEventListener("submit", spy); $("#task").value = t; $("#add").requestSubmit(); window.removeEventListener("submit", spy); if (reloads) throw new Error("The form reloaded the page: call e.preventDefault() first in your submit listener"); await wait(30); };';

const L2: LessonSource = {
  title: "2. Events",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A page reacts to people through **events**: a click, a key press, typing in a field, sending a form. Your code says \"when this happens to this element, run this function\". Every button in every app you'll build works this way, React's `onClick` included.",
      "",
      "**You will learn:**",
      "- `addEventListener` and the event object",
      "- the events you'll use most: `click`, `input`, `change`, `submit`, `keydown`",
      "- stopping a form from reloading the page with `preventDefault`",
      "- how events **bubble** up the tree, and **event delegation**: one listener for many elements",
      "",
      "## Listening",
      "",
      "```js",
      "button.addEventListener(\"click\", (event) => {",
      "  console.log(\"clicked!\");",
      "});",
      "```",
      "",
      "The function (the **listener** or **handler**) runs every time the event happens, and gets an **event object** describing it. Pass the function itself: `addEventListener(\"click\", save)`, not `save()`, which would call it at once and pass its result.",
      "",
      "Click the buttons in the preview. The script keeps the count in a variable and shows it on the page:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<button id="minus">−</button>
<span id="count">0</span>
<button id="plus">+</button>
`),
        "style.css": css(`
#count { display: inline-block; min-width: 2em; text-align: center; font-size: 1.5rem; }
`) + "\n",
        "script.js": js(`
let count = 0;
const shown = document.querySelector("#count");

function render() {
  shown.textContent = count;
}

document.querySelector("#plus").addEventListener("click", () => {
  count++;
  render();
});
document.querySelector("#minus").addEventListener("click", () => {
  if (count > 0) count--;
  render();
});
`),
      },
    },
    md(
      "The pattern is the same as in the last lesson: keep the **state** (`count`) in JavaScript, change it in the handler, then **render** it to the page.",
      "",
      "## The event object",
      "",
      "- `event.target`: the element the event happened on (the one actually clicked or typed in).",
      "- `event.currentTarget`: the element whose listener is running.",
      "- `event.type`: `\"click\"`, `\"input\"`…",
      "- For keys: `event.key` (`\"Enter\"`, `\"a\"`, `\"Escape\"`). For inputs, read `event.target.value` (always a string).",
      "",
      "The `input` event fires on every change to a field's value; `change` fires when the user commits it (leaves the field, or picks an option). Type in the field:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<label>Your name <input id="name" /></label>
<p id="hello">Hello, stranger!</p>
<p><span id="chars">0</span>/20 characters</p>
`),
        "script.js": js(`
const name = document.querySelector("#name");
name.addEventListener("input", (event) => {
  const value = event.target.value.trim();
  document.querySelector("#hello").textContent = "Hello, " + (value || "stranger") + "!";
  document.querySelector("#chars").textContent = event.target.value.length;
});
`),
      },
    },
    md(
      "## Forms: submit and preventDefault",
      "",
      "Listen for `submit` on the **form**, not `click` on its button: `submit` also fires when the user presses Enter in a field, and only after the browser's built-in validation (Chapter 2) has passed.",
      "",
      "By default a submitted form sends a request and **loads a new page**. When JavaScript handles the form itself, call `event.preventDefault()` first to cancel that. (Forgetting it is a classic bug: the page flashes and your data disappears.)",
      "",
      "`new FormData(form)` reads every named field at once; `Object.fromEntries(new FormData(form))` turns it into a plain object."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<form id="booking">
  <label>Subject
    <select name="subject">
      <option>Math</option>
      <option>Python</option>
    </select>
  </label>
  <label>Minutes <input name="minutes" type="number" value="60" min="30" required /></label>
  <button>Book</button>
</form>
<p id="result"></p>
`),
        "script.js": js(`
const form = document.querySelector("#booking");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  console.log(data);
  document.querySelector("#result").textContent = "Booked " + data.subject + " for " + data.minutes + " minutes";
});
`),
      },
    },
    md(
      "Press **Book**, then look at the console under the preview: every value from a form is a string, `minutes` included.",
      "",
      "## Bubbling and delegation",
      "",
      "An event doesn't stop at the element it happened on. After running that element's listeners it **bubbles** up: to the parent, the grandparent, and so on up to `document`, running their listeners too. `event.stopPropagation()` stops it climbing further (use it rarely).",
      "",
      "Bubbling makes **event delegation** possible: instead of a listener on every button in a list, put **one** listener on the list and ask which button was clicked with `event.target.closest(...)`. It works for items added later, too, which per-button listeners don't."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<ul id="menu">
  <li><button data-subject="math">Math</button></li>
  <li><button data-subject="python">Python</button></li>
</ul>
<button id="more">Add CSS</button>
`),
        "script.js": js(`
const menu = document.querySelector("#menu");

// One listener for every button in the menu, now and later.
menu.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return; // a click between the buttons
  console.log("picked", button.dataset.subject);
});

document.querySelector("#more").addEventListener("click", () => {
  const li = document.createElement("li");
  li.innerHTML = '<button data-subject="css">CSS</button>';
  menu.append(li);
});
`),
      },
    },
    md(
      "Click *Add CSS*, then the new **CSS** button: the menu's listener handles it although the button didn't exist when the listener was added. (The `innerHTML` here is HTML written by us, not by a user, so it's safe.)",
      "",
      "Two more options you'll meet: `addEventListener(\"click\", fn, { once: true })` runs the listener only the first time, and `removeEventListener(\"click\", fn)` removes it again (pass the same function).",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A to-do list",
      intro: "You'll build a small to-do list with a form, delete buttons and a counter: the events almost every app needs. " + WEB_TAIL,
      starterFiles: {
        "index.html": TODO_HTML,
        "style.css": TODO_CSS,
        "script.js": TODO_HEAD + "\n\n// Step 1: when the form is submitted, add the task to the list\n",
      },
      steps: [
        {
          title: "Add a task",
          instructions: "Listen for `submit` on the form. Stop the page from reloading, add an `<li>` with the input's text to `#tasks`, and empty the input.",
          hints: ["`form.addEventListener(\"submit\", (e) => { ... });`", "First line inside: `e.preventDefault();`", "Then create the li, set its `textContent` to `input.value`, append it, and set `input.value = \"\";`"],
          domChecks: [
            { test: ADD + ' await add("Read chapter 5"); const li = $$("#tasks li"); return li.length === 1 && li[0].textContent.startsWith("Read chapter 5");', message: "Submitting the form should add an item that says Read chapter 5" },
            { test: 'return $("#task").value === "";', message: "Empty the input after adding the task" },
          ],
          solution: { "index.html": TODO_HTML, "style.css": TODO_CSS, "script.js": TODO_1 + "\n" },
        },
        {
          title: "No empty tasks",
          instructions: "Trim the text, and if nothing is left, don't add anything.",
          hints: ["`const text = input.value.trim();`", "`if (text === \"\") return;`"],
          domChecks: [
            { test: ADD + ' await add("   "); return $$("#tasks li").length === 0;', message: "A task of only spaces shouldn't be added" },
            { test: ADD + ' await add("  Buy milk "); const li = $$("#tasks li"); return li.length === 1 && li[0].textContent.startsWith("Buy milk");', message: "Tasks should still be added, with the spaces trimmed" },
          ],
          solution: { "index.html": TODO_HTML, "style.css": TODO_CSS, "script.js": TODO_2 + "\n" },
        },
        {
          title: "Delete with one listener",
          instructions: "Give each new `<li>` a button with the class `delete` and the text `✕`. Then add **one** click listener on `#tasks` that removes the item whose delete button was clicked.",
          hints: ["Create the button like the li: `const del = document.createElement(\"button\"); del.className = \"delete\";` and `li.append(del);`", "In the list's listener: `const del = e.target.closest(\".delete\");`", "`if (del) del.closest(\"li\").remove();`"],
          domChecks: [
            { test: ADD + ' await add("Alpha"); await add("Beta"); const btn = $("#tasks li .delete"); if (!btn) return false; btn.click(); await wait(20); const li = $$("#tasks li"); return li.length === 1 && li[0].textContent.startsWith("Beta");', message: "Clicking an item's ✕ (class delete) should remove that item" },
          ],
          solution: { "index.html": TODO_HTML, "style.css": TODO_CSS, "script.js": TODO_3 + "\n" },
        },
        {
          title: "Tasks left",
          instructions: "Keep `#left` showing how many tasks there are, like `2 left`. Update it after adding and after deleting.",
          hints: ["Write a small function: `function updateLeft() { left.textContent = tasks.children.length + \" left\"; }`", "Call it at the end of both listeners."],
          domChecks: [
            { test: ADD + ' await add("Alpha"); await add("Beta"); return $("#left").textContent === "2 left";', message: "After adding two tasks, #left should say 2 left" },
            { test: '$("#tasks li .delete").click(); await wait(20); return $("#left").textContent === "1 left";', message: "After deleting one, #left should say 1 left" },
          ],
          solution: { "index.html": TODO_HTML, "style.css": TODO_CSS, "script.js": TODO_4 + "\n" },
        },
      ],
    },
  ],
};

const NEST_HTML = html(`
<div id="outer">
  <p id="middle">
    <button id="inner">Go</button>
  </p>
</div>
`);

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "The checker clicks the button three times. What does the page show then?",
      files: {
        "index.html": '<button>Like</button> <span id="n">0</span>',
        "script.js": js(`
let likes = 0;
document.querySelector("button").addEventListener("click", () => {
  likes++;
  document.querySelector("#n").textContent = likes;
});
`),
      },
      expression: '($("button").click(), $("button").click(), $("button").click(), $("#n").textContent)',
      options: ["3", "1", "0", "111"],
      explanation: "The listener runs once per click, and likes goes 1, 2, 3.",
      hints: ["How many times does the listener run?", "likes is a number, so ++ adds 1."],
    },
    {
      kind: "choice",
      prompt: "Which event should you listen for to handle a sign-in form, so Enter in the password field works too?",
      options: ["submit on the form", "click on the button", "keydown on the password field", "change on the form"],
      answer: 0,
      explanation: "submit fires for the button and for Enter, after the browser's validation.",
      hints: ["Pressing Enter doesn't click anything.", "Which event belongs to the form itself?"],
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": NEST_HTML,
        "script.js": js(`
document.querySelector("#outer").addEventListener("click", () => console.log("outer"));
document.querySelector("#inner").addEventListener("click", () => console.log("inner"));
document.querySelector("#inner").click();
`),
      },
      options: ["inner\nouter", "outer\ninner", "inner", "outer"],
      explanation: "The click happens on the button first, then bubbles up to the div.",
      hints: ["Where does the click start?", "Bubbling goes up the tree."],
    },
    {
      kind: "choice",
      prompt: "Your form handler adds a row, but the row vanishes at once and the page flashes. What's missing?",
      options: ["event.preventDefault()", "event.stopPropagation()", "return false at the end of the HTML", "a type=\"button\" on the form"],
      answer: 0,
      explanation: "Without preventDefault the browser still submits the form and loads the page again, losing your change.",
      hints: ["What does a browser do with a submitted form by default?", "You need to cancel the default action."],
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": '<input id="age" value="17" />',
        "script.js": js(`
const age = document.querySelector("#age");
console.log(age.value + 1);
`),
      },
      options: ["171", "18", "NaN", "undefined"],
      explanation: "An input's value is always a string, so + joins. Use Number(age.value) to add.",
      hints: ["What type is an input's value?", "+ with a string joins text."],
    },
  ],
  check: [
    {
      kind: "pageConsole",
      files: {
        "index.html": NEST_HTML,
        "script.js": js(`
document.querySelector("#outer").addEventListener("click", (e) => {
  console.log(e.target.id, e.currentTarget.id);
});
document.querySelector("#inner").click();
`),
      },
      options: ["inner outer", "outer outer", "inner inner", "outer inner"],
      explanation: "target is where the click happened (the button); currentTarget is the element whose listener is running (the div).",
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": NEST_HTML,
        "script.js": js(`
document.querySelector("#outer").addEventListener("click", () => console.log("outer"));
document.querySelector("#middle").addEventListener("click", (e) => {
  console.log("middle");
  e.stopPropagation();
});
document.querySelector("#inner").addEventListener("click", () => console.log("inner"));
document.querySelector("#inner").click();
`),
      },
      options: ["inner\nmiddle", "inner\nmiddle\nouter", "middle", "inner"],
      explanation: "The event bubbles from the button to the p, whose listener stops it before it reaches the div.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker clicks the button twice. What does the page show then?",
      files: {
        "index.html": '<button>Claim</button> <span id="n">0</span>',
        "script.js": js(`
let n = 0;
document.querySelector("button").addEventListener("click", () => {
  n++;
  document.querySelector("#n").textContent = n;
}, { once: true });
`),
      },
      expression: '($("button").click(), $("button").click(), $("#n").textContent)',
      options: ["1", "2", "0", "11"],
      explanation: "{ once: true } removes the listener after its first run, so the second click does nothing.",
    },
    {
      kind: "pageMistake",
      prompt: "Clicking Save should show \"Saved\", but the page shows it before anyone clicks, and clicking does nothing. One line is wrong. Which one?",
      files: {
        "index.html": '<button id="save">Save</button>\n<p id="msg"></p>',
        "script.js": js(`
function save() {
  document.querySelector("#msg").textContent = "Saved";
}
document.querySelector("#save").addEventListener("click", save());
`),
      },
      file: "script.js",
      wrongLine: 4,
      fixed: 'document.querySelector("#save").addEventListener("click", save);',
      check: 'if ($("#msg").textContent !== "") return false; $("#save").click(); return $("#msg").textContent === "Saved";',
      explanation: "save() calls the function at once and passes its result (undefined) as the listener. Pass the function itself: save.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so one listener on the list removes whichever item's ✕ was clicked.",
      files: {
        "index.html": '<ul id="list">\n  <li>A <button class="x">✕</button></li>\n  <li>B <button class="x">✕</button></li>\n</ul>',
        "script.js": js(`
document.querySelector("#list").addEventListener("click", (e) => {
  const btn = e.[___].closest(".x");
  if (btn) btn.[___]("li").remove();
});
`),
      },
      file: "script.js",
      answers: [["target"], ["closest"]],
      check: '$$("#list .x")[1].click(); const li = $$("#list li"); return li.length === 1 && li[0].textContent.startsWith("A");',
      explanation: "e.target is what was clicked; closest(\"li\") climbs from the button to its item. (e.currentTarget would be the list itself.)",
    },
    {
      kind: "multi",
      prompt: "Why put one listener on a list instead of one on each item's button?",
      options: ["It also works for items added later", "One listener instead of hundreds", "It makes clicks bubble", "It stops the form from submitting"],
      answer: [0, 1],
      explanation: "Events bubble anyway; delegation uses that to handle every item, present and future, in one place.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"Dewi\" into the field (firing an input event), then reads #out. What does it say?",
      files: {
        "index.html": '<input id="name" />\n<p id="out">?</p>',
        "script.js": js(`
document.querySelector("#name").addEventListener("change", (e) => {
  document.querySelector("#out").textContent = "Hi " + e.target.value;
});
`),
      },
      expression: '($("#name").value = "Dewi", $("#name").dispatchEvent(new Event("input", { bubbles: true })), $("#out").textContent)',
      options: ["?", "Hi Dewi", "Hi ", "Hi undefined"],
      explanation: "The listener waits for change, which only fires when the user commits the value (e.g. leaves the field). Typing alone fires input.",
    },
    {
      kind: "choice",
      prompt: "A keydown listener should submit a chat message when Enter is pressed. Which test is right?",
      options: ["event.key === \"Enter\"", "event.target === \"Enter\"", "event.type === \"Enter\"", "event.value === \"Enter\""],
      answer: 0,
      explanation: "event.key names the key; event.type is \"keydown\".",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const API_HELPERS = js(`
// Pretend requests: each answers after a short wait.
function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) resolve({ id: 1, name: "Dewi" });
      else reject(new Error("No user " + id));
    }, 30);
  });
}
function getSessions(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Math", "Python"]), 20);
  });
}
`);

const L3: LessonSource = {
  title: "3. Promises and async/await",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Loading data from a server takes time: tens of milliseconds, sometimes seconds. JavaScript runs on **one thread**, so it can't just stop and wait, or the whole page would freeze. Instead, slow work is **asynchronous**: you start it, carry on, and get the result later. Promises and `async`/`await` are how you write that without getting lost.",
      "",
      "**You will learn:**",
      "- why code that waits runs *later*, and in what order",
      "- what a Promise is, and `then` / `catch` / `finally`",
      "- `async` functions and `await`",
      "- running requests one after another or at the same time (`Promise.all`, `allSettled`, `race`)",
      "",
      "## Later means later",
      "",
      "`setTimeout(fn, ms)` asks the browser to run `fn` after at least `ms` milliseconds. Your code doesn't wait for it:"
    ),
    { kind: "example", code: js(`
console.log("1. order placed");
setTimeout(() => console.log("3. order ready"), 50);
console.log("2. waiting...");
`) },
    md(
      "Even `setTimeout(fn, 0)` runs after the current code has finished: the callback goes into a queue, and the **event loop** only takes the next job from the queue once the current one is done.",
      "",
      "## Promises",
      "",
      "A **Promise** is an object standing for a result that isn't ready yet. It's *pending*, then either **fulfilled** with a value or **rejected** with an error. You attach what happens next with `.then` (on success), `.catch` (on failure) and `.finally` (either way).",
      "",
      "You'll mostly *use* promises that APIs give you (`fetch` returns one), but making one shows how they work. The helpers below pretend to be requests to a server:"
    ),
    { kind: "example", code: API_HELPERS + "\n\n" + js(`
getUser(1)
  .then((user) => console.log("got", user.name))
  .catch((err) => console.log("failed:", err.message));

getUser(2)
  .then((user) => console.log("got", user.name))
  .catch((err) => console.log("failed:", err.message))
  .finally(() => console.log("done with user 2"));
`) },
    md(
      "Each `.then` returns a **new** promise for whatever its function returns, so steps chain: `getUser(1).then((u) => u.name).then((name) => ...)`. If any step throws or rejects, the chain skips ahead to the next `.catch`.",
      "",
      "## async and await",
      "",
      "Chains get hard to read. An `async` function lets you write the same thing top to bottom: `await promise` pauses **this function** (not the page) until the promise settles, then gives you its value, or throws its error so a normal `try`/`catch` can handle it."
    ),
    { kind: "example", code: API_HELPERS + "\n\n" + js(`
async function showDashboard(id) {
  try {
    const user = await getUser(id);
    const sessions = await getSessions(user.id);
    console.log(user.name + ": " + sessions.join(", "));
  } catch (err) {
    console.log("Could not load:", err.message);
  }
}

showDashboard(1);
showDashboard(2);
`) },
    md(
      "Notice the order: user 2 fails after 30 ms, before user 1's sessions arrive at 50 ms. Each call of an `async` function runs on its own; calling it doesn't wait for it to finish.",
      "",
      "Two rules that save hours:",
      "",
      "- An `async` function **always returns a promise**, even when it `return`s a plain value. To get the value, `await` it (inside another `async` function) or use `.then`.",
      "- `await` only works inside an `async` function (and at the top level of modules)."
    ),
    {
      kind: "mistake",
      title: "Forgetting await",
      code: API_HELPERS + "\n\n" + js(`
async function main() {
  const sessions = getSessions(1);
  console.log("sessions:", sessions.length);
}
main();
`),
      explain: "Without `await`, `sessions` is the promise itself, not the array. A promise has no `length`, so this prints `undefined` instead of failing loudly.",
      fix: API_HELPERS + "\n\n" + js(`
async function main() {
  const sessions = await getSessions(1);
  console.log("sessions:", sessions.length);
}
main();
`),
    },
    md(
      "## Microtasks run first",
      "",
      "Promise callbacks (`then`, and the code after an `await`) go into a **microtask** queue that is emptied as soon as the current code finishes, before any timer. So the order is: the rest of the current code, then all waiting promise callbacks, then timers:"
    ),
    { kind: "example", code: js(`
console.log("A");
setTimeout(() => console.log("D (timer)"), 0);
Promise.resolve().then(() => console.log("C (promise)"));
console.log("B");
`) },
    md(
      "## One after another, or all at once?",
      "",
      "`await` in a row runs requests **in sequence**: the second starts when the first is done. When they don't depend on each other, start them together and wait for all of them:",
      "",
      "| | settles when | rejects when |",
      "|---|---|---|",
      "| `Promise.all([a, b])` | all fulfil, giving an array of values in the **same order** | **any** rejects (with that error) |",
      "| `Promise.allSettled([a, b])` | all settle, giving `{ status, value \\| reason }` for each | never |",
      "| `Promise.race([a, b])` | the first one settles, either way | the first one to settle rejects |",
      "| `Promise.any([a, b])` | the first one fulfils | all reject |"
    ),
    { kind: "example", code: js(`
const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) => new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));

async function main() {
  const both = await Promise.all([wait(40, "user"), wait(10, "sessions")]);
  console.log(both);

  const results = await Promise.allSettled([wait(10, "ok"), fail(20, "server down")]);
  console.log(results.map((r) => r.status));

  const first = await Promise.race([wait(30, "slow"), wait(10, "fast")]);
  console.log(first);

  try {
    await Promise.all([wait(10, "a"), fail(5, "b broke")]);
  } catch (err) {
    console.log("all failed:", err.message);
  }
}
main();
`) },
    md(
      "`Promise.all` keeps the order you gave, not the order they finished: `user` comes first although it took longer. A dashboard that loads a user, their sessions and their invoices at once takes as long as the slowest request, instead of the sum of all three.",
      "",
      "A rejected promise that nobody catches is an **unhandled rejection**: it shows up as an error in the console (and crashes a Node server). Always end a chain with `.catch`, or `await` inside `try`:"
    ),
    { kind: "example", code: js(`
async function save() {
  throw new Error("Server said no");
}
console.log("saving...");
save().catch((err) => console.log("Could not save:", err.message));
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Loading a dashboard",
      intro: "You'll load a user and their sessions the way a real dashboard does: first in sequence, then at the same time, then with errors handled. " + GUIDED_TAIL,
      starterCode: API_HELPERS + "\n\n" + js(`
async function main() {
  // Step 1: await getUser(1) and print "Hello, Dewi"
}
main();
`) + "\n",
      steps: [
        {
          title: "Wait for the user",
          instructions: "In `main`, `await getUser(1)` and print `Hello, ` followed by the user's name.",
          hints: ["`const user = await getUser(1);`", "`console.log(\"Hello, \" + user.name);`"],
          solution: API_HELPERS + "\n\n" + js(`
async function main() {
  const user = await getUser(1);
  console.log("Hello, " + user.name);
}
main();
`),
        },
        {
          title: "Both at once",
          instructions: "The sessions don't need the user first. Load the user and the sessions together with `Promise.all([getUser(1), getSessions(1)])`, then print the greeting and, on a second line, `2 sessions`.",
          hints: ["`const [user, sessions] = await Promise.all([getUser(1), getSessions(1)]);`", "`console.log(sessions.length + \" sessions\");`"],
          solution: API_HELPERS + "\n\n" + js(`
async function main() {
  const [user, sessions] = await Promise.all([getUser(1), getSessions(1)]);
  console.log("Hello, " + user.name);
  console.log(sessions.length + " sessions");
}
main();
`),
        },
        {
          title: "When it fails",
          instructions: "Give `main` a parameter `id` and use it in both calls. Wrap the body in `try`/`catch`, printing `Error: ` and the message when it fails. Call `main(1)` and then `main(7)` (on separate lines).",
          hints: ["`async function main(id) { try { ... } catch (err) { console.log(\"Error: \" + err.message); } }`", "The two calls run at the same time; user 7 fails after 30 ms, after user 1 has loaded."],
          solution: API_HELPERS + "\n\n" + js(`
async function main(id) {
  try {
    const [user, sessions] = await Promise.all([getUser(id), getSessions(id)]);
    console.log("Hello, " + user.name);
    console.log(sessions.length + " sessions");
  } catch (err) {
    console.log("Error: " + err.message);
  }
}
main(1);
main(7);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "A delay helper",
      task: "Write `delay(ms)` that returns a promise which fulfils after `ms` milliseconds. Use it in an `async` function to print `ready`, wait 100 ms, then print `set`, wait 100 ms, then print `go`.",
      starterCode: "\n",
      solution: js(`
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function countdown() {
  console.log("ready");
  await delay(100);
  console.log("set");
  await delay(100);
  console.log("go");
}
countdown();
`),
    },
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: js(`
console.log("a");
setTimeout(() => console.log("b"), 0);
console.log("c");
`),
      options: ["a\nc\nb", "a\nb\nc", "b\na\nc", "a\nc"],
      explanation: "The timer's callback waits until the current code has finished, even with 0 ms.",
      hints: ["Does setTimeout pause the code after it?", "0 ms still means \"later\"."],
    },
    {
      kind: "output",
      code: js(`
async function getAnswer() {
  return 42;
}
console.log(typeof getAnswer());
getAnswer().then((v) => console.log(v));
`),
      options: ["object\n42", "number\n42", "42\n42", "undefined\n42"],
      explanation: "An async function always returns a promise (an object); the 42 comes out through then.",
      hints: ["What does an async function always return?", "typeof a promise is…"],
    },
    {
      kind: "choice",
      prompt: "What does `await` pause?",
      options: ["Only the async function it's in, until the promise settles", "The whole page, until the promise settles", "Every async function on the page", "Nothing: it only changes the order of logs"],
      answer: 0,
      explanation: "The rest of the page (clicks, other code, timers) keeps running while that one function waits.",
      hints: ["JavaScript has one thread. Could it freeze the page?", "It's about the function you wrote await in."],
    },
    {
      kind: "output",
      code: js(`
const wait = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));
Promise.all([wait(30, "x"), wait(10, "y"), wait(20, "z")]).then((values) => console.log(values.join("")));
`),
      options: ["xyz", "yzx", "zyx", "y"],
      explanation: "Promise.all gives the values in the order of the array you passed, whatever order they finished in.",
      hints: ["Does Promise.all care which finished first?", "Look at the order of the array."],
    },
    {
      kind: "output",
      code: js(`
Promise.reject(new Error("nope"))
  .then(() => console.log("then"))
  .catch((e) => console.log("catch", e.message))
  .finally(() => console.log("finally"));
`),
      options: ["catch nope\nfinally", "then\nfinally", "then\ncatch nope\nfinally", "catch nope"],
      explanation: "A rejected promise skips then, runs catch, and finally runs either way.",
      hints: ["Is the promise fulfilled or rejected?", "finally runs whatever happened."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
queueMicrotask(() => console.log(4));
console.log(5);
`),
      options: ["1\n5\n3\n4\n2", "1\n5\n2\n3\n4", "1\n2\n3\n4\n5", "1\n3\n4\n5\n2"],
      explanation: "First the current code (1, 5), then the microtasks in order (3, 4), then the timer (2).",
    },
    {
      kind: "output",
      code: js(`
async function f() {
  console.log("f start");
  await null;
  console.log("f end");
}
console.log("before");
f();
console.log("after");
`),
      options: ["before\nf start\nafter\nf end", "before\nf start\nf end\nafter", "before\nafter\nf start\nf end", "f start\nbefore\nafter\nf end"],
      explanation: "An async function runs straight away up to its first await; the rest waits until the current code (\"after\") has finished.",
    },
    {
      kind: "output",
      code: js(`
const wait = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));
const fail = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
Promise.race([wait(50, "data"), fail(20)])
  .then((v) => console.log("got", v))
  .catch((e) => console.log("error", e.message));
`),
      options: ["error timeout", "got data", "got data\nerror timeout", "error timeout\ngot data"],
      explanation: "race settles like the first promise to settle: the 20 ms rejection beats the 50 ms data. (This is how a request timeout can be built.)",
    },
    {
      kind: "output",
      code: js(`
const ok = Promise.resolve("a");
const bad = Promise.reject(new Error("b"));
Promise.allSettled([ok, bad]).then((results) => {
  console.log(results.map((r) => r.status === "fulfilled" ? r.value : r.reason.message).join(" "));
});
`),
      options: ["a b", "a", "fulfilled rejected", ERROR],
      explanation: "allSettled never rejects: it reports each result, with value for fulfilled ones and reason for rejected ones.",
    },
    {
      kind: "mistake",
      prompt: "This should print the number of unread messages (3). One line is wrong. Which one?",
      code: js(`
function getInbox() {
  return new Promise((resolve) => setTimeout(() => resolve([1, 2, 3]), 10));
}
async function main() {
  const inbox = getInbox();
  console.log(inbox.length + " unread");
}
main();
`),
      wrongLine: 5,
      fixed: "  const inbox = await getInbox();",
      explanation: "Without await, inbox is the promise, whose length is undefined.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps so both requests start at once and the totals print when both are done.",
      code: js(`
const wait = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));
[___] function main() {
  const [a, b] = await Promise.[___]([wait(20, 3), wait(10, 4)]);
  console.log(a + b);
}
main();
`),
      answers: [["async"], ["all"]],
      explanation: "await needs an async function; Promise.all waits for both and gives their values in order.",
    },
    {
      kind: "output",
      code: js(`
Promise.resolve(2)
  .then((n) => n * 10)
  .then((n) => { console.log(n); return n + 1; })
  .then((n) => console.log(n));
`),
      options: ["20\n21", "2\n3", "20\nundefined", "20"],
      explanation: "Each then receives what the previous one returned: 2 → 20, printed, then 21.",
    },
    {
      kind: "typed",
      prompt: "What does this print?",
      code: js(`
async function total() {
  const prices = await Promise.all([Promise.resolve(15), 25, Promise.resolve(10)]);
  return prices.reduce((a, b) => a + b, 0);
}
total().then((t) => console.log("Total: " + t));
`),
      explanation: "Promise.all accepts plain values too, treating them as already fulfilled: 15 + 25 + 10 = 50.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const TUTORS: Route = [200, [
  { id: 1, name: "Rina", subject: "Math" },
  { id: 2, name: "Budi", subject: "Python" },
  { id: 3, name: "Sari", subject: "CSS" },
]];

const DIR_ROUTES: Record<string, Route> = {
  "GET /api/tutors": TUTORS,
  "GET /api/tutors?archived=1": [500, { error: "Database unavailable" }],
};
const DIR_BODY = html(`
<h1>Tutors</h1>
<button id="load">Load tutors</button>
<button id="archived">Load archived</button>
<p id="status"></p>
<ul id="tutors"></ul>
`);
const DIR_HTML = SERVER(DIR_ROUTES) + "\n" + DIR_BODY;
const DIR_HEAD = js(`
const status = document.querySelector("#status");
const list = document.querySelector("#tutors");
const loadButton = document.querySelector("#load");
`);
const DIR_TAIL = js(`
loadButton.addEventListener("click", () => loadTutors("/api/tutors"));
document.querySelector("#archived").addEventListener("click", () => loadTutors("/api/tutors?archived=1"));
`);
const DIR_RENDER = js(`
  list.replaceChildren();
  for (const t of tutors) {
    const li = document.createElement("li");
    li.textContent = t.name + " (" + t.subject + ")";
    list.append(li);
  }
`);
const DIR_1 = DIR_HEAD + "\n\n" + js(`
async function loadTutors(url) {
  const res = await fetch(url);
  const tutors = await res.json();
${DIR_RENDER}
}
`) + "\n\n" + DIR_TAIL;
const DIR_2 = DIR_HEAD + "\n\n" + js(`
async function loadTutors(url) {
  status.textContent = "";
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok) {
    status.textContent = "Could not load tutors (" + res.status + ")";
    return;
  }
  const tutors = data;
${DIR_RENDER}
}
`) + "\n\n" + DIR_TAIL;
const DIR_3 = DIR_HEAD + "\n\n" + js(`
async function loadTutors(url) {
  status.textContent = "Loading…";
  loadButton.disabled = true;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      status.textContent = "Could not load tutors (" + res.status + ")";
      return;
    }
    status.textContent = "";
    const tutors = data;
${DIR_RENDER.replace(/^/gm, "  ")}
  } finally {
    loadButton.disabled = false;
  }
}
`) + "\n\n" + DIR_TAIL;

/**
 * A check helper: waits up to 2 s for a condition. A fixed wait isn't enough:
 * Chrome slows timers in an off-screen preview (the student's preview is often
 * scrolled out of view when they press Check step), so the pretend server's
 * 20 ms can take a second.
 */
const UNTIL = "const until = async (f) => { const end = Date.now() + 2000; while (Date.now() < end) { if (f()) return true; await wait(50); } return f(); };";

const L4: LessonSource = {
  title: "4. fetch and Handling Errors",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "This is where the chapter comes together: a page that asks a server for data (Chapter 1's HTTP), waits for it (promises), and builds the DOM from it, while telling the user what's going on when it's slow or when it fails. Every data-driven app does exactly this, and React's data tools (Chapter 10) are built on it.",
      "",
      "**You will learn:**",
      "- `fetch` for GET and POST requests with JSON",
      "- the two ways a request fails, and handling both",
      "- `try` / `catch` / `finally`, throwing your own errors, and error classes",
      "- loading, error and empty states in the UI",
      "",
      "## A pretend server",
      "",
      "The previews in this lesson can't reach a real backend, so each `index.html` starts with a small script that stands in for one: it answers `fetch(\"/api/...\")` with fixed JSON after 20 ms. The comment above it lists what it answers to each request. You can read the script, but you don't need to: your code calls `fetch` exactly as it would against a real API. (In the quizzes you'll see only the comment.)",
      "",
      "## fetch",
      "",
      "`fetch(url)` sends a GET request and returns a promise for a `Response` (Chapter 1). Reading the body is a **second** wait, because the body may still be arriving: `await res.json()` parses it as JSON (`res.text()` gives a string)."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": SERVER({ "GET /api/tutors": TUTORS }) + "\n" + html(`
<h1>Tutors</h1>
<ul id="tutors"></ul>
`),
        "script.js": js(`
async function loadTutors() {
  const res = await fetch("/api/tutors");
  console.log(res.status, res.ok);
  const tutors = await res.json();
  console.log(tutors.length, "tutors");
  for (const t of tutors) {
    const li = document.createElement("li");
    li.textContent = t.name + " teaches " + t.subject;
    document.querySelector("#tutors").append(li);
  }
}
loadTutors();
`),
      },
    },
    md(
      "## Two ways to fail",
      "",
      "1. **The server answered with an error status** (404, 409, 500…). `fetch` does **not** reject: you get a normal `Response` with `ok === false`. You must check `res.ok` yourself.",
      "2. **There was no answer at all** (offline, wrong domain, blocked by CORS). Then `fetch` rejects with a `TypeError`, which `await` throws.",
      "",
      "Both happen here: the first URL doesn't exist on the server, the second can't be reached at all."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": SERVER({ "GET /api/payments": "offline" }) + "\n<p>Open the console below.</p>",
        "script.js": js(`
async function load(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(url, "→ server said", res.status);
      return;
    }
    console.log(url, "→", await res.json());
  } catch (err) {
    console.log(url, "→ no answer:", err.name, err.message);
  }
}

load("/api/invoices");
load("/api/payments");
`),
      },
    },
    md(
      "## Sending data",
      "",
      "For anything other than GET, pass an options object: the `method`, a `Content-Type` header saying the body is JSON, and the body itself as a **string** made with `JSON.stringify`. A server that creates something usually answers `201 Created` with the new record:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": SERVER({ "POST /api/bookings": [201, { id: 381, status: "confirmed" }] }) + "\n" + html(`
<button id="book">Book Math, Monday 10:00</button>
<p id="msg"></p>
`),
        "script.js": js(`
document.querySelector("#book").addEventListener("click", async () => {
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject: "Math", day: "Mon", time: "10:00" }),
  });
  const booking = await res.json();
  console.log(res.status, booking);
  document.querySelector("#msg").textContent = "Booking #" + booking.id + " is " + booking.status;
});
`),
      },
    },
    md(
      "Press the button and look at the console.",
      "",
      "## try, catch, finally",
      "",
      "`try` runs code; if anything in it throws (including an `await` on a rejected promise), the rest of `try` is skipped and `catch` gets the error. `finally` runs **in every case**, after `try` finished, after `catch`, and even after a `return`. It's the place to undo a \"loading\" state."
    ),
    { kind: "example", code: js(`
function parsePrice(text) {
  try {
    console.log("parsing", text);
    const value = JSON.parse(text);
    return value.price;
  } catch (err) {
    console.log("bad JSON:", err.name);
    return null;
  } finally {
    console.log("finished", text);
  }
}

console.log(parsePrice('{"price":50000}'));
console.log(parsePrice("{price:50000}"));
`) },
    md(
      "## Throwing your own errors",
      "",
      "`throw new Error(\"message\")` stops the function and hands the error to the nearest `catch`. A common pattern is a helper that turns a failed response into a thrown error, so the calling code handles every failure in one `catch`. Subclasses of `Error` let you tell kinds of failure apart with `instanceof`:"
    ),
    { kind: "example", code: js(`
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

async function getJson(res) {
  const data = await res.json();
  if (!res.ok) throw new HttpError(res.status, data.error ?? "Request failed");
  return data;
}

async function main() {
  const responses = [
    new Response('{"name":"Rina"}', { status: 200 }),
    new Response('{"error":"Slot already taken"}', { status: 409 }),
  ];
  for (const res of responses) {
    try {
      const data = await getJson(res);
      console.log("ok:", data.name);
    } catch (err) {
      if (err instanceof HttpError && err.status === 409) console.log("conflict:", err.message);
      else throw err;
    }
  }
}
main();
`) },
    {
      kind: "mistake",
      title: "A catch that hides the problem",
      code: js(`
function loadSettings(text) {
  try {
    return JSON.parse(text);
  } catch (err) {}
}

const settings = loadSettings("{theme: dark}");
console.log("theme is", settings.theme);
`),
      explain: "The empty `catch` swallows the real error (bad JSON) and the function returns `undefined`. The program then fails somewhere else, with a confusing message far from the cause. Catch an error only where you can do something about it: show a message, use a default, or retry. Otherwise let it go up.",
      fix: js(`
function loadSettings(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    console.log("Settings are broken (" + err.name + "), using defaults");
    return { theme: "light" };
  }
}

const settings = loadSettings("{theme: dark}");
console.log("theme is", settings.theme);
`),
    },
    md(
      "## Loading, error and empty states",
      "",
      "A user can't see a promise. While data loads, the page should **say** so; if it fails, it should say what happened and let them try again; if the answer is an empty list, it should say that too, rather than showing nothing. Disable the button while a request is running so an impatient double-click doesn't send it twice.",
      "",
      "Two more tools for later: an `AbortController` cancels a request (`fetch(url, { signal })`), for example when the user leaves the page, and `AbortSignal.timeout(5000)` gives up after five seconds.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A tutor directory",
      intro: "You'll load a list from the (pretend) server, handle a server error, and show a loading state, the three things every data-driven page needs. " + WEB_TAIL,
      starterFiles: {
        "index.html": DIR_HTML,
        "script.js": DIR_HEAD + "\n\n" + js(`
async function loadTutors(url) {
  // Step 1: fetch url, read the JSON, and add one <li> per tutor: "Rina (Math)"
}
`) + "\n\n" + DIR_TAIL + "\n",
      },
      steps: [
        {
          title: "Load and show",
          instructions: "In `loadTutors`, `fetch(url)`, read the body with `await res.json()`, then empty the list and add one `<li>` per tutor with the name and the subject in brackets: `Rina (Math)`.",
          hints: ["`const res = await fetch(url);` then `const tutors = await res.json();`", "`list.replaceChildren();` empties the list.", "In a loop: `li.textContent = t.name + \" (\" + t.subject + \")\";`"],
          domChecks: [
            { test: UNTIL + ' $("#load").click(); await until(() => $$("#tutors li").length >= 3); const li = $$("#tutors li"); return li.length === 3 && li[0].textContent === "Rina (Math)" && li[2].textContent === "Sari (CSS)";', message: "Clicking Load tutors should show Rina (Math), Budi (Python) and Sari (CSS)" },
            { test: UNTIL + ' const first = $("#tutors li"); $("#load").click(); await until(() => $("#tutors li") !== first || $$("#tutors li").length !== 3); return $$("#tutors li").length === 3;', message: "Loading twice should still show 3 tutors (empty the list first)" },
          ],
          solution: { "index.html": DIR_HTML, "script.js": DIR_1 + "\n" },
        },
        {
          title: "When the server fails",
          instructions: "The archived list answers `500`. If `res.ok` is false, set `#status` to `Could not load tutors (500)` (using `res.status`) and stop. Clear `#status` at the start of each load.",
          hints: ["`if (!res.ok) { status.textContent = \"Could not load tutors (\" + res.status + \")\"; return; }`", "Start the function with `status.textContent = \"\";`"],
          domChecks: [
            { test: UNTIL + ' $("#archived").click(); await until(() => $("#status").textContent !== ""); return $("#status").textContent === "Could not load tutors (500)" && $$("#tutors li").length === 0;', message: "Load archived should show Could not load tutors (500), and no tutors" },
            { test: UNTIL + ' $("#load").click(); await until(() => $$("#tutors li").length >= 3); return $("#status").textContent === "" && $$("#tutors li").length === 3;', message: "Loading the tutors afterwards should clear the message and show the 3 tutors" },
          ],
          solution: { "index.html": DIR_HTML, "script.js": DIR_2 + "\n" },
        },
        {
          title: "Loading…",
          instructions: "While a request runs, show `Loading…` in `#status` and disable `#load` (`loadButton.disabled = true`). Clear the message when the tutors arrive, and use `try` / `finally` so the button is enabled again however the load ends.",
          hints: ["Set both at the very start of `loadTutors`.", "Put the fetch and the rendering in `try { ... }`, and `loadButton.disabled = false;` in `finally { ... }`.", "On success, set `status.textContent = \"\";` before rendering."],
          domChecks: [
            { test: UNTIL + ' $("#load").click(); const during = $("#status").textContent === "Loading…" && $("#load").disabled; await until(() => !$("#load").disabled); return during;', message: "Right after the click, #status should say Loading… and the Load tutors button should be disabled" },
            { test: UNTIL + ' $("#load").click(); await until(() => !$("#load").disabled); return $("#status").textContent === "" && !$("#load").disabled && $$("#tutors li").length === 3;', message: "When the tutors arrive, clear #status and enable the button again" },
            { test: UNTIL + ' $("#archived").click(); await until(() => $("#status").textContent === "Could not load tutors (500)"); return !$("#load").disabled && $("#status").textContent === "Could not load tutors (500)";', message: "After a failed load the button should be enabled again (use finally)" },
          ],
          solution: { "index.html": DIR_HTML, "script.js": DIR_3 + "\n" },
        },
      ],
    },
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "pageConsole",
      prompt: "What does the console show once the page has loaded and its request has finished?",
      files: {
        "index.html": SERVER({}) + "\n<p>Profile</p>",
        "script.js": js(`
async function main() {
  const res = await fetch("/api/profile");
  console.log(res.ok, res.status);
}
main();
`),
      },
      options: ["false 404", "true 404", "false 200", "(an uncaught TypeError)"],
      explanation: "The server answered (with 404), so fetch fulfils; ok is false because 404 isn't 2xx.",
      hints: ["Does fetch reject when the server answers with an error status?", "ok is true only for 200–299."],
    },
    {
      kind: "choice",
      prompt: "Why does reading the data need two awaits: `await fetch(url)` and then `await res.json()`?",
      options: ["The response's headers arrive first; the body may still be downloading", "fetch sends two requests", "json() runs on a server", "The second await only makes it slower"],
      answer: 0,
      explanation: "fetch fulfils as soon as the status and headers are in. Reading the whole body is a second wait.",
      hints: ["What arrives first in an HTTP response?", "The body can be large."],
    },
    {
      kind: "output",
      code: js(`
try {
  console.log("a");
  throw new Error("x");
  console.log("b");
} catch (e) {
  console.log("c", e.message);
} finally {
  console.log("d");
}
`),
      options: ["a\nc x\nd", "a\nb\nc x\nd", "a\nc x", "a\nd"],
      explanation: "The throw skips the rest of try; catch runs, then finally.",
      hints: ["Does anything after throw run in the try?", "finally always runs."],
    },
    {
      kind: "choice",
      prompt: "Which line sends `{ \"done\": true }` as the body of a PATCH request?",
      options: [
        "fetch(url, { method: \"PATCH\", headers: { \"Content-Type\": \"application/json\" }, body: JSON.stringify({ done: true }) })",
        "fetch(url, { method: \"PATCH\", body: { done: true } })",
        "fetch(url, \"PATCH\", { done: true })",
        "fetch(url).patch({ done: true })",
      ],
      answer: 0,
      explanation: "The body must be a string, so JSON.stringify it, and say it's JSON with Content-Type.",
      hints: ["Can the body be a plain object?", "The server needs to know what the body is."],
    },
    {
      kind: "output",
      code: js(`
class NotFoundError extends Error {}
try {
  throw new NotFoundError("no such tutor");
} catch (err) {
  console.log(err instanceof NotFoundError, err instanceof Error, err.message);
}
`),
      options: ["true true no such tutor", "true false no such tutor", "false true no such tutor", "true true undefined"],
      explanation: "A subclass instance is also an instance of its parent class, and Error's constructor keeps the message.",
      hints: ["NotFoundError extends Error.", "Is a NotFoundError also an Error?"],
    },
  ],
  check: [
    {
      kind: "pageConsole",
      prompt: "What does the console show once the page has loaded and its request has finished?",
      files: {
        "index.html": SERVER({ "GET /api/me": "offline" }) + "\n<p>Account</p>",
        "script.js": js(`
async function main() {
  try {
    const res = await fetch("/api/me");
    console.log("status", res.status);
  } catch (err) {
    console.log(err.name);
  }
}
main();
`),
      },
      options: ["TypeError", "status 0", "status 404", "Error"],
      explanation: "With no answer at all, fetch rejects with a TypeError (\"Failed to fetch\"), which the await throws into catch.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker clicks the button and waits for the request. What does #msg say?",
      files: {
        "index.html": SERVER({ "POST /api/bookings": [409, { error: "Slot already taken" }] }) + "\n" + html(`
<button>Book</button>
<p id="msg"></p>
`),
        "script.js": js(`
document.querySelector("button").addEventListener("click", async () => {
  const res = await fetch("/api/bookings", { method: "POST", body: "{}" });
  const data = await res.json();
  document.querySelector("#msg").textContent = res.ok ? "Booked #" + data.id : data.error;
});
`),
      },
      expression: '($("button").click(), await wait(150), $("#msg").textContent)',
      options: ["Slot already taken", "Booked #undefined", "Booked #381", ""],
      explanation: "The server answered 409, so ok is false and the page shows the error from the body.",
    },
    {
      kind: "pageMistake",
      prompt: "This should show the course titles, but the list stays empty and the console reports an error. One line is wrong. Which one?",
      files: {
        "index.html": SERVER({ "GET /api/courses": [200, [{ title: "HTML" }, { title: "CSS" }]] }) + "\n<ul id=\"courses\"></ul>",
        "script.js": js(`
async function main() {
  const res = await fetch("/api/courses");
  const courses = res.json();
  for (const c of courses) {
    const li = document.createElement("li");
    li.textContent = c.title;
    document.querySelector("#courses").append(li);
  }
}
main();
`),
      },
      file: "script.js",
      wrongLine: 3,
      fixed: "  const courses = await res.json();",
      check: 'await wait(150); return $$("#courses li").length === 2;',
      explanation: "res.json() returns a promise; without await, courses is that promise, which isn't iterable.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the click sends the review as JSON in a POST request.",
      files: {
        "index.html": SERVER({ "POST /api/reviews": [201, { id: 12 }] }) + "\n" + html(`
<button>Send review</button>
<p id="out"></p>
`),
        "script.js": js(`
document.querySelector("button").addEventListener("click", async () => {
  const res = await fetch("/api/reviews", {
    method: "[___]",
    headers: { "Content-Type": "application/json" },
    body: JSON.[___]({ stars: 5 }),
  });
  const review = await res.json();
  document.querySelector("#out").textContent = res.status + " " + review.id + " " + review.stars;
});
`),
      },
      file: "script.js",
      answers: [["POST"], ["stringify"]],
      check: '$("button").click(); await wait(150); return $("#out").textContent === "201 12 5";',
      explanation: "Creating a review is a POST, and the body must be a JSON string.",
    },
    {
      kind: "output",
      code: js(`
function check(n) {
  try {
    if (n < 0) throw new RangeError("negative");
    return "ok";
  } catch (e) {
    return e.name;
  } finally {
    console.log("checked", n);
  }
}
console.log(check(1), check(-1));
`),
      options: ["checked 1\nchecked -1\nok RangeError", "ok RangeError\nchecked 1\nchecked -1", "checked 1\nok\nchecked -1\nRangeError", "checked 1\nchecked -1\nok negative"],
      explanation: "finally runs before each call returns, so both \"checked\" lines print before the final console.log. e.name of a RangeError is \"RangeError\".",
    },
    {
      kind: "multi",
      prompt: "A page loads a list from an API. Which states should it be able to show?",
      options: ["Loading (the request is running)", "Error (with a way to try again)", "Empty (the list has no items)", "Nothing at all until the data arrives"],
      answer: [0, 1, 2],
      explanation: "A blank area tells the user nothing; loading, error and empty states each say what's going on.",
    },
    {
      kind: "output",
      code: js(`
async function getJson(res) {
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
async function main() {
  const results = await Promise.allSettled([
    getJson(new Response('{"n":1}')),
    getJson(new Response("oops", { status: 503 })),
  ]);
  for (const r of results) console.log(r.status === "fulfilled" ? r.value.n : r.reason.message);
}
main();
`),
      options: ["1\nHTTP 503", "1\noops", "1", "HTTP 503"],
      explanation: "The first response is fine; the second is a 503, so getJson throws and allSettled reports the reason.",
    },
    {
      kind: "choice",
      prompt: "Where should code that turns off a loading spinner go, so it runs whether the request succeeded or failed?",
      options: ["In finally", "At the end of try", "In catch", "After the function returns"],
      answer: 0,
      explanation: "finally runs after try or catch, in every case, even after a return.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "pageConsole",
    files: {
      "index.html": '<ul>\n  <li class="item">Pen</li>\n  <li class="item sold">Ink</li>\n  <li class="item">Pad</li>\n</ul>',
      "script.js": 'console.log(document.querySelectorAll(".item:not(.sold)").length, document.querySelector(".sold").textContent);',
    },
    options: ["2 Ink", "3 Ink", "2 Pen", "1 Ink"],
    explanation: "Two items aren't sold; the first (and only) .sold is Ink.",
  },
  {
    kind: "choice",
    prompt: "What does `document.querySelectorAll(\"li\")` return when the page has no `li` elements?",
    options: ["An empty NodeList (length 0)", "null", "undefined", "It throws an error"],
    answer: 0,
    explanation: "querySelectorAll always returns a NodeList; with no matches it's empty. Only querySelector returns null.",
  },
  {
    kind: "pageQuery",
    prompt: "After this page loads, what is the link's `href` attribute?",
    files: {
      "index.html": '<a id="docs" href="/v1/docs">Docs</a>',
      "script.js": 'const a = document.querySelector("#docs");\na.setAttribute("href", a.getAttribute("href").replace("v1", "v2"));',
    },
    expression: 'document.querySelector("#docs").getAttribute("href")',
    options: ["/v2/docs", "/v1/docs", "v2", "null"],
    explanation: "getAttribute reads \"/v1/docs\"; replace gives \"/v2/docs\", which setAttribute stores.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<div id="box"></div>',
      "script.js": js(`
const box = document.querySelector("#box");
box.innerHTML = "<p>one</p><p>two</p>";
console.log(box.children.length, box.textContent);
`),
    },
    options: ["2 onetwo", "1 <p>one</p><p>two</p>", "0 onetwo", "2 one two"],
    explanation: "innerHTML parses the string into two p elements; textContent joins their text with nothing in between.",
  },
  {
    kind: "pageMistake",
    prompt: "This should hide the banner when the page loads. One line is wrong. Which one?",
    files: {
      "index.html": '<div class="banner">Sale!</div>',
      "style.css": ".hidden { display: none; }",
      "script.js": js(`
const banner = document.querySelector("banner");
banner.classList.add("hidden");
`),
    },
    file: "script.js",
    wrongLine: 1,
    fixed: 'const banner = document.querySelector(".banner");',
    check: 'return getComputedStyle($(".banner")).display === "none";',
    explanation: "\"banner\" looks for a <banner> element; the class needs a dot: \".banner\". As written, querySelector returns null and the next line throws.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the button twice. What does #out show then?",
    files: {
      "index.html": '<button>Toggle</button>\n<p id="out">off</p>',
      "script.js": js(`
let on = false;
document.querySelector("button").addEventListener("click", () => {
  on = !on;
  document.querySelector("#out").textContent = on ? "on" : "off";
});
`),
    },
    expression: '($("button").click(), $("button").click(), $("#out").textContent)',
    options: ["off", "on", "onoff", "true"],
    explanation: "The first click turns it on, the second off again.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<div id="wrap"><span id="s">x</span></div>',
      "script.js": js(`
document.querySelector("#wrap").addEventListener("click", (e) => console.log("wrap got", e.target.tagName));
document.querySelector("#s").click();
`),
    },
    options: ["wrap got SPAN", "wrap got DIV", "wrap got span", "(nothing)"],
    explanation: "The click on the span bubbles up to the div; target stays the span, and tagName is upper case.",
  },
  {
    kind: "choice",
    prompt: "A list gets new items from the server every minute. Each item has a Delete button. Where should the click listener go?",
    options: ["On the list, using event.target.closest(...) to find the button", "On each button, added once when the page loads", "On window, checking the mouse position", "On each button, using onclick in the HTML string"],
    answer: 0,
    explanation: "Listeners added at load miss items that arrive later; one delegated listener on the list handles them all.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker submits the form with \"  Dewi \" in the field. What does #hi show?",
    files: {
      "index.html": '<form id="f"><input id="n" /><button>OK</button></form>\n<p id="hi"></p>',
      "script.js": js(`
document.querySelector("#f").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#n").value.trim();
  document.querySelector("#hi").textContent = "Hi, " + name + "!";
});
`),
    },
    expression: '($("#n").value = "  Dewi ", $("#f").requestSubmit(), $("#hi").textContent)',
    options: ["Hi, Dewi!", "Hi,   Dewi !", "Hi, !", ""],
    explanation: "trim() removes the spaces at both ends before the greeting is built.",
  },
  {
    kind: "multi",
    prompt: "Which of these does `event.preventDefault()` stop?",
    options: ["A form loading a new page when submitted", "A link navigating when clicked", "The event bubbling to parent elements", "Other listeners on the same element running"],
    answer: [0, 1],
    explanation: "preventDefault cancels the browser's default action. Bubbling is stopped by stopPropagation, a different method.",
  },
  {
    kind: "output",
    code: js(`
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("sync");
`),
    options: ["sync\npromise\ntimer", "sync\ntimer\npromise", "timer\npromise\nsync", "promise\nsync\ntimer"],
    explanation: "The current code first, then microtasks (promise callbacks), then timers.",
  },
  {
    kind: "output",
    code: js(`
const wait = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));
async function main() {
  const a = wait(30, "A");
  const b = wait(10, "B");
  console.log(await a, await b);
}
main();
`),
    options: ["A B", "B A", "A", ERROR],
    explanation: "Both waits start at once; awaiting a then b prints them in that order once both are done.",
  },
  {
    kind: "output",
    code: js(`
async function load() {
  throw new Error("offline");
}
load()
  .then(() => console.log("loaded"))
  .catch((e) => console.log("failed:", e.message));
console.log("requested");
`),
    options: ["requested\nfailed: offline", "failed: offline\nrequested", "requested\nloaded", ERROR],
    explanation: "A throw in an async function rejects its promise; the catch callback runs after the current code.",
  },
  {
    kind: "choice",
    prompt: "Three requests don't depend on each other. How do you wait for all three, as fast as possible?",
    options: ["await Promise.all([a(), b(), c()])", "await a(); await b(); await c();", "await Promise.race([a(), b(), c()])", "a(); b(); c(); with no await"],
    answer: 0,
    explanation: "Promise.all starts nothing itself, but you call all three first, so they run together; it waits for the slowest. Three awaits in a row run them one after another.",
  },
  {
    kind: "typed",
    prompt: "What does this print?",
    code: js(`
const steps = [];
Promise.resolve("a")
  .then((v) => { steps.push(v); return v + "b"; })
  .then((v) => { steps.push(v); throw new Error(v + "c"); })
  .then((v) => steps.push("never"))
  .catch((e) => steps.push(e.message))
  .finally(() => console.log(steps.join(" ")));
`),
    explanation: "a, then ab, then the throw skips the next then and catch records abc.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the program waits 50 ms and then prints \"done\".",
    code: js(`
function sleep(ms) {
  return new [___]((resolve) => setTimeout(resolve, ms));
}
async function main() {
  [___] sleep(50);
  console.log("done");
}
main();
`),
    answers: [["Promise"], ["await"]],
    explanation: "new Promise wraps setTimeout; await waits for it inside the async function.",
  },
  {
    kind: "write",
    prompt: "Write an async function `firstName(getUser)` that awaits `getUser()` (it returns a promise for an object like `{ name: \"Dewi Lestari\" }`) and returns the first word of the name.",
    starter: "async function firstName(getUser) {\n  \n}\n",
    solution: js(`
async function firstName(getUser) {
  const user = await getUser();
  return user.name.split(" ")[0];
}
`),
    tests: [
      { call: 'firstName(async () => ({ name: "Dewi Lestari" })).then(console.log);' },
      { call: 'firstName(() => new Promise((r) => setTimeout(() => r({ name: "Budi Santoso" }), 10))).then(console.log);' },
      { call: 'firstName(async () => ({ name: "Rina" })).then(console.log);', hidden: true },
    ],
    explanation: "await the promise, then work with the object: split the name on spaces and take the first part.",
  },
  {
    kind: "pageConsole",
    prompt: "What does the console show once the page has loaded and its requests have finished?",
    files: {
      "index.html": SERVER({ "GET /api/stats": [200, { students: 12, sessions: 40 }] }) + "\n<p>Stats</p>",
      "script.js": js(`
fetch("/api/stats")
  .then((res) => res.json())
  .then((stats) => console.log(stats.sessions / stats.students > 3 ? "busy" : "quiet"));
`),
    },
    options: ["busy", "quiet", "NaN", "(an uncaught TypeError)"],
    explanation: "40 / 12 is about 3.3, more than 3.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks Load and waits. What does #out say?",
    files: {
      "index.html": SERVER({ "GET /api/rooms": "offline" }) + "\n" + html(`
<button>Load</button>
<p id="out"></p>
`),
      "script.js": js(`
document.querySelector("button").addEventListener("click", async () => {
  const out = document.querySelector("#out");
  try {
    const res = await fetch("/api/rooms");
    out.textContent = res.ok ? "loaded" : "error " + res.status;
  } catch (err) {
    out.textContent = "You seem to be offline";
  }
});
`),
    },
    expression: '($("button").click(), await wait(150), $("#out").textContent)',
    options: ["You seem to be offline", "error 404", "error 0", "loaded"],
    explanation: "No answer at all makes fetch reject, so the catch runs.",
  },
  {
    kind: "pageMistake",
    prompt: "After saving, #msg should say \"Saved\" only if the server accepted it, but it says \"Saved\" even when the server answers 422. One line is wrong. Which one?",
    files: {
      "index.html": SERVER({ "PUT /api/profile": [422, { error: "Name is required" }] }) + "\n" + html(`
<button>Save</button>
<p id="msg"></p>
`),
      "script.js": js(`
document.querySelector("button").addEventListener("click", async () => {
  const res = await fetch("/api/profile", { method: "PUT", body: "{}" });
  const data = await res.json();
  const msg = document.querySelector("#msg");
  if (res) msg.textContent = "Saved";
  else msg.textContent = data.error;
});
`),
    },
    file: "script.js",
    wrongLine: 5,
    fixed: '  if (res.ok) msg.textContent = "Saved";',
    check: '$("button").click(); await wait(150); return $("#msg").textContent === "Name is required";',
    explanation: "A Response object is always truthy; check res.ok to tell success from a 4xx/5xx answer.",
  },
  {
    kind: "output",
    code: js(`
function divide(a, b) {
  if (b === 0) throw new Error("division by zero");
  return a / b;
}
try {
  console.log(divide(6, 3));
  console.log(divide(1, 0));
  console.log("after");
} catch (e) {
  console.log("caught", e.message);
}
`),
    options: ["2\ncaught division by zero", "2\nInfinity\nafter", "caught division by zero", "2\ncaught division by zero\nafter"],
    explanation: "The second call throws, so \"after\" is skipped and catch runs.",
  },
  {
    kind: "choice",
    prompt: "`fetch` fails with `TypeError: Failed to fetch`. Which is the likely cause?",
    options: ["No response arrived: offline, wrong host, or blocked by CORS", "The server answered 404", "The server answered 500", "The JSON in the response is invalid"],
    answer: 0,
    explanation: "Any answer from the server, even 404 or 500, fulfils fetch. A rejection means there was no usable answer at all.",
  },
  {
    kind: "output",
    code: js(`
class ValidationError extends Error {
  constructor(field) {
    super(field + " is invalid");
    this.name = "ValidationError";
    this.field = field;
  }
}
try {
  throw new ValidationError("email");
} catch (e) {
  console.log(e.name, e.field, e.message);
}
`),
    options: ["ValidationError email email is invalid", "Error email email is invalid", "ValidationError undefined email is invalid", "ValidationError email undefined"],
    explanation: "The constructor passes the message to Error with super, then sets name and field.",
  },
  {
    kind: "write",
    prompt: "Write an async function `getOrNull(res)` that takes a `Response`: if `res.ok`, return its parsed JSON; otherwise return `null`.",
    starter: "async function getOrNull(res) {\n  \n}\n",
    solution: js(`
async function getOrNull(res) {
  if (!res.ok) return null;
  return await res.json();
}
`),
    tests: [
      { call: 'getOrNull(new Response(\'{"id":7}\')).then(console.log);' },
      { call: 'getOrNull(new Response("{}", { status: 404 })).then(console.log);' },
      { call: 'getOrNull(new Response(\'[1,2]\', { status: 201 })).then(console.log);', hidden: true },
    ],
    explanation: "Check ok first; for a success, await res.json() (or return it: an async function unwraps a returned promise).",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so a click on the button shows \"Loading…\", and the message is cleared however the request ends.",
    files: {
      "index.html": SERVER({ "GET /api/slow": [200, { ok: true }] }) + "\n" + html(`
<button>Refresh</button>
<p id="state"></p>
`),
      "script.js": js(`
const state = document.querySelector("#state");
document.querySelector("button").addEventListener("click", async () => {
  state.[___] = "Loading…";
  try {
    await fetch("/api/slow");
  } [___] {
    state.textContent = "";
  }
});
`),
    },
    file: "script.js",
    answers: [["textContent", "innerText"], ["finally"]],
    check: '$("button").click(); const during = $("#state").textContent === "Loading…"; await wait(150); return during && $("#state").textContent === "";',
    explanation: "textContent sets the message; finally clears it whether the request succeeded or threw.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageConsole",
    files: {
      "index.html": '<ul id="l"><li>a</li><li>b</li><li>c</li></ul>',
      "script.js": js(`
const items = document.querySelectorAll("#l li");
items.forEach((li) => li.remove());
console.log(items.length, document.querySelector("#l").children.length);
`),
    },
    options: ["3 0", "0 0", "3 3", "0 3"],
    explanation: "Removing elements from the page doesn't change the snapshot NodeList from querySelectorAll; the list itself is now empty.",
  },
  {
    kind: "pageQuery",
    prompt: "After this page loads, what is the text of #total?",
    files: {
      "index.html": '<ul>\n  <li data-price="15000">Pen</li>\n  <li data-price="25000">Book</li>\n</ul>\n<p id="total"></p>',
      "script.js": js(`
const prices = [...document.querySelectorAll("li")].map((li) => li.dataset.price);
document.querySelector("#total").textContent = prices.reduce((a, b) => a + b, 0);
`),
    },
    expression: 'document.querySelector("#total").textContent',
    options: ["01500025000", "40000", "1500025000", "NaN"],
    explanation: "dataset values are strings: 0 + \"15000\" is \"015000\", then + \"25000\" joins again. Convert with Number first.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<p id="p">Hello <b>world</b></p>',
      "script.js": js(`
const p = document.querySelector("#p");
console.log(p.textContent);
console.log(p.innerHTML);
`),
    },
    options: ["Hello world\nHello <b>world</b>", "Hello <b>world</b>\nHello world", "Hello world\nHello world", "Hello\nHello <b>world</b>"],
    explanation: "textContent is the text only; innerHTML is the markup inside the element.",
  },
  {
    kind: "pageMistake",
    prompt: "This should make every image on the page lazy-loading. One line is wrong. Which one?",
    files: {
      "index.html": '<img src="a.png" alt="A" />\n<img src="b.png" alt="B" />',
      "script.js": js(`
const images = document.querySelector("img");
for (const img of images) {
  img.setAttribute("loading", "lazy");
}
`),
    },
    file: "script.js",
    wrongLine: 1,
    fixed: 'const images = document.querySelectorAll("img");',
    check: 'return $$("img").every((i) => i.getAttribute("loading") === "lazy");',
    explanation: "querySelector returns one element, which isn't iterable; querySelectorAll returns all of them.",
  },
  {
    kind: "multi",
    prompt: "Your page shows user names with `el.innerHTML = user.name`. Which are real risks?",
    options: ["A name containing HTML runs code in other visitors' browsers (XSS)", "A name like \"<b>Ana</b>\" shows up bold instead of as typed", "The name is sent to the server again", "Nothing: innerHTML escapes the text"],
    answer: [0, 1],
    explanation: "innerHTML parses the string as HTML, so tags take effect and attributes like onerror can run code. Use textContent.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": html(`
<ul id="menu">
  <li><button>One</button></li>
  <li><button>Two</button></li>
</ul>
`),
      "script.js": js(`
const menu = document.querySelector("#menu");
for (const b of document.querySelectorAll("#menu button")) {
  b.addEventListener("click", () => console.log("button", b.textContent));
}
menu.addEventListener("click", (e) => console.log("menu", e.target.textContent));
const li = document.createElement("li");
li.innerHTML = "<button>Three</button>";
menu.append(li);
li.querySelector("button").click();
document.querySelectorAll("#menu button")[0].click();
`),
    },
    options: ["menu Three\nbutton One\nmenu One", "button Three\nmenu Three\nbutton One\nmenu One", "menu Three\nmenu One", "button One\nmenu One"],
    explanation: "Three was added after the per-button listeners, so only the delegated menu listener sees it. One has both: its own listener first, then the menu's as the click bubbles.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks the link. What is the text of #where then?",
    files: {
      "index.html": '<a href="#pricing" id="link">Pricing</a>\n<p id="where">home</p>',
      "script.js": js(`
document.querySelector("#link").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector("#where").textContent = new URL(e.currentTarget.href).hash || "(none)";
});
`),
    },
    expression: '($("#link").click(), $("#where").textContent)',
    options: ["#pricing", "(none)", "home", "pricing"],
    explanation: "preventDefault stops the navigation, but the link's href still has the hash, which URL reads as \"#pricing\".",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so pressing Enter in the field (a keydown) adds the text to the list, without a form.",
    files: {
      "index.html": '<input id="tag" />\n<ul id="tags"></ul>',
      "script.js": js(`
const input = document.querySelector("#tag");
input.addEventListener("[___]", (e) => {
  if (e.[___] !== "Enter") return;
  const li = document.createElement("li");
  li.textContent = input.value;
  document.querySelector("#tags").append(li);
});
`),
    },
    file: "script.js",
    answers: [["keydown"], ["key"]],
    check: '$("#tag").value = "css"; $("#tag").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); $("#tag").dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true })); const li = $$("#tags li"); return li.length === 1 && li[0].textContent === "css";',
    explanation: "keydown fires for each key press; e.key says which key it was.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks Remove. How many items are left?",
    files: {
      "index.html": '<ul id="l">\n  <li>a</li>\n  <li>b</li>\n  <li>c</li>\n</ul>\n<button id="rm">Remove</button>',
      "script.js": js(`
document.querySelector("#rm").addEventListener("click", () => {
  const items = document.querySelector("#l").children;
  for (let i = 0; i < items.length; i++) {
    items[i].remove();
  }
});
`),
    },
    expression: '($("#rm").click(), $$("#l li").length)',
    options: ["1", "0", "2", "3"],
    explanation: "children is live: removing a shifts the rest down, so the loop skips b, removes c, and b is left. Loop over a copy ([...items]) or use replaceChildren().",
  },
  {
    kind: "output",
    code: js(`
async function a() {
  console.log("a1");
  await b();
  console.log("a2");
}
async function b() {
  console.log("b");
}
a();
console.log("main");
`),
    options: ["a1\nb\nmain\na2", "a1\nb\na2\nmain", "main\na1\nb\na2", "a1\nmain\nb\na2"],
    explanation: "a runs until its await; b runs straight away inside it. a2 waits until the current code (main) is done.",
  },
  {
    kind: "output",
    code: js(`
const wait = (ms, v) => new Promise((resolve) => setTimeout(() => { console.log("done", v); resolve(v); }, ms));
async function main() {
  await wait(30, 1);
  await wait(10, 2);
  const [x, y] = await Promise.all([wait(30, 3), wait(10, 4)]);
  console.log(x + y);
}
main();
`),
    options: ["done 1\ndone 2\ndone 4\ndone 3\n7", "done 1\ndone 2\ndone 3\ndone 4\n7", "done 2\ndone 1\ndone 4\ndone 3\n7", "done 1\ndone 2\ndone 4\ndone 3\n34"],
    explanation: "The first two run one after the other; the last two run together, so 4 (10 ms) finishes before 3 (30 ms). Promise.all still gives [3, 4], and 3 + 4 = 7.",
  },
  {
    kind: "output",
    code: js(`
const fail = (m) => Promise.reject(new Error(m));
Promise.any([fail("a"), Promise.resolve("b"), fail("c")]).then((v) => console.log("any", v));
Promise.all([Promise.resolve(1), fail("x"), fail("y")]).catch((e) => console.log("all", e.message));
`),
    options: ["any b\nall x", "all x\nany b", "any b\nall y", "any b"],
    explanation: "any fulfils with the first success (b); all rejects with the first rejection in its list (x). Both settle in the same round of microtasks, in the order they were set up.",
  },
  {
    kind: "mistake",
    prompt: "This should print each user's name, one per line, after they've all loaded. One line is wrong. Which one?",
    code: js(`
const getUser = (id) => new Promise((resolve) => setTimeout(() => resolve({ name: "User " + id }), 10));
async function main() {
  const users = [1, 2, 3].map((id) => getUser(id));
  for (const u of users) console.log(u.name);
}
main();
`),
    wrongLine: 3,
    fixed: "  const users = await Promise.all([1, 2, 3].map((id) => getUser(id)));",
    explanation: "map gives an array of promises; Promise.all turns it into one promise for the array of users, which you await.",
  },
  {
    kind: "typed",
    prompt: "What does this print?",
    code: js(`
let attempts = 0;
async function flaky() {
  attempts++;
  if (attempts < 3) throw new Error("try again");
  return "ok after " + attempts;
}
async function retry(fn, times) {
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch {}
  }
  return "gave up";
}
retry(flaky, 5).then(console.log);
`),
    explanation: "The first two calls throw and are caught; the third returns, so retry returns its value.",
  },
  {
    kind: "write",
    prompt: "Write `withTimeout(promise, ms)` that returns a promise settling like `promise`, but rejecting with an `Error` whose message is `\"Timed out\"` if `promise` hasn't settled within `ms` milliseconds.",
    starter: "function withTimeout(promise, ms) {\n  \n}\n",
    solution: js(`
function withTimeout(promise, ms) {
  const timer = new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out")), ms));
  return Promise.race([promise, timer]);
}
`),
    tests: [
      { call: 'withTimeout(new Promise((r) => setTimeout(() => r("fast"), 10)), 50).then(console.log, (e) => console.log(e.message));' },
      { call: 'withTimeout(new Promise((r) => setTimeout(() => r("slow"), 50)), 10).then(console.log, (e) => console.log(e.message));' },
      { call: 'withTimeout(Promise.reject(new Error("broken")), 20).then(console.log, (e) => console.log(e.message));', hidden: true },
    ],
    explanation: "Race the promise against one that rejects after ms; whichever settles first wins.",
  },
  {
    kind: "fix",
    prompt: "`loadAll(urls, get)` should call `get` for every url at the same time and return the results in the same order as `urls`. It returns them in the order they finished instead. Fix it.",
    starter: js(`
async function loadAll(urls, get) {
  const results = [];
  await Promise.all(urls.map(async (url) => {
    results.push(await get(url));
  }));
  return results;
}
`) + "\n",
    solution: js(`
async function loadAll(urls, get) {
  return Promise.all(urls.map((url) => get(url)));
}
`),
    tests: [
      { call: 'const get = (u) => new Promise((r) => setTimeout(() => r(u.toUpperCase()), u.length * 10));\nloadAll(["ccc", "a", "bb"], get).then(console.log);' },
      { call: 'const get = (u) => new Promise((r) => setTimeout(() => r(u + "!"), 40 - u.length * 10));\nloadAll(["a", "bb", "ccc"], get).then(console.log);', hidden: true },
    ],
    explanation: "push records results as they finish. Promise.all already keeps the order of its input, so return what it gives.",
  },
  {
    kind: "pageConsole",
    prompt: "What does the console show once the page has loaded and its requests have finished?",
    files: {
      "index.html": SERVER({ "GET /api/a": [200, { n: 1 }], "GET /api/b": [500, { error: "boom" }] }) + "\n<p>Two requests</p>",
      "script.js": js(`
async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url + " failed");
  return res.json();
}
Promise.all([get("/api/a"), get("/api/b")])
  .then(([a, b]) => console.log(a.n, b.n))
  .catch((e) => console.log(e.message));
`),
    },
    options: ["/api/b failed", "1 undefined", "1 boom", "/api/a failed"],
    explanation: "get throws for the 500, so Promise.all rejects with that error and catch prints its message.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker clicks Book twice quickly, then waits. What does #count show?",
    files: {
      "index.html": SERVER({ "POST /api/bookings": [201, { id: 1 }] }) + "\n" + html(`
<button id="book">Book</button>
<p id="count">0</p>
`),
      "script.js": js(`
let booked = 0;
const button = document.querySelector("#book");
button.addEventListener("click", async () => {
  button.disabled = true;
  try {
    await fetch("/api/bookings", { method: "POST", body: "{}" });
    booked++;
    document.querySelector("#count").textContent = booked;
  } finally {
    button.disabled = false;
  }
});
`),
    },
    expression: '($("#book").click(), $("#book").click(), await wait(150), $("#count").textContent)',
    options: ["1", "2", "0", "11"],
    explanation: "The first click disables the button at once, so the second click does nothing: only one booking is sent. (click() on a disabled button fires no event.)",
  },
  {
    kind: "pageMistake",
    prompt: "This should show \"3 messages\". One line is wrong. Which one?",
    files: {
      "index.html": SERVER({ "GET /api/messages": [200, [{ id: 1 }, { id: 2 }, { id: 3 }]] }) + "\n<p id=\"n\"></p>",
      "script.js": js(`
async function main() {
  const res = await fetch("/api/messages");
  const messages = await res.text();
  document.querySelector("#n").textContent = messages.length + " messages";
}
main();
`),
    },
    file: "script.js",
    wrongLine: 3,
    fixed: "  const messages = await res.json();",
    check: 'await wait(150); return $("#n").textContent === "3 messages";',
    explanation: "text() gives the raw JSON string, whose length is its number of characters. json() parses it into the array.",
  },
  {
    kind: "output",
    code: js(`
function f() {
  try {
    return "try";
  } finally {
    console.log("finally runs");
  }
}
console.log(f());
`),
    options: ["finally runs\ntry", "try\nfinally runs", "try", "finally runs"],
    explanation: "finally runs even when try returns, before the value reaches the caller.",
  },
  {
    kind: "output",
    code: js(`
class HttpError extends Error {
  constructor(status) {
    super("HTTP " + status);
    this.status = status;
  }
}
function classify(err) {
  if (err instanceof HttpError && err.status >= 500) return "retry later";
  if (err instanceof HttpError) return "fix the request";
  if (err instanceof TypeError) return "check your connection";
  return "unknown";
}
console.log([new HttpError(503), new HttpError(400), new TypeError("Failed to fetch"), new SyntaxError("x")].map(classify).join(" | "));
`),
    options: ["retry later | fix the request | check your connection | unknown", "retry later | retry later | check your connection | unknown", "fix the request | fix the request | check your connection | unknown", "retry later | fix the request | unknown | unknown"],
    explanation: "instanceof tells the error kinds apart; the status splits server errors from client errors.",
  },
  {
    kind: "choice",
    prompt: "The user types in a search box, and every keystroke sends a request. Answers can arrive out of order, so a slow answer for \"ca\" overwrites the newer results for \"cat\". What fixes it?",
    options: ["Cancel the previous request with an AbortController (or ignore answers that aren't for the latest query)", "Use await twice", "Wrap the fetch in try/finally", "Use Promise.all for the keystrokes"],
    answer: 0,
    explanation: "Only the newest query's answer should be shown: abort the old request, or check that the answer matches the current query before rendering.",
  },
  {
    kind: "write",
    prompt: "Write an async function `postJson(url, data, send)` that calls `send(url, options)` (it works like `fetch`) with method `POST`, the header `Content-Type: application/json` and `data` as a JSON string, and returns the parsed JSON of the response. If the response isn't ok, throw an `Error` whose message is `\"HTTP \"` followed by the status.",
    starter: "async function postJson(url, data, send) {\n  \n}\n",
    solution: js(`
async function postJson(url, data, send) {
  const res = await send(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
`),
    tests: [
      { call: 'const send = async (url, o) => new Response(JSON.stringify({ url, method: o.method, type: o.headers["Content-Type"], got: JSON.parse(o.body) }), { status: 201 });\npostJson("/api/x", { a: 1 }, send).then(console.log);' },
      { call: 'const send = async () => new Response("{}", { status: 422 });\npostJson("/api/x", {}, send).then(console.log, (e) => console.log(e.message));' },
      { call: 'const send = async (url, o) => new Response(o.body);\npostJson("/api/y", [1, 2], send).then(console.log);', hidden: true },
    ],
    explanation: "Build the options like any JSON POST, check res.ok, then return res.json().",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the class is a kind of Error and keeps the message.",
    code: js(`
class QuotaError [___] Error {
  constructor(limit) {
    [___]("Over the limit of " + limit);
    this.name = "QuotaError";
  }
}
const e = new QuotaError(100);
console.log(e instanceof Error, e.name + ": " + e.message);
`),
    answers: [["extends"], ["super"]],
    explanation: "extends makes QuotaError a subclass; super(...) calls Error's constructor with the message.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the page shows \"No sessions yet\" when the server returns an empty list.",
    files: {
      "index.html": SERVER({ "GET /api/sessions": [200, []] }) + "\n<ul id=\"list\"></ul>\n<p id=\"empty\" hidden>No sessions yet</p>",
      "script.js": js(`
async function main() {
  const res = await fetch("/api/sessions");
  const sessions = await res.json();
  if (sessions.[___] === 0) {
    document.querySelector("#empty").[___] = false;
  }
}
main();
`),
    },
    file: "script.js",
    answers: [["length"], ["hidden"]],
    check: 'await wait(150); return !$("#empty").hidden;',
    explanation: "An empty array has length 0; the hidden property (like the attribute) shows the message when set to false.",
  },
];

export const FULLSTACK_CH5: JsChapter = {
  chapterTitle: "Chapter 5: JavaScript in the Browser",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
