/**
 * Backend Development with Node.js, Express and Prisma — Chapter 5: Auth and
 * Security (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b5.
 *
 * Runnable programs use Web Crypto (globalThis.crypto.subtle: the same API in
 * Node and in the browser worker, where each subtle call is counted like a
 * timer so the run waits for it) and the mini Express's res.cookie /
 * clearCookie. Salts and session ids are fixed in programs so outputs are
 * deterministic; the lessons say real code uses random ones. Never print a
 * cookie set with maxAge (its Expires depends on the clock).
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const PW_TOP = js(`
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const ITERATIONS = 1000; // only for this exercise: real apps use 600,000 or more, or argon2id
`);
const PW_MAIN = js(`
async function main() {
  const stored = await hashPassword("correct horse", "c2FsdA");
  console.log(stored.split("$").slice(0, 3).join("$"), stored.length);
  console.log(await verifyPassword("correct horse", stored), await verifyPassword("Correct horse", stored));
  console.log(sameText("abc", "abc"), sameText("abc", "abd"), sameText("abc", "abcd"));
}
main();
`);
const PW_HASH = js(`
async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITERATIONS },
    key,
    256
  );
  return ["pbkdf2", ITERATIONS, salt, hex(bits)].join("$");
}
`);
const PW_SAME_STUB = js(`
function sameText(a, b) {
  return null; // step 3
}
`);

const L1: LessonSource = {
  title: "1. Storing Passwords",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Databases leak: a backup left public, a stolen laptop, an SQL injection. When a leak includes passwords, the damage goes far beyond your app, because people reuse them. So you never store a password itself, only something that can **check** a password but can't be turned back into it, and is slow enough that guessing billions of passwords is impractical.",
      "",
      "**You will learn:**",
      "- why plain hashes like SHA-256 aren't enough, and what salts and slow hashes add",
      "- bcrypt, scrypt, argon2id and PBKDF2, and which to choose",
      "- hashing and verifying a password with Web Crypto",
      "- comparing secrets in constant time, and the rest of a sign-up form's rules"
    ),
    md(
      "## From plain text to a slow, salted hash",
      "",
      "| Stored as | Problem |",
      "| --- | --- |",
      "| `correct horse` | anyone who reads the table has every password |",
      "| `sha256(password)` | fast: a GPU tries ~10 billion guesses a second; equal passwords have equal hashes; precomputed tables crack common ones instantly |",
      "| `sha256(salt + password)`, random salt per user | no precomputed tables, equal passwords look different, but still fast to guess |",
      "| **slow hash** with a salt (argon2id, bcrypt, scrypt, PBKDF2) | each guess costs real time and memory: offline guessing becomes impractical for decent passwords |",
      "",
      "A **salt** is random bytes stored next to the hash, different for every user. A **slow hash** repeats work (PBKDF2: hundreds of thousands of rounds) or needs lots of memory (argon2id, scrypt) on purpose.",
      "",
      "**Which one?** Prefer **argon2id** (`npm i argon2`) or **bcrypt** (`bcrypt` / `bcryptjs`), both with their library defaults. PBKDF2 is built into every platform (Web Crypto, Node's `crypto`), so it's what we use below, with OWASP's 600,000 rounds for SHA-256 in real code. Store the algorithm and its settings in the stored string (`argon2id$v=19$m=…`, `$2b$12$…`), so you can raise the cost later and rehash on the next sign-in."
    ),
    { kind: "example", code: js(`
async function sha256(text) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16) + "…";
}
async function main() {
  // Same password, same unsalted hash: a leak shows who shares a password.
  console.log("ana:", await sha256("sunshine1"));
  console.log("bo: ", await sha256("sunshine1"));
  // With a different salt per user, they no longer match.
  console.log("ana:", await sha256("x7Qa" + "sunshine1"));
  console.log("bo: ", await sha256("Lm2c" + "sunshine1"));
}
main();
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Hash and verify a password",
      intro: "`hashPassword` and `verifyPassword` store the password as it is. You'll replace them with PBKDF2 and a constant-time comparison. (The salt is fixed so the output can be checked: real code makes 16 random bytes with `crypto.getRandomValues`.) " + GUIDED_TAIL,
      starterCode: [PW_TOP, js(`
async function hashPassword(password, salt) {
  return "plain$" + password;
}

async function verifyPassword(password, stored) {
  return stored === "plain$" + password;
}
`), PW_SAME_STUB, PW_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Hash it",
          instructions: "Rewrite `hashPassword` with PBKDF2: import the password with `crypto.subtle.importKey(\"raw\", enc.encode(password), \"PBKDF2\", false, [\"deriveBits\"])`, then `deriveBits({ name: \"PBKDF2\", hash: \"SHA-256\", salt: enc.encode(salt), iterations: ITERATIONS }, key, 256)`. Return `pbkdf2$1000$<salt>$<hex of the bits>`. The first line becomes **pbkdf2$1000$c2FsdA 83**. (The old `verifyPassword` now says false to both: that's next.)",
          codeChecks: [{ pattern: "deriveBits\\(", message: "Use crypto.subtle.deriveBits." }],
          hints: ["Both calls return promises: await them.", "return [\"pbkdf2\", ITERATIONS, salt, hex(bits)].join(\"$\");"],
          solution: [PW_TOP, PW_HASH, js(`
async function verifyPassword(password, stored) {
  return stored === "plain$" + password;
}
`), PW_SAME_STUB, PW_MAIN].join("\n\n"),
        },
        {
          title: "Verify it",
          instructions: "Rewrite `verifyPassword`: split `stored` on `$`, hash the attempt again with the stored salt, and compare the two strings. The second line becomes **true false**: one capital letter makes a different hash.",
          codeChecks: [{ pattern: "split\\(\"\\$\"\\)", message: "Split the stored value on $." }],
          hints: ["const [, , salt] = stored.split(\"$\");", "return (await hashPassword(password, salt)) === stored;"],
          solution: [PW_TOP, PW_HASH, js(`
async function verifyPassword(password, stored) {
  const [, , salt] = stored.split("$");
  return (await hashPassword(password, salt)) === stored;
}
`), PW_SAME_STUB, PW_MAIN].join("\n\n"),
        },
        {
          title: "Compare in constant time",
          instructions: "`===` stops at the first different character, so how long it takes leaks how much matched. Write `sameText(a, b)`: false when the lengths differ, otherwise OR together `a.charCodeAt(i) ^ b.charCodeAt(i)` for every i and return whether the result is 0. Use it in `verifyPassword`. The last line becomes **true false false**.",
          codeChecks: [{ pattern: "\\^", message: "Combine the characters with ^ (XOR)." }],
          hints: ["let diff = 0; for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);", "return diff === 0;"],
          solution: [PW_TOP, PW_HASH, js(`
function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyPassword(password, stored) {
  const [, , salt] = stored.split("$");
  return sameText(await hashPassword(password, salt), stored);
}
`), PW_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "In Node you'd use `crypto.timingSafeEqual(a, b)` from `node:crypto`; libraries like bcrypt and argon2 compare safely for you (`await argon2.verify(stored, password)`).",
      "",
      "## The rest of password handling",
      "",
      "- **Rules:** at least 8 characters (NIST: prefer 12+ and allow long passphrases); no forced symbols or monthly changes; reject passwords known from breaches (the free Pwned Passwords API checks without sending the password).",
      "- **Sign-in errors:** say \"Wrong email or password\", never which one was wrong, so attackers can't tell which emails have accounts.",
      "- **Limit attempts** per account and per IP (lesson 5).",
      "- **Resets:** a random single-use token, stored hashed, that expires in under an hour; after a reset, end the user's other sessions.",
      "- **Never log** passwords or tokens, not even in error messages."
    ),
    md(
      "## Summary",
      "",
      "- Store a salted, slow hash (argon2id or bcrypt; PBKDF2 with 600k rounds), never the password or a fast hash.",
      "- Keep the algorithm and its settings in the stored string, so the cost can be raised later.",
      "- Compare secrets in constant time.",
      "- Generic sign-in errors, attempt limits, expiring single-use reset tokens, nothing secret in logs."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "What should the users table store for each password?",
      options: ["The password", "The password, encrypted with the app's key", "A salted, slow hash of the password", "The SHA-256 of the password"],
      answer: 2,
      explanation: "A slow salted hash can check a password but not be reversed, and is expensive to guess against.",
      hints: ["It must not be reversible.", "And it must be slow to guess."],
    },
    {
      kind: "choice",
      prompt: "What is a salt?",
      options: [
        "A secret key shared by all users",
        "Random bytes stored with each user's hash, so equal passwords get different hashes",
        "A second password",
        "The number of rounds",
      ],
      answer: 1,
      explanation: "Per-user randomness defeats precomputed tables and hides shared passwords.",
      hints: ["Is it secret?", "It's stored next to the hash."],
    },
    {
      kind: "output",
      code: js(`
async function main() {
  const h = async (t) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))[0];
  console.log((await h("pass1")) === (await h("pass1")), (await h("pass1")) === (await h("pass2")));
}
main();
`),
      options: ["true false", "false false", "true true", "false true"],
      explanation: "A hash is deterministic: the same input always gives the same output.",
      hints: ["Same input twice.", "Different inputs."],
    },
    {
      kind: "choice",
      prompt: "A sign-in fails. Which message should the API send?",
      options: ["\"No account with that email\"", "\"Wrong password\"", "\"Wrong email or password\"", "The stack trace"],
      answer: 2,
      explanation: "Don't reveal which emails have accounts.",
      hints: ["What could an attacker learn from the first two?", "Keep it generic."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Why isn't SHA-256(salt + password) good enough?",
      options: [
        "SHA-256 is broken",
        "It's fast: attackers with a leaked table can still try billions of guesses per second",
        "Salts make it reversible",
        "It produces long strings",
      ],
      answer: 1,
      explanation: "Password hashes must be deliberately slow (or memory-hard).",
    },
    {
      kind: "multi",
      prompt: "Which are suitable for hashing passwords?",
      options: ["argon2id", "bcrypt", "MD5", "PBKDF2 with a high iteration count"],
      answer: [0, 1, 3],
      explanation: "MD5 is fast and broken; the others are designed for passwords.",
    },
    {
      kind: "output",
      code: js(`
const stored = "pbkdf2$600000$c2FsdA$9f2c";
const [algorithm, rounds, salt] = stored.split("$");
console.log(algorithm, Number(rounds) < 600000 ? "rehash" : "ok", salt);
`),
      options: ["pbkdf2 ok c2FsdA", "pbkdf2 rehash c2FsdA", "pbkdf2 ok 9f2c", "600000 ok c2FsdA"],
      explanation: "Keeping the settings in the stored string lets you spot old, cheaper hashes and upgrade them at the next sign-in.",
    },
    {
      kind: "choice",
      prompt: "Why compare password hashes (and tokens) in constant time?",
      options: [
        "It's faster",
        "A comparison that stops at the first difference takes longer the more matches, leaking information through timing",
        "=== doesn't work on strings",
        "To support Unicode",
      ],
      answer: 1,
      explanation: "Use crypto.timingSafeEqual or a library's verify function.",
    },
    {
      kind: "mistake",
      code: js(`
const users = [{ email: "ana@example.test", hash: "h1" }];
function login(email, password, check) {
  const user = users.find((u) => u.email === email);
  if (!user) return "No account with that email";
  if (!check(password, user.hash)) return "Wrong email or password";
  return "ok";
}
console.log(login("zed@example.test", "x", () => false));
`),
      wrongLine: 4,
      fixed: "  if (!user) return \"Wrong email or password\";",
      explanation: "A different message for unknown emails tells attackers which addresses have accounts. Use the same message for both.",
    },
    {
      kind: "write",
      prompt: "Write `passwordProblems(pw)` returning a list of problems: `\"too short\"` under 12 characters, `\"too long\"` over 128, and `\"too common\"` when it's in `COMMON` (case-insensitive). An empty list means it's fine.",
      starter: js(`
const COMMON = ["password", "123456789012", "qwertyuiopas", "iloveyou1234"];
function passwordProblems(pw) {
  // your code
}
`) + "\n",
      solution: js(`
const COMMON = ["password", "123456789012", "qwertyuiopas", "iloveyou1234"];
function passwordProblems(pw) {
  const problems = [];
  if (pw.length < 12) problems.push("too short");
  if (pw.length > 128) problems.push("too long");
  if (COMMON.includes(pw.toLowerCase())) problems.push("too common");
  return problems;
}
`),
      tests: [
        { call: 'console.log(passwordProblems("password"));' },
        { call: 'console.log(passwordProblems("correct horse battery"));' },
        { call: 'console.log(passwordProblems("QwertyuiopAS"), passwordProblems("x".repeat(200)));', hidden: true },
      ],
      explanation: "Length and known-bad lists matter far more than forced symbols.",
    },
    {
      kind: "choice",
      prompt: "How should a password-reset token be handled?",
      options: [
        "Email the user their old password",
        "A random single-use token that expires soon, stored hashed; using it ends other sessions",
        "A token that never expires so emails stay valid",
        "The user's id in the link",
      ],
      answer: 1,
      explanation: "A reset link is as powerful as the password: treat it like one.",
    },
    {
      kind: "output",
      code: js(`
function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff;
}
console.log(sameText("abc", "abc"), sameText("abc", "abd") > 0, sameText("ab", "abc"));
`),
      options: ["0 true false", "true true false", "0 false false", "0 true 0"],
      explanation: "This version returns the combined difference: 0 means equal. Different lengths return false before the loop.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const JWT_TOP = js(`
const enc = new TextEncoder();
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const encodeJson = (obj) => b64url(enc.encode(JSON.stringify(obj)));
const decodeJson = (part) => JSON.parse(atob(part.replaceAll("-", "+").replaceAll("_", "/")));

const SECRET = "dev-only-secret"; // real: a long random value from the environment

async function hmac(text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text))));
}
`);
const JWT_MAIN = js(`
async function main() {
  const token = await sign({ sub: "ana", role: "student", exp: 1000 });
  const [header, payload, signature] = token.split(".");
  console.log(header, decodeJson(payload));
  const forged = header + "." + encodeJson({ sub: "ana", role: "tutor", exp: 1000 }) + "." + signature;
  console.log(await verify(token, 500), await verify(forged, 500));
  console.log(await verify(token, 2000));
}
main();
`);
const JWT_SIGN = js(`
async function sign(payload) {
  const body = encodeJson({ alg: "HS256", typ: "JWT" }) + "." + encodeJson(payload);
  return body + "." + (await hmac(body));
}
`);
const JWT_VERIFY_SIG = js(`
async function verify(token, now) {
  const [header, payload, signature] = token.split(".");
  if ((await hmac(header + "." + payload)) !== signature) return null;
  return decodeJson(payload);
}
`);

const L2: LessonSource = {
  title: "2. Sessions and Tokens",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "HTTP doesn't remember anything between requests. After someone signs in, every later request must carry proof of who they are. There are two main kinds of proof: a **session id** that points at data on the server, and a **signed token** (usually a JWT) that carries the data itself. Choosing between them, and storing them safely in the browser, is one of the most argued-about decisions in web development.",
      "",
      "**You will learn:**",
      "- server sessions and cookies",
      "- what a JWT is, how its signature works, and what it can't do",
      "- which to use when, and where tokens should live in the browser",
      "- signing and verifying a JWT yourself, to see that nothing in it is secret"
    ),
    md(
      "## Sessions",
      "",
      "On sign-in, the server makes a long random id (`crypto.randomUUID()` or 32 random bytes), stores `id → userId, expiresAt` (in Postgres or Redis), and sends the id in a cookie. On each request it looks the id up. Signing out, or \"sign out everywhere\", deletes rows: the session is gone at once.",
      "",
      "## JWTs",
      "",
      "A **JSON Web Token** is three base64url parts joined by dots: `header.payload.signature`. The payload holds **claims** (`sub` the user id, `exp` the expiry time, perhaps `role`); the signature is an HMAC (or RSA/EC signature) of the first two parts. Anyone can **read** a JWT, since it's only encoded, not encrypted; only someone with the key can **make** a valid signature, so the server can trust the claims without a database lookup.",
      "",
      "| | Server session | JWT |",
      "| --- | --- | --- |",
      "| Each request | one lookup (fast with an index or Redis) | check the signature, no lookup |",
      "| Sign out / ban a user | delete the session: immediate | the token stays valid until `exp` (unless you keep a deny-list, which is a lookup again) |",
      "| Size | a short id | hundreds of bytes on every request |",
      "| Good for | web apps you serve yourself | service-to-service calls, short-lived access tokens, mobile apps with refresh tokens |",
      "",
      "**For a web app with its own front end, sessions in cookies are simpler and safer.** If you do use JWTs, keep access tokens short-lived (5–15 minutes) and refresh them with a session-like refresh token you can revoke."
    ),
    md(
      "## Where the browser keeps it",
      "",
      "Put the session id (or token) in a cookie with these attributes:",
      "",
      "- **`HttpOnly`**: JavaScript on the page can't read it, so an XSS bug can't steal it.",
      "- **`Secure`**: only sent over HTTPS.",
      "- **`SameSite=Lax`** (or `Strict`): not sent on most requests started by other sites, which blocks most CSRF.",
      "- **`Path=/`** and a sensible **`Max-Age`**.",
      "",
      "`localStorage` is readable by any script on the page, so one XSS bug hands over every user's token: don't keep long-lived credentials there."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Sign and verify a JWT",
      intro: "You'll make HS256 tokens with Web Crypto's HMAC. `main` makes a token, forges one that says `role: \"tutor\"` with the old signature, and checks an expired one. Right now `verify` trusts whatever the payload says. " + GUIDED_TAIL,
      starterCode: [JWT_TOP, js(`
async function sign(payload) {
  return "x.e30.x";
}

async function verify(token, now) {
  return decodeJson(token.split(".")[1]);
}
`), JWT_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "sign",
          instructions: "Write `sign(payload)`: `encodeJson({ alg: \"HS256\", typ: \"JWT\" })`, a dot, `encodeJson(payload)`, then a dot and `await hmac(…)` of those first two parts. The first line becomes the standard header **eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9** and the claims. Look at line 2: the forged token is still accepted, with `role: 'tutor'`.",
          codeChecks: [{ pattern: "hmac\\(", message: "Sign with hmac(…)." }],
          hints: ["const body = encodeJson({ alg: \"HS256\", typ: \"JWT\" }) + \".\" + encodeJson(payload);", "return body + \".\" + (await hmac(body));"],
          solution: [JWT_TOP, JWT_SIGN, js(`
async function verify(token, now) {
  return decodeJson(token.split(".")[1]);
}
`), JWT_MAIN].join("\n\n"),
        },
        {
          title: "Check the signature",
          instructions: "In `verify`, recompute `hmac(header + \".\" + payload)` and return **null** if it isn't the token's signature. The forged token now gives `null`. (Real code compares in constant time, as in lesson 1.)",
          codeChecks: [{ pattern: "return null", message: "Return null for a bad signature." }],
          hints: ["const [header, payload, signature] = token.split(\".\");", "if ((await hmac(header + \".\" + payload)) !== signature) return null;"],
          solution: [JWT_TOP, JWT_SIGN, JWT_VERIFY_SIG, JWT_MAIN].join("\n\n"),
        },
        {
          title: "Check the expiry",
          instructions: "After the signature, return null when `claims.exp <= now`. The last line becomes **null**: the token expired at 1000.",
          codeChecks: [{ pattern: "exp", message: "Compare claims.exp with now." }],
          hints: ["const claims = decodeJson(payload);", "if (claims.exp <= now) return null; return claims;"],
          solution: [JWT_TOP, JWT_SIGN, js(`
async function verify(token, now) {
  const [header, payload, signature] = token.split(".");
  if ((await hmac(header + "." + payload)) !== signature) return null;
  const claims = decodeJson(payload);
  if (claims.exp <= now) return null;
  return claims;
}
`), JWT_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "In real code use a library (`jose` works in Node, browsers and edge runtimes): it checks the signature in constant time, the expiry, the `alg` (never accept `\"none\"`, and fix the algorithm you expect), and claims like `iss` and `aud`.",
      "",
      "## Summary",
      "",
      "- A session id points at server-side data; a JWT carries signed claims that anyone can read.",
      "- Sessions can be revoked instantly; JWTs live until they expire: keep them short.",
      "- For your own web app: a session id in an `HttpOnly; Secure; SameSite=Lax` cookie.",
      "- Never put secrets in a JWT's payload; always verify the signature, algorithm and expiry."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: js(`
const payload = "eyJzdWIiOiJhbmEiLCJyb2xlIjoic3R1ZGVudCJ9";
console.log(JSON.parse(atob(payload)));
`),
      options: ["{ sub: 'ana', role: 'student' }", ERROR, "eyJzdWIiOiJhbmEiLCJyb2xlIjoic3R1ZGVudCJ9", "{}"],
      explanation: "A JWT payload is only base64url-encoded: anyone can read it.",
      hints: ["atob decodes base64.", "There's no encryption."],
    },
    {
      kind: "choice",
      prompt: "Which cookie attribute stops JavaScript on the page from reading the cookie?",
      options: ["Secure", "HttpOnly", "SameSite", "Path"],
      answer: 1,
      explanation: "HttpOnly cookies are sent with requests but invisible to document.cookie.",
      hints: ["Only HTTP can see it.", "HttpOnly."],
    },
    {
      kind: "choice",
      prompt: "An admin bans a user. With server sessions, when does the user lose access?",
      options: ["When their token expires", "Immediately, once their sessions are deleted", "After a server restart", "Never"],
      answer: 1,
      explanation: "The next request finds no session.",
      hints: ["The server holds the session.", "Delete it."],
    },
    {
      kind: "choice",
      prompt: "What makes a JWT trustworthy to the server?",
      options: ["It's encrypted", "Its signature, which only the key holder can make", "It's long", "It's in a cookie"],
      answer: 1,
      explanation: "Change one character of the payload and the signature no longer matches.",
      hints: ["Not encryption.", "The third part."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Why shouldn't a long-lived token be kept in localStorage?",
      options: [
        "localStorage is too small",
        "Any script on the page can read it, so one XSS bug leaks it",
        "It's cleared on every reload",
        "Servers can't read localStorage",
      ],
      answer: 1,
      explanation: "An HttpOnly cookie can't be read by scripts.",
    },
    {
      kind: "multi",
      prompt: "Which belong on a session cookie in production?",
      options: ["HttpOnly", "Secure", "SameSite=Lax", "The user's password"],
      answer: [0, 1, 2],
      explanation: "Never put credentials or personal data in cookies.",
    },
    {
      kind: "output",
      code: js(`
const claims = { sub: "ana", exp: 1700 };
const valid = (now) => claims.exp > now;
console.log([1000, 1700, 1800].map(valid));
`),
      options: ["[ true, false, false ]", "[ true, true, false ]", "[ false, false, true ]", "[ true, true, true ]"],
      explanation: "A token is valid only before its exp: at 1700 it has expired.",
    },
    {
      kind: "choice",
      prompt: "A JWT's payload says `\"role\": \"student\"`. Can the user change it to tutor?",
      options: [
        "Yes, and the server will accept it",
        "They can edit the text, but the signature won't match, so a server that verifies rejects it",
        "No, JWTs can't be decoded",
        "Only if the cookie is HttpOnly",
      ],
      answer: 1,
      explanation: "Editing is easy; forging the signature isn't, as long as the server checks it.",
    },
    {
      kind: "choice",
      prompt: "A library accepts tokens whose header says `\"alg\": \"none\"`. What's the danger?",
      options: [
        "None",
        "Anyone can make an unsigned token with any claims and be accepted",
        "Tokens get longer",
        "They expire too soon",
      ],
      answer: 1,
      explanation: "Always fix the expected algorithm when verifying.",
    },
    {
      kind: "write",
      prompt: "Write `readClaims(token)` that decodes a JWT's payload (the middle part, base64url: replace `-` with `+` and `_` with `/` before `atob`) and returns the parsed object. Remember: reading is not verifying.",
      starter: js(`
function readClaims(token) {
  // your code
}
const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJyaW5hIiwicm9sZSI6InR1dG9yIn0.c2ln";
`) + "\n",
      solution: js(`
function readClaims(token) {
  const part = token.split(".")[1];
  return JSON.parse(atob(part.replaceAll("-", "+").replaceAll("_", "/")));
}
const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJyaW5hIiwicm9sZSI6InR1dG9yIn0.c2ln";
`),
      tests: [
        { call: "console.log(readClaims(TOKEN));" },
        { call: 'console.log(readClaims("a.eyJ0IjoiPDw_Pz8-PiJ9.b"));' },
        { call: 'console.log(readClaims("a.eyJuIjoxfQ.b").n + 1);', hidden: true },
      ],
      explanation: "Any front end can read claims, so never put secrets in them.",
    },
    {
      kind: "choice",
      prompt: "A web app with its own Express API and React front end on the same site. What's the simplest sound choice?",
      options: [
        "A JWT in localStorage",
        "A server session id in an HttpOnly, Secure, SameSite=Lax cookie",
        "The user id in a cookie, unsigned",
        "Basic auth on every request",
      ],
      answer: 1,
      explanation: "Revocable, invisible to scripts, sent automatically.",
    },
    {
      kind: "output",
      code: js(`
async function main() {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode("k"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = async (t) => new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(t))).join(",");
  console.log((await sig("role=student")) === (await sig("role=student")), (await sig("role=student")) === (await sig("role=tutor")));
}
main();
`),
      options: ["true false", "false false", "true true", "false true"],
      explanation: "The same text and key always give the same signature; any change to the text changes it.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const SES_TOP = js(`
const express = require("express");
const request = require("supertest");

// Plain passwords only to keep the exercise short: real code stores hashes (lesson 1).
const USERS = { "ana@example.test": { id: "ana", password: "pw-ana" } };
const sessions = new Map(); // session id → user id (real: a Session table or Redis)
let nextSid = 1; // real: crypto.randomUUID()

const app = express();
app.use(express.json());

function readCookies(req) {
  const header = req.get("Cookie") ?? "";
  return Object.fromEntries(header.split("; ").filter(Boolean).map((pair) => pair.split("=")));
}
`);
const SES_LOGIN = js(`
app.post("/login", (req, res) => {
  const user = USERS[req.body?.email];
  if (!user || user.password !== req.body.password) return res.status(401).json({ error: "Wrong email or password" });
  const sid = "s" + nextSid++;
  sessions.set(sid, user.id);
  res.cookie("sid", sid, { httpOnly: true, sameSite: "lax" });
  res.json({ ok: true });
});
`);
const SES_ME = js(`
function requireUser(req, res, next) {
  const userId = sessions.get(readCookies(req).sid);
  if (!userId) return res.status(401).json({ error: "Sign in first" });
  req.userId = userId;
  next();
}

app.get("/me", requireUser, (req, res) => res.json({ id: req.userId }));
`);
const SES_MAIN = js(`
const show = (label, r) => console.log(label, r.status, JSON.stringify(r.body), r.headers["set-cookie"] ?? "-");
async function main() {
  show("bad login", await request(app).post("/login").send({ email: "ana@example.test", password: "nope" }));
  show("login", await request(app).post("/login").send({ email: "ana@example.test", password: "pw-ana" }));
  show("me", await request(app).get("/me").set("Cookie", "sid=s1"));
  show("me, no cookie", await request(app).get("/me"));
  show("logout", await request(app).post("/logout").set("Cookie", "sid=s1"));
  show("me after", await request(app).get("/me").set("Cookie", "sid=s1"));
}
main();
`);

const L3: LessonSource = {
  title: "3. Sign-in with Sessions in Express",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Time to put lessons 1 and 2 together: a sign-in route that checks the password and starts a session, middleware that works out who's calling, and sign-out. This is the core of every \"log in\" feature, whether you write it yourself or use a library.",
      "",
      "**You will learn:**",
      "- setting and clearing cookies in Express",
      "- a session store, and what a Session table looks like",
      "- `requireUser` built on the session",
      "- session fixation, expiry, and CSRF"
    ),
    md(
      "## Cookies in Express",
      "",
      "```ts",
      "res.cookie(\"sid\", sessionId, { httpOnly: true, secure: true, sameSite: \"lax\", maxAge: 30 * 24 * 3600 * 1000 });",
      "res.clearCookie(\"sid\");   // sends the same cookie, already expired",
      "```",
      "",
      "`res.cookie` adds a `Set-Cookie` header; the browser sends the cookie back in a `Cookie` header on later requests. Reading it takes the `cookie-parser` middleware (`req.cookies.sid`), or a few lines of your own, as below. `secure: true` needs HTTPS, so set it from your config (`secure: config.NODE_ENV === \"production\"`)."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/set", (req, res) => {
  res.cookie("theme", "dark");
  res.cookie("sid", "abc123", { httpOnly: true, secure: true, sameSite: "lax" });
  res.json({ ok: true });
});
app.get("/clear", (req, res) => res.clearCookie("sid").json({ ok: true }));
app.get("/read", (req, res) => res.json({ cookieHeader: req.get("Cookie") ?? null }));
async function main() {
  console.log((await request(app).get("/set")).headers["set-cookie"]);
  console.log((await request(app).get("/clear")).headers["set-cookie"]);
  console.log((await request(app).get("/read").set("Cookie", "theme=dark; sid=abc123")).body);
}
main();
`) },
    md(
      "## Storing sessions",
      "",
      "```prisma",
      "model Session {",
      "  id        String   @id                 // the random id in the cookie (or store its SHA-256)",
      "  userId    String",
      "  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)",
      "  expiresAt DateTime",
      "  createdAt DateTime @default(now())",
      "  userAgent String?                      // to list \"your devices\"",
      "  @@index([userId])",
      "}",
      "```",
      "",
      "`requireUser` looks the id up, checks `expiresAt`, and sets `req.user`. Sign-out deletes the row; \"sign out everywhere\" deletes all of the user's rows; changing the password should too. Redis is a common store when every request reads the session."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Sign in, who am I, sign out",
      intro: "`main` tries a wrong password, signs in, asks `/me` with and without the cookie, signs out, then asks again with the old cookie. " + GUIDED_TAIL,
      starterCode: [SES_TOP, js(`
// Steps 1–3: routes here
`), SES_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "POST /login",
          instructions: "Look the user up by `req.body.email`; when there's none or the password is wrong, answer **401** `{ error: \"Wrong email or password\" }`. Otherwise make a session id `\"s\" + nextSid++`, store it in `sessions`, set the cookie `sid` with `{ httpOnly: true, sameSite: \"lax\" }`, and answer `{ ok: true }`. The login line ends in `[ 'sid=s1; Path=/; HttpOnly; SameSite=Lax' ]`.",
          codeChecks: [{ pattern: "res\\.cookie\\(", message: "Set the cookie with res.cookie." }],
          hints: ["const user = USERS[req.body?.email];", "sessions.set(sid, user.id); res.cookie(\"sid\", sid, { httpOnly: true, sameSite: \"lax\" });"],
          solution: [SES_TOP, SES_LOGIN, SES_MAIN].join("\n\n"),
        },
        {
          title: "requireUser and GET /me",
          instructions: "Write `requireUser`: read the `sid` cookie with `readCookies`, look it up in `sessions`, answer **401** `{ error: \"Sign in first\" }` when there's no session, otherwise set `req.userId` and call next. Add `GET /me` answering `{ id: req.userId }`. Lines 3 and 4 become **200 {\"id\":\"ana\"}** and **401**.",
          codeChecks: [{ pattern: "function\\s+requireUser", message: "Write function requireUser." }],
          hints: ["const userId = sessions.get(readCookies(req).sid);", "app.get(\"/me\", requireUser, (req, res) => res.json({ id: req.userId }));"],
          solution: [SES_TOP, SES_LOGIN, SES_ME, SES_MAIN].join("\n\n"),
        },
        {
          title: "POST /logout",
          instructions: "Add `POST /logout`: delete the session named by the cookie, clear the cookie with `res.clearCookie(\"sid\")`, and answer **204**. The old cookie no longer works: the last line becomes **401**.",
          codeChecks: [{ pattern: "clearCookie\\(", message: "Clear the cookie with res.clearCookie." }],
          hints: ["sessions.delete(readCookies(req).sid);", "res.clearCookie(\"sid\").sendStatus(204);"],
          solution: [SES_TOP, SES_LOGIN, SES_ME, js(`
app.post("/logout", (req, res) => {
  sessions.delete(readCookies(req).sid);
  res.clearCookie("sid").sendStatus(204);
});
`), SES_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Three more things to get right",
      "",
      "- **New id at sign-in.** Always create a fresh session id when someone signs in (never reuse one that existed before), or an attacker who planted an id in the victim's browser shares their session afterwards (*session fixation*).",
      "- **Expiry.** Sessions end: an absolute limit (30 days), and often an idle limit too. Check `expiresAt` in `requireUser`, and clean up old rows with a scheduled job.",
      "- **CSRF.** Cookies are sent automatically, so another site could make the browser send a request to your API. `SameSite=Lax` stops it for `POST`, `PATCH` and `DELETE` from other sites; for extra safety, refuse state-changing requests whose `Origin` header isn't yours, and never change data on `GET`.",
      "",
      "Libraries handle all of this (Auth.js, Better Auth, `express-session` with a Postgres store); now you know what they're doing and what to check in their settings."
    ),
    md(
      "## Summary",
      "",
      "- `res.cookie(name, value, options)` and `res.clearCookie(name)`; the browser sends the cookie back in `Cookie`.",
      "- A session row: random id, user, expiry. `requireUser` looks it up and sets `req.user`.",
      "- Sign-out deletes the session; password changes end all of them.",
      "- A new id at every sign-in, expiry checks, SameSite plus an Origin check against CSRF."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/", (req, res) => res.cookie("lang", "id").json({}));
request(app).get("/").then((r) => console.log(r.headers["set-cookie"]));
`),
      options: ["[ 'lang=id; Path=/' ]", "lang=id", "[ 'lang=id' ]", "undefined"],
      explanation: "res.cookie adds Path=/ by default; Set-Cookie arrives as an array.",
      hints: ["What does Express add by default?", "Path."],
    },
    {
      kind: "output",
      code: js(`
const header = "theme=dark; sid=s9; lang=id";
const cookies = Object.fromEntries(header.split("; ").map((p) => p.split("=")));
console.log(cookies.sid, Object.keys(cookies).length);
`),
      options: ["s9 3", "s9 1", "undefined 3", "sid=s9 3"],
      explanation: "The Cookie header is name=value pairs separated by \"; \".",
      hints: ["Split on \"; \".", "Then on =."],
    },
    {
      kind: "choice",
      prompt: "What does res.clearCookie(\"sid\") actually send?",
      options: ["Nothing", "A Set-Cookie for sid with an empty value and an expiry date in the past", "A DELETE request", "A 401"],
      answer: 1,
      explanation: "An already-expired cookie makes the browser drop it.",
      hints: ["Servers can't reach into the browser.", "Expired."],
    },
    {
      kind: "choice",
      prompt: "Sign-out should…",
      options: ["only clear the cookie", "delete the session on the server and clear the cookie", "change the user's password", "do nothing: sessions expire anyway"],
      answer: 1,
      explanation: "A copied cookie must stop working too.",
      hints: ["What if someone copied the cookie?", "Delete it on the server."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/", (req, res) => res.cookie("sid", "x1", { httpOnly: true, secure: true, sameSite: "strict" }).end());
request(app).get("/").then((r) => console.log(r.headers["set-cookie"][0]));
`),
      options: [
        "sid=x1; Path=/; HttpOnly; Secure; SameSite=Strict",
        "sid=x1; HttpOnly; Secure; SameSite=Strict",
        "sid=x1; Path=/; SameSite=Strict; Secure; HttpOnly",
        "sid=x1",
      ],
      explanation: "Express writes Path, then HttpOnly, Secure and SameSite.",
    },
    {
      kind: "choice",
      prompt: "What is session fixation, and the fix?",
      options: [
        "Sessions that never expire; add maxAge",
        "An attacker gets the victim to use a session id the attacker knows, then waits for them to sign in; always issue a new id at sign-in",
        "A cookie on the wrong path; set Path=/",
        "Two tabs sharing a session; nothing to fix",
      ],
      answer: 1,
      explanation: "A fresh id after sign-in makes the planted one worthless.",
    },
    {
      kind: "multi",
      prompt: "Which reduce CSRF risk for a cookie-based API?",
      options: [
        "SameSite=Lax (or Strict) on the session cookie",
        "Refusing POST/PATCH/DELETE whose Origin isn't your site",
        "Never changing data on GET",
        "Putting the session id in localStorage",
      ],
      answer: [0, 1, 2],
      explanation: "localStorage swaps CSRF risk for XSS risk.",
    },
    {
      kind: "mistake",
      code: js(`
const sessions = new Map([["s1", { userId: "ana", expiresAt: 100 }]]);
function currentUser(sid, now) {
  const s = sessions.get(sid);
  if (!s) return null;
  return s.userId;
}
console.log(currentUser("s1", 500));
`),
      wrongLine: 5,
      fixed: "  return s.expiresAt > now ? s.userId : null;",
      explanation: "It never checks expiresAt, so a session from long ago still works.",
    },
    {
      kind: "write",
      prompt: "Write `parseCookies(header)` returning an object of cookie names to values, decoding each value with `decodeURIComponent`. A missing header gives `{}`.",
      starter: js(`
function parseCookies(header) {
  // your code
}
`) + "\n",
      solution: js(`
function parseCookies(header) {
  if (!header) return {};
  return Object.fromEntries(
    header.split("; ").map((pair) => {
      const i = pair.indexOf("=");
      return [pair.slice(0, i), decodeURIComponent(pair.slice(i + 1))];
    })
  );
}
`),
      tests: [
        { call: 'console.log(parseCookies("sid=s1; theme=dark"));' },
        { call: "console.log(parseCookies(undefined));" },
        { call: 'console.log(parseCookies("name=Ana%20Lee; token=a=b"));', hidden: true },
      ],
      explanation: "Split on the first = only: values may contain = signs.",
    },
    {
      kind: "choice",
      prompt: "A student changes their password. What should happen to their other sessions?",
      options: ["Nothing", "They're ended, so a thief who had a session is signed out", "They get a new password too", "They're extended"],
      answer: 1,
      explanation: "Changing a password is often a reaction to a break-in.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/logout", (req, res) => res.clearCookie("sid").sendStatus(204));
request(app).post("/logout").then((r) => console.log(r.status, r.headers["set-cookie"][0].includes("1970")));
`),
      options: ["204 true", "200 true", "204 false", "404 false"],
      explanation: "The cleared cookie expires on 1 January 1970.",
    },
    {
      kind: "choice",
      prompt: "Why use `secure: config.NODE_ENV === \"production\"` instead of always secure: true?",
      options: [
        "Secure cookies are slower",
        "Browsers won't send Secure cookies over plain http://localhost during development (Chrome treats localhost as secure, other tools may not)",
        "Secure is deprecated",
        "Production doesn't support Secure",
      ],
      answer: 1,
      explanation: "In production it must be on; in development it depends on your setup.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const PERM_TOP = js(`
const BOOKINGS = [
  { id: "b1", studentId: "ana", tutorId: "rina" },
  { id: "b2", studentId: "bo", tutorId: "rina" },
  { id: "b3", studentId: "bo", tutorId: "budi" },
];
const ana = { id: "ana", role: "student" };
const rina = { id: "rina", role: "tutor" };
const root = { id: "root", role: "admin" };
`);
const PERM_MAIN = js(`
const booking = (id) => BOOKINGS.find((b) => b.id === id);
const checks = [
  [ana, "view", "b1"], [ana, "view", "b2"], [rina, "view", "b2"], [rina, "view", "b3"],
  [ana, "cancel", "b1"], [rina, "cancel", "b3"], [root, "cancel", "b3"],
  [rina, "rate", "b1"], [ana, "rate", "b1"],
];
console.log(checks.map(([user, action, id]) => (can(user, action, booking(id)) ? "Y" : "n")).join(" "));
console.log([ana, rina, root].map((u) => u.id + ": " + visibleBookings(u).map((b) => b.id).join(",")).join(" | "));
`);
const CAN_1 = js(`
function can(user, action, booking) {
  if (user.role === "admin") return true;
  return booking.studentId === user.id || booking.tutorId === user.id;
}
`);
const CAN_2 = js(`
function can(user, action, booking) {
  if (action === "rate") return booking.studentId === user.id;
  if (user.role === "admin") return true;
  return booking.studentId === user.id || booking.tutorId === user.id;
}
`);
const VISIBLE_STUB = js(`
function visibleBookings(user) {
  return BOOKINGS; // step 3
}
`);

const L4: LessonSource = {
  title: "4. Signing in with Google, and Permissions",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Two questions follow every request: **who** is this (authentication), and **may** they do this (authorization)? Many apps let people sign in with Google or GitHub instead of a password. And the most common serious security bug on the web isn't clever cryptography failing; it's an endpoint that forgets to check whether this user may see *this* record.",
      "",
      "**You will learn:**",
      "- how \"Sign in with Google\" works: OAuth 2.0 and OpenID Connect",
      "- roles, ownership, and a single `can()` function",
      "- broken access control (IDOR), and filtering queries by what the user may see"
    ),
    md(
      "## Sign in with Google: the authorization code flow",
      "",
      "```text",
      "1. Browser → your API   GET /auth/google",
      "2. Your API → Browser   302 to accounts.google.com/o/oauth2/v2/auth",
      "                          ?client_id=…&redirect_uri=https://tutorbook.test/auth/google/callback",
      "                          &response_type=code&scope=openid%20email%20profile",
      "                          &state=<random, also saved in a cookie>&code_challenge=<PKCE>",
      "3. The user signs in at Google and agrees",
      "4. Google → Browser     302 to your callback ?code=…&state=…",
      "5. Your API checks state matches the cookie, then (server to server) swaps the code,",
      "   the code_verifier and the client secret for tokens at Google's token endpoint",
      "6. Your API verifies the ID token (a JWT: issuer, audience = your client id, expiry),",
      "   reads sub and email, finds or creates the user, and starts a session (lesson 3)",
      "```",
      "",
      "- **OAuth 2.0** is about *access* (\"let this app read my calendar\"); **OpenID Connect** adds the ID token that says *who* signed in. \"Sign in with…\" uses both.",
      "- `state` stops attackers from completing a sign-in in your browser with their account; **PKCE** stops a stolen code from being used.",
      "- Identify the user by the provider's `sub`, not by email; link to an existing account by email only when the provider says it's verified.",
      "- Don't write this flow by hand in production: use Auth.js, Better Auth, `openid-client` or your host's auth. Know the steps so you can configure and debug them."
    ),
    md(
      "## Authorization: roles and ownership",
      "",
      "Roles (student, tutor, admin) decide *kinds* of actions; ownership decides *which* records. Most rules need both: \"a tutor may cancel **their own** bookings\". Put every rule in one place, so each route asks one question:",
      "",
      "```ts",
      "router.delete(\"/:id\", async (req, res) => {",
      "  const booking = await bookingsRepo.find(req.params.id);",
      "  if (!booking || !can(req.user, \"view\", booking)) throw new HttpError(404, \"No such booking\");",
      "  if (!can(req.user, \"cancel\", booking)) throw new HttpError(403, \"You can't cancel this booking\");",
      "  await bookingsService.cancel(booking);",
      "  res.sendStatus(204);",
      "});",
      "```",
      "",
      "Answer **404** for records the user may not even see (so ids can't be probed), **403** for ones they can see but not change."
    ),
    md(
      "## Broken access control (IDOR)",
      "",
      "`GET /api/bookings/b2` with a valid session for ana returns bo's booking, because the route checked that someone is signed in, not that it's theirs. That's an *insecure direct object reference*, number one in the OWASP Top 10. Two habits prevent it: check `can()` on every single-record route, and **filter list queries** by what the user may see, in the query itself:",
      "",
      "```ts",
      "const where = user.role === \"admin\" ? {} : { OR: [{ studentId: user.id }, { tutorId: user.id }] };",
      "await prisma.booking.findMany({ where });",
      "```"
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "One can() for every rule",
      intro: "Each Y or n in the first line answers one check in `checks`. Right now `can` says yes to everything, and everyone sees every booking. " + GUIDED_TAIL,
      starterCode: [PERM_TOP, js(`
function can(user, action, booking) {
  return true;
}
`), VISIBLE_STUB, PERM_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Admins and the people in the booking",
          instructions: "Admins may do anything; anyone else only if they're the booking's student or tutor. The first line becomes **Y n Y n Y n Y Y Y**.",
          codeChecks: [{ pattern: "studentId === user\\.id", message: "Compare booking.studentId with user.id." }],
          hints: ["if (user.role === \"admin\") return true;", "return booking.studentId === user.id || booking.tutorId === user.id;"],
          solution: [PERM_TOP, CAN_1, VISIBLE_STUB, PERM_MAIN].join("\n\n"),
        },
        {
          title: "Only the student rates",
          instructions: "Rating a lesson is only for the booking's student: not the tutor, not even an admin. Check `\"rate\"` first. The last two answers become **n Y**.",
          codeChecks: [{ pattern: "\"rate\"", message: "Handle the rate action." }],
          hints: ["Put the rate rule before the admin rule.", "if (action === \"rate\") return booking.studentId === user.id;"],
          solution: [PERM_TOP, CAN_2, VISIBLE_STUB, PERM_MAIN].join("\n\n"),
        },
        {
          title: "Filter the list",
          instructions: "Write `visibleBookings(user)` with `can(user, \"view\", b)`. The second line becomes **ana: b1 | rina: b1,b2 | root: b1,b2,b3**.",
          codeChecks: [{ pattern: "can\\(user,\\s*\"view\"", message: "Filter with can(user, \"view\", b)." }],
          hints: ["return BOOKINGS.filter((b) => …);", "In a real app this is a where clause in the query."],
          solution: [PERM_TOP, CAN_2, js(`
function visibleBookings(user) {
  return BOOKINGS.filter((b) => can(user, "view", b));
}
`), PERM_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- \"Sign in with…\" is OpenID Connect on OAuth 2.0: redirect, code, server-side token swap, verified ID token, then your own session. Use a library; check `state`, use PKCE.",
      "- Authorization = role + ownership, in one `can()` used by every route.",
      "- 404 for what the user may not see, 403 for what they may see but not change.",
      "- Prevent IDOR: check every single-record route and filter every list query."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "Authentication vs authorization:",
      options: [
        "The same thing",
        "Authentication: who you are. Authorization: what you may do.",
        "Authentication: what you may do. Authorization: who you are.",
        "Both mean signing in with Google",
      ],
      answer: 1,
      explanation: "Signing in proves identity; permissions decide access.",
      hints: ["Which one is \"who\"?", "Authentication."],
    },
    {
      kind: "output",
      code: js(`
const can = (user, booking) => user.role === "admin" || booking.studentId === user.id;
const b = { studentId: "ana" };
console.log(can({ id: "ana", role: "student" }, b), can({ id: "bo", role: "student" }, b), can({ id: "x", role: "admin" }, b));
`),
      options: ["true false true", "true true true", "false false true", "true false false"],
      explanation: "The owner and admins pass; another student doesn't.",
      hints: ["Who owns b?", "Admins always pass."],
    },
    {
      kind: "choice",
      prompt: "In \"Sign in with Google\", what does your server receive in the browser redirect back from Google?",
      options: ["The user's password", "A one-time code, which your server swaps for tokens", "The user's session cookie", "Nothing"],
      answer: 1,
      explanation: "The code is exchanged server-to-server, with your client secret.",
      hints: ["Passwords never reach your app.", "A code."],
    },
    {
      kind: "choice",
      prompt: "Ana requests GET /api/bookings/b2, which belongs to bo. What's the best answer?",
      options: ["200 with the booking", "403", "404", "500"],
      answer: 2,
      explanation: "She may not even know it exists: 404 doesn't confirm it.",
      hints: ["Should she learn that b2 exists?", "Not found."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "What is the OAuth `state` parameter for?",
      options: [
        "Storing the user's settings",
        "A random value checked on the callback, so an attacker can't complete a sign-in flow in your browser",
        "The access token",
        "The redirect URL",
      ],
      answer: 1,
      explanation: "It ties the callback to the browser that started the flow.",
    },
    {
      kind: "choice",
      prompt: "Which identifies a Google user reliably in your database?",
      options: ["Their display name", "Their email, always", "The ID token's sub claim (with the provider name)", "Their profile photo URL"],
      answer: 2,
      explanation: "sub never changes for that account; emails and names can.",
    },
    {
      kind: "mistake",
      code: js(`
const BOOKINGS = [{ id: "b1", studentId: "ana" }, { id: "b2", studentId: "bo" }];
function getBooking(user, id) {
  const booking = BOOKINGS.find((b) => b.id === id);
  if (!booking || !user) return { status: 404 };
  return { status: 200, booking };
}
console.log(getBooking({ id: "ana" }, "b2").status);
`),
      wrongLine: 4,
      fixed: "  if (!booking || booking.studentId !== user.id) return { status: 404 };",
      explanation: "It only checks that someone is signed in, so ana can read bo's booking (IDOR). Check ownership.",
    },
    {
      kind: "output",
      code: js(`
const bookings = [{ id: 1, tutorId: "rina", studentId: "ana" }, { id: 2, tutorId: "budi", studentId: "ana" }, { id: 3, tutorId: "rina", studentId: "bo" }];
const where = (u) => (u.role === "admin" ? () => true : (b) => b.studentId === u.id || b.tutorId === u.id);
console.log(bookings.filter(where({ id: "rina", role: "tutor" })).map((b) => b.id), bookings.filter(where({ id: "ana", role: "student" })).length);
`),
      options: ["[ 1, 3 ] 2", "[ 1, 2, 3 ] 2", "[ 1 ] 2", "[ 1, 3 ] 1"],
      explanation: "Each user only sees bookings they're part of.",
    },
    {
      kind: "multi",
      prompt: "Which are true of a good permission check?",
      options: [
        "It lives in one place (like can()), used by every route",
        "It's done in the React front end only",
        "List endpoints filter in the query by what the user may see",
        "It checks ownership, not just the role",
      ],
      answer: [0, 2, 3],
      explanation: "The front end can hide buttons, but only the server can enforce rules.",
    },
    {
      kind: "write",
      prompt: "Write `canEditLesson(user, lesson)`: admins always; tutors only for lessons where `lesson.authorId` is their id and `lesson.status` is not `\"ARCHIVED\"`; students never.",
      starter: js(`
function canEditLesson(user, lesson) {
  // your code
}
const L = { authorId: "rina", status: "DRAFT" };
`) + "\n",
      solution: js(`
function canEditLesson(user, lesson) {
  if (user.role === "admin") return true;
  if (user.role !== "tutor") return false;
  return lesson.authorId === user.id && lesson.status !== "ARCHIVED";
}
const L = { authorId: "rina", status: "DRAFT" };
`),
      tests: [
        { call: 'console.log(canEditLesson({ id: "rina", role: "tutor" }, L), canEditLesson({ id: "budi", role: "tutor" }, L));' },
        { call: 'console.log(canEditLesson({ id: "x", role: "admin" }, { authorId: "rina", status: "ARCHIVED" }), canEditLesson({ id: "rina", role: "student" }, L));' },
        { call: 'console.log(canEditLesson({ id: "rina", role: "tutor" }, { authorId: "rina", status: "ARCHIVED" }));', hidden: true },
      ],
      explanation: "Role, ownership and state together.",
    },
    {
      kind: "choice",
      prompt: "Why use a library (Auth.js, Better Auth, openid-client) for OAuth sign-in?",
      options: [
        "It's required by Google",
        "The flow has many security details (state, PKCE, token and ID-token checks, key rotation); libraries get them right and stay updated",
        "OAuth can't be written in JavaScript",
        "Libraries skip the redirect",
      ],
      answer: 1,
      explanation: "Understand the flow; let well-tested code run it.",
    },
    {
      kind: "choice",
      prompt: "A tutor's \"Delete student\" button is hidden in the React app for non-admins. Is the API safe?",
      options: [
        "Yes, the button is hidden",
        "Only if the API itself checks the role: anyone can send the request with curl",
        "Yes, if the route is POST",
        "Yes, if the URL is secret",
      ],
      answer: 1,
      explanation: "Every rule must be enforced on the server.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const SEC_TOP = js(`
const express = require("express");
const request = require("supertest");

let now = 0; // a pretend clock in ms, so the test can move time
const app = express();
`);
const SEC_ROUTES = js(`
app.post("/login", limit, (req, res) => res.json({ ok: true }));
app.get("/api/tutors", (req, res) => res.json(["rina", "budi"]));
`);
const SEC_MAIN = js(`
async function main() {
  const tries = [];
  for (let i = 0; i < 4; i++) tries.push(await request(app).post("/login").set("X-Client", "1.2.3.4"));
  console.log(tries.map((r) => r.status).join(" "), tries[3].headers["retry-after"] ?? "-");
  console.log((await request(app).post("/login").set("X-Client", "5.6.7.8")).status);
  now += 61000;
  console.log((await request(app).post("/login").set("X-Client", "1.2.3.4")).status);
}
main();
`);
const LIMIT_1 = js(`
const hits = new Map(); // client → { start, count }
function limit(req, res, next) {
  const key = req.get("X-Client") ?? "unknown"; // real: req.ip
  const w = hits.get(key);
  if (!w || now - w.start >= 60000) {
    hits.set(key, { start: now, count: 1 });
    return next();
  }
  if (w.count >= 3) return res.status(429).json({ error: "Too many attempts" });
  w.count++;
  next();
}
`);
const LIMIT_2 = js(`
const hits = new Map(); // client → { start, count }
function limit(req, res, next) {
  const key = req.get("X-Client") ?? "unknown"; // real: req.ip
  const w = hits.get(key);
  if (!w || now - w.start >= 60000) {
    hits.set(key, { start: now, count: 1 });
    return next();
  }
  if (w.count >= 3) {
    res.set("Retry-After", String(Math.ceil((w.start + 60000 - now) / 1000)));
    return res.status(429).json({ error: "Too many attempts" });
  }
  w.count++;
  next();
}
`);

const L5: LessonSource = {
  title: "5. Protecting an API",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Your API is on the public internet: bots will try passwords, scrape it, send it strange input, and call it from other websites. A handful of measures (most of them a few lines of middleware) stop the common attacks. This lesson goes through them, using the OWASP Top 10 as the map.",
      "",
      "**You will learn:**",
      "- CORS: what it protects and what it doesn't",
      "- rate limiting, and a 429 with `Retry-After`",
      "- injection, XSS, SSRF and the rest of the OWASP Top 10, with the fix for each",
      "- security headers and secrets"
    ),
    md(
      "## CORS",
      "",
      "Browsers stop a page on one origin (`https://evil.test`) from reading responses from another (`https://api.tutorbook.test`) unless that server allows it with **CORS** headers. For anything beyond a simple GET, the browser first sends a **preflight** `OPTIONS` request to ask.",
      "",
      "```ts",
      "import cors from \"cors\";",
      "app.use(cors({ origin: [\"https://tutorbook.test\"], credentials: true }));",
      "```",
      "",
      "Two things people get wrong. CORS protects **users' browsers**, not your server: curl, scripts and other servers ignore it, so it's never a substitute for authentication. And never answer `Access-Control-Allow-Origin` with whatever `Origin` the request sent while also allowing credentials: that lets every site act as the signed-in user."
    ),
    md(
      "## Rate limiting",
      "",
      "Limit how often one client may call: strictly for sign-in, password reset and sign-up (stops password guessing and email bombing), more loosely for the rest (stops scraping and accidents). Answer **429 Too Many Requests** with `Retry-After`. Use `express-rate-limit` with a Redis store when you run more than one server, and key sign-in limits by account as well as by IP."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A rate limiter, and CORS",
      intro: "`main` tries to sign in four times from one client, once from another, and again after a minute. The pretend clock `now` lets the test skip time. " + GUIDED_TAIL,
      starterCode: [SEC_TOP, js(`
function limit(req, res, next) {
  next(); // steps 1–2
}
`), SEC_ROUTES, SEC_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Three tries a minute",
          instructions: "Keep a `Map` from client (the `X-Client` header, standing in for `req.ip`) to `{ start, count }`. A new client, or one whose window started 60000 ms or more ago, starts a new window. Otherwise, after 3 requests answer **429** `{ error: \"Too many attempts\" }`. The first line becomes **200 200 200 429 -**; the other client and the later try still get 200.",
          codeChecks: [{ pattern: "429", message: "Answer 429 when the limit is reached." }],
          hints: ["if (!w || now - w.start >= 60000) { hits.set(key, { start: now, count: 1 }); return next(); }", "if (w.count >= 3) return res.status(429).json(…); w.count++; next();"],
          solution: [SEC_TOP, LIMIT_1, SEC_ROUTES, SEC_MAIN].join("\n\n"),
        },
        {
          title: "Retry-After",
          instructions: "On a 429, set `Retry-After` to the seconds left in the window: `Math.ceil((w.start + 60000 - now) / 1000)`. The first line ends in **60**.",
          codeChecks: [{ pattern: "Retry-After", message: "Set the Retry-After header." }],
          hints: ["res.set(\"Retry-After\", String(…))", "Set it just before answering 429."],
          solution: [SEC_TOP, LIMIT_2, SEC_ROUTES, SEC_MAIN].join("\n\n"),
        },
        {
          title: "CORS for one origin",
          instructions: "Before the routes, add middleware that, when `Origin` is `https://tutorbook.test`, sets `Access-Control-Allow-Origin` to it and `Vary: Origin`; and answers every `OPTIONS` request (a preflight) with `Access-Control-Allow-Methods: GET,POST` and **204**. Add these two lines at the end of `main`, and see that the evil origin still gets its 200: CORS only tells browsers not to show it the answer.",
          codeChecks: [{ pattern: "Access-Control-Allow-Origin", message: "Set Access-Control-Allow-Origin." }],
          hints: [
            "if (req.get(\"Origin\") === ALLOWED) res.set(\"Access-Control-Allow-Origin\", ALLOWED).set(\"Vary\", \"Origin\");",
            "if (req.method === \"OPTIONS\") return res.set(\"Access-Control-Allow-Methods\", \"GET,POST\").sendStatus(204);",
          ],
          solution: [SEC_TOP, js(`
const ALLOWED = "https://tutorbook.test";
app.use((req, res, next) => {
  if (req.get("Origin") === ALLOWED) res.set("Access-Control-Allow-Origin", ALLOWED).set("Vary", "Origin");
  if (req.method === "OPTIONS") return res.set("Access-Control-Allow-Methods", "GET,POST").sendStatus(204);
  next();
});
`), LIMIT_2, SEC_ROUTES, js(`
async function main() {
  const tries = [];
  for (let i = 0; i < 4; i++) tries.push(await request(app).post("/login").set("X-Client", "1.2.3.4"));
  console.log(tries.map((r) => r.status).join(" "), tries[3].headers["retry-after"] ?? "-");
  console.log((await request(app).post("/login").set("X-Client", "5.6.7.8")).status);
  now += 61000;
  console.log((await request(app).post("/login").set("X-Client", "1.2.3.4")).status);
  const pre = await request(app).options("/api/tutors").set("Origin", ALLOWED);
  console.log(pre.status, pre.headers["access-control-allow-origin"], pre.headers["access-control-allow-methods"]);
  const evil = await request(app).get("/api/tutors").set("Origin", "https://evil.test");
  console.log(evil.status, evil.headers["access-control-allow-origin"] ?? "-");
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "## The OWASP Top 10, for this API",
      "",
      "| Risk | Example | Defence |",
      "| --- | --- | --- |",
      "| Broken access control | ana reads bo's booking | `can()` on every route, filtered queries (lesson 4) |",
      "| Cryptographic failures | plain passwords, HTTP | slow hashes (lesson 1), HTTPS everywhere, `Secure` cookies |",
      "| Injection | `` `SELECT … WHERE name = '${q}'` `` | parameterised queries: Prisma does it; with `$queryRaw` use the tagged template, never `$queryRawUnsafe` with input |",
      "| Insecure design | no limit on reset emails | rate limits, abuse cases in design reviews |",
      "| Security misconfiguration | stack traces in responses, `x-powered-by` | the error handler from Chapter 3, `helmet()`, `app.disable(\"x-powered-by\")` |",
      "| Vulnerable components | an old package with a known hole | `npm audit`, Dependabot or Renovate, few dependencies |",
      "| Authentication failures | unlimited sign-in attempts | rate limits, sessions done right (lesson 3) |",
      "| Integrity failures | unsigned webhooks | verify signatures (Chapter 7), lockfiles |",
      "| Logging failures | no record of failed sign-ins | log security events, never secrets |",
      "| SSRF | `POST /import?url=http://169.254.169.254/…` fetched by your server | allow-list the hosts your server may fetch |",
      "",
      "**XSS** (a user's input running as script in another user's browser) is mostly the front end's job: React escapes text for you, so never use `dangerouslySetInnerHTML` with user input. The API's part: store input as text, send JSON with the right `Content-Type`, and set a Content-Security-Policy.",
      "",
      "**Secrets** (database URL, session secret, API keys) live in environment variables, checked at start-up (Chapter 1), never in git, never in logs, never in the front-end bundle."
    ),
    md(
      "## Summary",
      "",
      "- CORS lets chosen origins' pages read your API from a browser; it doesn't stop anyone else. Use an allow-list.",
      "- Rate-limit sign-in and other abusable routes; answer 429 with Retry-After.",
      "- Access control, parameterised queries, slow hashes, safe errors, updated packages, `helmet()`.",
      "- Secrets only in the environment."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "What does CORS protect?",
      options: [
        "Your server from all unwanted requests",
        "Users' browsers: pages on other origins can't read your API's responses unless you allow them",
        "Passwords in the database",
        "Your API from curl",
      ],
      answer: 1,
      explanation: "It's enforced by browsers; other clients ignore it.",
      hints: ["Who enforces CORS?", "The browser."],
    },
    {
      kind: "choice",
      prompt: "Which status means \"slow down, too many requests\"?",
      options: ["403", "409", "429", "503"],
      answer: 2,
      explanation: "429 Too Many Requests, often with Retry-After.",
      hints: ["It's a 4xx.", "Four twenty-nine."],
    },
    {
      kind: "output",
      code: js(`
const q = "x' OR '1'='1";
const unsafe = "SELECT * FROM tutor WHERE name = '" + q + "'";
console.log(unsafe);
`),
      options: [
        "SELECT * FROM tutor WHERE name = 'x' OR '1'='1'",
        "SELECT * FROM tutor WHERE name = 'x\\' OR \\'1\\'=\\'1'",
        "SELECT * FROM tutor WHERE name = ?",
        ERROR,
      ],
      explanation: "Gluing input into SQL lets it change the query: here it matches every row. Parameterised queries prevent it.",
      hints: ["Join the strings exactly.", "The quotes in q close the string early."],
    },
    {
      kind: "choice",
      prompt: "Where should the database password live?",
      options: ["In the code", "In an environment variable, set on the host", "In the README", "In the front-end bundle"],
      answer: 1,
      explanation: "Never in git, never in the bundle.",
      hints: ["Not in git.", "Configuration."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/data", (req, res) => res.json({ secret: 42 }));
request(app).get("/data").set("Origin", "https://evil.test").then((r) => console.log(r.status, r.body, r.headers["access-control-allow-origin"] ?? "-"));
`),
      options: ["200 { secret: 42 } -", "403 {} -", "200 {} -", "200 { secret: 42 } https://evil.test"],
      explanation: "The server answers anyway: CORS only decides whether a browser lets the page read it. Protect data with authentication.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", req.get("Origin") ?? "*").set("Access-Control-Allow-Credentials", "true");
  next();
});
app.get("/me", (req, res) => res.json({ id: "ana" }));
request(app).get("/me").set("Origin", "https://evil.test").then((r) => console.log(r.headers["access-control-allow-origin"]));
`),
      wrongLine: 5,
      fixed: "  if (req.get(\"Origin\") === \"https://tutorbook.test\") res.set(\"Access-Control-Allow-Origin\", \"https://tutorbook.test\").set(\"Access-Control-Allow-Credentials\", \"true\");",
      explanation: "Reflecting any Origin with credentials lets every website read signed-in users' data. Allow only your own origins.",
    },
    {
      kind: "choice",
      prompt: "How does Prisma protect against SQL injection?",
      options: [
        "It doesn't",
        "It sends values separately from the query (parameters), so input can't change the SQL; $queryRaw's tagged template does the same",
        "It strips quotes from strings",
        "It only allows numbers",
      ],
      answer: 1,
      explanation: "Avoid $queryRawUnsafe with user input.",
    },
    {
      kind: "multi",
      prompt: "Which routes need the strictest rate limits?",
      options: ["POST /login", "POST /password-reset", "GET /api/tutors", "POST /signup"],
      answer: [0, 1, 3],
      explanation: "They're targets for guessing, spam and email bombing.",
    },
    {
      kind: "choice",
      prompt: "A \"preview a link\" feature makes your server fetch any URL a user gives. What's the risk?",
      options: [
        "None",
        "SSRF: users make your server fetch internal addresses (cloud metadata, admin panels) it can reach and they can't",
        "XSS",
        "CSRF",
      ],
      answer: 1,
      explanation: "Allow-list hosts, block private address ranges, limit redirects.",
    },
    {
      kind: "write",
      prompt: "Write `allowOrigin(origin, allowed)` returning the value for Access-Control-Allow-Origin: the origin itself when it's exactly in `allowed`, otherwise `null`. No wildcards, no partial matches.",
      starter: js(`
function allowOrigin(origin, allowed) {
  // your code
}
const ALLOWED = ["https://tutorbook.test", "https://admin.tutorbook.test"];
`) + "\n",
      solution: js(`
function allowOrigin(origin, allowed) {
  return origin && allowed.includes(origin) ? origin : null;
}
const ALLOWED = ["https://tutorbook.test", "https://admin.tutorbook.test"];
`),
      tests: [
        { call: 'console.log(allowOrigin("https://tutorbook.test", ALLOWED), allowOrigin("https://evil.test", ALLOWED));' },
        { call: 'console.log(allowOrigin("https://tutorbook.test.evil.test", ALLOWED), allowOrigin(undefined, ALLOWED));' },
        { call: 'console.log(allowOrigin("https://admin.tutorbook.test", ALLOWED), allowOrigin("http://tutorbook.test", ALLOWED));', hidden: true },
      ],
      explanation: "A startsWith or includes check would let tutorbook.test.evil.test through: compare whole origins.",
    },
    {
      kind: "output",
      code: js(`
let now = 0;
const hits = new Map();
const allow = (key) => {
  const w = hits.get(key);
  if (!w || now - w.start >= 1000) return hits.set(key, { start: now, count: 1 }), true;
  return w.count < 2 ? (w.count++, true) : false;
};
const r = [allow("a"), allow("a"), allow("a"), allow("b")];
now = 1000;
r.push(allow("a"));
console.log(r.map((x) => (x ? 1 : 0)).join(""));
`),
      options: ["11011", "11111", "11010", "10011"],
      explanation: "Two per window for a; the third is refused; b has its own window; at 1000 a's window starts again.",
    },
    {
      kind: "choice",
      prompt: "What does `helmet()` add to an Express app?",
      options: ["Authentication", "Security-related response headers (Content-Security-Policy, X-Content-Type-Options, …)", "Rate limiting", "HTTPS certificates"],
      answer: 1,
      explanation: "Sensible headers in one line.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which is the best way to store passwords?",
    options: ["Plain text in a private table", "AES-encrypted with the app's key", "argon2id (or bcrypt) hashes with per-user salts", "SHA-256 hashes"],
    answer: 2,
    explanation: "Slow, salted, one-way.",
  },
  {
    kind: "output",
    code: js(`
async function main() {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode("pw"), "PBKDF2", false, ["deriveBits"]);
  const derive = (salt) => crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 1000 }, key, 64);
  const a = new Uint8Array(await derive("s1")).join();
  const b = new Uint8Array(await derive("s1")).join();
  const c = new Uint8Array(await derive("s2")).join();
  console.log(a === b, a === c);
}
main();
`),
    options: ["true false", "false false", "true true", "false true"],
    explanation: "Same password and salt: same result (that's how verification works). A different salt changes it.",
  },
  {
    kind: "choice",
    prompt: "Why keep the algorithm and cost in the stored hash string (like $2b$12$… or pbkdf2$600000$…)?",
    options: [
      "To make it longer",
      "So the app knows how to verify it, and can upgrade old hashes when the cost is raised",
      "So users can read it",
      "Databases require it",
    ],
    answer: 1,
    explanation: "Rehash with the new settings at the next successful sign-in.",
  },
  {
    kind: "choice",
    prompt: "What's inside a JWT's payload?",
    options: ["Encrypted data nobody can read", "Base64url-encoded JSON claims that anyone can read", "The user's password", "The server's private key"],
    answer: 1,
    explanation: "Signed, not encrypted.",
  },
  {
    kind: "output",
    code: js(`
const [h, p, s] = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbmEiLCJleHAiOjUwMH0.c2lnbmF0dXJl".split(".");
const claims = JSON.parse(atob(p));
console.log(claims.sub, claims.exp > 400, atob(s));
`),
    options: ["ana true signature", "ana false signature", "ana true c2lnbmF0dXJl", ERROR],
    explanation: "Each part is base64url: the payload is the claims, and here the \"signature\" is just a fake word.",
  },
  {
    kind: "choice",
    prompt: "What's the main drawback of long-lived JWTs?",
    options: ["They're slow to check", "They can't be revoked before they expire without an extra lookup", "They don't work in cookies", "They're encrypted"],
    answer: 1,
    explanation: "Hence short access tokens, or sessions.",
  },
  {
    kind: "multi",
    prompt: "Which cookie attributes help against which attack?",
    options: ["HttpOnly → XSS stealing the cookie", "SameSite=Lax → CSRF", "Secure → sniffing on HTTP networks", "Path=/ → SQL injection"],
    answer: [0, 1, 2],
    explanation: "Path only scopes which URLs get the cookie.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/login", (req, res) => res.cookie("sid", "s7", { httpOnly: true, sameSite: "lax" }).json({ ok: true }));
request(app).post("/login").then((r) => console.log(r.headers["set-cookie"][0]));
`),
    options: ["sid=s7; Path=/; HttpOnly; SameSite=Lax", "sid=s7; HttpOnly; SameSite=Lax", "sid=s7", "sid=s7; Path=/; SameSite=Lax; HttpOnly"],
    explanation: "Path=/ comes first, then HttpOnly, then SameSite.",
  },
  {
    kind: "choice",
    prompt: "A user signs out. What must the server do?",
    options: ["Clear the cookie only", "Delete the session (so a copied cookie stops working) and clear the cookie", "Nothing", "Delete the user"],
    answer: 1,
    explanation: "The server side is what really ends a session.",
  },
  {
    kind: "write",
    prompt: "Write `sessionUser(sessions, sid, now)`: return the session's `userId` when `sessions` (a Map) has `sid` and its `expiresAt` is after `now`; otherwise null.",
    starter: js(`
function sessionUser(sessions, sid, now) {
  // your code
}
const S = new Map([["s1", { userId: "ana", expiresAt: 100 }], ["s2", { userId: "bo", expiresAt: 900 }]]);
`) + "\n",
    solution: js(`
function sessionUser(sessions, sid, now) {
  const s = sessions.get(sid);
  return s && s.expiresAt > now ? s.userId : null;
}
const S = new Map([["s1", { userId: "ana", expiresAt: 100 }], ["s2", { userId: "bo", expiresAt: 900 }]]);
`),
    tests: [
      { call: 'console.log(sessionUser(S, "s2", 500), sessionUser(S, "s1", 500));' },
      { call: 'console.log(sessionUser(S, "nope", 0), sessionUser(S, undefined, 0));' },
      { call: 'console.log(sessionUser(S, "s2", 900), sessionUser(S, "s1", 99));', hidden: true },
    ],
    explanation: "Missing and expired sessions both mean signed out.",
  },
  {
    kind: "choice",
    prompt: "In the OAuth authorization code flow, who swaps the code for tokens?",
    options: ["The browser", "Your server, directly with the provider, using the client secret", "Google, automatically", "The user"],
    answer: 1,
    explanation: "The secret and the tokens never pass through the browser.",
  },
  {
    kind: "choice",
    prompt: "What does PKCE protect against?",
    options: ["XSS", "A stolen authorization code being exchanged by someone else", "SQL injection", "Weak passwords"],
    answer: 1,
    explanation: "Only the client that started the flow knows the code_verifier.",
  },
  {
    kind: "output",
    code: js(`
function can(user, action, booking) {
  if (user.role === "admin") return true;
  if (action === "cancel") return booking.studentId === user.id || booking.tutorId === user.id;
  return false;
}
const b = { studentId: "ana", tutorId: "rina" };
console.log(can({ id: "rina", role: "tutor" }, "cancel", b), can({ id: "ana", role: "student" }, "refund", b), can({ id: "z", role: "admin" }, "refund", b));
`),
    options: ["true false true", "true true true", "false false true", "true false false"],
    explanation: "Unknown actions are refused unless you're an admin: deny by default.",
  },
  {
    kind: "choice",
    prompt: "What is IDOR?",
    options: [
      "A kind of database index",
      "Accessing someone else's record just by changing its id in the URL, because the server doesn't check ownership",
      "An OAuth error",
      "A password rule",
    ],
    answer: 1,
    explanation: "Insecure direct object reference: broken access control.",
  },
  {
    kind: "choice",
    prompt: "A list endpoint returns every booking and the React app filters to the user's own. What's wrong?",
    options: ["Nothing", "Everyone's bookings are sent to every browser; filter on the server, in the query", "It's slow only", "React can't filter"],
    answer: 1,
    explanation: "Anything sent to the browser is visible in DevTools.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((req, res, next) => {
  if (req.get("Origin") === "https://tutorbook.test") res.set("Access-Control-Allow-Origin", "https://tutorbook.test");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.get("/x", (req, res) => res.json(1));
async function main() {
  const a = await request(app).options("/x").set("Origin", "https://tutorbook.test");
  const b = await request(app).get("/x").set("Origin", "https://other.test");
  console.log(a.status, a.headers["access-control-allow-origin"], b.status, b.headers["access-control-allow-origin"] ?? "-");
}
main();
`),
    options: ["204 https://tutorbook.test 200 -", "204 https://tutorbook.test 403 -", "200 https://tutorbook.test 200 -", "204 - 200 -"],
    explanation: "The preflight gets 204 with the allowed origin; the other origin's request is still answered, just without the header.",
  },
  {
    kind: "choice",
    prompt: "Which status and header should a rate-limited request get?",
    options: ["403 and Location", "429 and Retry-After", "503 and Cache-Control", "401 and WWW-Authenticate"],
    answer: 1,
    explanation: "429 Too Many Requests, Retry-After in seconds.",
  },
  {
    kind: "mistake",
    code: js(`
function findTutors(name) {
  const sql = "SELECT * FROM tutor WHERE name = '" + name + "'";
  return sql;
}
console.log(findTutors("x' OR '1'='1"));
`),
    wrongLine: 2,
    fixed: "  const sql = { text: \"SELECT * FROM tutor WHERE name = $1\", values: [name] };",
    explanation: "Building SQL by gluing in input allows injection. Send the value as a parameter ($1); Prisma does this for you.",
  },
  {
    kind: "multi",
    prompt: "Which belong in environment variables, not in code?",
    options: ["DATABASE_URL", "The session or JWT secret", "A Google client secret", "The list of route paths"],
    answer: [0, 1, 2],
    explanation: "Secrets and environment-specific settings; routes are code.",
  },
  {
    kind: "choice",
    prompt: "Why does React already prevent most XSS?",
    options: [
      "It encrypts the page",
      "It escapes text inserted with {value}, so input shows as text instead of running as HTML/script",
      "It blocks all scripts",
      "It runs on the server",
    ],
    answer: 1,
    explanation: "dangerouslySetInnerHTML turns that protection off.",
  },
  {
    kind: "output",
    code: js(`
function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
console.log(["tok-1", "tok-2", "tok-10"].map((t) => sameText(t, "tok-1")));
`),
    options: ["[ true, false, false ]", "[ true, false, true ]", "[ false, false, false ]", "[ true, true, false ]"],
    explanation: "Only the exact same text matches.",
  },
  {
    kind: "choice",
    prompt: "A user signs in with Google using an email that already has a password account. When is it safe to link the two?",
    options: ["Always", "When the provider says the email is verified (email_verified)", "Never", "When the names match"],
    answer: 1,
    explanation: "An unverified email could belong to someone else.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps in this permission check for DELETE /bookings/:id.",
    code: js(`
const can = (user, action, b) => user.role === "admin" || (action === "view" ? b.studentId === user.id || b.tutorId === user.id : b.studentId === user.id);
function answer(user, booking) {
  if (!booking || !can(user, "view", booking)) return [___];
  if (!can(user, "cancel", booking)) return [___];
  return [___];
}
const b = { studentId: "ana", tutorId: "rina" };
console.log(answer({ id: "bo" }, b), answer({ id: "rina" }, b), answer({ id: "ana" }, b));
`),
    answers: [["404"], ["403"], ["204"]],
    explanation: "Hidden → 404; visible but not allowed → 403; done → 204.",
  },
  {
    kind: "choice",
    prompt: "Where should rate-limit counters live when the API runs on three servers?",
    options: ["In each server's memory", "In a shared store such as Redis", "In the client's cookie", "In the database's schema"],
    answer: 1,
    explanation: "Otherwise each server allows the full limit separately.",
  },
  {
    kind: "choice",
    prompt: "What should never appear in your logs?",
    options: ["Request paths", "Status codes", "Passwords, tokens and session ids", "Response times"],
    answer: 2,
    explanation: "Logs are read by many people and kept a long time.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "choice",
    prompt: "A leaked table has unsalted SHA-256 password hashes. Which attack becomes easy?",
    options: [
      "None: SHA-256 can't be reversed",
      "Looking hashes up in precomputed tables, and seeing at once which users share a password",
      "SQL injection",
      "CSRF",
    ],
    answer: 1,
    explanation: "Without salt, a common password has the same hash everywhere.",
  },
  {
    kind: "output",
    code: js(`
async function main() {
  const enc = new TextEncoder();
  const time = async (rounds) => {
    const key = await crypto.subtle.importKey("raw", enc.encode("pw"), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode("s"), iterations: rounds }, key, 32);
    return new Uint8Array(bits).length;
  };
  console.log(await time(1), await time(2000));
}
main();
`),
    options: ["4 4", "1 2000", "32 32", "4 8"],
    explanation: "More rounds cost more time but give the same length: 32 bits are 4 bytes.",
  },
  {
    kind: "write",
    prompt: "Write `needsRehash(stored, minRounds)`: `stored` looks like `pbkdf2$<rounds>$<salt>$<hash>`. Return true when the algorithm isn't pbkdf2 or the rounds are below `minRounds`.",
    starter: js(`
function needsRehash(stored, minRounds) {
  // your code
}
`) + "\n",
    solution: js(`
function needsRehash(stored, minRounds) {
  const [algorithm, rounds] = stored.split("$");
  return algorithm !== "pbkdf2" || Number(rounds) < minRounds;
}
`),
    tests: [
      { call: 'console.log(needsRehash("pbkdf2$100000$s$h", 600000), needsRehash("pbkdf2$600000$s$h", 600000));' },
      { call: 'console.log(needsRehash("sha1$1$s$h", 600000));' },
      { call: 'console.log(needsRehash("pbkdf2$700000$s$h", 600000), needsRehash("pbkdf2$abc$s$h", 1));', hidden: true },
    ],
    explanation: "Check on each successful sign-in and store a new hash when needed.",
  },
  {
    kind: "output",
    code: js(`
const enc = new TextEncoder();
const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
async function main() {
  const key = await crypto.subtle.importKey("raw", enc.encode("k1"), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  const other = await crypto.subtle.importKey("raw", enc.encode("k2"), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("payload"));
  console.log(
    await crypto.subtle.verify("HMAC", key, sig, enc.encode("payload")),
    await crypto.subtle.verify("HMAC", other, sig, enc.encode("payload")),
    await crypto.subtle.verify("HMAC", key, sig, enc.encode("payload!")),
    b64url(new Uint8Array(sig)).length
  );
}
main();
`),
    options: ["true false false 43", "true true false 43", "true false false 44", "true false true 43"],
    explanation: "Only the right key and the exact text verify; a 32-byte HMAC is 43 base64url characters without padding. (subtle.verify also compares in constant time.)",
  },
  {
    kind: "choice",
    prompt: "A JWT library is configured to accept any algorithm named in the token's header. An attacker sends a token with alg \"none\" and no signature. What should happen?",
    options: [
      "Accept it: the payload is valid JSON",
      "Reject it: always verify with the one algorithm you expect",
      "Accept it if exp is in the future",
      "Ask the user",
    ],
    answer: 1,
    explanation: "Pin the algorithm; never let the token choose.",
  },
  {
    kind: "choice",
    prompt: "Access tokens last 10 minutes; refresh tokens 30 days. Why this split?",
    options: [
      "Refresh tokens are faster",
      "A stolen access token works only briefly, and refresh tokens are stored server-side so they can be revoked",
      "Browsers require it",
      "To save database space",
    ],
    answer: 1,
    explanation: "It combines cheap verification with the ability to revoke.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const sessions = new Map([["old", "ana"]]);
let n = 0;
const app = express();
app.post("/login", (req, res) => {
  const fixed = (req.get("Cookie") ?? "").replace("sid=", "");
  const sid = sessions.has(fixed) ? fixed : "new" + ++n;
  sessions.set(sid, "ana");
  res.cookie("sid", sid).json({ sid });
});
request(app).post("/login").set("Cookie", "sid=old").then((r) => console.log(r.body.sid, r.headers["set-cookie"][0]));
`),
    options: ["old sid=old; Path=/", "new1 sid=new1; Path=/", "old sid=new1; Path=/", "new1 sid=old; Path=/"],
    explanation: "It keeps the session id the browser already had: whoever planted \"old\" now shares ana's session (session fixation). Always issue a new id.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/login", (req, res) => {
  res.cookie("sid", "s1", { sameSite: "lax" });
  res.json({ ok: true });
});
request(app).post("/login").then((r) => console.log(r.headers["set-cookie"][0].includes("HttpOnly")));
`),
    wrongLine: 5,
    fixed: "  res.cookie(\"sid\", \"s1\", { httpOnly: true, sameSite: \"lax\" });",
    explanation: "Without HttpOnly, any script on the page (including an XSS payload) can read document.cookie and steal the session.",
  },
  {
    kind: "multi",
    prompt: "Your app uses cookie sessions. Which requests could a malicious site make the browser send with the session cookie when it's SameSite=Lax?",
    options: [
      "A top-level link click (GET) to your site",
      "A hidden form POST to your API",
      "A fetch() PATCH from their page",
      "An image tag loading your GET endpoint",
    ],
    answer: [0],
    explanation: "Lax cookies go only with top-level navigations using safe methods: so GET must never change data.",
  },
  {
    kind: "choice",
    prompt: "GET /bookings/:id answers 403 for other people's bookings and 404 for missing ones. Why might an attacker care?",
    options: [
      "They can't learn anything",
      "403 vs 404 reveals which booking ids exist; answer 404 for both",
      "403 crashes the server",
      "404 is cached",
    ],
    answer: 1,
    explanation: "Don't confirm the existence of records the user can't see.",
  },
  {
    kind: "write",
    prompt: "Write `bookingWhere(user)` returning the Prisma where clause for bookings a user may see: `{}` for admins, `{ OR: [{ studentId: id }, { tutorId: id }] }` for tutors, and `{ studentId: id }` for students.",
    starter: js(`
function bookingWhere(user) {
  // your code
}
`) + "\n",
    solution: js(`
function bookingWhere(user) {
  if (user.role === "admin") return {};
  if (user.role === "tutor") return { OR: [{ studentId: user.id }, { tutorId: user.id }] };
  return { studentId: user.id };
}
`),
    tests: [
      { call: 'console.log(JSON.stringify(bookingWhere({ id: "rina", role: "tutor" })));' },
      { call: 'console.log(JSON.stringify(bookingWhere({ id: "ana", role: "student" })), JSON.stringify(bookingWhere({ id: "x", role: "admin" })));' },
      { call: 'console.log(JSON.stringify(bookingWhere({ id: "z", role: "guest" })));', hidden: true },
    ],
    explanation: "Access rules in the query itself: nothing the user may not see ever leaves the database.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const ALLOWED = ["https://tutorbook.test"];
app.use((req, res, next) => {
  const origin = req.get("Origin");
  if (origin && ALLOWED.some((a) => origin.startsWith(a))) res.set("Access-Control-Allow-Origin", origin);
  next();
});
app.get("/me", (req, res) => res.json({}));
request(app).get("/me").set("Origin", "https://tutorbook.test.evil.test").then((r) => console.log(r.headers["access-control-allow-origin"] ?? "-"));
`),
    options: ["https://tutorbook.test.evil.test", "-", "https://tutorbook.test", "*"],
    explanation: "startsWith lets a look-alike domain through. Compare whole origins.",
  },
  {
    kind: "choice",
    prompt: "Which is the right defence against password guessing on POST /login?",
    options: [
      "CORS",
      "Limits per IP and per account, slow hashes, and alerts on many failures",
      "Longer session cookies",
      "Returning 404 for wrong passwords",
    ],
    answer: 1,
    explanation: "Guessing from many IPs is stopped by per-account limits; slow hashes protect a leaked table.",
  },
  {
    kind: "output",
    code: js(`
let now = 0;
const hits = new Map();
function retryAfter(key, max, windowMs) {
  const w = hits.get(key);
  if (!w || now - w.start >= windowMs) { hits.set(key, { start: now, count: 1 }); return 0; }
  if (w.count >= max) return Math.ceil((w.start + windowMs - now) / 1000);
  w.count++;
  return 0;
}
const out = [];
for (const t of [0, 1000, 2500, 59000, 60000]) { now = t; out.push(retryAfter("ip", 2, 60000)); }
console.log(out.join(" "));
`),
    options: ["0 0 58 1 0", "0 0 0 1 0", "0 0 58 1 1", "0 0 57 1 0"],
    explanation: "Two allowed; at 2.5 s, 57.5 s are left, rounded up to 58; at 59 s, 1; at 60 s a new window starts.",
  },
  {
    kind: "choice",
    prompt: "An API accepts `{ \"avatarUrl\": \"…\" }` and downloads the image on the server. Which check matters most?",
    options: [
      "That the URL ends in .png",
      "That the host is allowed (and not a private or metadata address), with redirects and size limited",
      "That the URL is short",
      "That it uses http://",
    ],
    answer: 1,
    explanation: "Otherwise it's an SSRF hole into your private network.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
const USERS = [{ id: "ana", role: "student" }];
app.patch("/me", (req, res) => {
  const user = USERS[0];
  Object.assign(user, req.body);
  res.json(user);
});
request(app).patch("/me").send({ role: "admin" }).then((r) => console.log(r.body.role));
`),
    wrongLine: 8,
    fixed: "  if (typeof req.body.name === \"string\") user.name = req.body.name;",
    explanation: "Copying the whole body lets users set fields like role (mass assignment). Accept only the fields they may change, validated with Zod.",
  },
  {
    kind: "choice",
    prompt: "Where does an XSS bug usually come from in a React + Express app?",
    options: [
      "Express routes returning JSON",
      "Rendering user input as HTML, e.g. dangerouslySetInnerHTML with a review's text, or a javascript: link",
      "Using HTTPS",
      "SameSite cookies",
    ],
    answer: 1,
    explanation: "Keep input as text; sanitise if you must render HTML (DOMPurify); add a Content-Security-Policy.",
  },
  {
    kind: "output",
    code: js(`
const roles = { student: ["book", "rate"], tutor: ["book", "teach", "rate"], admin: ["*"] };
const allowed = (role, action) => (roles[role] ?? []).some((a) => a === "*" || a === action);
console.log(allowed("tutor", "teach"), allowed("student", "teach"), allowed("admin", "delete"), allowed("guest", "book"));
`),
    options: ["true false true false", "true false false false", "true true true false", "true false true true"],
    explanation: "Unknown roles get nothing: deny by default.",
  },
  {
    kind: "choice",
    prompt: "npm audit reports a critical vulnerability in a package you use only in tests. What's sensible?",
    options: [
      "Ignore every npm audit result",
      "Check whether it's reachable in production; update it anyway when you can, and keep automated updates (Dependabot/Renovate) running",
      "Delete package-lock.json",
      "Turn off npm audit",
    ],
    answer: 1,
    explanation: "Judge the real exposure, and keep dependencies moving.",
  },
  {
    kind: "multi",
    prompt: "Which does helmet() set or change?",
    options: ["Content-Security-Policy", "X-Content-Type-Options: nosniff", "Removes X-Powered-By", "Your session cookie's HttpOnly flag"],
    answer: [0, 1, 2],
    explanation: "Cookie flags are set where you create the cookie.",
  },
  {
    kind: "choice",
    prompt: "Your session secret was accidentally committed to a public repo yesterday. What do you do?",
    options: [
      "Delete the commit and carry on",
      "Rotate it at once (new secret, which signs everyone out), then remove it from history and check for misuse",
      "Make the repo private",
      "Nothing: nobody noticed",
    ],
    answer: 1,
    explanation: "Assume it's been copied: removing it from git doesn't un-leak it.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.disable("x-powered-by");
app.get("/", (req, res) => res.set("X-Content-Type-Options", "nosniff").json({}));
request(app).get("/").then((r) => console.log(r.headers["x-powered-by"] ?? "-", r.headers["x-content-type-options"]));
`),
    options: ["- nosniff", "Express nosniff", "- -", "Express -"],
    explanation: "Disabling x-powered-by stops advertising the framework.",
  },
  {
    kind: "choice",
    prompt: "In the OAuth callback, the state in the URL doesn't match the one in the cookie. What should the server do?",
    options: ["Continue anyway", "Stop with an error and not sign anyone in", "Ask Google again automatically", "Sign in as a guest"],
    answer: 1,
    explanation: "A mismatch means the flow wasn't started by this browser.",
  },
  {
    kind: "choice",
    prompt: "Why identify a signed-in user by a session id instead of putting their user id in a plain cookie?",
    options: [
      "User ids are too long",
      "A plain user-id cookie can be edited to any other id; a random session id can't be guessed",
      "Browsers reject numbers",
      "It's the same",
    ],
    answer: 1,
    explanation: "Never trust identity data the client can change, unless it's signed and verified.",
  },
  {
    kind: "write",
    prompt: "Write `pickAllowed(body, allowed)` returning only the keys of `body` listed in `allowed`, so a PATCH can't set fields like role (mass assignment).",
    starter: js(`
function pickAllowed(body, allowed) {
  // your code
}
`) + "\n",
    solution: js(`
function pickAllowed(body, allowed) {
  return Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));
}
`),
    tests: [
      { call: 'console.log(pickAllowed({ name: "Ana", role: "admin" }, ["name", "bio"]));' },
      { call: 'console.log(pickAllowed({}, ["name"]), pickAllowed({ bio: "Hi", credits: 999 }, ["name", "bio"]));' },
      { call: 'console.log(pickAllowed({ name: "A", isAdmin: true, bio: "b" }, ["bio"]));', hidden: true },
    ],
    explanation: "An allow-list of fields; Zod's object schemas do the same by stripping unknown keys.",
  },
];

export const BACKEND_CH5: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 5: Auth and Security",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
