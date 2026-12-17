/**
 * Front End Development with React and Next.js — Chapter 2: HTML (Dec 2026).
 * Four lessons, each with a Warm-up and a Check, then the Unit Test and the
 * Challenge Test. Built by scripts/setup-fullstack-chapter.ts 2.
 *
 * Every page, guided step and page question is loaded in real Chrome by the
 * builder (page-check.ts): keys are what Chrome really builds from the HTML
 * (the DOM, form validity, labels), not what we expect it to build.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const html = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your page is loaded and checked. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";
/** A small round picture, inline so the preview needs no network. */
const AVATAR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%2393c5fd'/%3E%3C/svg%3E";

// ───────────────────────────────────────────────────────────── Lesson 1

const CARD_START = html(`
<!-- Step 1: add an h1 with the name Dewi Lestari -->
`);
const CARD_1 = html(`
<h1>Dewi Lestari</h1>
`);
const CARD_2 = html(`
<h1>Dewi Lestari</h1>
<img src="${AVATAR}" alt="Photo of Dewi Lestari" width="80" height="80">
<p>Math tutor in <strong>Bandung</strong>.</p>
`);
const CARD_3 = html(`
<h1>Dewi Lestari</h1>
<img src="${AVATAR}" alt="Photo of Dewi Lestari" width="80" height="80">
<p>Math tutor in <strong>Bandung</strong>.</p>
<h2>Subjects</h2>
<ul>
  <li>Algebra</li>
  <li>Geometry</li>
  <li>Statistics</li>
</ul>
`);
const CARD_4 = html(`
<h1>Dewi Lestari</h1>
<img src="${AVATAR}" alt="Photo of Dewi Lestari" width="80" height="80">
<p>Math tutor in <strong>Bandung</strong>.</p>
<h2>Subjects</h2>
<ul>
  <li>Algebra</li>
  <li>Geometry</li>
  <li>Statistics</li>
</ul>
<p><a href="mailto:dewi@example.com">Email Dewi</a></p>
`);

const L1: LessonSource = {
  title: "1. Document Structure and Text",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "HTML is the skeleton of every page, and in React it is what your components return. Writing it well (the right element for each job, nested properly) makes the page work for search engines, screen readers and your own CSS.",
      "",
      "**You will learn:**",
      "- elements, tags and attributes",
      "- the structure of an HTML document",
      "- headings, paragraphs, lists, links and images",
      "- how the browser repairs HTML that isn't nested properly",
      "",
      "## Elements and attributes",
      "",
      "An **element** is usually an opening tag, content, and a closing tag. **Attributes** go in the opening tag as `name=\"value\"`:",
      "",
      "```html",
      "<a href=\"https://example.com\" target=\"_blank\">Visit</a>",
      "```",
      "",
      "A few elements have no content and no closing tag: `<img>`, `<input>`, `<br>`, `<meta>`, `<link>`.",
      "",
      "## The document",
      "",
      "```html",
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "  <head>",
      "    <meta charset=\"utf-8\">",
      "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
      "    <title>Dewi's tutoring</title>",
      "    <link rel=\"stylesheet\" href=\"style.css\">",
      "  </head>",
      "  <body>",
      "    <h1>Dewi's tutoring</h1>",
      "  </body>",
      "</html>",
      "```",
      "",
      "- `<!DOCTYPE html>` switches the browser to standards mode.",
      "- `lang` tells screen readers and translators the language.",
      "- `<head>` holds information *about* the page: the character set, the viewport (needed for phones), the tab title, stylesheets.",
      "- `<body>` holds what you see.",
      "",
      "In this course's editor, `index.html` is the *body*: the editor adds the document around it, plus your `style.css` and `script.js`.",
      "",
      "## Text",
      "",
      "- Headings `<h1>` to `<h6>`: one `<h1>` per page, then levels in order, like a book's chapters and sections.",
      "- `<p>` paragraphs. Line breaks and extra spaces in your HTML are collapsed into one space; use separate paragraphs, not `<br>`, for separate thoughts.",
      "- `<strong>` (important) and `<em>` (stressed) carry meaning; `<b>` and `<i>` are only looks.",
      "- Lists: `<ul>` (bullets, order doesn't matter), `<ol>` (numbered), each item in `<li>`.",
      "- Characters with special meaning are written as **entities**: `&lt;` for `<`, `&gt;` for `>`, `&amp;` for `&`.",
      "",
      "## Links and images",
      "",
      "- `<a href=\"…\">` links to another page (`/about`), another site (`https://…`), a place on the page (`#pricing`), an email (`mailto:`) or a phone number (`tel:`).",
      "- `<img src=\"…\" alt=\"…\">` shows an image. `alt` is the text read aloud or shown when the image can't load. Give `width` and `height` so the page doesn't jump while it loads.",
      "",
      "Here is all of that in one small page. Change it and watch the preview:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<h1>Sari's study notes</h1>
<p>Notes for the <strong>final exam</strong>. Read them <em>twice</em>.</p>
<h2>Topics</h2>
<ol>
  <li>Fractions &amp; ratios</li>
  <li>Inequalities: x &lt; 5</li>
  <li>Area of a circle</li>
</ol>
<h2>Links</h2>
<ul>
  <li><a href="#topics">Back to topics</a></li>
  <li><a href="mailto:sari@example.com">Ask Sari</a></li>
</ul>
`),
      },
    },
    md(
      "## Nesting, and how the browser repairs it",
      "",
      "Elements must close in the reverse order they opened: `<p><strong>yes</strong></p>`, not `<p><strong>no</p></strong>`. Some elements can't go inside others at all: a `<p>` can't contain a block like `<div>`, `<ul>` or another `<p>`.",
      "",
      "The browser never refuses a page. It *repairs* bad HTML with fixed rules, and the DOM you get may not be what you wrote. Here a `<div>` inside a `<p>` closes the paragraph early, and the stray `</p>` becomes a second, empty paragraph:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<p>Intro text
  <div>A box</div>
</p>
`),
        "script.js": js(`
console.log("paragraphs:", document.querySelectorAll("p").length);
console.log("is the div inside a p?", document.querySelector("div").parentElement.tagName);
`),
      },
    },
    md(
      "DevTools' **Elements** panel always shows the repaired DOM, so when CSS or JavaScript doesn't find what you expected, look there first.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A tutor's profile card",
      intro: "You'll build a tutor's profile page from headings, an image, a list and a link. " + WEB_TAIL,
      starterFiles: { "index.html": CARD_START },
      steps: [
        {
          title: "The name",
          instructions: "Add an `<h1>` with the text `Dewi Lestari`.",
          hints: ["`<h1>Dewi Lestari</h1>`"],
          domChecks: [{ test: 'const h = $("h1"); if (!h) throw new Error("There is no h1 yet."); return h.textContent.trim() === "Dewi Lestari";', message: "The page needs an h1 that says Dewi Lestari" }],
          solution: { "index.html": CARD_1 },
        },
        {
          title: "Photo and intro",
          instructions: `Under the heading, add an image with \`src="${AVATAR}"\` (a small circle), \`alt="Photo of Dewi Lestari"\`, \`width="80"\` and \`height="80"\`. Then a paragraph: \`Math tutor in Bandung.\` with **Bandung** in \`<strong>\`.`,
          hints: ["`<img src=\"…\" alt=\"Photo of Dewi Lestari\" width=\"80\" height=\"80\">` (img has no closing tag)", "`<p>Math tutor in <strong>Bandung</strong>.</p>`"],
          domChecks: [
            { test: 'const img = $("img"); if (!img) throw new Error("There is no img yet."); return img.alt === "Photo of Dewi Lestari";', message: "The image needs alt=\"Photo of Dewi Lestari\"" },
            { test: 'const s = $("p strong"); return !!s && s.textContent === "Bandung";', message: "Bandung should be in a <strong> inside the paragraph" },
          ],
          solution: { "index.html": CARD_2 },
        },
        {
          title: "Subjects",
          instructions: "Add an `<h2>` that says `Subjects`, then a bulleted list (`<ul>`) of three items: `Algebra`, `Geometry`, `Statistics`.",
          hints: ["Each item is an `<li>` inside the `<ul>`."],
          domChecks: [
            { test: 'return !!$("h2") && $("h2").textContent.trim() === "Subjects";', message: "Add an h2 that says Subjects" },
            { test: 'return $$("ul > li").map((li) => li.textContent.trim()).join(",") === "Algebra,Geometry,Statistics";', message: "The ul should list Algebra, Geometry and Statistics, in that order" },
          ],
          solution: { "index.html": CARD_3 },
        },
        {
          title: "Contact link",
          instructions: "At the end, add a paragraph with a link that says `Email Dewi` and opens an email to `dewi@example.com` (`href=\"mailto:…\"`).",
          hints: ["`<a href=\"mailto:dewi@example.com\">Email Dewi</a>`"],
          domChecks: [{ test: 'const a = $("a"); if (!a) throw new Error("There is no link yet."); return a.getAttribute("href") === "mailto:dewi@example.com" && a.textContent.trim() === "Email Dewi";', message: "The link should say Email Dewi and point to mailto:dewi@example.com" }],
          solution: { "index.html": CARD_4 },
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
      prompt: "How many list items does this page have?",
      files: { "index.html": "<ul>\n  <li>Bread</li>\n  <li>Milk</li>\n</ul>\n<ol>\n  <li>Wash</li>\n</ol>" },
      expression: 'document.querySelectorAll("li").length',
      options: ["3", "2", "1", "5"],
      explanation: "Two items in the ul and one in the ol.",
      hints: ["Count every li, in both lists.", "ul and ol both hold li items."],
    },
    {
      kind: "pageQuery",
      prompt: "What text does the paragraph show?",
      files: { "index.html": "<p>Fish &amp; chips &lt;3</p>" },
      expression: 'document.querySelector("p").textContent',
      options: ["Fish & chips <3", "Fish &amp; chips &lt;3", "Fish  chips 3", "Fish & chips"],
      explanation: "&amp; is shown as & and &lt; as <.",
      hints: ["Entities stand for characters.", "&lt; is less-than."],
    },
    {
      kind: "choice",
      prompt: "Which element belongs in the head, not the body?",
      options: ["<title>", "<h1>", "<img>", "<ul>"],
      answer: 0,
      explanation: "The title is information about the page (shown on the tab), so it goes in the head.",
      hints: ["The head describes the page; the body is what you see.", "Which one appears on the browser tab?"],
    },
    {
      kind: "pageBlanks",
      prompt: "Fill in the attribute that gives this image its text alternative.",
      files: { "index.html": `<img src="${AVATAR}" [___]="A blue circle">` },
      file: "index.html",
      answers: [["alt"]],
      check: 'return $("img").alt === "A blue circle";',
      explanation: "alt holds the text read aloud or shown when the image can't load.",
      hints: ["Three letters.", "Short for alternative."],
    },
    {
      kind: "choice",
      prompt: "Which link opens the user's email program?",
      options: ['<a href="mailto:hi@example.com">', '<a href="email:hi@example.com">', '<a mail="hi@example.com">', '<a href="https://hi@example.com">'],
      answer: 0,
      explanation: "mailto: links start an email to that address.",
      hints: ["It's a special kind of href.", "The scheme is mailto."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "How many p elements does the browser build from this HTML?",
      files: { "index.html": "<p>One\n  <ul><li>Two</li></ul>\n</p>" },
      expression: 'document.querySelectorAll("p").length',
      options: ["2", "1", "3", "0"],
      explanation: "A ul can't be inside a p, so the p closes before it, and the stray </p> creates a second, empty paragraph.",
    },
    {
      kind: "pageQuery",
      prompt: "How many li elements does the browser build? (Some end tags are left out.)",
      files: { "index.html": "<ul>\n  <li>Red\n  <li>Green\n  <li>Blue\n</ul>" },
      expression: 'document.querySelectorAll("li").length',
      options: ["3", "1", "0", "2"],
      explanation: "</li> is optional: a new <li> closes the previous one. It's still clearer to write it.",
    },
    {
      kind: "pageQuery",
      prompt: "What is the text of the h1 element?",
      files: { "index.html": "<h1>  Weekly\n     plan  </h1>" },
      expression: 'document.querySelector("h1").innerText',
      options: ["Weekly plan", "  Weekly\n     plan  ", "Weeklyplan", "Weekly\nplan"],
      explanation: "Runs of spaces and line breaks in HTML text collapse into one space on screen (innerText is what you see).",
    },
    {
      kind: "pageMistake",
      prompt: "Only \"not allowed\" should be bold (strong). One line is wrong. Which one?",
      files: { "index.html": "<h1>Exam rules</h1>\n<p>Phones are <strong>not allowed</p>\n<p>Bring two pencils.</p>" },
      file: "index.html",
      wrongLine: 2,
      fixed: "<p>Phones are <strong>not allowed</strong></p>",
      check: 'return $$("strong").length === 1 && $("strong").textContent === "not allowed";',
      explanation: "The strong is never closed, so the browser carries it on into the next paragraph: \"Bring two pencils.\" becomes strong too.",
    },
    {
      kind: "choice",
      prompt: "Why give an img width and height attributes?",
      options: ["The browser reserves the space before the image loads, so the page doesn't jump", "Images without them don't show", "They make the file smaller", "They are required for alt to work"],
      answer: 0,
      explanation: "Without a size, content below jumps down when the image arrives (layout shift, part of Core Web Vitals).",
    },
    {
      kind: "multi",
      prompt: "Which elements have no closing tag?",
      options: ["<img>", "<input>", "<br>", "<p>"],
      answer: [0, 1, 2],
      explanation: "img, input and br are void elements. p has content and a closing tag (even if it can be left out).",
    },
    {
      kind: "pageQuery",
      prompt: "Where does this link point? (What is the value of its href attribute?)",
      files: { "index.html": '<a href="#pricing">See prices</a>\n<h2 id="pricing">Prices</h2>' },
      expression: 'document.querySelector("a").getAttribute("href")',
      options: ["#pricing", "pricing", "/pricing", "h2"],
      explanation: "#id links jump to the element with that id on the same page.",
    },
    {
      kind: "choice",
      prompt: "Which is the right choice for a word that is important, such as a warning?",
      options: ["<strong>", "<b>", "<i>", "<span>"],
      answer: 0,
      explanation: "strong means importance (screen readers can stress it); b only makes text bold.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const LAYOUT_DIVS = html(`
<div class="top">
  <div class="logo">StudyHub</div>
  <div class="links"><a href="#courses">Courses</a> <a href="#about">About</a></div>
</div>
<div class="content">
  <div class="post"><h2>Fractions</h2><p>Halves and quarters.</p></div>
  <div class="post"><h2>Ratios</h2><p>Comparing two amounts.</p></div>
</div>
<div class="bottom">© 2026 StudyHub</div>
`);
const LAYOUT_1 = html(`
<header>
  <div class="logo">StudyHub</div>
  <nav><a href="#courses">Courses</a> <a href="#about">About</a></nav>
</header>
<div class="content">
  <div class="post"><h2>Fractions</h2><p>Halves and quarters.</p></div>
  <div class="post"><h2>Ratios</h2><p>Comparing two amounts.</p></div>
</div>
<div class="bottom">© 2026 StudyHub</div>
`);
const LAYOUT_2 = html(`
<header>
  <div class="logo">StudyHub</div>
  <nav><a href="#courses">Courses</a> <a href="#about">About</a></nav>
</header>
<main>
  <article><h2>Fractions</h2><p>Halves and quarters.</p></article>
  <article><h2>Ratios</h2><p>Comparing two amounts.</p></article>
</main>
<div class="bottom">© 2026 StudyHub</div>
`);
const LAYOUT_3 = html(`
<header>
  <div class="logo">StudyHub</div>
  <nav><a href="#courses">Courses</a> <a href="#about">About</a></nav>
</header>
<main>
  <article><h2>Fractions</h2><p>Halves and quarters.</p></article>
  <article><h2>Ratios</h2><p>Comparing two amounts.</p></article>
</main>
<footer>© 2026 StudyHub</footer>
`);

const L2: LessonSource = {
  title: "2. Semantic HTML and Tables",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A page built only from `<div>`s looks fine, but it tells nobody what anything *is*. **Semantic** elements name the parts of a page: this is the navigation, this is the main content, this is an article. Screen readers let users jump between them, search engines read them, and your code becomes easier to follow.",
      "",
      "**You will learn:**",
      "- the page landmarks: `header`, `nav`, `main`, `aside`, `footer`",
      "- `article` and `section`",
      "- `button` versus `a`, and why a clickable `div` is a bug",
      "- tables for tabular data, with headers and captions",
      "",
      "## Landmarks",
      "",
      "```html",
      "<header>   logo, site title, maybe the nav",
      "<nav>      the main links around the site",
      "<main>     the page's own content: exactly one per page",
      "<aside>    related but separate: a sidebar, a tip box",
      "<footer>   copyright, contact, small print",
      "```",
      "",
      "Inside `main`:",
      "",
      "- `<article>`: a piece that makes sense on its own: a blog post, a product card, a comment.",
      "- `<section>`: a themed part of something bigger, usually with its own heading.",
      "- `<div>`: no meaning at all, just a box for styling. Use it when nothing else fits.",
      "",
      "## button or a?",
      "",
      "- A **link** (`<a href>`) *goes somewhere*: another page or another place.",
      "- A **button** (`<button>`) *does something*: submits a form, opens a menu, saves.",
      "",
      "Both work with the keyboard (Tab to reach, Enter to use) for free. A `<div onclick>` works only with a mouse, isn't announced as a button, and can't be reached with Tab. That makes it a bug, not a style choice.",
      "",
      "Here is a page with its landmarks. The script lists them, roughly what a screen reader's landmark menu would offer:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<header>
  <strong>StudyHub</strong>
  <nav><a href="#math">Math</a> · <a href="#python">Python</a></nav>
</header>
<main>
  <article id="math">
    <h2>Math club</h2>
    <p>Every Monday at 4 pm.</p>
    <button type="button">Join</button>
  </article>
  <aside>Tip: bring a calculator.</aside>
</main>
<footer>© 2026 StudyHub</footer>
`),
        "script.js": js(`
const landmarks = document.querySelectorAll("header, nav, main, aside, footer");
console.log([...landmarks].map((el) => el.tagName.toLowerCase()).join(" > "));
`),
      },
    },
    md(
      "## Tables",
      "",
      "Use a table for data with rows and columns (a timetable, prices, scores), never for page layout. `<th>` marks header cells; `scope` says whether a header is for its column or its row; `<caption>` titles the table:",
      "",
      "```html",
      "<table>",
      "  <caption>This week's sessions</caption>",
      "  <thead>",
      "    <tr><th scope=\"col\">Day</th><th scope=\"col\">Subject</th></tr>",
      "  </thead>",
      "  <tbody>",
      "    <tr><td>Mon</td><td>Math</td></tr>",
      "  </tbody>",
      "</table>",
      "```",
      "",
      "Like `<p>`, tables are repaired: rows written straight inside `<table>` get a `<tbody>` added around them."
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<table>
  <caption>Scores</caption>
  <tr><th scope="col">Student</th><th scope="col">Quiz 1</th><th scope="col">Quiz 2</th></tr>
  <tr><td>Rina</td><td>80</td><td>92</td></tr>
  <tr><td>Budi</td><td>75</td><td>88</td></tr>
</table>
`),
        "style.css": "table { border-collapse: collapse; } th, td { border: 1px solid #ccc; padding: 4px 8px; }",
        "script.js": js(`
const table = document.querySelector("table");
console.log([...table.children].map((el) => el.tagName).join(", "));
`),
      },
    },
    md("## Guided exercise"),
    {
      kind: "webGuided",
      title: "From divs to landmarks",
      intro: "This page is all `<div>`s. You'll replace them with semantic elements, without changing how it reads. " + WEB_TAIL,
      starterFiles: { "index.html": LAYOUT_DIVS },
      steps: [
        {
          title: "Header and nav",
          instructions: "Turn the `div.top` into a `<header>`, and the `div.links` inside it into a `<nav>`.",
          hints: ["Change both the opening and the closing tag.", "`<header>` … `<nav>…</nav>` … `</header>`"],
          domChecks: [
            { test: 'return !!$("header nav");', message: "There should be a nav inside a header" },
            { test: 'return $$("header nav a").length === 2;', message: "Both links should be inside the nav" },
          ],
          solution: { "index.html": LAYOUT_1 },
        },
        {
          title: "Main and articles",
          instructions: "Turn `div.content` into `<main>` and each `div.post` into an `<article>`.",
          hints: ["Each post makes sense on its own: an article.", "There is one main per page."],
          domChecks: [
            { test: 'return $$("main").length === 1;', message: "There should be exactly one main" },
            { test: 'return $$("main > article").length === 2;', message: "The two posts should be articles directly inside main" },
          ],
          solution: { "index.html": LAYOUT_2 },
        },
        {
          title: "Footer",
          instructions: "Turn `div.bottom` into a `<footer>`. When you're done, no `div` should be left except the logo.",
          hints: ["`<footer>© 2026 StudyHub</footer>`"],
          domChecks: [
            { test: 'return !!$("footer") && $("footer").textContent.includes("2026");', message: "Add a footer with the copyright line" },
            { test: 'return $$("div").length === 1;', message: "Only the logo should still be a div" },
          ],
          solution: { "index.html": LAYOUT_3 },
        },
      ],
    },
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "Which element should wrap the site's main links (Home, Courses, About)?",
      options: ["<nav>", "<aside>", "<section>", "<footer>"],
      answer: 0,
      explanation: "nav is the landmark for navigation links.",
      hints: ["The links let you navigate.", "Its name is short for navigation."],
    },
    {
      kind: "choice",
      prompt: "A \"Save changes\" control that sends a form. Which element?",
      options: ["<button>", "<a href=\"#\">", "<div onclick=\"save()\">", "<span>"],
      answer: 0,
      explanation: "It does something rather than going somewhere: a button.",
      hints: ["Does it go somewhere, or do something?", "Doing something is a button's job."],
    },
    {
      kind: "pageQuery",
      prompt: "How many articles are inside main?",
      files: { "index.html": "<main>\n  <article><h2>A</h2></article>\n  <section><h2>B</h2><article><h3>C</h3></article></section>\n</main>\n<article><h2>D</h2></article>" },
      expression: 'document.querySelectorAll("main article").length',
      options: ["2", "3", "1", "4"],
      explanation: "A and C are inside main (C inside a section); D is outside.",
      hints: ["Count articles anywhere inside main.", "D is after </main>."],
    },
    {
      kind: "choice",
      prompt: "How many main elements should a page have?",
      options: ["Exactly one", "One per section", "As many as needed", "None: main is only for blogs"],
      answer: 0,
      explanation: "main is the page's own content, so there's one (hidden ones aside).",
      hints: ["It's the page's main content.", "Can a page have two main contents?"],
    },
    {
      kind: "pageQuery",
      prompt: "What element does the browser put directly inside the table?",
      files: { "index.html": "<table>\n  <tr><td>Mon</td><td>Math</td></tr>\n</table>" },
      expression: 'document.querySelector("table").children[0].tagName',
      options: ["TBODY", "TR", "TD", "THEAD"],
      explanation: "Rows written straight inside a table get a tbody added around them.",
      hints: ["The browser repairs tables too.", "Rows live in a table body."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "In which order does the script list the landmarks?",
      files: {
        "index.html": "<header><nav>Links</nav></header>\n<main><aside>Tip</aside></main>\n<footer>©</footer>",
      },
      expression: '[...document.querySelectorAll("footer, main, header, nav, aside")].map((e) => e.tagName.toLowerCase()).join(" ")',
      options: ["header nav main aside footer", "footer main header nav aside", "header main footer nav aside", "nav header aside main footer"],
      explanation: "querySelectorAll returns elements in document order, whatever order the selectors are written in.",
    },
    {
      kind: "choice",
      prompt: "A blog post's comments: each comment makes sense on its own. Which element fits each comment?",
      options: ["<article>", "<aside>", "<nav>", "<header>"],
      answer: 0,
      explanation: "A self-contained piece (post, card, comment) is an article; articles can nest.",
    },
    {
      kind: "multi",
      prompt: "What's wrong with `<div class=\"btn\" onclick=\"save()\">Save</div>`?",
      options: ["You can't reach it with the Tab key", "Screen readers don't announce it as a button", "Enter and Space don't activate it", "It can't be styled with CSS"],
      answer: [0, 1, 2],
      explanation: "A button gets all three for free. Styling is the same either way.",
    },
    {
      kind: "pageMistake",
      prompt: "This table should have header cells for Day and Subject. One line is wrong. Which one?",
      files: { "index.html": "<table>\n  <caption>Timetable</caption>\n  <tr><td>Day</td><td>Subject</td></tr>\n  <tr><td>Mon</td><td>Math</td></tr>\n</table>" },
      file: "index.html",
      wrongLine: 3,
      fixed: '  <tr><th scope="col">Day</th><th scope="col">Subject</th></tr>',
      check: 'return $$("th").length === 2 && $$("td").length === 2;',
      explanation: "Header cells are th, not td.",
    },
    {
      kind: "pageQuery",
      prompt: "How many elements on this page could a screen reader list as landmarks (header, nav, main, aside, footer)?",
      files: { "index.html": '<div class="header">Logo</div>\n<main>\n  <section><h2>News</h2></section>\n  <aside>Ads</aside>\n</main>\n<footer>©</footer>' },
      expression: 'document.querySelectorAll("header, nav, main, aside, footer").length',
      options: ["3", "4", "5", "2"],
      explanation: "main, aside and footer. A div with class=\"header\" is still just a div.",
    },
    {
      kind: "choice",
      prompt: "When is a table the right tool?",
      options: ["For data with rows and columns, like a price list", "To put a sidebar next to the content", "To center a login form", "Whenever two things sit side by side"],
      answer: 0,
      explanation: "Tables are for tabular data. Layout is CSS's job (flexbox and grid, Chapter 3).",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gap so the header cell is marked as the heading of its column.",
      files: { "index.html": '<table>\n  <tr><th [___]="col">Price</th></tr>\n  <tr><td>Rp 50.000</td></tr>\n</table>' },
      file: "index.html",
      answers: [["scope"]],
      check: 'return $("th").getAttribute("scope") === "col";',
      explanation: "scope=\"col\" (or \"row\") tells assistive tech which cells a header labels.",
    },
    {
      kind: "pageQuery",
      prompt: "The script below runs on this page. What does it find as the closest section of the button?",
      files: { "index.html": '<section id="pricing">\n  <h2>Pricing</h2>\n  <article id="basic"><h3>Basic</h3><button type="button">Choose</button></article>\n</section>' },
      expression: 'document.querySelector("button").closest("section").id',
      options: ["pricing", "basic", "button", "null"],
      explanation: "closest walks up from the element to the first ancestor matching the selector.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const FORM_START = html(`
<form>
  <!-- Step 1: an email field with a label -->
</form>
`);
const FORM_1 = html(`
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
</form>
`);
const FORM_2 = html(`
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="password">Password</label>
  <input id="password" name="password" type="password" minlength="8" required>
</form>
`);
const FORM_3 = html(`
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="password">Password</label>
  <input id="password" name="password" type="password" minlength="8" required>

  <label for="level">Level</label>
  <select id="level" name="level">
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
  </select>
</form>
`);
const FORM_4 = html(`
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="password">Password</label>
  <input id="password" name="password" type="password" minlength="8" required>

  <label for="level">Level</label>
  <select id="level" name="level">
    <option value="beginner">Beginner</option>
    <option value="intermediate">Intermediate</option>
  </select>

  <button type="submit">Sign up</button>
</form>
`);

const L3: LessonSource = {
  title: "3. Forms",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Sign-ups, bookings, searches, payments: forms are how users give your app data. HTML forms already do a lot (labels, the right keyboard on phones, validation, submitting) before you write any JavaScript. React forms build on exactly these elements.",
      "",
      "**You will learn:**",
      "- `form`, `label`, `input` and the `name` attribute",
      "- input types and the keyboards and checks they bring",
      "- built-in validation: `required`, `minlength`, `min`/`max`, `pattern`",
      "- `select`, `textarea`, checkboxes and radio buttons",
      "- what gets sent when a form is submitted",
      "",
      "## Labels",
      "",
      "Every field needs a `<label>`. Connect them with `for` on the label and the same `id` on the input. Then clicking the label focuses the field, and screen readers read the label when the field is focused. A `placeholder` is not a label: it disappears as soon as the user types.",
      "",
      "```html",
      "<label for=\"email\">Email</label>",
      "<input id=\"email\" name=\"email\" type=\"email\" required>",
      "```",
      "",
      "## Input types",
      "",
      "| type | gives you |",
      "|---|---|",
      "| `text` | plain text (the default, also used for unknown types) |",
      "| `email` | an @ keyboard on phones, and a format check |",
      "| `password` | hidden characters |",
      "| `number` | a number keyboard, `min`/`max`/`step` |",
      "| `tel`, `url` | the matching keyboard (`url` also checks the format) |",
      "| `date`, `time` | a date or time picker |",
      "| `checkbox`, `radio` | on/off, and one choice of several |",
      "",
      "## Validation",
      "",
      "The browser checks fields before it submits, and won't send the form while one is invalid:",
      "",
      "- `required`: must not be empty",
      "- `minlength` / `maxlength`: length of the text",
      "- `min` / `max` / `step`: for numbers and dates",
      "- `pattern`: a regular expression the whole value must match",
      "",
      "Each field has a `validity` object that says which check failed. This form shows it live; type in the fields and watch the console:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="13" max="120">
  <button type="submit">Send</button>
</form>
`),
        "style.css": "label, input, button { display: block; margin-bottom: 6px; }",
        "script.js": js(`
const form = document.querySelector("form");
function report() {
  const email = document.querySelector("#email");
  const age = document.querySelector("#age");
  console.log("email missing:", email.validity.valueMissing, "| bad format:", email.validity.typeMismatch, "| age too high:", age.validity.rangeOverflow);
}
form.addEventListener("input", report);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("would send:", JSON.stringify(Object.fromEntries(new FormData(form))));
});
report();
`),
      },
    },
    md(
      "HTML validation is for the user's convenience. Anyone can skip it (with DevTools, or by calling the API directly), so the **server must validate again**. You'll do that with Zod in the backend course.",
      "",
      "## What gets sent",
      "",
      "When a form is submitted, every field **with a `name`** is sent as `name=value`. A field without a `name` is not sent at all, and neither is a `disabled` one or an unticked checkbox. A ticked checkbox without a `value` sends `on`. `new FormData(form)` gives you exactly what would be sent:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<form>
  <input name="student" value="Rina">
  <input value="no name, not sent">
  <input name="school" value="SMP 5" disabled>
  <label><input type="checkbox" name="newsletter" checked> Newsletter</label>
  <label><input type="checkbox" name="sms"> SMS</label>
  <label><input type="radio" name="slot" value="am"> Morning</label>
  <label><input type="radio" name="slot" value="pm" checked> Afternoon</label>
  <textarea name="note">See you!</textarea>
</form>
`),
        "script.js": js(`
for (const [name, value] of new FormData(document.querySelector("form"))) {
  console.log(name, "=", value);
}
`),
      },
    },
    md(
      "Radio buttons with the same `name` form a group: only one can be checked, and only its `value` is sent.",
      "",
      "## Buttons in forms",
      "",
      "A `<button>` inside a form is a **submit** button unless you say otherwise. A button that opens a help popup should be `type=\"button\"`, or it will submit the form. Submitting reloads the page (or goes to `action`); in JavaScript and React you usually stop that with `event.preventDefault()` and send the data with `fetch` instead (Chapter 5).",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A sign-up form",
      intro: "You'll build a sign-up form whose fields check themselves, with no JavaScript. " + WEB_TAIL,
      starterFiles: { "index.html": FORM_START },
      steps: [
        {
          title: "Email",
          instructions: "Inside the form, add a label `Email` connected to an input with `id=\"email\"`, `name=\"email\"`, `type=\"email\"` and `required`.",
          hints: ["`<label for=\"email\">Email</label>`", "`<input id=\"email\" name=\"email\" type=\"email\" required>`"],
          domChecks: [
            { test: 'const i = $("#email"); if (!i) throw new Error("There is no #email input yet."); return i.type === "email";', message: "The #email input should have type=\"email\"" },
            { test: 'return $("#email").required;', message: "The email field should be required" },
            { test: 'return $("#email").labels.length === 1 && $("#email").labels[0].textContent.trim() === "Email";', message: "Connect a label that says Email (for=\"email\")" },
            { test: 'return $("#email").name === "email";', message: "Give the input name=\"email\" so it is sent" },
          ],
          solution: { "index.html": FORM_1 },
        },
        {
          title: "Password",
          instructions: "Add a `Password` label and a password input (`id` and `name` `password`) that is required and needs at least 8 characters.",
          hints: ["`type=\"password\"` hides the characters.", "`minlength=\"8\"`"],
          domChecks: [
            { test: 'const p = $("#password"); if (!p) throw new Error("There is no #password input yet."); return p.type === "password" && p.required && p.name === "password";', message: "Add a required password input with id and name password" },
            { test: 'return $("#password").minLength === 8;', message: "The password needs minlength=\"8\"" },
            { test: 'return $("#password").labels.length === 1;', message: "Connect a label to the password field" },
          ],
          solution: { "index.html": FORM_2 },
        },
        {
          title: "Level",
          instructions: "Add a `Level` label and a `<select>` (`id` and `name` `level`) with two options: value `beginner` (text `Beginner`) and value `intermediate` (text `Intermediate`).",
          hints: ["`<option value=\"beginner\">Beginner</option>`"],
          domChecks: [
            { test: 'const s = $("select#level"); if (!s) throw new Error("There is no select#level yet."); return s.name === "level" && s.labels.length === 1;', message: "Add a labelled select with id and name level" },
            { test: 'return [...$("#level").options].map((o) => o.value).join(",") === "beginner,intermediate";', message: "The options' values should be beginner and intermediate" },
          ],
          solution: { "index.html": FORM_3 },
        },
        {
          title: "Submit, and test it",
          instructions: "Add a submit button that says `Sign up`. The check then fills the form with a bad email and a short password to see your form refuse them, and with good values to see it accept them.",
          hints: ["`<button type=\"submit\">Sign up</button>`"],
          domChecks: [
            { test: 'const b = $("form button"); return !!b && b.type === "submit" && b.textContent.trim() === "Sign up";', message: "Add a submit button that says Sign up" },
            { test: '$("#email").value = "not-an-email"; $("#password").value = "secret123"; return !$("form").checkValidity();', message: "A bad email should make the form invalid" },
            { test: '$("#email").value = "rina@example.com"; $("#password").value = "secret123"; return $("form").checkValidity();', message: "Good values should make the form valid" },
          ],
          solution: { "index.html": FORM_4 },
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
      prompt: "What type does the browser give this input? (Look closely at the attribute.)",
      files: { "index.html": '<input id="e" type="emial">' },
      expression: 'document.querySelector("#e").type',
      options: ["text", "email", "emial", "undefined"],
      explanation: "An unknown type falls back to text, so there's no email check and no @ keyboard. Typos here fail silently.",
      hints: ["Is emial a real input type?", "Unknown types fall back to the default."],
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gap so that clicking the label focuses the input.",
      files: { "index.html": '<label [___]="city">City</label>\n<input id="city" name="city">' },
      file: "index.html",
      answers: [["for"]],
      check: 'return $("#city").labels.length === 1;',
      explanation: "for on the label matches the input's id.",
      hints: ["The label points at the input's id.", "Three letters."],
    },
    {
      kind: "pageQuery",
      prompt: "Is this form valid as it is?",
      files: { "index.html": '<form>\n  <input name="q" required>\n</form>' },
      expression: 'String(document.querySelector("form").checkValidity())',
      options: ["false", "true"],
      explanation: "The required field is empty.",
      hints: ["What does required mean?", "Is anything typed in it yet?"],
    },
    {
      kind: "choice",
      prompt: "Which input type shows a keyboard with @ on phones and checks the format?",
      options: ["email", "text", "url", "tel"],
      answer: 0,
      explanation: "type=email does both.",
      hints: ["The field is for an address with @.", "Its type is named after it."],
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": '<form>\n  <input name="first" value="Ana">\n  <input value="Wijaya">\n</form>',
        "script.js": 'console.log([...new FormData(document.querySelector("form")).keys()].join(","));',
      },
      options: ["first", "first,", "first,Wijaya", "(nothing)"],
      explanation: "Only fields with a name are sent. The second input has none.",
      hints: ["What does a field need to be sent?", "Look for name attributes."],
    },
  ],
  check: [
    {
      kind: "pageConsole",
      files: {
        "index.html": '<form>\n  <label><input type="checkbox" name="terms" checked> I agree</label>\n  <label><input type="checkbox" name="news"> News</label>\n  <input name="code" value="X1" disabled>\n</form>',
        "script.js": 'console.log(JSON.stringify(Object.fromEntries(new FormData(document.querySelector("form")))));',
      },
      options: ['{"terms":"on"}', '{"terms":"on","news":"off"}', '{"terms":"on","news":"off","code":"X1"}', '{"terms":true}'],
      explanation: "A ticked checkbox with no value sends on; unticked and disabled fields aren't sent.",
    },
    {
      kind: "pageQuery",
      prompt: "The script types an address without @ into the field. Which validity flag is true afterwards?",
      files: {
        "index.html": '<input id="e" type="email">',
        "script.js": 'document.querySelector("#e").value = "rina.example.com";',
      },
      expression: 'Object.keys(ValidityState.prototype).find((k) => document.querySelector("#e").validity[k])',
      options: ["typeMismatch", "valueMissing", "patternMismatch", "badInput"],
      explanation: "The value isn't an email address: a type mismatch. (It isn't missing; there's no pattern.)",
    },
    {
      kind: "pageQuery",
      prompt: "What type is this button?",
      files: { "index.html": "<form>\n  <input name=\"q\">\n  <button>Help</button>\n</form>" },
      expression: 'document.querySelector("button").type',
      options: ["submit", "button", "reset", "help"],
      explanation: "A button in a form is a submit button by default, so this \"Help\" button would submit the form. Write type=\"button\".",
    },
    {
      kind: "pageMistake",
      prompt: "The phone field should only accept 10 to 13 digits. One line is wrong. Which one?",
      files: { "index.html": '<form>\n  <label for="phone">Phone</label>\n  <input id="phone" name="phone" type="tel" placeholder="08123456789">\n</form>' },
      file: "index.html",
      wrongLine: 3,
      fixed: '  <input id="phone" name="phone" type="tel" pattern="[0-9]{10,13}" required>',
      check: 'const p = $("#phone"); p.value = "12ab"; if (p.checkValidity()) return false; p.value = "08123456789"; return p.checkValidity();',
      explanation: "type=tel only changes the keyboard; it doesn't check anything. pattern does (and a placeholder is only a hint).",
    },
    {
      kind: "pageQuery",
      prompt: "Which radio button value is sent?",
      files: { "index.html": '<form>\n  <input type="radio" name="size" value="s">\n  <input type="radio" name="size" value="m" checked>\n  <input type="radio" name="size" value="l" checked>\n</form>' },
      expression: 'new FormData(document.querySelector("form")).get("size")',
      options: ["l", "m", "s", "m,l"],
      explanation: "In a group only one radio can be checked; the last one marked checked wins.",
    },
    {
      kind: "multi",
      prompt: "Which are good reasons to also validate on the server?",
      options: ["Anyone can send requests without the form, or turn the checks off in DevTools", "Some rules need data the browser doesn't have, like \"this email is already registered\"", "HTML validation doesn't run on phones", "Browsers skip required on fast connections"],
      answer: [0, 1],
      explanation: "HTML validation is a convenience for honest users; the server is the real gate.",
    },
    {
      kind: "pageQuery",
      prompt: "The number field has min 1 and max 10. The script sets it to 12. Is the form valid?",
      files: {
        "index.html": '<form><input id="n" type="number" name="n" min="1" max="10"></form>',
        "script.js": 'document.querySelector("#n").value = "12";',
      },
      expression: 'String(document.querySelector("form").checkValidity())',
      options: ["false", "true"],
      explanation: "12 is above max, so validity.rangeOverflow is true and the form is invalid.",
    },
    {
      kind: "choice",
      prompt: "Why isn't a placeholder enough instead of a label?",
      options: ["It disappears when the user types, and isn't reliably read as the field's name", "Placeholders can't hold text", "Placeholders make the field required", "Placeholders only work on email inputs"],
      answer: 0,
      explanation: "A label stays visible and is announced by screen readers.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const A11Y_START = html(`
<h1>Book a session</h1>
<h3>Choose a tutor</h3>
<img src="${AVATAR}" width="80" height="80">
<input id="name" name="name" placeholder="Your name">
<div class="btn" onclick="alert('Booked!')">Book now</div>
`);
const A11Y_1 = html(`
<h1>Book a session</h1>
<h2>Choose a tutor</h2>
<img src="${AVATAR}" width="80" height="80">
<input id="name" name="name" placeholder="Your name">
<div class="btn" onclick="alert('Booked!')">Book now</div>
`);
const A11Y_2 = html(`
<h1>Book a session</h1>
<h2>Choose a tutor</h2>
<img src="${AVATAR}" alt="Photo of the tutor, Rina" width="80" height="80">
<label for="name">Your name</label>
<input id="name" name="name">
<div class="btn" onclick="alert('Booked!')">Book now</div>
`);
const A11Y_3 = html(`
<h1>Book a session</h1>
<h2>Choose a tutor</h2>
<img src="${AVATAR}" alt="Photo of the tutor, Rina" width="80" height="80">
<label for="name">Your name</label>
<input id="name" name="name">
<button type="button" class="btn" onclick="alert('Booked!')">Book now</button>
`);

const L4: LessonSource = {
  title: "4. Accessibility",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "About one in six people has a disability. Some use a screen reader, some only a keyboard, some zoom to 200%. Accessible HTML is mostly *correct* HTML: the right elements, labels and text alternatives. It is also a legal requirement in many countries, and it makes your app easier for everyone (and easier to test, as you'll see with React Testing Library).",
      "",
      "**You will learn:**",
      "- how screen readers and keyboard users move through a page",
      "- text alternatives for images",
      "- heading order, labels and accessible names",
      "- ARIA: what it is for, and its first rule",
      "",
      "## How people move through a page",
      "",
      "- **Keyboard**: Tab moves between links, buttons and fields in document order; Enter or Space uses them. The focused element must be visible (don't remove the outline without replacing it).",
      "- **Screen reader**: reads the page aloud and lets users jump by heading, landmark, link or form field. What it says for each element is its **role** (button, link, heading level 2…) and its **accessible name** (the text it is known by).",
      "",
      "Where the name comes from:",
      "",
      "| element | accessible name |",
      "|---|---|",
      "| `<button>Save</button>` | its text: \"Save\" |",
      "| `<img alt=\"…\">` | its `alt` |",
      "| `<input>` | its `<label>` |",
      "| `<a href>` | its text, so write \"Download the timetable\", not \"click here\" |",
      "| an icon-only button | needs `aria-label=\"Close\"` |",
      "",
      "## Images",
      "",
      "- An image that carries information gets an `alt` that says what it shows *in context*: `alt=\"Chart: scores rose from 60 to 85 in May\"`.",
      "- A purely decorative image gets an **empty** `alt=\"\"`, so screen readers skip it.",
      "- An image with no `alt` at all is the worst case: many screen readers read the file name instead.",
      "",
      "## Headings",
      "",
      "Screen reader users skim a page by its headings, like a table of contents. Use one `h1`, then don't skip levels (h1 → h2 → h3). Choose the level for the structure, and CSS for the size.",
      "",
      "## ARIA",
      "",
      "ARIA attributes (`aria-label`, `aria-expanded`, `role`, `aria-live`…) add information that HTML can't express. The **first rule of ARIA**: if a native element does the job, use it instead. `<button>` beats `<div role=\"button\" tabindex=\"0\">` plus the keyboard code you'd have to write yourself.",
      "",
      "A few you'll actually use:",
      "",
      "- `aria-label=\"Close\"` names an icon-only button.",
      "- `aria-expanded=\"true\"` says a menu or accordion is open.",
      "- `aria-live=\"polite\"` on a status area makes screen readers announce changes (\"Saved\", \"3 results\").",
      "- `hidden` (or `aria-hidden=\"true\"`) hides decorative bits from screen readers.",
      "",
      "This page has an accessible icon button and a live status message. Tab to the button and press Enter:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<h1>Your cart</h1>
<p>Notebook <button type="button" aria-label="Remove notebook" class="x">✕</button></p>
<p id="status" aria-live="polite"></p>
`),
        "style.css": ".x { border: 1px solid #999; border-radius: 4px; } .x:focus-visible { outline: 3px solid #2563eb; }",
        "script.js": js(`
const button = document.querySelector(".x");
button.addEventListener("click", () => {
  button.parentElement.remove();
  document.querySelector("#status").textContent = "Notebook removed";
  console.log("removed");
});
console.log("button name:", button.getAttribute("aria-label"));
`),
      },
    },
    md(
      "## Checking your work",
      "",
      "- Unplug the mouse: can you reach and use everything with Tab, Enter, Space and the arrow keys? Can you always see where the focus is?",
      "- Zoom to 200%: does anything get cut off?",
      "- DevTools → **Lighthouse** → Accessibility, or the **axe DevTools** extension: they catch missing labels, alts and low contrast.",
      "- Try a real screen reader once: VoiceOver (⌘+F5 on a Mac) or NVDA (free, Windows).",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "Fix an inaccessible booking page",
      intro: "This page looks fine but fails screen reader and keyboard users in four ways. You'll fix them one by one. " + WEB_TAIL,
      starterFiles: { "index.html": A11Y_START },
      steps: [
        {
          title: "Heading order",
          instructions: "The page jumps from `h1` to `h3`. Make \"Choose a tutor\" an `h2`.",
          hints: ["Change both `<h3>` and `</h3>`."],
          domChecks: [{ test: 'return !$("h3") && !!$("h2") && $("h2").textContent.trim() === "Choose a tutor";', message: "Choose a tutor should be an h2, with no h3 left" }],
          solution: { "index.html": A11Y_1 },
        },
        {
          title: "Image and label",
          instructions: "Give the image `alt=\"Photo of the tutor, Rina\"`. Then replace the input's placeholder with a real `<label for=\"name\">Your name</label>` before it.",
          hints: ["`<img src=\"…\" alt=\"Photo of the tutor, Rina\" …>`", "Remove `placeholder=\"Your name\"` and add the label above the input."],
          domChecks: [
            { test: 'return $("img").alt === "Photo of the tutor, Rina";', message: "The image needs alt=\"Photo of the tutor, Rina\"" },
            { test: 'return $("#name").labels.length === 1 && $("#name").labels[0].textContent.trim() === "Your name";', message: "Connect a label that says Your name to the input" },
            { test: 'return !$("#name").hasAttribute("placeholder");', message: "Remove the placeholder: the label replaces it" },
          ],
          solution: { "index.html": A11Y_2 },
        },
        {
          title: "A real button",
          instructions: "\"Book now\" is a `div`, so keyboard users can't reach it. Make it a `<button type=\"button\">` (keep the class and the onclick).",
          hints: ["`<button type=\"button\" class=\"btn\" onclick=\"…\">Book now</button>`"],
          domChecks: [
            { test: 'const b = $("button"); return !!b && b.textContent.trim() === "Book now";', message: "Book now should be a button" },
            { test: 'return !$("div.btn");', message: "Remove the div version" },
            { test: 'return $("button").tabIndex === 0;', message: "The button should be reachable with Tab" },
          ],
          solution: { "index.html": A11Y_3 },
        },
      ],
    },
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "A decorative swirl image adds nothing to the content. What alt should it have?",
      options: ['alt="" (empty)', 'alt="swirl.png"', 'alt="image"', "No alt attribute at all"],
      answer: 0,
      explanation: "An empty alt tells screen readers to skip it. With no alt at all, many read the file name.",
      hints: ["Should a screen reader say anything for it?", "Empty is different from missing."],
    },
    {
      kind: "pageQuery",
      prompt: "How many images on this page have no alt attribute at all?",
      files: { "index.html": `<img src="${AVATAR}" alt="Rina">\n<img src="${AVATAR}" alt="">\n<img src="${AVATAR}">` },
      expression: 'document.querySelectorAll("img:not([alt])").length',
      options: ["1", "2", "0", "3"],
      explanation: "Only the third has no alt. alt=\"\" is present (and right, for a decorative image).",
      hints: ["img:not([alt]) matches images without the attribute.", "Is alt=\"\" missing?"],
    },
    {
      kind: "choice",
      prompt: "Which link text is best for screen reader users skimming the links on a page?",
      options: ["Download the December timetable (PDF)", "Click here", "Read more", "here"],
      answer: 0,
      explanation: "Out of context, \"click here\" says nothing. The link text should say where it goes.",
      hints: ["Imagine hearing only the link, nothing around it.", "Which one makes sense alone?"],
    },
    {
      kind: "pageBlanks",
      prompt: "This button only shows an icon. Fill the gap so it has an accessible name.",
      files: { "index.html": '<button type="button" [___]="Close">✕</button>' },
      file: "index.html",
      answers: [["aria-label"]],
      check: 'return $("button").getAttribute("aria-label") === "Close";',
      explanation: "aria-label names elements that have no visible text.",
      hints: ["An ARIA attribute that sets a label.", "aria-…"],
    },
    {
      kind: "choice",
      prompt: "What is the first rule of ARIA?",
      options: ["If a native HTML element does the job, use it instead of adding ARIA", "Add role to every element", "Use aria-label instead of visible text", "ARIA replaces the need for labels"],
      answer: 0,
      explanation: "Native elements come with roles, keyboard support and states built in.",
      hints: ["Is there something better than ARIA?", "Think <button> versus <div role=\"button\">."],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "Which heading level is skipped on this page?",
      files: { "index.html": "<h1>Courses</h1>\n<h2>Math</h2>\n<h4>Fractions</h4>\n<h2>Python</h2>" },
      expression: '["H1","H2","H3","H4"].find((t, i, all) => !document.querySelector(t) && [...document.querySelectorAll(all.slice(i + 1).join(","))].length > 0)',
      options: ["H3", "H2", "H4", "H1"],
      explanation: "It jumps from h2 to h4. Fractions should be an h3.",
    },
    {
      kind: "multi",
      prompt: "Which of these can a keyboard user reach with Tab, without any extra code?",
      options: ['<a href="/help">Help</a>', "<button>Save</button>", "<input name=\"q\">", '<div onclick="go()">Go</div>'],
      answer: [0, 1, 2],
      explanation: "Links, buttons and form fields are focusable. A div isn't, even with onclick.",
    },
    {
      kind: "pageQuery",
      prompt: "How many of the inputs have a connected label?",
      files: { "index.html": '<label for="a">Name</label><input id="a">\n<label>Email <input id="b"></label>\n<input id="c" placeholder="Phone">\n<label for="x">City</label><input id="d">' },
      expression: '[...document.querySelectorAll("input")].filter((i) => i.labels.length > 0).length',
      options: ["2", "3", "1", "4"],
      explanation: "a (for/id) and b (wrapped in its label). c has only a placeholder; the City label points at x, which doesn't exist.",
    },
    {
      kind: "pageMistake",
      prompt: "The menu button should tell screen readers whether the menu is open (it starts closed). One line is wrong. Which one?",
      files: { "index.html": '<button type="button" id="menu-btn" aria-expanded="true">Menu</button>\n<ul id="menu" hidden>\n  <li><a href="#a">Account</a></li>\n</ul>' },
      file: "index.html",
      wrongLine: 1,
      fixed: '<button type="button" id="menu-btn" aria-expanded="false">Menu</button>',
      check: 'return $("#menu").hidden && $("#menu-btn").getAttribute("aria-expanded") === "false";',
      explanation: "The menu is hidden, so aria-expanded must be \"false\" until it opens.",
    },
    {
      kind: "choice",
      prompt: "After \"Save\" is pressed, a small \"Saved\" message appears. How do screen reader users hear it?",
      options: ['Put it in an element with aria-live="polite"', "Make it red", "Use an h1", "Add alt=\"Saved\""],
      answer: 0,
      explanation: "Changes inside a live region are announced without moving the focus.",
    },
    {
      kind: "pageQuery",
      prompt: "The script focuses the element. What is document.activeElement afterwards?",
      files: {
        "index.html": '<div id="card" onclick="open()">Open card</div>\n<button id="b">Other</button>',
        "script.js": 'document.querySelector("#card").focus();',
      },
      expression: "document.activeElement.tagName",
      options: ["BODY", "DIV", "BUTTON", "HTML"],
      explanation: "A div can't take focus (no tabindex), so focus() does nothing and focus stays on the body. Keyboard users can't reach it either.",
    },
    {
      kind: "choice",
      prompt: "A designer removes the focus outline because it \"looks ugly\". What's the problem?",
      options: ["Keyboard users can no longer see where they are on the page", "The page loads more slowly", "Links stop working", "Screen readers stop reading the page"],
      answer: 0,
      explanation: "Restyle it (e.g. :focus-visible with a clear ring), but never remove it without a replacement.",
    },
    {
      kind: "multi",
      prompt: "Which tools help you find accessibility problems?",
      options: ["Lighthouse's Accessibility report in DevTools", "The axe DevTools extension", "Using the page with only a keyboard", "Disabling JavaScript"],
      answer: [0, 1, 2],
      explanation: "Automatic tools catch a lot; trying the keyboard (and a screen reader) catches the rest.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Tests

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "What does <!DOCTYPE html> at the top of a page do?",
    options: ["Puts the browser in standards mode", "Loads the HTML library", "Declares the page's language", "Makes the page responsive"],
    answer: 0,
    explanation: "Without it, browsers fall back to old \"quirks mode\" rules.",
  },
  {
    kind: "choice",
    prompt: "Which meta tag makes a page use the phone's real width instead of a zoomed-out desktop view?",
    options: ['<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta charset="utf-8">', '<meta name="description" content="…">', '<meta http-equiv="refresh" content="5">'],
    answer: 0,
    explanation: "Without the viewport tag, phones render a ~980px page and shrink it.",
  },
  {
    kind: "pageQuery",
    prompt: "How many paragraphs does the browser build?",
    files: { "index.html": "<p>A\n<p>B\n<p>C" },
    expression: 'document.querySelectorAll("p").length',
    options: ["3", "1", "0", "2"],
    explanation: "A new <p> closes the previous one, so there are three.",
  },
  {
    kind: "pageQuery",
    prompt: "What text does the code element show?",
    files: { "index.html": "<p>Write <code>&lt;br&gt;</code> for a line break.</p>" },
    expression: 'document.querySelector("code").textContent',
    options: ["<br>", "&lt;br&gt;", "(a line break)", "br"],
    explanation: "&lt; and &gt; show < and > instead of starting a tag.",
  },
  {
    kind: "pageQuery",
    prompt: "What element is the parent of the div?",
    files: { "index.html": "<p>Text <div>Box</div></p>" },
    expression: 'document.querySelector("div").parentElement.tagName',
    options: ["BODY", "P", "DIV", "HTML"],
    explanation: "The p is closed before the div, so the div ends up directly in the body.",
  },
  {
    kind: "choice",
    prompt: "Which is the right element for numbered step-by-step instructions?",
    options: ["<ol>", "<ul>", "<dl>", "<table>"],
    answer: 0,
    explanation: "ol is an ordered (numbered) list: the order matters.",
  },
  {
    kind: "pageQuery",
    prompt: "How many links does a screen reader list for this page?",
    files: { "index.html": '<a href="/a">One</a>\n<a>Two</a>\n<a href="#c">Three</a>\n<button>Four</button>' },
    expression: 'document.querySelectorAll("a[href]").length',
    options: ["2", "3", "4", "1"],
    explanation: "An a without href isn't a link (it's not focusable either). A button isn't a link.",
  },
  {
    kind: "choice",
    prompt: "Where does a sidebar of related articles belong?",
    options: ["<aside>", "<main>", "<nav>", "<footer>"],
    answer: 0,
    explanation: "aside holds content related to, but separate from, the main content.",
  },
  {
    kind: "pageQuery",
    prompt: "How many sections are inside main?",
    files: { "index.html": "<main>\n  <section><h2>A</h2></section>\n  <div><section><h2>B</h2></section></div>\n</main>\n<section><h2>C</h2></section>" },
    expression: 'document.querySelectorAll("main section").length',
    options: ["2", "3", "1", "0"],
    explanation: "A and B are inside main (B inside a div); C is outside.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gap so this table has a title that screen readers announce with it.",
    files: { "index.html": "<table>\n  <[___]>Prices</[___]>\n  <tr><th>Item</th><th>Price</th></tr>\n</table>" },
    file: "index.html",
    answers: [["caption"], ["caption"]],
    check: 'return !!$("table caption") && $("table caption").textContent === "Prices";',
    explanation: "caption is the table's title.",
  },
  {
    kind: "multi",
    prompt: "Which of these are sent when the form is submitted?",
    options: ['<input name="city" value="Medan">', '<input value="Rina">', '<input name="code" value="7" disabled>', '<textarea name="note">Hi</textarea>'],
    answer: [0, 3],
    explanation: "Fields need a name and mustn't be disabled.",
  },
  {
    kind: "pageQuery",
    prompt: "What value is sent for the select?",
    files: { "index.html": '<form>\n  <select name="day">\n    <option>Monday</option>\n    <option value="tue">Tuesday</option>\n  </select>\n</form>' },
    expression: 'new FormData(document.querySelector("form")).get("day")',
    options: ["Monday", "tue", "Tuesday", "null"],
    explanation: "The first option is selected by default, and with no value its text is sent.",
  },
  {
    kind: "pageQuery",
    prompt: "The script fills the code field with \"AB12\". Is it valid?",
    files: {
      "index.html": '<input id="code" pattern="[0-9]{4}">',
      "script.js": 'document.querySelector("#code").value = "AB12";',
    },
    expression: 'String(document.querySelector("#code").checkValidity())',
    options: ["false", "true"],
    explanation: "pattern=\"[0-9]{4}\" needs exactly four digits.",
  },
  {
    kind: "pageMistake",
    prompt: "Clicking \"Agree\" should tick the checkbox. One line is wrong. Which one?",
    files: { "index.html": '<form>\n  <input type="checkbox" id="agree" name="agree">\n  <label for="agreed">Agree</label>\n</form>' },
    file: "index.html",
    wrongLine: 3,
    fixed: '  <label for="agree">Agree</label>',
    check: 'return $("#agree").labels.length === 1;',
    explanation: "for must match the input's id exactly: agree, not agreed.",
  },
  {
    kind: "choice",
    prompt: "A \"Show password\" button sits inside a login form. Pressing it submits the form. Why?",
    options: ["A button in a form defaults to type=\"submit\"", "Buttons always submit", "The password field is required", "Labels submit forms"],
    answer: 0,
    explanation: "Give it type=\"button\" so it only runs its own code.",
  },
  {
    kind: "pageQuery",
    prompt: "How many labels are connected to this input?",
    files: { "index.html": '<label>Search <input id="s" type="search"></label>' },
    expression: 'document.querySelector("#s").labels.length + " label(s)"',
    options: ["1 label(s)", "0 label(s)", "2 label(s)", "undefined label(s)"],
    explanation: "Wrapping an input in its label connects them, no for/id needed.",
  },
  {
    kind: "choice",
    prompt: "What alt text suits a chart that shows scores rising from 60 to 85 over three months?",
    options: ['"Line chart: average score rose from 60 in March to 85 in May"', '"chart.png"', '"A chart"', '""'],
    answer: 0,
    explanation: "Say what the image tells the reader, not just what it is.",
  },
  {
    kind: "pageQuery",
    prompt: "How many of these elements can take keyboard focus with Tab?",
    files: { "index.html": '<a href="#x">Link</a>\n<a>Not a link</a>\n<button>OK</button>\n<button disabled>Off</button>\n<span tabindex="0">Custom</span>\n<div>Plain</div>' },
    expression: '[...document.querySelectorAll("body *")].filter((el) => el.tabIndex >= 0 && !el.disabled).length',
    options: ["3", "4", "2", "5"],
    explanation: "The link with href, the enabled button and the span with tabindex=\"0\".",
  },
  {
    kind: "choice",
    prompt: "Which is the best fix for an icon-only \"🔍\" search button?",
    options: ['<button type="submit" aria-label="Search">🔍</button>', '<div onclick="search()">🔍</div>', '<button title="">🔍</button>', '<span role="img">🔍</span>'],
    answer: 0,
    explanation: "A real button, named with aria-label.",
  },
  {
    kind: "pageMistake",
    prompt: "This page's headings should go h1 → h2 → h3 with no level skipped. One line is wrong. Which one?",
    files: { "index.html": "<h1>Python course</h1>\n<h2>Unit 1</h2>\n<h4>Variables</h4>\n<h2>Unit 2</h2>" },
    file: "index.html",
    wrongLine: 3,
    fixed: "<h3>Variables</h3>",
    check: 'return !$("h4") && !!$("h3");',
    explanation: "Variables is a part of Unit 1, so it's an h3.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the email field is required and checks the email format.",
    files: { "index.html": '<label for="mail">Email</label>\n<input id="mail" name="mail" type="[___]" [___]>' },
    file: "index.html",
    answers: [["email"], ["required"]],
    check: 'const m = $("#mail"); return m.type === "email" && m.required;',
    explanation: "type=\"email\" checks the format; required stops it being empty.",
  },
  {
    kind: "multi",
    prompt: "Which are semantic elements (they say what their content is)?",
    options: ["<nav>", "<article>", "<footer>", "<div>"],
    answer: [0, 1, 2],
    explanation: "div and span have no meaning of their own.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<form id="f">\n  <input name="a" required>\n  <input name="b" type="number" max="5" value="9">\n</form>',
      "script.js": js(`
const f = document.querySelector("#f");
console.log(f.elements.a.validity.valueMissing, f.elements.b.validity.rangeOverflow);
`),
    },
    options: ["true true", "true false", "false true", "false false"],
    explanation: "a is required and empty; b is 9, above max 5.",
  },
  {
    kind: "choice",
    prompt: "Why must the server validate input even when the HTML form already does?",
    options: ["Requests can be sent without the form, so browser checks can be skipped", "Servers are faster at validation", "HTML validation only works in Chrome", "It doesn't need to"],
    answer: 0,
    explanation: "Browser validation helps honest users; the server protects the data.",
  },
  {
    kind: "pageQuery",
    prompt: "How many td cells does the browser build?",
    files: { "index.html": "<table>\n  <tr><td>Mon<td>Math</tr>\n  <tr><td>Tue<td>CSS</tr>\n</table>" },
    expression: 'document.querySelectorAll("td").length',
    options: ["4", "2", "0", "6"],
    explanation: "A new td closes the previous one, so each row has two cells.",
  },
];

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageQuery",
    prompt: "How many paragraphs does the browser build from this HTML?",
    files: { "index.html": "<p>One <p>Two</p> <ul><li>x</li></ul></p>" },
    expression: 'document.querySelectorAll("p").length',
    options: ["3", "2", "1", "4"],
    explanation: "The second <p> closes the first; the ul closes nothing open (p Two is already closed) and the final </p> makes an empty third p.",
  },
  {
    kind: "pageQuery",
    prompt: "What is the parent of the li elements?",
    files: { "index.html": "<ul>\n  <div>\n    <li>One</li>\n  </div>\n</ul>" },
    expression: 'document.querySelector("li").parentElement.tagName',
    options: ["DIV", "UL", "BODY", "LI"],
    explanation: "The parser doesn't move it: the li stays inside the div, which is invalid HTML (ul may only contain li). Validators flag it; screen readers may not treat it as a list item.",
  },
  {
    kind: "pageQuery",
    prompt: "A form's elements can be read by name. What does the script read?",
    files: {
      "index.html": '<form id="f">\n  <input name="qty" type="number" value="3">\n  <input name="price" value="12500">\n</form>',
    },
    expression: 'String(document.querySelector("#f").elements.qty.valueAsNumber * Number(document.querySelector("#f").elements.price.value))',
    options: ["37500", "312500", "NaN", "15503"],
    explanation: "valueAsNumber gives 3 for a number input; Number(\"12500\") turns the text into a number.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<form>\n  <input type="checkbox" name="topic" value="math" checked>\n  <input type="checkbox" name="topic" value="css">\n  <input type="checkbox" name="topic" value="js" checked>\n</form>',
      "script.js": 'console.log(new FormData(document.querySelector("form")).getAll("topic").join("+"));',
    },
    options: ["math+js", "math", "js", "math+css+js"],
    explanation: "Checkboxes with the same name each send their value when ticked; getAll collects them.",
  },
  {
    kind: "pageQuery",
    prompt: "The script sets the URL field to \"example.com\". Which validity flag is true?",
    files: {
      "index.html": '<input id="site" type="url">',
      "script.js": 'document.querySelector("#site").value = "example.com";',
    },
    expression: 'Object.keys(ValidityState.prototype).find((k) => document.querySelector("#site").validity[k])',
    options: ["typeMismatch", "patternMismatch", "valueMissing", "customError"],
    explanation: "type=url needs a full URL with a scheme, like https://example.com.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the script find as the label text of the input?",
    files: { "index.html": '<label for="n">Full name</label>\n<label>Nickname <input id="n"></label>' },
    expression: '[...document.querySelector("#n").labels].map((l) => l.textContent.trim()).join(" / ")',
    options: ["Full name / Nickname", "Nickname", "Full name", "(none)"],
    explanation: "Both labels point at the input: one by for, one by wrapping it. Avoid this: one label per field.",
  },
  {
    kind: "pageMistake",
    prompt: "A user should be able to pick only one delivery time. One line is wrong. Which one?",
    files: { "index.html": '<form>\n  <label><input type="radio" name="time" value="am"> Morning</label>\n  <label><input type="radio" name="time" value="pm"> Afternoon</label>\n  <label><input type="radio" name="when" value="eve"> Evening</label>\n</form>' },
    file: "index.html",
    wrongLine: 4,
    fixed: '  <label><input type="radio" name="time" value="eve"> Evening</label>',
    check: 'const r = $$("input[type=radio]"); r[0].checked = true; r[2].checked = true; return !r[0].checked && r[2].checked;',
    explanation: "Radios form a group only when they share a name. With name=\"when\", Evening could be checked together with Morning.",
  },
  {
    kind: "choice",
    prompt: "Which markup gives a screen reader the most useful structure for a product list page?",
    options: ["An h1, then each product as an article with an h2 inside main", "A table with each product in a cell", "Each product as a div with class=\"card\"", "Each product name in <b>"],
    answer: 0,
    explanation: "Headings let users jump between products; articles group each one.",
  },
  {
    kind: "pageQuery",
    prompt: "How many headings would a screen reader's headings list show?",
    files: { "index.html": '<h1>Shop</h1>\n<div class="h2">Shoes</div>\n<h2 hidden>Hidden</h2>\n<h2>Bags</h2>\n<p><b>Sale</b></p>' },
    expression: '[...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter((h) => !h.hidden).length',
    options: ["2", "3", "4", "1"],
    explanation: "Shop and Bags. A div styled as a heading isn't one, and hidden elements aren't read.",
  },
  {
    kind: "pageMistake",
    prompt: "The status message should be announced by screen readers when it changes. One line is wrong. Which one?",
    files: { "index.html": '<button type="button" id="save">Save</button>\n<p id="status" aria-hidden="true"></p>' },
    file: "index.html",
    wrongLine: 2,
    fixed: '<p id="status" aria-live="polite"></p>',
    check: 'const s = $("#status"); return s.getAttribute("aria-live") === "polite" && s.getAttribute("aria-hidden") !== "true";',
    explanation: "aria-hidden hides it from screen readers entirely; aria-live=\"polite\" announces its changes.",
  },
  {
    kind: "multi",
    prompt: "Which of these fail keyboard users?",
    options: ['<div onclick="next()">Next</div>', '<a onclick="openMenu()">Menu</a> (no href)', "button:focus { outline: none; } with no other focus style", '<a href="/next">Next</a>'],
    answer: [0, 1, 2],
    explanation: "The div and the href-less a can't be focused; removing the outline hides where focus is.",
  },
  {
    kind: "pageQuery",
    prompt: "The script reads the image's alt and the arrow's aria-hidden attribute. What does it get?",
    files: { "index.html": '<button type="button"><img src="' + AVATAR + '" alt="Profile"> <span aria-hidden="true">▾</span></button>' },
    expression: 'document.querySelector("button img").alt + " + " + document.querySelector("button span").getAttribute("aria-hidden")',
    options: ["Profile + true", "+ true", "Profile + false", "Profile ▾ + null"],
    explanation: "The image's alt names the button (\"Profile\") and the arrow is hidden from screen readers, so it's announced as \"Profile, button\".",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<form id="f" novalidate>\n  <input name="email" type="email" required>\n  <button>Go</button>\n</form>',
      "script.js": js(`
const f = document.querySelector("#f");
console.log(f.noValidate, f.checkValidity());
`),
    },
    options: ["true false", "true true", "false false", "false true"],
    explanation: "novalidate stops the browser blocking the submit, but checkValidity still reports the empty required field.",
  },
  {
    kind: "choice",
    prompt: "In React you'll write `htmlFor` on a label. What does it become in the HTML?",
    options: ["for", "id", "name", "aria-labelledby"],
    answer: 0,
    explanation: "for is a reserved word in JavaScript, so JSX spells it htmlFor (and class as className).",
  },
  {
    kind: "pageQuery",
    prompt: "What is the value of the date field after the script runs?",
    files: {
      "index.html": '<input id="d" type="date">',
      "script.js": 'document.querySelector("#d").value = "20/12/2026";',
    },
    expression: 'JSON.stringify(document.querySelector("#d").value)',
    options: ['""', '"20/12/2026"', '"2026-12-20"', "null"],
    explanation: "A date input's value is always YYYY-MM-DD; anything else is rejected and the value becomes empty.",
  },
  {
    kind: "pageQuery",
    prompt: "How many required fields are still empty?",
    files: {
      "index.html": '<form>\n  <input name="a" required value="x">\n  <input name="b" required>\n  <textarea name="c" required></textarea>\n  <select name="d" required><option value="">Choose…</option><option>One</option></select>\n</form>',
    },
    expression: '[...document.querySelector("form").elements].filter((e) => e.validity.valueMissing).length',
    options: ["3", "2", "1", "4"],
    explanation: "b, c, and the select, whose selected option has an empty value: that's how a \"Choose…\" placeholder option works.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the quantity must be a whole number from 1 to 10.",
    files: { "index.html": '<input id="qty" type="number" [___]="1" [___]="10" step="1">' },
    file: "index.html",
    answers: [["min"], ["max"]],
    check: 'const q = $("#qty"); q.value = "0"; if (q.checkValidity()) return false; q.value = "11"; if (q.checkValidity()) return false; q.value = "5"; return q.checkValidity();',
    explanation: "min and max set the allowed range.",
  },
  {
    kind: "choice",
    prompt: "Which pairs an icon-only link correctly with its accessible name?",
    options: ['<a href="/cart" aria-label="Cart, 3 items"><svg aria-hidden="true">…</svg></a>', '<a href="/cart"><svg>…</svg></a>', '<a aria-label="Cart"><svg>…</svg></a>', '<span onclick="cart()"><svg>…</svg></span>'],
    answer: 0,
    explanation: "A real link (with href), named with aria-label, with the decorative icon hidden.",
  },
  {
    kind: "pageQuery",
    prompt: "How many landmarks named \"navigation\" does this page have?",
    files: { "index.html": '<header><nav aria-label="Main">…</nav></header>\n<main>\n  <nav aria-label="Breadcrumb">…</nav>\n</main>\n<footer><nav aria-label="Footer">…</nav></footer>' },
    expression: 'document.querySelectorAll("nav").length',
    options: ["3", "1", "2", "0"],
    explanation: "Several navs are fine; aria-label tells them apart (\"Main navigation\", \"Breadcrumb navigation\"…).",
  },
  {
    kind: "pageMistake",
    prompt: "This form should send the student's name. One line is wrong. Which one?",
    files: { "index.html": '<form>\n  <label for="student">Student</label>\n  <input id="student" value="Rina">\n  <button>Send</button>\n</form>' },
    file: "index.html",
    wrongLine: 3,
    fixed: '  <input id="student" name="student" value="Rina">',
    check: 'return new FormData($("form")).get("student") === "Rina";',
    explanation: "id connects the label; name is what makes the value get sent.",
  },
  {
    kind: "multi",
    prompt: "Which statements about alt are true?",
    options: ["alt=\"\" tells screen readers to skip a decorative image", "alt is shown when the image fails to load", "Every img should have an alt attribute, even if empty", "alt text should start with \"Image of\""],
    answer: [0, 1, 2],
    explanation: "Screen readers already say it's an image, so \"Image of…\" is redundant.",
  },
  {
    kind: "pageQuery",
    prompt: "The page has one h1. What does the script count?",
    files: { "index.html": "<h1>Blog</h1>\n<article><h1>Post title</h1></article>" },
    expression: 'document.querySelectorAll("h1").length',
    options: ["2", "1", "0", "3"],
    explanation: "It actually has two h1s. Browsers never adjusted h1 levels by nesting, so a post title inside an article should be an h2.",
  },
  {
    kind: "choice",
    prompt: "Why prefer `<button>` over `<div role=\"button\" tabindex=\"0\">`?",
    options: ["The button handles Enter/Space, focus and disabled for you; the div needs code for each", "The div can't be styled", "role isn't supported by screen readers", "tabindex makes pages slower"],
    answer: 0,
    explanation: "That's the first rule of ARIA in practice.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<details>\n  <summary>Refund policy</summary>\n  <p>Full refund within 7 days.</p>\n</details>',
      "script.js": js(`
const d = document.querySelector("details");
console.log(d.open);
d.open = true;
console.log(d.open, d.querySelector("p").textContent);
`),
    },
    options: ["false\ntrue Full refund within 7 days.", "true\ntrue Full refund within 7 days.", "false\nfalse Full refund within 7 days.", "false\ntrue undefined"],
    explanation: "details starts closed; open = true opens it. It's an accordion with keyboard support and no JavaScript needed.",
  },
  {
    kind: "pageQuery",
    prompt: "Where does focus go when the user presses Tab from the first link? (The script simulates it by finding the next focusable element in Tab order.)",
    files: { "index.html": '<a href="#1" id="one">One</a>\n<a href="#2" id="two" tabindex="-1">Two</a>\n<button id="three">Three</button>' },
    expression: '[...document.querySelectorAll("a[href], button")].filter((el) => el.tabIndex >= 0)[1].id',
    options: ["three", "two", "one", "body"],
    explanation: "tabindex=\"-1\" takes an element out of the Tab order (it can still be focused by script).",
  },
];

export const FULLSTACK_CH2: JsChapter = {
  chapterTitle: "Chapter 2: HTML",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
