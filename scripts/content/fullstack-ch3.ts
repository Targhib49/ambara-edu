/**
 * Front End Development with React and Next.js — Chapter 3: CSS and Tailwind
 * (Dec 2026). Four lessons, each with a Warm-up and a Check, then the Unit
 * Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 3.
 *
 * Every key is what Chrome computes (getComputedStyle, element sizes) for the
 * page in the question, at the stated preview width. Guided checks never
 * depend on the width of the student's preview: responsive steps are checked
 * by reading the stylesheet's media rules, not by measuring.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const html = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your page is loaded and its styles are checked. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";
const PHONE = 375;
const LAPTOP = 1024;

// ───────────────────────────────────────────────────────────── Lesson 1

const CARD_HTML = html(`
<div class="card">
  <h2 class="title">Python basics</h2>
  <p>Eight lessons, from variables to functions.</p>
</div>
`);
const CARD_CSS_0 = "/* Step 1: style .card */\n";
const CARD_CSS_1 = css(`
.card {
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
`) + "\n";
const CARD_CSS_2 = css(`
.card {
  box-sizing: border-box;
  width: 300px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
`) + "\n";
const CARD_CSS_3 = css(`
.card {
  box-sizing: border-box;
  width: 300px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
.card .title {
  margin: 0 0 8px;
  color: rgb(37, 99, 235);
}
`) + "\n";

const L1: LessonSource = {
  title: "1. Selectors, the Cascade and the Box Model",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Most \"CSS doesn't work\" moments come from two things: a rule that loses to another rule (the **cascade**), and sizes that don't add up (the **box model**). Get these two right and the rest of CSS becomes much more predictable, including Tailwind, which is CSS underneath.",
      "",
      "**You will learn:**",
      "- selectors: type, class, id, descendant, child, attribute and pseudo-classes",
      "- how the cascade picks a winner: importance, specificity, order",
      "- which properties inherit",
      "- the box model: content, padding, border, margin, and `box-sizing`",
      "- units: `px`, `%`, `em`, `rem`, `vw`",
      "",
      "## Selectors",
      "",
      "| selector | matches |",
      "|---|---|",
      "| `p` | every p |",
      "| `.card` | elements with class card |",
      "| `#total` | the element with id total |",
      "| `.card p` | p anywhere inside .card |",
      "| `.card > p` | p directly inside .card |",
      "| `a[href^=\"https\"]` | links whose href starts with https |",
      "| `a:hover`, `input:focus`, `li:first-child`, `li:nth-child(2)` | states and positions |",
      "| `h1, h2` | both |",
      "",
      "## The cascade",
      "",
      "When several rules set the same property on an element, the browser picks one:",
      "",
      "1. `!important` beats normal declarations (avoid it: it starts an arms race).",
      "2. Higher **specificity** wins: an id (`#x`) beats any number of classes, a class (`.x`, `:hover`, `[type]`) beats any number of element names (`p`). Count them as (ids, classes, elements): `#nav .link` is (1,1,0), `ul li a` is (0,0,3).",
      "3. If specificity is equal, the rule that comes **later** wins.",
      "",
      "Inline `style=\"…\"` beats all selectors. In DevTools' Elements panel, losing declarations are crossed out.",
      "",
      "The script below prints the colour each heading ends up with. Change the rules and predict the result before you look:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<h1 id="main" class="headline">One</h1>
<h1 class="headline">Two</h1>
<h1>Three</h1>
`),
        "style.css": css(`
#main { color: rgb(220, 38, 38); }
.headline { color: rgb(37, 99, 235); }
h1 { color: rgb(22, 163, 74); }
`),
        "script.js": js(`
for (const h of document.querySelectorAll("h1")) {
  console.log(h.textContent, getComputedStyle(h).color);
}
`),
      },
    },
    md(
      "## Inheritance",
      "",
      "Some properties pass from parent to child: text ones like `color`, `font-family`, `font-size`, `line-height`. Box ones like `border`, `padding`, `margin`, `width` and `background` don't. That's why setting `font-family` on `body` styles the whole page.",
      "",
      "## The box model",
      "",
      "Every element is a box: **content**, then **padding** (inside the border), the **border**, then **margin** (space outside).",
      "",
      "```text",
      "┌───────────── margin ─────────────┐",
      "│ ┌─────────── border ───────────┐ │",
      "│ │ ┌───────── padding ────────┐ │ │",
      "│ │ │         content          │ │ │",
      "│ │ └──────────────────────────┘ │ │",
      "│ └──────────────────────────────┘ │",
      "└──────────────────────────────────┘",
      "```",
      "",
      "By default (`box-sizing: content-box`), `width` is the *content* only, so padding and border are added on top. With `box-sizing: border-box`, `width` includes padding and border. Almost every project (and Tailwind) sets `border-box` on everything because it's easier to reason about:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<div class="a">content-box</div>
<div class="b">border-box</div>
`),
        "style.css": css(`
div { width: 200px; padding: 20px; border: 5px solid #64748b; margin-bottom: 10px; }
.b { box-sizing: border-box; }
`),
        "script.js": js(`
console.log("a is", document.querySelector(".a").offsetWidth, "px wide");
console.log("b is", document.querySelector(".b").offsetWidth, "px wide");
`),
      },
    },
    md(
      "Two more box facts:",
      "",
      "- **Margins collapse** vertically: two paragraphs with 20px and 30px margins between them are 30px apart, not 50px.",
      "- **Inline** elements (`span`, `a`, `strong`) ignore `width`, `height` and top/bottom margins. Make them `display: inline-block` or `block` to size them.",
      "",
      "## Units",
      "",
      "- `px`: fixed.",
      "- `%`: of the parent (for `width`, of the parent's width).",
      "- `em`: of the element's own font size (for `font-size` itself, of the parent's).",
      "- `rem`: of the root (`html`) font size, usually 16px. Good for spacing and type, because it scales when users change their browser's text size.",
      "- `vw` / `vh`: 1% of the viewport's width / height.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A course card",
      intro: "You'll style a course card with padding, a border and a fixed width that includes them. " + WEB_TAIL,
      starterFiles: { "index.html": CARD_HTML, "style.css": CARD_CSS_0 },
      steps: [
        {
          title: "Padding and border",
          instructions: "In `style.css`, give `.card` `padding: 16px`, `border: 1px solid #cbd5e1` and `border-radius: 8px`.",
          hints: ["Write a `.card { … }` rule with the three declarations."],
          domChecks: [
            { test: 'const s = getComputedStyle($(".card")); return s.paddingTop === "16px" && s.paddingLeft === "16px";', message: ".card needs 16px of padding on every side" },
            { test: 'const s = getComputedStyle($(".card")); return s.borderTopWidth === "1px" && s.borderTopStyle === "solid";', message: ".card needs a 1px solid border" },
            { test: 'return getComputedStyle($(".card")).borderTopLeftRadius === "8px";', message: ".card needs border-radius: 8px" },
          ],
          solution: { "index.html": CARD_HTML, "style.css": CARD_CSS_1 },
        },
        {
          title: "Exactly 300px",
          instructions: "Make the card **300px wide in total**, padding and border included. Set `width: 300px` and the `box-sizing` that makes width include them.",
          hints: ["With the default content-box it would be 300 + 32 + 2 = 334px.", "`box-sizing: border-box;`"],
          domChecks: [{ test: 'const w = $(".card").offsetWidth; if (w !== 300) throw new Error("The card is " + w + "px wide, padding and border included."); return true;', message: "The card should be 300px wide in total" }],
          solution: { "index.html": CARD_HTML, "style.css": CARD_CSS_2 },
        },
        {
          title: "The title",
          instructions: "Style the title with a selector that only matches titles inside cards: `.card .title`. Give it `margin: 0 0 8px` and `color: rgb(37, 99, 235)`.",
          hints: ["A space between selectors means \"inside\"."],
          codeChecks: [{ pattern: "\\.card\\s+\\.title", message: "Use the selector .card .title", file: "style.css" }],
          domChecks: [
            { test: 'return getComputedStyle($(".title")).color === "rgb(37, 99, 235)";', message: "The title should be rgb(37, 99, 235)" },
            { test: 'const s = getComputedStyle($(".title")); return s.marginTop === "0px" && s.marginBottom === "8px";', message: "The title needs margin: 0 0 8px" },
          ],
          solution: { "index.html": CARD_HTML, "style.css": CARD_CSS_3 },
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
      prompt: "What colour is the paragraph?",
      files: {
        "index.html": '<p class="note">Hello</p>',
        "style.css": ".note { color: rgb(0, 0, 255); }\np { color: rgb(255, 0, 0); }",
      },
      expression: 'getComputedStyle(document.querySelector("p")).color',
      options: ["rgb(0, 0, 255)", "rgb(255, 0, 0)", "rgb(0, 0, 0)"],
      explanation: "A class is more specific than an element name, so .note wins even though p comes later.",
      hints: ["Which selector is more specific, .note or p?", "Order only matters when specificity is equal."],
    },
    {
      kind: "pageQuery",
      prompt: "How wide is the box, padding and border included (offsetWidth)?",
      files: {
        "index.html": '<div class="box">Box</div>',
        "style.css": ".box { width: 100px; padding: 10px; border: 2px solid black; }",
      },
      expression: 'document.querySelector(".box").offsetWidth',
      options: ["124", "100", "120", "112"],
      explanation: "content-box: 100 + 10 + 10 + 2 + 2 = 124.",
      hints: ["The default box-sizing is content-box.", "Add padding and border on both sides."],
    },
    {
      kind: "pageQuery",
      prompt: "What colour is the span inside the div?",
      files: {
        "index.html": '<div class="warn">Careful: <span>hot</span></div>',
        "style.css": ".warn { color: rgb(200, 0, 0); border: 1px solid black; }",
      },
      expression: 'getComputedStyle(document.querySelector("span")).color',
      options: ["rgb(200, 0, 0)", "rgb(0, 0, 0)", "rgb(0, 0, 255)"],
      explanation: "color is inherited from the parent.",
      hints: ["No rule targets the span itself.", "Does color pass down to children?"],
    },
    {
      kind: "choice",
      prompt: "Which selector matches only the li elements that are direct children of .menu?",
      options: [".menu > li", ".menu li", ".menu + li", "li.menu"],
      answer: 0,
      explanation: "> is the child combinator; a space matches at any depth.",
      hints: ["\"Direct child\" has its own symbol.", "It looks like an arrow."],
    },
    {
      kind: "pageQuery",
      prompt: "How big is the text in the child (its computed font-size)?",
      files: {
        "index.html": '<div class="parent"><p class="child">Hi</p></div>',
        "style.css": ".parent { font-size: 20px; }\n.child { font-size: 1.5em; }",
      },
      expression: 'getComputedStyle(document.querySelector(".child")).fontSize',
      options: ["30px", "24px", "20px", "1.5px"],
      explanation: "For font-size, em is relative to the parent's font size: 1.5 × 20px.",
      hints: ["em multiplies a font size.", "Which font size? The parent's."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "What colour is the link?",
      files: {
        "index.html": '<nav id="top"><a class="link" href="#">Home</a></nav>',
        "style.css": "#top a { color: rgb(255, 0, 0); }\n.link { color: rgb(0, 128, 0); }\nnav .link { color: rgb(0, 0, 255); }",
      },
      expression: 'getComputedStyle(document.querySelector("a")).color',
      options: ["rgb(255, 0, 0)", "rgb(0, 128, 0)", "rgb(0, 0, 255)"],
      explanation: "#top a is (1,0,1): the id beats nav .link (0,1,1) and .link (0,1,0).",
    },
    {
      kind: "pageQuery",
      prompt: "Two rules with the same specificity. What colour is the button?",
      files: {
        "index.html": '<button class="btn primary">Save</button>',
        "style.css": ".primary { color: rgb(255, 255, 255); }\n.btn { color: rgb(17, 17, 17); }",
      },
      expression: 'getComputedStyle(document.querySelector("button")).color',
      options: ["rgb(17, 17, 17)", "rgb(255, 255, 255)", "rgb(0, 0, 0)"],
      explanation: "Both are one class. The later rule wins: .btn. (The order of classes in the HTML doesn't matter.)",
    },
    {
      kind: "pageQuery",
      prompt: "How far apart are the two paragraphs (from the bottom of the first to the top of the second)?",
      files: {
        "index.html": '<p class="a">First</p>\n<p class="b">Second</p>',
        "style.css": ".a { margin-bottom: 20px; }\n.b { margin-top: 30px; }",
      },
      expression: 'document.querySelector(".b").getBoundingClientRect().top - document.querySelector(".a").getBoundingClientRect().bottom',
      options: ["30", "50", "20", "0"],
      explanation: "Vertical margins collapse: the larger one, 30px, is used.",
    },
    {
      kind: "pageQuery",
      prompt: "With box-sizing: border-box, how wide is the box in total?",
      files: {
        "index.html": '<div class="box">Box</div>',
        "style.css": ".box { box-sizing: border-box; width: 250px; padding: 20px; border: 5px solid; }",
      },
      expression: 'document.querySelector(".box").offsetWidth',
      options: ["250", "300", "290", "210"],
      explanation: "border-box: the width includes padding and border.",
    },
    {
      kind: "pageQuery",
      prompt: "The span has width: 200px. Is it really 200px wide?",
      files: {
        "index.html": '<p>Total: <span class="price">Rp 15.000</span></p>',
        "style.css": ".price { width: 200px; background: #fde68a; }",
      },
      expression: 'String(document.querySelector(".price").getBoundingClientRect().width === 200)',
      options: ["false", "true"],
      explanation: "A span is inline, and inline boxes ignore width. Use display: inline-block.",
    },
    {
      kind: "pageMistake",
      prompt: "Every item in the list should be 18px. One line of style.css is wrong. Which one?",
      files: {
        "index.html": '<ul class="list">\n  <li>Bread</li>\n  <li>Milk</li>\n</ul>',
        "style.css": "body { font-family: sans-serif; }\n.list > .li { font-size: 18px; }\n.list { padding-left: 20px; }",
      },
      file: "style.css",
      wrongLine: 2,
      fixed: ".list > li { font-size: 18px; }",
      check: 'return $$("li").every((li) => getComputedStyle(li).fontSize === "18px");',
      explanation: ".li looks for a class called li. The element selector has no dot.",
    },
    {
      kind: "pageQuery",
      prompt: "The root font size is the browser's default. How many pixels is the padding?",
      files: {
        "index.html": '<div class="box">x</div>',
        "style.css": ".box { font-size: 30px; padding: 1.5rem; }",
      },
      expression: 'getComputedStyle(document.querySelector(".box")).paddingTop',
      options: ["24px", "45px", "1.5px", "30px"],
      explanation: "rem uses the root font size (16px), not the element's: 1.5 × 16 = 24.",
    },
    {
      kind: "multi",
      prompt: "Which properties are inherited by child elements?",
      options: ["color", "font-family", "border", "padding"],
      answer: [0, 1],
      explanation: "Text properties inherit; box properties don't.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const NAV_HTML = html(`
<nav class="nav">
  <a class="logo" href="#">StudyHub</a>
  <div class="links">
    <a href="#courses">Courses</a>
    <a href="#tutors">Tutors</a>
    <a href="#login">Log in</a>
  </div>
</nav>
`);
const NAV_CSS_0 = "body { margin: 0; font-family: sans-serif; }\n.nav { padding: 12px 16px; background: #eff6ff; }\n/* Step 1 */\n";
const NAV_CSS_1 = NAV_CSS_0 + css(`
.nav { display: flex; justify-content: space-between; }
`) + "\n";
const NAV_CSS_2 = NAV_CSS_0 + css(`
.nav { display: flex; justify-content: space-between; align-items: center; }
`) + "\n";
const NAV_CSS_3 = NAV_CSS_2 + css(`
.links { display: flex; gap: 16px; }
`) + "\n";

const L2: LessonSource = {
  title: "2. Flexbox",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Flexbox lays things out in a **row or a column**: a nav bar, a row of buttons, a card's header, centring something. It's the layout tool you'll use most, and most of Tailwind's layout classes are flexbox.",
      "",
      "**You will learn:**",
      "- flex containers, items and the main axis",
      "- `justify-content` and `align-items`",
      "- `gap` and `flex-wrap`",
      "- how items grow and shrink: `flex: 1`, `flex-grow`, `flex-shrink`, `flex-basis`",
      "",
      "## The container and the axis",
      "",
      "`display: flex` on a parent turns its direct children into **flex items** laid out along the **main axis**: a row by default, or a column with `flex-direction: column`. The other direction is the **cross axis**.",
      "",
      "- `justify-content` places items along the main axis: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.",
      "- `align-items` places them across it: `stretch` (the default), `flex-start`, `center`, `flex-end`, `baseline`.",
      "- `gap` puts space *between* items (not at the edges).",
      "",
      "Change the values in `style.css`, and watch the boxes and the positions the script prints:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<div class="row">
  <div class="item">A</div>
  <div class="item">B</div>
  <div class="item">C</div>
</div>
`),
        "style.css": css(`
.row { display: flex; justify-content: space-between; align-items: center; gap: 10px; width: 400px; height: 120px; background: #f1f5f9; }
.item { width: 60px; background: #93c5fd; padding: 8px; box-sizing: border-box; }
`),
        "script.js": js(`
const row = document.querySelector(".row").getBoundingClientRect();
for (const item of document.querySelectorAll(".item")) {
  const box = item.getBoundingClientRect();
  console.log(item.textContent, "x =", box.left - row.left, "y =", box.top - row.top);
}
`),
      },
    },
    md(
      "## Growing and shrinking",
      "",
      "Items start at their **basis** (`flex-basis`, or their width), then share the leftover space by `flex-grow`, or give up space by `flex-shrink` when there isn't enough.",
      "",
      "- `flex: 1` is shorthand for \"grow 1, shrink 1, basis 0\": items with `flex: 1` split the space equally.",
      "- `flex: 2` on one item gives it twice the share of a `flex: 1` sibling.",
      "- `flex: none` keeps an item at its own size.",
      "",
      "A typical pattern is a fixed sidebar and a main area that takes the rest:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<div class="layout">
  <aside class="side">Menu</aside>
  <main class="content">Content</main>
</div>
`),
        "style.css": css(`
.layout { display: flex; gap: 20px; width: 600px; }
.side { flex: none; width: 150px; background: #e2e8f0; }
.content { flex: 1; background: #dbeafe; }
`),
        "script.js": js(`
console.log("content width:", document.querySelector(".content").getBoundingClientRect().width);
`),
      },
    },
    md(
      "600 − 150 (sidebar) − 20 (gap) = 430px for the content.",
      "",
      "## Wrapping",
      "",
      "Items stay on one line and shrink by default. `flex-wrap: wrap` lets them move to the next line instead, which is how tags and chips flow.",
      "",
      "## Centring",
      "",
      "The famous one: `display: flex; justify-content: center; align-items: center;` on the parent centres its child both ways (the parent needs a height for the vertical part to show).",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A navigation bar",
      intro: "You'll lay out a site's top bar: the logo on the left, the links on the right, everything centred vertically. " + WEB_TAIL,
      starterFiles: { "index.html": NAV_HTML, "style.css": NAV_CSS_0 },
      steps: [
        {
          title: "Logo left, links right",
          instructions: "Make `.nav` a flex container and push its two children to opposite ends.",
          hints: ["`display: flex;`", "`justify-content: space-between;`"],
          domChecks: [
            { test: 'return getComputedStyle($(".nav")).display === "flex";', message: ".nav should be display: flex" },
            { test: 'return getComputedStyle($(".nav")).justifyContent === "space-between";', message: "Use justify-content: space-between on .nav" },
          ],
          solution: { "index.html": NAV_HTML, "style.css": NAV_CSS_1 },
        },
        {
          title: "Centre vertically",
          instructions: "Centre the logo and the links vertically within the bar.",
          hints: ["That's the cross axis.", "`align-items: center;`"],
          domChecks: [{ test: 'return getComputedStyle($(".nav")).alignItems === "center";', message: "Use align-items: center on .nav" }],
          solution: { "index.html": NAV_HTML, "style.css": NAV_CSS_2 },
        },
        {
          title: "Space the links",
          instructions: "Lay the links out in a row with 16px between them, using `gap` (not margins).",
          hints: ["`.links` needs to be a flex container too.", "`.links { display: flex; gap: 16px; }`"],
          domChecks: [
            { test: 'const s = getComputedStyle($(".links")); return s.display === "flex" && s.columnGap === "16px";', message: ".links should be flex with gap: 16px" },
            { test: 'const a = $$(".links a").map((x) => x.getBoundingClientRect()); return Math.round(a[1].left - a[0].right) === 16;', message: "The links should be 16px apart" },
          ],
          solution: { "index.html": NAV_HTML, "style.css": NAV_CSS_3 },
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
      prompt: "Three items with flex: 1 in a 600px row. How wide is each?",
      files: {
        "index.html": '<div class="row"><div class="i">A</div><div class="i">B</div><div class="i">C</div></div>',
        "style.css": ".row { display: flex; width: 600px; }\n.i { flex: 1; }",
      },
      expression: 'document.querySelector(".i").getBoundingClientRect().width',
      options: ["200", "600", "180", "300"],
      explanation: "flex: 1 shares the space equally: 600 / 3.",
      hints: ["They all have the same flex value.", "Split 600 into three."],
    },
    {
      kind: "choice",
      prompt: "In a row (the default flex-direction), which property places items horizontally?",
      options: ["justify-content", "align-items", "flex-wrap", "text-align"],
      answer: 0,
      explanation: "justify-content works along the main axis, which is horizontal in a row.",
      hints: ["Horizontal is the main axis for a row.", "Main axis → justify."],
    },
    {
      kind: "pageQuery",
      prompt: "Now with a 30px gap. How wide is each item?",
      files: {
        "index.html": '<div class="row"><div class="i">A</div><div class="i">B</div><div class="i">C</div></div>',
        "style.css": ".row { display: flex; gap: 30px; width: 600px; }\n.i { flex: 1; }",
      },
      expression: 'document.querySelector(".i").getBoundingClientRect().width',
      options: ["180", "200", "170", "190"],
      explanation: "Two gaps take 60px; the remaining 540 is split three ways.",
      hints: ["How many gaps are there between three items?", "(600 − 2 × 30) / 3"],
    },
    {
      kind: "pageQuery",
      prompt: "What display value does the container have?",
      files: {
        "index.html": '<div class="bar"><span>a</span><span>b</span></div>',
        "style.css": ".bar { display: flex; flex-direction: column; }",
      },
      expression: 'getComputedStyle(document.querySelector(".bar")).display + " / " + getComputedStyle(document.querySelector(".bar")).flexDirection',
      options: ["flex / column", "block / column", "flex / row", "column / flex"],
      explanation: "flex-direction: column turns the main axis vertical; it's still a flex container.",
      hints: ["What was display set to?", "The direction is set separately."],
    },
    {
      kind: "choice",
      prompt: "Which rules centre a child both horizontally and vertically inside a parent with a height?",
      options: ["display: flex; justify-content: center; align-items: center;", "text-align: center; vertical-align: middle;", "margin: center;", "display: flex; align-content: middle;"],
      answer: 0,
      explanation: "justify-content handles the main axis, align-items the cross axis.",
      hints: ["You need one property per axis.", "Main axis: justify. Cross axis: align."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "One item has flex: 2, the others flex: 1, in a 400px row. How wide is the flex: 2 item?",
      files: {
        "index.html": '<div class="row"><div class="a">A</div><div class="b">B</div><div class="c">C</div></div>',
        "style.css": ".row { display: flex; width: 400px; }\n.a, .c { flex: 1; }\n.b { flex: 2; }",
      },
      expression: 'document.querySelector(".b").getBoundingClientRect().width',
      options: ["200", "133.33", "100", "266.67"],
      explanation: "4 shares in total: B gets 2/4 of 400.",
    },
    {
      kind: "pageQuery",
      prompt: "With justify-content: space-between, where does the last item start (its x position inside the 300px row)?",
      files: {
        "index.html": '<div class="row"><div class="i">A</div><div class="i">B</div><div class="i">C</div></div>',
        "style.css": ".row { display: flex; justify-content: space-between; width: 300px; }\n.i { width: 50px; }",
      },
      expression: 'document.querySelectorAll(".i")[2].getBoundingClientRect().left - document.querySelector(".row").getBoundingClientRect().left',
      options: ["250", "200", "100", "150"],
      explanation: "space-between puts the first item at the start and the last at the end: 300 − 50.",
    },
    {
      kind: "pageQuery",
      prompt: "The parent is 200px tall and uses align-items: center. Where does the 50px-tall child's top edge sit, inside the parent?",
      files: {
        "index.html": '<div class="p"><div class="c">x</div></div>',
        "style.css": ".p { display: flex; align-items: center; height: 200px; }\n.c { height: 50px; }",
      },
      expression: 'document.querySelector(".c").getBoundingClientRect().top - document.querySelector(".p").getBoundingClientRect().top',
      options: ["75", "0", "150", "100"],
      explanation: "(200 − 50) / 2 = 75.",
    },
    {
      kind: "pageQuery",
      prompt: "Five 100px items in a 320px row with flex-wrap: wrap. How many lines do they take?",
      files: {
        "index.html": '<div class="row">' + "<div class=\"i\">x</div>".repeat(5) + "</div>",
        "style.css": ".row { display: flex; flex-wrap: wrap; width: 320px; }\n.i { width: 100px; flex: none; }",
      },
      expression: 'new Set([...document.querySelectorAll(".i")].map((i) => i.getBoundingClientRect().top)).size',
      options: ["2", "1", "3", "5"],
      explanation: "Three fit on the first line (300px), two go to the second.",
    },
    {
      kind: "pageQuery",
      prompt: "Without wrapping, five items that want 100px each must fit in 320px. How wide does each become?",
      files: {
        "index.html": '<div class="row">' + "<div class=\"i\">x</div>".repeat(5) + "</div>",
        "style.css": ".row { display: flex; width: 320px; }\n.i { width: 100px; }",
      },
      expression: 'document.querySelector(".i").getBoundingClientRect().width',
      options: ["64", "100", "80", "320"],
      explanation: "Items shrink by default (flex-shrink: 1) to fit: 320 / 5.",
    },
    {
      kind: "pageMistake",
      prompt: "The buttons should sit in a row at the right-hand end of the toolbar. One line of style.css is wrong. Which one?",
      files: {
        "index.html": '<div class="toolbar">\n  <button>Cancel</button>\n  <button>Save</button>\n</div>',
        "style.css": ".toolbar {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n  width: 400px;\n}",
      },
      file: "style.css",
      wrongLine: 3,
      fixed: "  justify-content: flex-end;",
      check: 'const t = $(".toolbar").getBoundingClientRect(); const b = $$("button"); return Math.abs(b[1].getBoundingClientRect().right - t.right) < 1;',
      explanation: "In a row, the horizontal (main) axis is justify-content's job; align-items works vertically.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the sidebar stays 200px and the content takes the rest of the 700px layout.",
      files: {
        "index.html": '<div class="layout"><aside class="side">Menu</aside><main class="main">Main</main></div>',
        "style.css": ".layout { display: flex; width: 700px; }\n.side { flex: none; width: 200px; }\n.main { flex: [___]; }",
      },
      file: "style.css",
      answers: [["1", "1 1 0", "1 1 0%", "auto", "1 1 auto", "1 0 auto"]],
      check: 'return Math.round($(".main").getBoundingClientRect().width) === 500;',
      explanation: "flex: 1 (or anything that lets it grow) gives .main the remaining 500px.",
    },
    {
      kind: "choice",
      prompt: "Where does gap put space in a flex row?",
      options: ["Only between items", "Between items and at both edges", "Only at the edges", "Inside each item, like padding"],
      answer: 0,
      explanation: "gap never adds space at the container's edges; use padding for that.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const GRID_HTML = html(`
<div class="grid">
  <div class="card">Algebra</div>
  <div class="card">Geometry</div>
  <div class="card">Statistics</div>
  <div class="card">Python</div>
  <div class="card">CSS</div>
  <div class="card">SQL</div>
</div>
`);
const GRID_CSS_0 = ".card { padding: 16px; background: #dbeafe; border-radius: 8px; }\n/* Step 1: .grid */\n";
const GRID_CSS_1 = GRID_CSS_0 + css(`
.grid { display: grid; gap: 12px; }
`) + "\n";
const GRID_CSS_2 = GRID_CSS_1 + css(`
@media (min-width: 700px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
`) + "\n";
const GRID_CSS_3 = GRID_CSS_1 + css(`
@media (min-width: 500px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 700px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
`) + "\n";

/** A domCheck helper: the media rules in the page's stylesheets, as [condition, css text]. */
const MEDIA_RULES = 'const media = [...document.styleSheets].flatMap((s) => [...s.cssRules]).filter((r) => r instanceof CSSMediaRule).map((r) => [r.conditionText.replace(/\\s+/g, ""), r.cssText.replace(/\\s+/g, "")]);';

const L3: LessonSource = {
  title: "3. Grid and Responsive Design",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Flexbox handles one direction; **grid** handles rows *and* columns at once: card galleries, dashboards, whole page layouts. And since most of your users are on phones, every layout has to adapt to the screen: **responsive design**.",
      "",
      "**You will learn:**",
      "- `display: grid`, `grid-template-columns`, the `fr` unit and `repeat()`",
      "- spanning columns, and `minmax()` with `auto-fill`",
      "- media queries and the mobile-first approach",
      "- flexible images and the viewport meta tag",
      "",
      "## Grid",
      "",
      "`grid-template-columns` lists the column widths. `fr` is a **fraction** of the free space: `1fr 2fr` makes the second column twice as wide as the first. `repeat(3, 1fr)` is three equal columns. Items fill the cells in order, row by row, and `gap` spaces them:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<div class="grid">
  <div class="cell wide">1 (spans 2)</div>
  <div class="cell">2</div>
  <div class="cell">3</div>
  <div class="cell">4</div>
  <div class="cell">5</div>
</div>
`),
        "style.css": css(`
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 400px; }
.cell { background: #c7d2fe; padding: 12px; }
.wide { grid-column: span 2; }
`),
        "script.js": js(`
for (const cell of document.querySelectorAll(".cell")) {
  const box = cell.getBoundingClientRect();
  console.log(cell.textContent, "width", Math.round(box.width));
}
`),
      },
    },
    md(
      "Each column is (400 − 2 × 10) / 3 ≈ 127px; the wide cell spans two columns and the gap between them.",
      "",
      "## Columns that adapt by themselves",
      "",
      "`repeat(auto-fill, minmax(150px, 1fr))` means \"as many columns as fit, each at least 150px, sharing any extra space\". The grid reflows on its own, without a media query: a classic card gallery.",
      "",
      "## Responsive design",
      "",
      "A **media query** applies rules only when a condition holds, usually the viewport width:",
      "",
      "```css",
      "/* Mobile first: the base rules are for phones */",
      ".grid { display: grid; gap: 12px; }",
      "",
      "/* From 700px up, three columns */",
      "@media (min-width: 700px) {",
      "  .grid { grid-template-columns: repeat(3, 1fr); }",
      "}",
      "```",
      "",
      "**Mobile first** means writing the phone layout as the default and *adding* columns with `min-width` queries as the screen grows. It keeps the phone CSS simple, and it's how Tailwind's `sm:`, `md:` and `lg:` prefixes work.",
      "",
      "Other essentials:",
      "",
      "- `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` (Lesson 2.1), or phones pretend to be 980px wide.",
      "- `img { max-width: 100%; height: auto; }` so images shrink with their container.",
      "- Test in DevTools' **device toolbar** (Ctrl/⌘+Shift+M), and in this editor's preview by making the window narrower.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A responsive course grid",
      intro: "You'll lay out six course cards: one column on phones, two on tablets, three on wider screens. The checks read your stylesheet's media rules, so they don't depend on how wide your preview is. " + WEB_TAIL,
      starterFiles: { "index.html": GRID_HTML, "style.css": GRID_CSS_0 },
      steps: [
        {
          title: "A one-column grid",
          instructions: "Make `.grid` a grid with a 12px gap. With no columns set, that's one column: the phone layout.",
          hints: ["`.grid { display: grid; gap: 12px; }`"],
          domChecks: [
            { test: 'const s = getComputedStyle($(".grid")); return s.display === "grid" && s.rowGap === "12px";', message: ".grid should be display: grid with gap: 12px" },
          ],
          solution: { "index.html": GRID_HTML, "style.css": GRID_CSS_1 },
        },
        {
          title: "Three columns from 700px",
          instructions: "Add a media query for `min-width: 700px` that sets `.grid` to three equal columns.",
          hints: ["`@media (min-width: 700px) { … }`", "`grid-template-columns: repeat(3, 1fr);`"],
          domChecks: [
            { test: MEDIA_RULES + ' return media.some(([c, t]) => c.includes("min-width:700px") && /grid-template-columns:repeat\\(3,1fr\\)/.test(t));', message: "Add @media (min-width: 700px) with grid-template-columns: repeat(3, 1fr)" },
          ],
          solution: { "index.html": GRID_HTML, "style.css": GRID_CSS_2 },
        },
        {
          title: "Two columns from 500px",
          instructions: "Add a query for `min-width: 500px` with two equal columns. Put it **before** the 700px one: on a wide screen both apply, and the later rule must win.",
          hints: ["Same selector, same specificity, so order decides.", "`@media (min-width: 500px) { .grid { grid-template-columns: repeat(2, 1fr); } }`"],
          domChecks: [
            {
              test: MEDIA_RULES + ' const two = media.findIndex(([c, t]) => c.includes("min-width:500px") && /repeat\\(2,1fr\\)/.test(t)); const three = media.findIndex(([c, t]) => c.includes("min-width:700px") && /repeat\\(3,1fr\\)/.test(t)); if (two < 0) throw new Error("Add @media (min-width: 500px) with repeat(2, 1fr)."); if (two > three) throw new Error("The 500px query must come before the 700px one."); return true;',
              message: "Add a 500px query with two columns, before the 700px one",
            },
          ],
          solution: { "index.html": GRID_HTML, "style.css": GRID_CSS_3 },
        },
      ],
    },
  ],
};

const RESPONSIVE = {
  "index.html": '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>',
  "style.css": ".grid { display: grid; }\n@media (min-width: 600px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}\n@media (min-width: 900px) {\n  .grid { grid-template-columns: repeat(4, 1fr); }\n}",
};
const COLUMNS = 'getComputedStyle(document.querySelector(".grid")).gridTemplateColumns.split(" ").length';

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "pageQuery",
      prompt: "In a 300px grid with columns 1fr 2fr, how wide is the second column?",
      files: {
        "index.html": '<div class="g"><div>A</div><div class="b">B</div></div>',
        "style.css": ".g { display: grid; grid-template-columns: 1fr 2fr; width: 300px; }",
      },
      expression: 'document.querySelector(".b").getBoundingClientRect().width',
      options: ["200", "100", "150", "300"],
      explanation: "3 fractions in total; the second column gets 2 of them: 2/3 of 300.",
      hints: ["Add up the fr values.", "Each fr is 300 / 3."],
    },
    {
      kind: "pageQuery",
      prompt: "Viewed on a phone (375px wide), how many columns does the grid have?",
      width: PHONE,
      files: RESPONSIVE,
      expression: COLUMNS,
      options: ["1", "2", "4", "3"],
      explanation: "375px is below 600px, so neither media query applies: the default single column.",
      hints: ["Is 375 at least 600?", "No query applies, so the base rule wins."],
    },
    {
      kind: "pageQuery",
      prompt: "The same page on a laptop (1024px wide). How many columns?",
      width: LAPTOP,
      files: RESPONSIVE,
      expression: COLUMNS,
      options: ["4", "2", "1", "3"],
      explanation: "Both queries apply at 1024px; the later one (repeat(4, 1fr)) wins.",
      hints: ["Which queries are true at 1024px?", "Both: the later rule wins."],
    },
    {
      kind: "choice",
      prompt: "What does mobile-first CSS mean?",
      options: ["The base rules are for small screens, and min-width media queries add to them for bigger ones", "You build a separate mobile site", "You use max-width queries to remove desktop styles", "Phones load the CSS first"],
      answer: 0,
      explanation: "Start simple (phone), enhance as the screen grows. Tailwind's breakpoints work this way.",
      hints: ["Which screen does the CSS without media queries target?", "Queries then add, using min-width."],
    },
    {
      kind: "pageQuery",
      prompt: "How many columns wide is the first item?",
      files: {
        "index.html": '<div class="g"><div class="hero">Hero</div><div>a</div><div>b</div></div>',
        "style.css": ".g { display: grid; grid-template-columns: repeat(4, 100px); }\n.hero { grid-column: span 3; }",
      },
      expression: 'Math.round(document.querySelector(".hero").getBoundingClientRect().width / 100)',
      options: ["3", "1", "4", "2"],
      explanation: "span 3 makes it cover three 100px columns.",
      hints: ["What does span do?", "Count the columns it covers."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "Three equal columns in a 400px grid with a 20px gap. How wide is each column?",
      files: {
        "index.html": '<div class="g"><div class="c">A</div><div>B</div><div>C</div></div>',
        "style.css": ".g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; width: 400px; }",
      },
      expression: 'Math.round(document.querySelector(".c").getBoundingClientRect().width * 100) / 100',
      options: ["120", "133.33", "126.67", "140"],
      explanation: "Two gaps take 40px; (400 − 40) / 3 = 120.",
    },
    {
      kind: "pageQuery",
      prompt: "How many columns does repeat(auto-fill, minmax(150px, 1fr)) make in a 500px grid with no gap?",
      files: {
        "index.html": '<div class="g">' + "<div>x</div>".repeat(6) + "</div>",
        "style.css": ".g { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); width: 500px; }",
      },
      expression: 'getComputedStyle(document.querySelector(".g")).gridTemplateColumns.split(" ").length',
      options: ["3", "4", "2", "6"],
      explanation: "Three 150px columns fit (450px); four would need 600. The leftover is shared, so each is about 166px.",
    },
    {
      kind: "pageQuery",
      prompt: "On a 375px phone, what is the paragraph's font size?",
      width: PHONE,
      files: {
        "index.html": "<p>Welcome</p>",
        "style.css": "p { font-size: 20px; }\n@media (max-width: 480px) {\n  p { font-size: 16px; }\n}",
      },
      expression: 'getComputedStyle(document.querySelector("p")).fontSize',
      options: ["16px", "20px", "18px", "480px"],
      explanation: "max-width: 480px is true at 375px, and the query comes later, so 16px wins.",
    },
    {
      kind: "pageQuery",
      prompt: "On a 1024px laptop, is the menu button shown? (What is its display?)",
      width: LAPTOP,
      files: {
        "index.html": '<button class="menu">☰</button>',
        "style.css": ".menu { display: block; }\n@media (min-width: 768px) {\n  .menu { display: none; }\n}",
      },
      expression: 'getComputedStyle(document.querySelector(".menu")).display',
      options: ["none", "block", "inline-block", "flex"],
      explanation: "From 768px up the hamburger button is hidden; the full menu would show instead.",
    },
    {
      kind: "pageMistake",
      prompt: "On wide screens the grid should have three columns. One line of style.css is wrong. Which one?",
      width: LAPTOP,
      files: {
        "index.html": '<div class="grid"><div>1</div><div>2</div><div>3</div></div>',
        "style.css": ".grid { display: grid; gap: 8px; }\n@media (min-width: 700px) {\n  .grid { grid-template-columns: 3fr; }\n}",
      },
      file: "style.css",
      wrongLine: 3,
      fixed: "  .grid { grid-template-columns: repeat(3, 1fr); }",
      check: 'return getComputedStyle($(".grid")).gridTemplateColumns.split(" ").length === 3;',
      explanation: "3fr is one column with a weight of 3. Three columns are repeat(3, 1fr) (or 1fr 1fr 1fr).",
    },
    {
      kind: "pageQuery",
      prompt: "The image file is 800px wide; the container is 300px. How wide is the image shown?",
      files: {
        "index.html": '<div class="box"><img src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27800%27 height=%27400%27%3E%3C/svg%3E" alt="Banner"></div>',
        "style.css": ".box { width: 300px; }\nimg { max-width: 100%; height: auto; }",
      },
      expression: 'document.querySelector("img").getBoundingClientRect().width',
      options: ["300", "800", "100", "400"],
      explanation: "max-width: 100% stops the image being wider than its container.",
    },
    {
      kind: "choice",
      prompt: "When is grid a better choice than flexbox?",
      options: ["When you lay out rows and columns together, like a card gallery or a page layout", "When you have exactly one row of buttons", "When you need to centre one thing", "Never: flexbox does everything grid does"],
      answer: 0,
      explanation: "Flexbox is one-dimensional; grid is two-dimensional. Both are used together all the time.",
    },
    {
      kind: "pageQuery",
      prompt: "At 375px wide, how many columns does the auto-fill grid make? (No gap.)",
      width: PHONE,
      files: {
        "index.html": '<div class="g">' + "<div>x</div>".repeat(4) + "</div>",
        "style.css": "body { margin: 0; }\n.g { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }",
      },
      expression: 'getComputedStyle(document.querySelector(".g")).gridTemplateColumns.split(" ").length',
      options: ["2", "1", "3", "4"],
      explanation: "Two 160px columns fit in 375px (320px); three would need 480.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const TW_START = html(`
<div>
  <h2>Weekly report</h2>
  <p>Rina finished 4 of 5 lessons.</p>
  <button>Open</button>
</div>
`);
const TW_1 = html(`
<div class="p-6 rounded-xl border border-slate-200 max-w-sm">
  <h2>Weekly report</h2>
  <p>Rina finished 4 of 5 lessons.</p>
  <button>Open</button>
</div>
`);
const TW_2 = html(`
<div class="p-6 rounded-xl border border-slate-200 max-w-sm">
  <h2 class="text-xl font-bold mb-2">Weekly report</h2>
  <p class="text-slate-600">Rina finished 4 of 5 lessons.</p>
  <button>Open</button>
</div>
`);
const TW_3 = html(`
<div class="p-6 rounded-xl border border-slate-200 max-w-sm">
  <h2 class="text-xl font-bold mb-2">Weekly report</h2>
  <p class="text-slate-600">Rina finished 4 of 5 lessons.</p>
  <button class="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Open</button>
</div>
`);
const TW_4 = html(`
<div class="p-6 rounded-xl border border-slate-200 max-w-sm md:max-w-lg md:flex md:items-center md:justify-between">
  <div>
    <h2 class="text-xl font-bold mb-2">Weekly report</h2>
    <p class="text-slate-600">Rina finished 4 of 5 lessons.</p>
  </div>
  <button class="mt-4 md:mt-0 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Open</button>
</div>
`);

const L4: LessonSource = {
  title: "4. Tailwind CSS",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Most new React and Next.js projects style with **Tailwind CSS** (this site does too). Instead of writing rules in a CSS file, you put small **utility classes** straight on the elements: `p-4` is `padding: 1rem`, `flex` is `display: flex`. It's still CSS, so everything from this chapter applies; Tailwind just gives it short names and a consistent scale.",
      "",
      "**You will learn:**",
      "- reading and writing utility classes: spacing, colour, type, layout",
      "- the spacing scale (`4` = 1rem = 16px)",
      "- states: `hover:`, `focus:`, `disabled:`",
      "- responsive prefixes: `sm:`, `md:`, `lg:`",
      "- when to extract a component instead of repeating classes",
      "",
      "## The idea",
      "",
      "```html",
      "<button class=\"px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700\">Save</button>",
      "```",
      "",
      "reads as: horizontal padding 4 (16px), vertical padding 2 (8px), large rounded corners, a blue background, white text, darker blue on hover. No CSS file, no class names to invent, and only the utilities you use end up in the final CSS.",
      "",
      "## The scale",
      "",
      "Spacing utilities (`p-`, `m-`, `gap-`, `w-`, `h-`…) use one scale where **1 unit = 0.25rem = 4px**: `p-1` 4px, `p-2` 8px, `p-4` 16px, `p-6` 24px, `p-8` 32px. Sides: `px-`/`py-` (horizontal/vertical), `pt-`, `pr-`, `pb-`, `pl-`. Same for margin (`m-`, `mt-`, `mx-auto`…).",
      "",
      "| utility | CSS |",
      "|---|---|",
      "| `flex`, `grid`, `hidden`, `block` | `display` |",
      "| `items-center`, `justify-between`, `gap-4` | flexbox/grid alignment and gap |",
      "| `grid-cols-3`, `col-span-2` | grid columns |",
      "| `w-full`, `w-1/2`, `max-w-md` | widths |",
      "| `text-sm`, `text-xl`, `font-bold` | font size and weight |",
      "| `text-slate-600`, `bg-blue-600`, `border-red-500` | colours (shades 50–950) |",
      "| `rounded`, `rounded-lg`, `shadow` | corners, shadows |",
      "",
      "Tailwind's **preflight** also resets the browser's defaults: headings lose their size and margins, lists lose their bullets. You style everything on purpose.",
      "",
      "## States and breakpoints",
      "",
      "A prefix applies a utility only in a state or from a screen width:",
      "",
      "- `hover:bg-blue-700`, `focus-visible:ring-2`, `disabled:opacity-50`",
      "- `sm:` 640px, `md:` 768px, `lg:` 1024px, `xl:` 1280px, all **mobile first** (`min-width`).",
      "",
      "So `grid grid-cols-1 md:grid-cols-3` is one column on phones and three from 768px. This editor block has Tailwind switched on; edit the classes and watch the result (make the window wider and narrower too):"
    ),
    {
      kind: "web",
      mode: "web",
      tailwind: true,
      files: {
        "index.html": html(`
<div class="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
  <div class="p-4 rounded-lg bg-blue-50 border border-blue-200">
    <h3 class="font-semibold">Algebra</h3>
    <p class="text-sm text-slate-600">12 lessons</p>
  </div>
  <div class="p-4 rounded-lg bg-blue-50 border border-blue-200">
    <h3 class="font-semibold">Geometry</h3>
    <p class="text-sm text-slate-600">9 lessons</p>
  </div>
  <div class="p-4 rounded-lg bg-blue-50 border border-blue-200">
    <h3 class="font-semibold">Statistics</h3>
    <p class="text-sm text-slate-600">7 lessons</p>
  </div>
</div>
`),
        "script.js": js(`
const card = document.querySelector(".rounded-lg");
setTimeout(() => console.log("card padding:", getComputedStyle(card).padding), 300);
`),
      },
    },
    md(
      "## Repeating yourself",
      "",
      "Ten buttons with the same twelve classes is a smell, but the fix usually isn't a CSS class. In React you make a `<Button>` **component** once and reuse it (Chapter 7). Tailwind's `@apply` exists for the rare case where you can't.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A report card with Tailwind",
      intro: "You'll style a small card using only Tailwind classes (Tailwind is switched on in this exercise's preview). " + WEB_TAIL,
      tailwind: true,
      starterFiles: { "index.html": TW_START },
      steps: [
        {
          title: "The card",
          instructions: "Give the outer `div` the classes `p-6 rounded-xl border border-slate-200 max-w-sm`.",
          hints: ["Put them all in one `class=\"…\"` attribute."],
          domChecks: [
            { test: 'const s = getComputedStyle($("div")); return s.paddingTop === "24px";', message: "p-6 should give the card 24px of padding" },
            { test: 'const s = getComputedStyle($("div")); return s.borderTopWidth === "1px" && s.borderTopLeftRadius === "12px";', message: "Add border and rounded-xl" },
            { test: 'return getComputedStyle($("div")).maxWidth === "384px";', message: "Add max-w-sm" },
          ],
          solution: { "index.html": TW_1 },
        },
        {
          title: "The text",
          instructions: "Make the heading `text-xl font-bold mb-2`, and the paragraph `text-slate-600`.",
          hints: ["text-xl is 20px; font-bold is weight 700."],
          domChecks: [
            { test: 'const s = getComputedStyle($("h2")); return s.fontSize === "20px" && s.fontWeight === "700" && s.marginBottom === "8px";', message: "The h2 needs text-xl, font-bold and mb-2" },
            { test: 'return $("p").classList.contains("text-slate-600");', message: "The paragraph needs text-slate-600" },
          ],
          solution: { "index.html": TW_2 },
        },
        {
          title: "The button",
          instructions: "Style the button: `mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700`.",
          hints: ["px-4 is 16px left and right; py-2 is 8px top and bottom."],
          domChecks: [
            { test: 'const s = getComputedStyle($("button")); return s.paddingLeft === "16px" && s.paddingTop === "8px" && s.marginTop === "16px";', message: "The button needs mt-4, px-4 and py-2" },
            { test: 'return getComputedStyle($("button")).color === "rgb(255, 255, 255)";', message: "The button text should be white (text-white)" },
            { test: 'return ["bg-blue-600", "hover:bg-blue-700", "rounded-lg"].every((c) => $("button").classList.contains(c));', message: "Add bg-blue-600, hover:bg-blue-700 and rounded-lg" },
          ],
          solution: { "index.html": TW_3 },
        },
        {
          title: "Wider screens",
          instructions: "From the `md` breakpoint, put the text and the button side by side. Wrap the heading and paragraph in a plain `<div>`, then add `md:max-w-lg md:flex md:items-center md:justify-between` to the card and `md:mt-0` to the button.",
          hints: ["Prefixed classes only apply from 768px wide; that's mobile first.", "The card's direct children should be the new div and the button."],
          domChecks: [
            { test: 'const card = $("body > div"); return ["md:flex", "md:items-center", "md:justify-between", "md:max-w-lg"].every((c) => card.classList.contains(c));', message: "The card needs md:flex, md:items-center, md:justify-between and md:max-w-lg" },
            { test: 'const kids = [...$("body > div").children].map((e) => e.tagName).join(","); return kids === "DIV,BUTTON";', message: "The card should contain a div (with the heading and paragraph) and then the button" },
            { test: 'return $("button").classList.contains("md:mt-0");', message: "Add md:mt-0 to the button" },
          ],
          solution: { "index.html": TW_4 },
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
      prompt: "With Tailwind, what padding does p-4 give?",
      tailwind: true,
      files: { "index.html": '<div class="p-4">Box</div>' },
      expression: 'getComputedStyle(document.querySelector("div")).paddingTop',
      options: ["16px", "4px", "8px", "32px"],
      explanation: "One spacing unit is 4px (0.25rem): 4 × 4 = 16px.",
      hints: ["The scale is 4px per unit.", "4 units."],
    },
    {
      kind: "choice",
      prompt: "What does `flex items-center justify-between` do?",
      options: ["A flex row, items centred vertically, pushed to both ends", "A grid with centred items", "Centres text horizontally", "Hides the element on small screens"],
      answer: 0,
      explanation: "They're display: flex, align-items: center and justify-content: space-between.",
      hints: ["Translate each class into CSS.", "items-* is align-items; justify-* is justify-content."],
    },
    {
      kind: "pageQuery",
      prompt: "On a 375px phone, what is the element's display?",
      tailwind: true,
      width: PHONE,
      files: { "index.html": '<nav class="hidden md:flex">Links</nav>' },
      expression: 'getComputedStyle(document.querySelector("nav")).display',
      options: ["none", "flex", "block", "inline"],
      explanation: "hidden applies everywhere; md:flex only from 768px. At 375px it's hidden.",
      hints: ["Is 375px at least md (768px)?", "hidden is display: none."],
    },
    {
      kind: "pageQuery",
      prompt: "What is the computed horizontal padding of this button?",
      tailwind: true,
      files: { "index.html": '<button class="px-6 py-1">Go</button>' },
      expression: 'getComputedStyle(document.querySelector("button")).paddingLeft',
      options: ["24px", "4px", "6px", "16px"],
      explanation: "px-6 is padding-left and padding-right of 6 units: 24px.",
      hints: ["px means left and right.", "6 × 4px."],
    },
    {
      kind: "choice",
      prompt: "Which classes make a grid of one column on phones and four from the lg breakpoint?",
      options: ["grid grid-cols-1 lg:grid-cols-4", "grid lg:grid-cols-1 grid-cols-4", "grid-cols-4 sm:grid-cols-1", "flex lg:cols-4"],
      answer: 0,
      explanation: "Mobile first: the base is one column; lg: adds four from 1024px.",
      hints: ["The class without a prefix is for phones.", "The prefix adds the bigger layout."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "On a 1024px screen, how many columns does this grid have?",
      tailwind: true,
      width: LAPTOP,
      files: { "index.html": '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">' + "<div>x</div>".repeat(4) + "</div>" },
      expression: 'getComputedStyle(document.querySelector(".grid")).gridTemplateColumns.split(" ").length',
      options: ["4", "2", "1", "3"],
      explanation: "At 1024px, sm (640px) and lg (1024px) both apply; lg comes later in Tailwind's CSS and wins.",
    },
    {
      kind: "pageQuery",
      prompt: "The same grid on a 375px phone. How many columns?",
      tailwind: true,
      width: PHONE,
      files: { "index.html": '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">' + "<div>x</div>".repeat(4) + "</div>" },
      expression: 'getComputedStyle(document.querySelector(".grid")).gridTemplateColumns.split(" ").length',
      options: ["1", "2", "4", "3"],
      explanation: "375px is below sm (640px), so only grid-cols-1 applies.",
    },
    {
      kind: "pageQuery",
      prompt: "How far apart are the two items?",
      tailwind: true,
      files: { "index.html": '<div class="flex gap-3"><span class="a">A</span><span class="b">B</span></div>' },
      expression: 'Math.round(document.querySelector(".b").getBoundingClientRect().left - document.querySelector(".a").getBoundingClientRect().right)',
      options: ["12", "3", "6", "24"],
      explanation: "gap-3 is 3 units: 12px.",
    },
    {
      kind: "pageMistake",
      prompt: "The heading should be bold and 24px (text-2xl). One line is wrong. Which one?",
      tailwind: true,
      files: { "index.html": '<div class="p-4">\n  <h1 class="font-bold text-24">Dashboard</h1>\n  <p class="text-sm">Welcome back.</p>\n</div>' },
      file: "index.html",
      wrongLine: 2,
      fixed: '  <h1 class="font-bold text-2xl">Dashboard</h1>',
      check: 'const s = getComputedStyle($("h1")); return s.fontSize === "24px" && s.fontWeight === "700";',
      explanation: "Tailwind's font sizes are named (text-sm, text-xl, text-2xl…), not pixels. An unknown class like text-24 is silently ignored.",
    },
    {
      kind: "pageQuery",
      prompt: "Tailwind is on. What is the h1's font size, with no text classes on it?",
      tailwind: true,
      files: { "index.html": "<h1>Title</h1>" },
      expression: 'getComputedStyle(document.querySelector("h1")).fontSize',
      options: ["16px", "32px", "24px", "2em"],
      explanation: "Preflight resets headings to inherit the body size. You give each heading its size with classes.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the box is centred horizontally (auto side margins) and at most max-w-md wide.",
      tailwind: true,
      files: { "index.html": '<div class="[___] max-w-[___] p-4">Centred box</div>' },
      file: "index.html",
      answers: [["mx-auto"], ["md"]],
      check: 'const s = getComputedStyle($("div")); return s.maxWidth === "448px" && s.marginLeft === s.marginRight && s.marginLeft !== "0px";',
      explanation: "mx-auto sets margin-left and margin-right to auto; max-w-md is 28rem (448px).",
    },
    {
      kind: "multi",
      prompt: "Which are true about Tailwind?",
      options: ["Only the utilities you use end up in the CSS", "Prefixes like md: are min-width breakpoints (mobile first)", "hover: and focus-visible: style states", "It replaces CSS: the browser runs Tailwind instead"],
      answer: [0, 1, 2],
      explanation: "Tailwind generates ordinary CSS; the browser just sees CSS.",
    },
    {
      kind: "choice",
      prompt: "The same 12 Tailwind classes appear on every button in your React app. What's the usual fix?",
      options: ["Make a Button component that holds the classes once", "Copy them into an inline style", "Switch to id selectors", "Use !important"],
      answer: 0,
      explanation: "In component frameworks, the component is the unit of reuse.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Tests

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "pageQuery",
    prompt: "What colour is the heading?",
    files: {
      "index.html": '<h2 class="title" id="t">Hi</h2>',
      "style.css": "h2.title { color: rgb(0, 128, 0); }\n#t { color: rgb(128, 0, 128); }\n.title { color: rgb(255, 165, 0); }",
    },
    expression: 'getComputedStyle(document.querySelector("h2")).color',
    options: ["rgb(128, 0, 128)", "rgb(0, 128, 0)", "rgb(255, 165, 0)"],
    explanation: "The id rule (1,0,0) beats h2.title (0,1,1) and .title (0,1,0).",
  },
  {
    kind: "pageQuery",
    prompt: "What colour is the paragraph?",
    files: {
      "index.html": '<p class="msg" style="color: rgb(0, 0, 255)">Hi</p>',
      "style.css": ".msg { color: rgb(255, 0, 0); }",
    },
    expression: 'getComputedStyle(document.querySelector("p")).color',
    options: ["rgb(0, 0, 255)", "rgb(255, 0, 0)", "rgb(0, 0, 0)"],
    explanation: "An inline style beats any selector in a stylesheet (without !important).",
  },
  {
    kind: "pageQuery",
    prompt: "How wide is the box in total?",
    files: {
      "index.html": '<div class="box">x</div>',
      "style.css": ".box { width: 300px; padding: 0 15px; border-left: 4px solid; border-right: 4px solid; }",
    },
    expression: 'document.querySelector(".box").offsetWidth',
    options: ["338", "300", "330", "334"],
    explanation: "content-box: 300 + 15 + 15 + 4 + 4.",
  },
  {
    kind: "pageQuery",
    prompt: "How many items does the selector match?",
    files: {
      "index.html": '<ul class="m">\n  <li>A</li>\n  <li>B\n    <ul><li>B1</li></ul>\n  </li>\n</ul>',
    },
    expression: 'document.querySelectorAll(".m > li").length',
    options: ["2", "3", "1", "0"],
    explanation: "> only matches direct children: A and B, not B1.",
  },
  {
    kind: "pageQuery",
    prompt: "Which list item is red?",
    files: {
      "index.html": "<ul>\n  <li>One</li>\n  <li>Two</li>\n  <li>Three</li>\n</ul>",
      "style.css": "li:nth-child(2) { color: rgb(255, 0, 0); }",
    },
    expression: '[...document.querySelectorAll("li")].find((li) => getComputedStyle(li).color === "rgb(255, 0, 0)").textContent',
    options: ["Two", "One", "Three"],
    explanation: "nth-child counts from 1.",
  },
  {
    kind: "choice",
    prompt: "Why do most projects set `*, *::before, *::after { box-sizing: border-box; }`?",
    options: ["So width includes padding and border, making sizes add up", "So margins stop collapsing", "So elements become flex containers", "So text inherits the font"],
    answer: 0,
    explanation: "Then width: 300px means 300px, however much padding you add.",
  },
  {
    kind: "pageQuery",
    prompt: "A 50%-wide child inside a 400px parent that has 20px padding. How wide is the child?",
    files: {
      "index.html": '<div class="p"><div class="c">x</div></div>',
      "style.css": ".p { width: 400px; padding: 20px; }\n.c { width: 50%; }",
    },
    expression: 'document.querySelector(".c").getBoundingClientRect().width',
    options: ["200", "220", "180", "240"],
    explanation: "% is of the parent's content width (400px, since the parent is content-box).",
  },
  {
    kind: "pageQuery",
    prompt: "Two items, flex: 1 and flex: 3, in an 800px row. How wide is the second?",
    files: {
      "index.html": '<div class="r"><div class="a">a</div><div class="b">b</div></div>',
      "style.css": ".r { display: flex; width: 800px; }\n.a { flex: 1; }\n.b { flex: 3; }",
    },
    expression: 'document.querySelector(".b").getBoundingClientRect().width',
    options: ["600", "200", "400", "533.33"],
    explanation: "4 shares: the second gets 3/4 of 800.",
  },
  {
    kind: "pageQuery",
    prompt: "flex-direction: column. Where is the second item relative to the first?",
    files: {
      "index.html": '<div class="r"><div class="a">a</div><div class="b">b</div></div>',
      "style.css": ".r { display: flex; flex-direction: column; }\n.a, .b { height: 40px; }",
    },
    expression: 'document.querySelector(".b").getBoundingClientRect().top - document.querySelector(".a").getBoundingClientRect().top === 40 ? "below" : "beside"',
    options: ["below", "beside"],
    explanation: "A column stacks items vertically.",
  },
  {
    kind: "pageQuery",
    prompt: "With justify-content: center, where does the 100px item start inside the 500px row?",
    files: {
      "index.html": '<div class="r"><div class="i">x</div></div>',
      "style.css": ".r { display: flex; justify-content: center; width: 500px; }\n.i { width: 100px; }",
    },
    expression: 'document.querySelector(".i").getBoundingClientRect().left - document.querySelector(".r").getBoundingClientRect().left',
    options: ["200", "250", "0", "400"],
    explanation: "(500 − 100) / 2 = 200.",
  },
  {
    kind: "choice",
    prompt: "Which property lets flex items move onto a new line when they don't fit?",
    options: ["flex-wrap: wrap", "flex-shrink: 0", "white-space: normal", "overflow: auto"],
    answer: 0,
    explanation: "By default items stay on one line and shrink.",
  },
  {
    kind: "pageQuery",
    prompt: "How wide is each column of `grid-template-columns: 100px 1fr 1fr` in a 500px grid?",
    files: {
      "index.html": '<div class="g"><div>a</div><div class="b">b</div><div>c</div></div>',
      "style.css": ".g { display: grid; grid-template-columns: 100px 1fr 1fr; width: 500px; }",
    },
    expression: 'document.querySelector(".b").getBoundingClientRect().width',
    options: ["200", "166.67", "250", "100"],
    explanation: "fr shares what's left after fixed columns: (500 − 100) / 2.",
  },
  {
    kind: "pageQuery",
    prompt: "A 4-column grid. In which row does the fifth item go?",
    files: {
      "index.html": '<div class="g">' + [1, 2, 3, 4, 5].map((n) => `<div class="i">${n}</div>`).join("") + "</div>",
      "style.css": ".g { display: grid; grid-template-columns: repeat(4, 50px); }\n.i { height: 30px; }",
    },
    expression: 'String((document.querySelectorAll(".i")[4].getBoundingClientRect().top - document.querySelector(".g").getBoundingClientRect().top) / 30 + 1)',
    options: ["2", "1", "5", "3"],
    explanation: "Items fill row by row; the first row holds four.",
  },
  {
    kind: "pageQuery",
    prompt: "On a 1024px screen, what is the sidebar's display?",
    width: LAPTOP,
    files: {
      "index.html": '<aside class="side">Menu</aside>',
      "style.css": ".side { display: none; }\n@media (min-width: 900px) {\n  .side { display: block; }\n}",
    },
    expression: 'getComputedStyle(document.querySelector(".side")).display',
    options: ["block", "none"],
    explanation: "From 900px up, the query shows it.",
  },
  {
    kind: "pageQuery",
    prompt: "The same page on a 375px phone. What is the sidebar's display?",
    width: PHONE,
    files: {
      "index.html": '<aside class="side">Menu</aside>',
      "style.css": ".side { display: none; }\n@media (min-width: 900px) {\n  .side { display: block; }\n}",
    },
    expression: 'getComputedStyle(document.querySelector(".side")).display',
    options: ["none", "block"],
    explanation: "Below 900px, only the base rule applies.",
  },
  {
    kind: "pageMistake",
    prompt: "The card should be exactly 320px wide, padding included. One line of style.css is wrong. Which one?",
    files: {
      "index.html": '<div class="card">Card</div>',
      "style.css": ".card {\n  width: 320px;\n  padding: 24px;\n  box-sizing: content-box;\n}",
    },
    file: "style.css",
    wrongLine: 4,
    fixed: "  box-sizing: border-box;",
    check: 'return $(".card").offsetWidth === 320;',
    explanation: "content-box adds the padding on top (368px). border-box keeps it at 320.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps to centre the child both ways.",
    files: {
      "index.html": '<div class="p"><div class="c">x</div></div>',
      "style.css": ".p { display: flex; justify-content: [___]; align-items: [___]; width: 300px; height: 300px; }\n.c { width: 100px; height: 100px; }",
    },
    file: "style.css",
    answers: [["center"], ["center"]],
    check: 'const p = $(".p").getBoundingClientRect(); const c = $(".c").getBoundingClientRect(); return c.left - p.left === 100 && c.top - p.top === 100;',
    explanation: "center on both axes.",
  },
  {
    kind: "pageQuery",
    prompt: "With Tailwind, what is the margin-top of `mt-8`?",
    tailwind: true,
    files: { "index.html": '<p class="mt-8">Hi</p>' },
    expression: 'getComputedStyle(document.querySelector("p")).marginTop',
    options: ["32px", "8px", "16px", "2px"],
    explanation: "8 units × 4px.",
  },
  {
    kind: "pageQuery",
    prompt: "With Tailwind, how wide is the w-1/2 child inside a 600px parent?",
    tailwind: true,
    files: { "index.html": '<div style="width: 600px"><div class="w-1/2">half</div></div>' },
    expression: 'document.querySelector(".w-1\\\\/2").getBoundingClientRect().width',
    options: ["300", "600", "50", "150"],
    explanation: "w-1/2 is width: 50%.",
  },
  {
    kind: "choice",
    prompt: "What does `md:` mean in `md:text-lg`?",
    options: ["Apply text-lg from 768px wide and up", "Apply text-lg only below 768px", "Apply it on medium-density screens", "Apply it when the element is hovered"],
    answer: 0,
    explanation: "Breakpoint prefixes are min-width: mobile first.",
  },
  {
    kind: "pageQuery",
    prompt: "With Tailwind on a 375px phone, what is the element's flex-direction?",
    tailwind: true,
    width: PHONE,
    files: { "index.html": '<div class="flex flex-col sm:flex-row">x</div>' },
    expression: 'getComputedStyle(document.querySelector("div")).flexDirection',
    options: ["column", "row"],
    explanation: "Below sm (640px) only flex-col applies.",
  },
  {
    kind: "multi",
    prompt: "Which of these increase specificity?",
    options: ["A class", "An id", "An attribute selector like [type=\"email\"]", "Writing the rule later in the file"],
    answer: [0, 1, 2],
    explanation: "Order only breaks ties; it isn't specificity.",
  },
  {
    kind: "pageQuery",
    prompt: "The image is display: block. What margin centres it with margin: 0 auto? (What is its left margin?)",
    files: {
      "index.html": '<div style="width: 500px"><img class="logo" alt="logo" src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27100%27 height=%2750%27%3E%3C/svg%3E"></div>',
      "style.css": ".logo { display: block; margin: 0 auto; width: 100px; }",
    },
    expression: 'getComputedStyle(document.querySelector(".logo")).marginLeft',
    options: ["200px", "0px", "auto", "250px"],
    explanation: "Auto side margins share the free 400px equally.",
  },
  {
    kind: "fix",
    prompt: "`px(units)` should return the CSS size Tailwind uses for a spacing number, like px(4) → \"16px\" (1 unit = 4px). It returns the wrong value. Fix it.",
    starter: js(`
function px(units) {
  return units + 4 + "px";
}
`) + "\n",
    solution: js(`
function px(units) {
  return units * 4 + "px";
}
`),
    tests: [{ call: "console.log(px(4));" }, { call: "console.log(px(2), px(8));" }, { call: "console.log(px(0.5));", hidden: true }],
    explanation: "Each unit is 4px, so multiply.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<p class="a b">Text</p>',
      "style.css": ".b { font-size: 12px; }\n.a { font-size: 18px; }\np { font-size: 30px; }",
      "script.js": 'console.log(getComputedStyle(document.querySelector("p")).fontSize);',
    },
    options: ["18px", "12px", "30px"],
    explanation: ".a and .b tie on specificity; .a comes later. p is less specific.",
  },
];

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageQuery",
    prompt: "What colour is the link?",
    files: {
      "index.html": '<div class="card"><a class="cta" href="#">Buy</a></div>',
      "style.css": ".card .cta { color: rgb(0, 0, 255); }\na.cta { color: rgb(255, 0, 0) !important; }\n.card a.cta { color: rgb(0, 128, 0); }",
    },
    expression: 'getComputedStyle(document.querySelector("a")).color',
    options: ["rgb(255, 0, 0)", "rgb(0, 128, 0)", "rgb(0, 0, 255)"],
    explanation: "!important beats higher specificity. This is why !important causes trouble.",
  },
  {
    kind: "pageQuery",
    prompt: "What is the computed font size of the span?",
    files: {
      "index.html": '<div class="a"><p class="b"><span class="c">x</span></p></div>',
      "style.css": ".a { font-size: 10px; }\n.b { font-size: 2em; }\n.c { font-size: 1.5em; }",
    },
    expression: 'getComputedStyle(document.querySelector(".c")).fontSize',
    options: ["30px", "15px", "20px", "35px"],
    explanation: "em compounds: 10 × 2 = 20, then 20 × 1.5 = 30.",
  },
  {
    kind: "pageQuery",
    prompt: "The same nesting with rem. What is the span's font size?",
    files: {
      "index.html": '<div class="a"><p class="b"><span class="c">x</span></p></div>',
      "style.css": "html { font-size: 10px; }\n.a { font-size: 3rem; }\n.b { font-size: 2rem; }\n.c { font-size: 1.5rem; }",
    },
    expression: 'getComputedStyle(document.querySelector(".c")).fontSize',
    options: ["15px", "90px", "30px", "45px"],
    explanation: "rem always uses the root's size (10px here): 1.5 × 10.",
  },
  {
    kind: "pageQuery",
    prompt: "How tall is the outer box?",
    files: {
      "index.html": '<div class="outer"><div class="inner">x</div></div>',
      "style.css": ".outer { background: #eee; }\n.inner { height: 50px; margin-top: 40px; }",
    },
    expression: 'document.querySelector(".outer").getBoundingClientRect().height',
    options: ["50", "90", "40", "0"],
    explanation: "With no padding or border on the parent, the child's top margin collapses through it: the parent is just 50px tall, pushed down by the margin.",
  },
  {
    kind: "pageQuery",
    prompt: "Three items with flex: 1 1 100px in a 240px row. How wide is each?",
    files: {
      "index.html": '<div class="r"><div class="i">a</div><div class="i">b</div><div class="i">c</div></div>',
      "style.css": ".r { display: flex; width: 240px; }\n.i { flex: 1 1 100px; }",
    },
    expression: 'document.querySelector(".i").getBoundingClientRect().width',
    options: ["80", "100", "240", "60"],
    explanation: "They start at 100px (300 in total) and shrink equally to fit 240.",
  },
  {
    kind: "pageQuery",
    prompt: "One item has flex-shrink: 0. How wide is it?",
    files: {
      "index.html": '<div class="r"><div class="a">a</div><div class="b">b</div></div>',
      "style.css": ".r { display: flex; width: 300px; }\n.a { width: 200px; flex-shrink: 0; }\n.b { width: 200px; }",
    },
    expression: 'document.querySelector(".b").getBoundingClientRect().width',
    options: ["100", "150", "200", "0"],
    explanation: "a refuses to shrink, so b gives up all 100px of overflow: 200 − 100.",
  },
  {
    kind: "pageQuery",
    prompt: "align-items: stretch is the default. How tall is the item in this 120px-tall row?",
    files: {
      "index.html": '<div class="r"><div class="i">x</div></div>',
      "style.css": ".r { display: flex; height: 120px; }",
    },
    expression: 'document.querySelector(".i").getBoundingClientRect().height',
    options: ["120", "0", "18", "60"],
    explanation: "With no height of its own, a flex item stretches across the cross axis.",
  },
  {
    kind: "pageQuery",
    prompt: "Which cell does the item with grid-column: 2 / 4 cover? (How wide is it?)",
    files: {
      "index.html": '<div class="g"><div class="x">x</div></div>',
      "style.css": ".g { display: grid; grid-template-columns: repeat(4, 80px); gap: 10px; }\n.x { grid-column: 2 / 4; }",
    },
    expression: 'document.querySelector(".x").getBoundingClientRect().width',
    options: ["170", "160", "240", "80"],
    explanation: "From line 2 to line 4 is two columns plus the gap between them: 80 + 10 + 80.",
  },
  {
    kind: "pageQuery",
    prompt: "auto-fit versus auto-fill: with only 2 items in a 600px grid, how wide is each item with repeat(auto-fit, minmax(100px, 1fr))?",
    files: {
      "index.html": '<div class="g"><div class="i">a</div><div class="i">b</div></div>',
      "style.css": ".g { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); width: 600px; }",
    },
    expression: 'document.querySelector(".i").getBoundingClientRect().width',
    options: ["300", "100", "120", "200"],
    explanation: "auto-fit collapses the empty columns, so the two items share all 600px. (auto-fill would keep six 100px tracks.)",
  },
  {
    kind: "pageQuery",
    prompt: "At 700px wide, which font size does the heading get?",
    width: 700,
    files: {
      "index.html": "<h1>Title</h1>",
      "style.css": "@media (min-width: 900px) { h1 { font-size: 48px; } }\n@media (min-width: 600px) { h1 { font-size: 36px; } }\nh1 { font-size: 24px; }",
    },
    expression: 'getComputedStyle(document.querySelector("h1")).fontSize',
    options: ["24px", "36px", "48px"],
    explanation: "The base rule comes last, so it beats the matching 600px query (same specificity, later wins). Put base rules first, then queries in increasing order.",
  },
  {
    kind: "pageMistake",
    prompt: "On wide screens the two columns should sit side by side; on phones, stacked. One line of style.css is wrong. Which one?",
    width: LAPTOP,
    files: {
      "index.html": '<div class="layout"><div class="a">A</div><div class="b">B</div></div>',
      "style.css": ".layout { display: flex; flex-direction: column; }\n@media (max-width: 768px) {\n  .layout { flex-direction: row; }\n}",
    },
    file: "style.css",
    wrongLine: 2,
    fixed: "@media (min-width: 768px) {",
    check: 'return getComputedStyle($(".layout")).flexDirection === "row";',
    explanation: "Mobile first: the base (column) is for phones; the query should add row from 768px up (min-width).",
  },
  {
    kind: "pageQuery",
    prompt: "How many grid columns does this create at 1024px?",
    width: LAPTOP,
    files: {
      "index.html": '<div class="g">' + "<div>x</div>".repeat(8) + "</div>",
      "style.css": "body { margin: 0; }\n.g { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; padding: 0 16px; }",
    },
    expression: 'getComputedStyle(document.querySelector(".g")).gridTemplateColumns.split(" ").length',
    options: ["3", "4", "2", "5"],
    explanation: "992px of content: four columns would need 4 × 240 + 3 × 16 = 1008px, so three fit.",
  },
  {
    kind: "pageQuery",
    prompt: "position: absolute. Where is the badge's left edge, relative to the card's left edge?",
    files: {
      "index.html": '<div class="card"><span class="badge">New</span></div>',
      "style.css": ".card { position: relative; width: 200px; height: 100px; margin-left: 50px; }\n.badge { position: absolute; top: 8px; right: 8px; width: 40px; }",
    },
    expression: 'document.querySelector(".badge").getBoundingClientRect().left - document.querySelector(".card").getBoundingClientRect().left',
    options: ["152", "8", "160", "202"],
    explanation: "Absolute positioning is relative to the nearest positioned ancestor (.card): 200 − 8 − 40.",
  },
  {
    kind: "pageQuery",
    prompt: "The card has no position set. Where does the badge's top edge end up, relative to the page (the iframe)?",
    files: {
      "index.html": '<div class="card"><span class="badge">New</span></div>',
      "style.css": "body { margin: 0; }\n.card { margin-top: 100px; height: 100px; }\n.badge { position: absolute; top: 8px; }",
    },
    expression: 'document.querySelector(".badge").getBoundingClientRect().top',
    options: ["8", "108", "100", "0"],
    explanation: "Without a positioned ancestor, absolute is relative to the page: top 8px from the top. Add position: relative to the card.",
  },
  {
    kind: "pageQuery",
    prompt: "With Tailwind on a 1024px screen, what is the element's padding-left?",
    tailwind: true,
    width: LAPTOP,
    files: { "index.html": '<div class="p-2 md:p-4 lg:px-8">x</div>' },
    expression: 'getComputedStyle(document.querySelector("div")).paddingLeft',
    options: ["32px", "16px", "8px"],
    explanation: "At 1024px, lg:px-8 applies on top of md:p-4: left and right become 32px.",
  },
  {
    kind: "pageQuery",
    prompt: "With Tailwind on the same 1024px screen, what is that element's padding-top?",
    tailwind: true,
    width: LAPTOP,
    files: { "index.html": '<div class="p-2 md:p-4 lg:px-8">x</div>' },
    expression: 'getComputedStyle(document.querySelector("div")).paddingTop',
    options: ["16px", "32px", "8px"],
    explanation: "lg:px-8 only changes left and right; the top still comes from md:p-4.",
  },
  {
    kind: "pageQuery",
    prompt: "Tailwind's arbitrary values: what width does w-[137px] give?",
    tailwind: true,
    files: { "index.html": '<div class="w-[137px]">x</div>' },
    expression: 'getComputedStyle(document.querySelector("div")).width',
    options: ["137px", "548px", "auto", "34.25px"],
    explanation: "Square brackets are a one-off value outside the scale. Use them sparingly.",
  },
  {
    kind: "choice",
    prompt: "In a Next.js project, a component writes className={\"px-\" + size}. In development it works for some sizes, and in production the padding is missing. Why?",
    options: [
      "Tailwind builds its CSS by scanning the source for complete class names, and \"px-\" + size never appears as one",
      "className can't contain a variable",
      "Tailwind's padding utilities only work on div elements",
      "Production builds remove all padding",
    ],
    answer: 0,
    explanation: "Write full class names and choose between them: size === 4 ? \"px-4\" : \"px-2\", or a lookup object. (This editor's preview generates CSS live, so it hides the problem.)",
  },
  {
    kind: "choice",
    prompt: "Why might `overflow-hidden` on a card cut off its dropdown menu?",
    options: ["overflow: hidden clips anything that extends beyond the card's box", "It hides all children", "It disables z-index", "It makes the card display: none"],
    answer: 0,
    explanation: "Content outside the box is clipped. Render the menu outside the card (a portal, Chapter 9) or drop overflow-hidden.",
  },
  {
    kind: "pageQuery",
    prompt: "Which element is on top (the one at the overlapping point)?",
    files: {
      "index.html": '<div class="a">A</div><div class="b">B</div>',
      "style.css": "body { margin: 0; }\n.a, .b { position: absolute; top: 0; left: 0; width: 100px; height: 100px; }\n.a { z-index: 2; }\n.b { z-index: 1; }",
    },
    expression: "document.elementFromPoint(50, 50).textContent",
    options: ["A", "B"],
    explanation: "Higher z-index is on top, even though B comes later.",
  },
  {
    kind: "multi",
    prompt: "Which of these are true of a span with display: inline-block?",
    options: ["width and height apply", "It still sits in the line of text", "Vertical margins push other lines away", "It always starts on a new line"],
    answer: [0, 1, 2],
    explanation: "inline-block flows like text but is sized like a block.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the gap between the cards measure, horizontally?",
    files: {
      "index.html": '<div class="g"><div class="c">a</div><div class="c">b</div></div>',
      "style.css": ".g { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 8px; width: 300px; }",
    },
    expression: 'Math.round(document.querySelectorAll(".c")[1].getBoundingClientRect().left - document.querySelectorAll(".c")[0].getBoundingClientRect().right)',
    options: ["8", "24", "32", "16"],
    explanation: "gap: row column. The column gap is 8px.",
  },
  {
    kind: "write",
    prompt: "Write `columnWidth(container, columns, gap)` that returns the width of each equal grid column (repeat(columns, 1fr)) in a container of that width.",
    starter: "function columnWidth(container, columns, gap) {\n  \n}\n",
    solution: js(`
function columnWidth(container, columns, gap) {
  return (container - gap * (columns - 1)) / columns;
}
`),
    tests: [{ call: "console.log(columnWidth(400, 3, 20));" }, { call: "console.log(columnWidth(600, 2, 0));" }, { call: "console.log(columnWidth(1000, 4, 16));", hidden: true }],
    explanation: "There are columns − 1 gaps; the rest is shared equally.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so items keep at least 200px and the grid fits as many as possible, sharing extra space.",
    files: {
      "index.html": '<div class="g">' + "<div>x</div>".repeat(5) + "</div>",
      "style.css": "body { margin: 0; }\n.g { display: grid; grid-template-columns: repeat([___], [___](200px, 1fr)); width: 900px; }",
    },
    file: "style.css",
    answers: [["auto-fill", "auto-fit"], ["minmax"]],
    check: 'return getComputedStyle($(".g")).gridTemplateColumns.split(" ").length === 4;',
    explanation: "repeat(auto-fill, minmax(200px, 1fr)) fits four 225px columns in 900px.",
  },
  {
    kind: "choice",
    prompt: "You see a long Tailwind class list and want to know what CSS it produces. Where do you look?",
    options: ["DevTools → Elements → Styles (or Computed) for that element", "The Network panel", "The Console", "Tailwind can't be inspected"],
    answer: 0,
    explanation: "Tailwind's utilities are ordinary CSS rules; DevTools shows them like any other.",
  },
];

export const FULLSTACK_CH3: JsChapter = {
  chapterTitle: "Chapter 3: CSS and Tailwind",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
