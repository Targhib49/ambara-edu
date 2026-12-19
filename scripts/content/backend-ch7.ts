/**
 * Backend Development with Node.js, Express and Prisma — Chapter 7: Beyond
 * Request and Response (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b7.
 *
 * Caching, background jobs, uploads, webhooks and real-time. Redis, queues,
 * object storage and live connections can't run in the browser, so programs
 * use small in-memory versions with the same shape, a pretend clock instead
 * of real time, and Web Crypto HMAC for signed URLs and webhook signatures;
 * the lessons show the real libraries in listings. Webhook routes use the
 * mini Express's express.text({ type: "application/json" }) to keep the raw body.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const CACHE_TOP = js(`
let now = 0; // a pretend clock in ms
let dbReads = 0;
const db = { tutors: { rina: { id: "rina", rate: 120 } } };

async function loadTutor(id) {
  dbReads++;
  return db.tutors[id] ?? null;
}
`);
const CACHE_STUB = js(`
function createCache(clock) {
  return { get() { return undefined; }, set() {}, del() {} }; // step 1
}
const cache = createCache(() => now);
`);
const CACHE_IMPL = js(`
function createCache(clock) {
  const store = new Map();
  return {
    get(key) {
      const entry = store.get(key);
      if (!entry) return undefined;
      if (clock() >= entry.expiresAt) {
        store.delete(key);
        return undefined;
      }
      return entry.value;
    },
    set(key, value, ttlMs) {
      store.set(key, { value, expiresAt: clock() + ttlMs });
    },
    del(key) {
      store.delete(key);
    },
  };
}
const cache = createCache(() => now);
`);
const GET_0 = js(`
async function getTutor(id) {
  return loadTutor(id);
}

async function updateRate(id, rate) {
  db.tutors[id].rate = rate;
}
`);
const GET_1 = js(`
async function getTutor(id) {
  const key = "tutor:" + id;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const tutor = await loadTutor(id);
  cache.set(key, tutor, 60000);
  return tutor;
}

async function updateRate(id, rate) {
  db.tutors[id].rate = rate;
}
`);
const GET_2 = js(`
async function getTutor(id) {
  const key = "tutor:" + id;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const tutor = await loadTutor(id);
  cache.set(key, tutor, 60000);
  return tutor;
}

async function updateRate(id, rate) {
  db.tutors[id].rate = rate;
  cache.del("tutor:" + id);
}
`);
const GET_3 = js(`
const inFlight = new Map();

async function getTutor(id) {
  const key = "tutor:" + id;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (inFlight.has(key)) return inFlight.get(key);
  const promise = loadTutor(id).then((tutor) => {
    cache.set(key, tutor, 60000);
    inFlight.delete(key);
    return tutor;
  });
  inFlight.set(key, promise);
  return promise;
}

async function updateRate(id, rate) {
  db.tutors[id].rate = rate;
  cache.del("tutor:" + id);
}
`);
const CACHE_MAIN = js(`
async function main() {
  const a = await getTutor("rina");
  const b = await getTutor("rina");
  console.log(a.rate, b.rate, "reads:", dbReads);
  now += 61000;
  await getTutor("rina");
  console.log("after 61 s, reads:", dbReads);
  await updateRate("rina", 150);
  console.log("after update:", (await getTutor("rina")).rate, "reads:", dbReads);
  now += 120000;
  dbReads = 0;
  await Promise.all([getTutor("rina"), getTutor("rina"), getTutor("rina")]);
  console.log("3 at once, reads:", dbReads);
}
main();
`);

const L1: LessonSource = {
  title: "1. Caching",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Some data is read far more often than it changes: the tutor list, a tutor's profile, today's free slots. Reading it from Postgres on every request works until traffic grows, and then the database becomes the bottleneck. A **cache** keeps a recent copy somewhere faster, so most reads never reach the database. The hard part isn't storing the copy; it's knowing when the copy is wrong.",
      "",
      "**You will learn:**",
      "- cache-aside with a time-to-live (TTL)",
      "- invalidating on writes, and why stale data happens",
      "- Redis, in-process caches and HTTP caching: which to use where",
      "- the stampede problem, and stopping it"
    ),
    md(
      "## Cache-aside",
      "",
      "The most common pattern: the app checks the cache first; on a **miss** it reads the database and stores the result with a TTL; on a **hit** it skips the database.",
      "",
      "```ts",
      "import { createClient } from \"redis\";",
      "const redis = await createClient({ url: config.REDIS_URL }).connect();",
      "",
      "async function getTutor(id: string) {",
      "  const key = `tutor:${id}`;",
      "  const hit = await redis.get(key);",
      "  if (hit) return JSON.parse(hit);",
      "  const tutor = await tutorsRepo.find(id);",
      "  await redis.set(key, JSON.stringify(tutor), { EX: 60 });   // expires in 60 s",
      "  return tutor;",
      "}",
      "```",
      "",
      "- **Keys** name what's cached: `tutor:rina`, `tutors:list:level=2:page=1`. Include everything the result depends on, or two different requests share one answer.",
      "- **TTL** bounds how stale a value can be. Short TTLs (seconds) are safe; long ones need invalidation.",
      "- **Invalidation:** when you change the data, delete (or overwrite) the keys that contain it. Lists are harder: a tutor change affects every list page that shows them, so lists usually get short TTLs or a version number in the key."
    ),
    md(
      "## Where to cache",
      "",
      "| Where | Good for | Watch out for |",
      "| --- | --- | --- |",
      "| **In-process** (a `Map`, `lru-cache`) | tiny, hot, rarely changing data (config, feature flags) | each server has its own copy; lost on restart; unbounded growth without an LRU limit |",
      "| **Redis / Valkey** (or a managed one: Upstash, ElastiCache) | data shared by all servers; also rate limits, sessions, queues | a network hop; another service to run; serialisation |",
      "| **HTTP** (`Cache-Control`, `ETag`, a CDN) | public GET responses: the tutor list, images | private data must be `Cache-Control: private` or `no-store` |",
      "",
      "HTTP caching costs your server nothing at all: `res.set(\"Cache-Control\", \"public, max-age=60\")` lets browsers and CDNs reuse the answer for a minute. Express also adds an `ETag` to responses, so a browser that asks again with `If-None-Match` gets a tiny **304 Not Modified**."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A cache with a TTL",
      intro: "`loadTutor` stands in for a database query and counts how often it runs. `now` is a pretend clock the program moves forward. Right now every call reads the database. " + GUIDED_TAIL,
      starterCode: [CACHE_TOP, CACHE_STUB, GET_0, CACHE_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Cache-aside with a TTL",
          instructions: "Write `createCache(clock)` with `get(key)` (the value, or `undefined` if missing or expired), `set(key, value, ttlMs)` (stores `{ value, expiresAt: clock() + ttlMs }`) and `del(key)`. Then make `getTutor` check `cache.get(\"tutor:\" + id)` first and, on a miss, load and `set` it for 60000 ms. The first line becomes **120 120 reads: 1**. Notice the update line: it still says 120.",
          codeChecks: [{ pattern: "expiresAt", message: "Store an expiresAt time with each value." }],
          hints: ["if (clock() >= entry.expiresAt) { store.delete(key); return undefined; }", "const hit = cache.get(key); if (hit !== undefined) return hit;"],
          solution: [CACHE_TOP, CACHE_IMPL, GET_1, CACHE_MAIN].join("\n\n"),
        },
        {
          title: "Invalidate on write",
          instructions: "The cache served the old rate for up to a minute after the update. Make `updateRate` delete the tutor's key after changing the data. The update line becomes **after update: 150 reads: 3**.",
          codeChecks: [{ pattern: "cache\\.del\\(", message: "Delete the key with cache.del in updateRate." }],
          hints: ["Which key holds rina?", "cache.del(\"tutor:\" + id);"],
          solution: [CACHE_TOP, CACHE_IMPL, GET_2, CACHE_MAIN].join("\n\n"),
        },
        {
          title: "Stop the stampede",
          instructions: "When the entry expires and three requests arrive together, all three miss and all three read the database. With thousands of requests that can flatten it. Keep a `Map` of in-flight loads: if a load for the key is already running, return its promise. The last line becomes **3 at once, reads: 1**.",
          codeChecks: [{ pattern: "inFlight", message: "Keep the running loads in a Map called inFlight." }],
          hints: ["if (inFlight.has(key)) return inFlight.get(key);", "const promise = loadTutor(id).then((tutor) => { cache.set(…); inFlight.delete(key); return tutor; });"],
          solution: [CACHE_TOP, CACHE_IMPL, GET_3, CACHE_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Rules of thumb",
      "",
      "- Measure first: cache what's slow and read often, not everything.",
      "- Never cache per-user data under a shared key (`me` must include the user id), and never put private data in a public HTTP cache.",
      "- Treat the cache as disposable: the app must work (slower) when Redis is empty or down.",
      "- Set a memory limit and an eviction policy (`maxmemory-policy allkeys-lru`) so Redis drops old keys instead of failing.",
      "",
      "## Summary",
      "",
      "- Cache-aside: check, miss → load → store with a TTL.",
      "- Invalidate the keys a write affects; TTLs bound the damage you miss.",
      "- In-process for tiny hot data, Redis for shared data, HTTP/CDN for public GETs.",
      "- Coalesce concurrent misses to stop stampedes."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "In cache-aside, what happens on a cache miss?",
      options: ["The request fails", "The app reads the database, stores the result in the cache with a TTL, and returns it", "The cache reads the database itself", "Nothing is returned"],
      answer: 1,
      explanation: "The app fills the cache as a side effect of reading.",
      hints: ["Who loads the data?", "The app, then it stores it."],
    },
    {
      kind: "output",
      code: js(`
let now = 0;
const store = new Map();
const set = (k, v, ttl) => store.set(k, { v, until: now + ttl });
const get = (k) => (store.has(k) && now < store.get(k).until ? store.get(k).v : undefined);
set("a", 1, 100);
now = 50;
const x = get("a");
now = 100;
console.log(x, get("a"));
`),
      options: ["1 undefined", "1 1", "undefined undefined", "undefined 1"],
      explanation: "At 50 it's fresh; at exactly 100 it has expired.",
      hints: ["until is 100.", "now < until?"],
    },
    {
      kind: "choice",
      prompt: "A tutor changes their rate, but the site shows the old rate for a minute. Why?",
      options: ["The database is slow", "The cached copy wasn't invalidated, so it lives until its TTL runs out", "Redis lost the data", "The browser is offline"],
      answer: 1,
      explanation: "Delete the key on write, or accept staleness up to the TTL.",
      hints: ["Where is the old value coming from?", "The cache."],
    },
    {
      kind: "choice",
      prompt: "Which header lets browsers and CDNs reuse a public GET response for 60 seconds?",
      options: ["Cache-Control: public, max-age=60", "Expires-In: 60", "Retry-After: 60", "Keep-Alive: 60"],
      answer: 0,
      explanation: "max-age is in seconds.",
      hints: ["Cache-…", "max-age."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "What should the key for a cached tutor list page include?",
      options: ["The filters (level, subject)", "The page number and page size", "The current time in ms", "The sort order"],
      answer: [0, 1, 3],
      explanation: "Everything the result depends on; the time would make every key unique.",
    },
    {
      kind: "output",
      code: js(`
let reads = 0;
const cache = new Map();
async function load(id) { reads++; return { id }; }
async function get(id) {
  if (cache.has(id)) return cache.get(id);
  const v = await load(id);
  cache.set(id, v);
  return v;
}
async function main() {
  await Promise.all([get("a"), get("a"), get("b")]);
  await get("a");
  console.log(reads);
}
main();
`),
      options: ["3", "2", "4", "1"],
      explanation: "The two parallel gets for a both miss before either stores (a stampede); the later get hits.",
    },
    {
      kind: "mistake",
      code: js(`
const cache = new Map();
const db = { ana: { name: "Ana", credits: 3 }, bo: { name: "Bo", credits: 9 } };
function me(userId) {
  const key = "me";
  if (!cache.has(key)) cache.set(key, db[userId]);
  return cache.get(key);
}
me("ana");
console.log(me("bo").name);
`),
      wrongLine: 4,
      fixed: "  const key = \"me:\" + userId;",
      explanation: "One shared key for per-user data shows Ana's account to Bo. The key must include the user id.",
    },
    {
      kind: "choice",
      prompt: "Your API runs on four servers. Where should a cache of tutor profiles live so an update is seen everywhere?",
      options: ["A Map in each server", "A shared Redis", "The browser's localStorage", "A global variable"],
      answer: 1,
      explanation: "In-process caches would each need invalidating.",
    },
    {
      kind: "write",
      prompt: "Write `cacheKey(prefix, params)` that builds a stable key: the prefix, then each param as `name=value`, sorted by name, joined with `:`, skipping params that are `undefined`. `cacheKey(\"tutors\", { page: 2, level: 1 })` is `\"tutors:level=1:page=2\"`.",
      starter: js(`
function cacheKey(prefix, params) {
  // your code
}
`) + "\n",
      solution: js(`
function cacheKey(prefix, params) {
  const parts = Object.keys(params)
    .filter((k) => params[k] !== undefined)
    .sort()
    .map((k) => k + "=" + params[k]);
  return [prefix, ...parts].join(":");
}
`),
      tests: [
        { call: 'console.log(cacheKey("tutors", { page: 2, level: 1 }));' },
        { call: 'console.log(cacheKey("tutors", { level: 1, page: 2 }) === cacheKey("tutors", { page: 2, level: 1 }), cacheKey("tutors", { q: undefined }));' },
        { call: 'console.log(cacheKey("slots", { tutor: "rina", day: "mon", z: 0 }));', hidden: true },
      ],
      explanation: "Sorting makes the same request always use the same key.",
    },
    {
      kind: "choice",
      prompt: "Redis is down. What should GET /api/tutors do?",
      options: ["Return 500", "Fall back to the database (slower) and log the cache error", "Return an empty list", "Wait until Redis is back"],
      answer: 1,
      explanation: "A cache is an optimisation; the app must still work without it.",
    },
    {
      kind: "choice",
      prompt: "A browser sends If-None-Match with the ETag it got before, and the data hasn't changed. What does the server answer?",
      options: ["200 with the full body", "304 Not Modified with no body", "404", "204"],
      answer: 1,
      explanation: "The browser reuses its copy; only headers cross the network.",
    },
    {
      kind: "choice",
      prompt: "Which response must never be stored by a shared CDN?",
      options: ["GET /api/tutors (public list)", "GET /api/me (the signed-in user's profile)", "GET /tutors/rina.jpg", "GET /api/health"],
      answer: 1,
      explanation: "Private data gets Cache-Control: private or no-store.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const JOB_TOP = js(`
const sent = [];
const failuresLeft = { "bo@example.test": 2, "zed@example.test": 99 };

// Stands in for an email provider: bo's mails fail twice, zed's always fail.
async function sendEmail(to, text) {
  if (failuresLeft[to] > 0) {
    failuresLeft[to]--;
    throw new Error("SMTP timeout");
  }
  sent.push(to);
}
`);
const QUEUE_0 = js(`
function createQueue(handler) {
  const jobs = [];
  return {
    add(data) {
      jobs.push(data);
    },
    size: () => jobs.length,
    failed: () => [],
    async drain() {
      for (const data of jobs.splice(0)) await handler(data);
    },
  };
}
`);
const QUEUE_1 = js(`
function createQueue(handler) {
  const jobs = [];
  const failed = [];
  return {
    add(data) {
      jobs.push({ data, attempts: 0 });
    },
    size: () => jobs.length,
    failed: () => failed,
    async drain() {
      for (const job of jobs.splice(0)) {
        job.attempts++;
        try {
          await handler(job.data);
        } catch (e) {
          failed.push(job);
        }
      }
    },
  };
}
`);
const QUEUE_2 = js(`
function createQueue(handler, { maxAttempts = 3 } = {}) {
  const jobs = [];
  const failed = [];
  return {
    add(data) {
      jobs.push({ data, attempts: 0 });
    },
    size: () => jobs.length,
    failed: () => failed,
    async drain() {
      while (jobs.length) {
        const job = jobs.shift();
        job.attempts++;
        try {
          await handler(job.data);
        } catch (e) {
          if (job.attempts < maxAttempts) jobs.push(job);
          else failed.push(job);
        }
      }
    },
  };
}
`);
const QUEUE_3 = js(`
function createQueue(handler, { maxAttempts = 3 } = {}) {
  const jobs = [];
  const failed = [];
  return {
    add(data) {
      jobs.push({ data, attempts: 0 });
    },
    size: () => jobs.length,
    failed: () => failed,
    async drain() {
      while (jobs.length) {
        const job = jobs.shift();
        job.attempts++;
        try {
          await handler(job.data);
        } catch (e) {
          if (job.attempts < maxAttempts) {
            const delay = 1000 * 2 ** (job.attempts - 1);
            console.log("retry " + job.data.to + " in " + delay + " ms");
            jobs.push(job);
          } else failed.push(job);
        }
      }
    },
  };
}
`);
const JOB_MAIN = js(`
const queue = createQueue(async (job) => sendEmail(job.to, "Your booking is confirmed"));
async function main() {
  for (const to of ["ana@example.test", "bo@example.test", "zed@example.test"]) queue.add({ to });
  console.log("request answered, jobs queued:", queue.size());
  try {
    await queue.drain();
  } catch (e) {
    console.log("drain crashed:", e.message);
  }
  console.log("sent:", sent.join(", ") || "-");
  console.log("failed:", queue.failed().map((j) => j.data.to + " after " + j.attempts).join(", ") || "-");
}
main();
`);

const L2: LessonSource = {
  title: "2. Background Jobs and Queues",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Booking a session should answer in milliseconds. But a booking also sends two emails, builds a PDF receipt and tells a calendar. If the route does all that before answering, the student waits seconds, and if the email provider is down, the booking fails even though it was saved. A **queue** lets the route record the work and answer at once; a separate **worker** does it in the background, with retries.",
      "",
      "**You will learn:**",
      "- what belongs in a background job",
      "- queues and workers: BullMQ (Redis) and Postgres-based queues",
      "- retries with exponential backoff, dead-letter lists",
      "- why jobs must be idempotent, and scheduled jobs"
    ),
    md(
      "## Producers, queues, workers",
      "",
      "```ts",
      "// src/jobs/queue.ts",
      "import { Queue, Worker } from \"bullmq\";",
      "const connection = { url: config.REDIS_URL };",
      "export const emailQueue = new Queue(\"email\", { connection });",
      "",
      "// In the booking service (the producer): record the work, don't do it.",
      "await emailQueue.add(\"booking-confirmed\", { bookingId: booking.id }, {",
      "  attempts: 5,",
      "  backoff: { type: \"exponential\", delay: 1000 },   // 1 s, 2 s, 4 s, 8 s…",
      "  removeOnComplete: true,",
      "});",
      "",
      "// src/worker.ts: a separate process (npm run worker), scaled on its own.",
      "new Worker(\"email\", async (job) => {",
      "  const booking = await bookingsRepo.find(job.data.bookingId);",
      "  await mailer.send(booking.student.email, confirmationEmail(booking));",
      "}, { connection, concurrency: 10 });",
      "```",
      "",
      "Put in jobs: emails and notifications, PDFs and image resizing, calls to slow or unreliable services, anything that can be retried. Keep in the request: whatever the response depends on (saving the booking itself).",
      "",
      "Choices: **BullMQ** on Redis is the common Node choice. **pg-boss** and **Graphile Worker** keep jobs in Postgres, so a job can be added in the same transaction as the booking (no lost or phantom jobs: the outbox idea from Chapter 6). Clouds offer SQS, Cloud Tasks or Inngest/Trigger.dev as services."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A queue with retries",
      intro: "Three confirmation emails are queued. The pretend provider fails bo's mail twice and zed's every time. Right now one failure crashes the whole drain. " + GUIDED_TAIL,
      starterCode: [JOB_TOP, QUEUE_0, JOB_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "One failure doesn't stop the rest",
          instructions: "Store each job as `{ data, attempts: 0 }`. In `drain`, add 1 to `attempts`, run the handler in a `try`, and on failure push the job to a `failed` list (returned by `failed()`). The crash line disappears; the end becomes **sent: ana@example.test** and **failed: bo@example.test after 1, zed@example.test after 1**.",
          codeChecks: [{ pattern: "attempts", message: "Count attempts on each job." }],
          hints: ["jobs.push({ data, attempts: 0 });", "try { await handler(job.data); } catch (e) { failed.push(job); }"],
          solution: [JOB_TOP, QUEUE_1, JOB_MAIN].join("\n\n"),
        },
        {
          title: "Retry up to 3 times",
          instructions: "Give `createQueue` an option `maxAttempts = 3`. Drain with `while (jobs.length)`, taking jobs with `shift()`; a failed job goes back on the queue until it has had `maxAttempts` tries, then to `failed`. bo gets through on the third try: **sent: ana@example.test, bo@example.test** and **failed: zed@example.test after 3**.",
          codeChecks: [{ pattern: "maxAttempts", message: "Add a maxAttempts option." }],
          hints: ["while (jobs.length) { const job = jobs.shift(); … }", "if (job.attempts < maxAttempts) jobs.push(job); else failed.push(job);"],
          solution: [JOB_TOP, QUEUE_2, JOB_MAIN].join("\n\n"),
        },
        {
          title: "Exponential backoff",
          instructions: "Retrying at once usually fails again. Before re-queueing, work out the wait a real queue would use, `1000 * 2 ** (job.attempts - 1)` ms, and print `retry <to> in <delay> ms`. You'll see 1000 then 2000 for each retried address. (Here we only print it; BullMQ actually waits.)",
          codeChecks: [{ pattern: "2 \\*\\* ", message: "Compute the delay with 2 ** (attempts - 1)." }],
          hints: ["const delay = 1000 * 2 ** (job.attempts - 1);", "console.log(\"retry \" + job.data.to + \" in \" + delay + \" ms\");"],
          solution: [JOB_TOP, QUEUE_3, JOB_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## At least once: make jobs idempotent",
      "",
      "Queues deliver **at least once**: a worker can finish the work and crash before marking the job done, and the job runs again. So a job must be safe to repeat: check whether the email was already sent (`booking.confirmationSentAt`), use the provider's idempotency key, `upsert` instead of `create`. Jobs that fail every attempt land in a **failed (dead-letter) list**: alert on it, look at why, fix, and retry them.",
      "",
      "Add **jitter** (a random part) to backoff in production so a thousand failed jobs don't all retry in the same second.",
      "",
      "## Scheduled jobs",
      "",
      "Reminders the day before a session, a nightly cleanup of expired sessions, a weekly report: use repeatable jobs (`queue.upsertJobScheduler(\"reminders\", { pattern: \"0 * * * *\" }, …)`) or your host's cron (Vercel Cron, a Kubernetes CronJob). Make sure only **one** instance runs each schedule.",
      "",
      "## Summary",
      "",
      "- Queue slow or unreliable work; answer the request at once.",
      "- Workers are separate processes with their own scaling.",
      "- Retries with exponential backoff and jitter; a dead-letter list for the rest.",
      "- At-least-once delivery means idempotent jobs."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "multi",
      prompt: "Which belong in a background job rather than the request?",
      options: ["Sending the confirmation email", "Saving the booking the response depends on", "Building a PDF receipt", "Resizing an uploaded photo"],
      answer: [0, 2, 3],
      explanation: "The response needs the saved booking; the rest can follow.",
      hints: ["What does the response need?", "Only the saved booking."],
    },
    {
      kind: "output",
      code: js(`
console.log([1, 2, 3, 4].map((attempt) => 1000 * 2 ** (attempt - 1)).join(" "));
`),
      options: ["1000 2000 4000 8000", "1000 2000 3000 4000", "2000 4000 8000 16000", "1000 1000 1000 1000"],
      explanation: "Each retry waits twice as long as the last.",
      hints: ["2 ** 0 is 1.", "Doubling."],
    },
    {
      kind: "choice",
      prompt: "What does \"at-least-once delivery\" mean for a job?",
      options: ["It never runs", "It may run more than once, so it must be safe to repeat", "It runs exactly once, guaranteed", "It runs only at night"],
      answer: 1,
      explanation: "Hence idempotent jobs.",
      hints: ["At least… could be more.", "Repeats happen."],
    },
    {
      kind: "choice",
      prompt: "Where does a BullMQ worker usually run?",
      options: ["Inside the browser", "In a separate process (or container) from the web server", "Inside Redis", "In the database"],
      answer: 1,
      explanation: "So slow jobs don't slow requests, and each scales on its own.",
      hints: ["Separate from requests.", "Its own process."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const log = [];
let calls = 0;
const flaky = async () => { calls++; if (calls < 3) throw new Error("down"); return "ok"; };
async function withRetry(fn, max) {
  for (let attempt = 1; ; attempt++) {
    try { return await fn(); } catch (e) { log.push(attempt); if (attempt >= max) throw e; }
  }
}
async function main() {
  console.log(await withRetry(flaky, 5), log);
  calls = -10;
  log.length = 0;
  await withRetry(flaky, 2).catch((e) => console.log(e.message, log));
}
main();
`),
      options: ["ok [ 1, 2 ]\ndown [ 1, 2 ]", "ok [ 1, 2, 3 ]\ndown [ 1, 2 ]", "ok [ 1, 2 ]\ndown [ 1 ]", "ok []\ndown [ 1, 2 ]"],
      explanation: "The first call succeeds on try 3 after two failures; the second gives up after 2.",
    },
    {
      kind: "mistake",
      code: js(`
const sentTo = [];
const booking = { id: "b1", email: "ana@example.test", confirmedAt: null };
async function confirmJob(b) {
  sentTo.push(b.email);
  b.confirmedAt = 1;
}
async function main() {
  await confirmJob(booking);
  await confirmJob(booking); // the queue delivered it twice
  console.log(sentTo.length);
}
main();
`),
      wrongLine: 4,
      fixed: "  if (b.confirmedAt) return; sentTo.push(b.email);",
      explanation: "The job isn't idempotent: a second delivery sends a second email. Check whether it was already done.",
    },
    {
      kind: "choice",
      prompt: "Why add random jitter to retry delays?",
      options: ["To make debugging harder", "So many failed jobs don't all retry at the same moment and overload the service again", "Redis requires it", "To save memory"],
      answer: 1,
      explanation: "Spread the retries out.",
    },
    {
      kind: "choice",
      prompt: "What's an advantage of a Postgres-based queue (pg-boss, Graphile Worker)?",
      options: [
        "It's always faster than Redis",
        "A job can be added in the same transaction as the data change, so you never get a booking without its job (or a job without its booking)",
        "It doesn't need a worker",
        "It never retries",
      ],
      answer: 1,
      explanation: "One database, one transaction.",
    },
    {
      kind: "write",
      prompt: "Write `backoff(attempt, base, max)`: the delay before retry number `attempt` (1-based), `base * 2 ** (attempt - 1)`, but never more than `max`.",
      starter: js(`
function backoff(attempt, base, max) {
  // your code
}
`) + "\n",
      solution: js(`
function backoff(attempt, base, max) {
  return Math.min(base * 2 ** (attempt - 1), max);
}
`),
      tests: [
        { call: "console.log(backoff(1, 1000, 30000), backoff(3, 1000, 30000));" },
        { call: "console.log(backoff(10, 1000, 30000), backoff(2, 500, 800));" },
        { call: "console.log([1, 2, 3, 4, 5, 6].map((a) => backoff(a, 100, 1000)).join(\",\"));", hidden: true },
      ],
      explanation: "A cap keeps late retries from waiting hours.",
    },
    {
      kind: "choice",
      prompt: "A job has failed all 5 attempts. What should happen?",
      options: ["Delete it silently", "Keep it in a failed (dead-letter) list, alert someone, and retry it after a fix", "Retry it forever", "Crash the worker"],
      answer: 1,
      explanation: "Failures need a person to look at them.",
    },
    {
      kind: "multi",
      prompt: "You run three copies of your API. Which jobs need care so only one copy runs them?",
      options: ["A nightly cleanup scheduled with setInterval in the API process", "An hourly reminder cron", "Email jobs taken from a shared BullMQ queue", "A weekly report"],
      answer: [0, 1, 3],
      explanation: "A shared queue hands each job to one worker; timers in every process would run three times.",
    },
    {
      kind: "choice",
      prompt: "The booking route awaits the email provider and it takes 4 seconds. What's the best fix?",
      options: ["A bigger server", "Queue the email and answer the request right away", "Remove the email", "Increase the HTTP timeout"],
      answer: 1,
      explanation: "The student doesn't need to wait for the email.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const UP_TOP = js(`
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const SECRET = "dev-storage-secret";
async function hmac(text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
}

const ALLOWED = { "image/jpeg": ".jpg", "image/png": ".png", "application/pdf": ".pdf" };
const MAX_BYTES = 5 * 1024 * 1024;
let nextId = 1; // real: crypto.randomUUID()
`);
const PLAN_0 = js(`
async function planUpload(userId, file) {
  return { key: "uploads/" + userId + "/" + nextId++ };
}
`);
const PLAN_1 = js(`
async function planUpload(userId, file) {
  const ext = ALLOWED[file.type];
  if (!ext) throw new Error("Type not allowed: " + file.type);
  if (file.size > MAX_BYTES) throw new Error("Too large: max 5 MB");
  return { key: "uploads/" + userId + "/" + nextId++ + ext };
}
`);
const SIGN_0 = js(`
async function signUrl(key, expires) {
  return "https://files.example.test/" + key; // step 2
}

async function verifyUrl(url, now) {
  return true; // steps 2 and 3
}
`);
const SIGN_2 = js(`
async function signUrl(key, expires) {
  const sig = await hmac(key + ":" + expires);
  return "https://files.example.test/" + key + "?expires=" + expires + "&sig=" + sig;
}

async function verifyUrl(url, now) {
  const u = new URL(url);
  const key = u.pathname.slice(1);
  const expires = u.searchParams.get("expires");
  return u.searchParams.get("sig") === (await hmac(key + ":" + expires));
}
`);
const SIGN_3 = js(`
async function signUrl(key, expires) {
  const sig = await hmac(key + ":" + expires);
  return "https://files.example.test/" + key + "?expires=" + expires + "&sig=" + sig;
}

async function verifyUrl(url, now) {
  const u = new URL(url);
  const key = u.pathname.slice(1);
  const expires = u.searchParams.get("expires");
  if (now >= Number(expires)) return false;
  return u.searchParams.get("sig") === (await hmac(key + ":" + expires));
}
`);
const UP_MAIN = js(`
async function main() {
  const files = [{ type: "image/png", size: 200000 }, { type: "image/svg+xml", size: 1000 }, { type: "image/jpeg", size: 9000000 }];
  for (const file of files) {
    try {
      console.log("ok", (await planUpload("ana", file)).key);
    } catch (e) {
      console.log("refused:", e.message);
    }
  }
  const url = await signUrl("uploads/ana/1.png", 1000);
  const forged = url.replace("/ana/", "/bo/");
  console.log(await verifyUrl(url, 500), await verifyUrl(forged, 500), await verifyUrl(url, 2000));
}
main();
`);

const L3: LessonSource = {
  title: "3. File Uploads",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Tutors upload a photo; students hand in a PDF. Files don't belong in Postgres (they bloat backups and slow queries) or on the server's disk (it vanishes on redeploy and isn't shared between servers). They go to **object storage**: Amazon S3, Cloudflare R2, Google Cloud Storage, Supabase Storage. The database keeps only the file's key.",
      "",
      "**You will learn:**",
      "- uploading through your server vs straight to storage with a **presigned URL**",
      "- checking type and size, naming keys, private files",
      "- how signed URLs work, by building one"
    ),
    md(
      "## Two ways in",
      "",
      "**Through your API** (fine for small files): `multer` parses `multipart/form-data`, you check the file, and stream it to storage.",
      "",
      "```ts",
      "import multer from \"multer\";",
      "const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024 } });",
      "router.post(\"/me/photo\", requireUser, upload.single(\"photo\"), async (req, res) => {",
      "  if (![\"image/jpeg\", \"image/png\"].includes(req.file!.mimetype)) throw new HttpError(415, \"JPEG or PNG only\");",
      "  const key = `photos/${req.user.id}/${crypto.randomUUID()}.jpg`;",
      "  await s3.send(new PutObjectCommand({ Bucket: config.BUCKET, Key: key, Body: req.file!.buffer, ContentType: req.file!.mimetype }));",
      "  await usersRepo.update(req.user.id, { photoKey: key });",
      "  res.status(201).json({ key });",
      "});",
      "```",
      "",
      "**Straight to storage** (better for anything big): the API checks the request and answers with a short-lived **presigned URL**; the browser `PUT`s the file to that URL; then it tells the API the upload is done. Your server never carries the bytes, so large files don't tie up memory or hit request time limits.",
      "",
      "```ts",
      "import { getSignedUrl } from \"@aws-sdk/s3-request-presigner\";",
      "const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key: key, ContentType: type }), { expiresIn: 300 });",
      "```",
      "",
      "A presigned URL carries an **expiry** and a **signature** (an HMAC, as in Chapter 5) over what it allows. Change the key or the expiry and the signature no longer matches."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Plan and sign an upload",
      intro: "`planUpload` decides where a user's file goes; `signUrl` and `verifyUrl` are a tiny version of what S3 does with presigned URLs, using `hmac` from Chapter 5. " + GUIDED_TAIL,
      starterCode: [UP_TOP, PLAN_0, SIGN_0, UP_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Check type and size",
          instructions: "In `planUpload`, refuse types not in `ALLOWED` with `Type not allowed: <type>`, and files over `MAX_BYTES` with `Too large: max 5 MB`; add the type's extension to the key. The first three lines become **ok uploads/ana/1.png**, then the two refusals.",
          codeChecks: [{ pattern: "MAX_BYTES", message: "Compare the size with MAX_BYTES." }],
          hints: ["const ext = ALLOWED[file.type]; if (!ext) throw new Error(\"Type not allowed: \" + file.type);", "return { key: \"uploads/\" + userId + \"/\" + nextId++ + ext };"],
          solution: [UP_TOP, PLAN_1, SIGN_0, UP_MAIN].join("\n\n"),
        },
        {
          title: "Sign the URL",
          instructions: "`signUrl(key, expires)` adds `?expires=<expires>&sig=<hmac(key + \":\" + expires)>`. `verifyUrl` reads them back with `new URL(url)` (the key is `pathname` without its first `/`) and checks the signature. A URL changed to point at bo's folder fails: the last line becomes **true false true**.",
          codeChecks: [{ pattern: "searchParams", message: "Read expires and sig with url.searchParams." }],
          hints: ["const u = new URL(url); const key = u.pathname.slice(1);", "return u.searchParams.get(\"sig\") === (await hmac(key + \":\" + expires));"],
          solution: [UP_TOP, PLAN_1, SIGN_2, UP_MAIN].join("\n\n"),
        },
        {
          title: "Expire it",
          instructions: "In `verifyUrl`, return false when `now >= expires`. The last check, at time 2000, fails: **true false false**.",
          codeChecks: [{ pattern: "now >= ", message: "Compare now with expires." }],
          hints: ["if (now >= Number(expires)) return false;", "Put it before the signature check."],
          solution: [UP_TOP, PLAN_1, SIGN_3, UP_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Doing it safely",
      "",
      "- **Never trust the name or type the client sends.** Generate the key yourself (`uploads/<userId>/<uuid>.png`), and after upload check the real type from the file's first bytes (`file-type` package) before using it.",
      "- **Limit size** in the presigned policy (or `limits` in multer), not only in the front end.",
      "- **Private by default.** Keep the bucket private and hand out short-lived signed GET URLs to people allowed to see a file; make only truly public files (tutor photos) public, ideally through a CDN.",
      "- **Process in a job:** resize photos, make thumbnails, scan for malware (lesson 2).",
      "- **Clean up:** files whose upload never completed, and files of deleted users.",
      "",
      "## Summary",
      "",
      "- Files go to object storage; the database stores keys.",
      "- Small files can pass through the API (multer); large ones go straight to storage with presigned URLs.",
      "- Signed URLs = HMAC over key + expiry: tamper or wait, and they fail.",
      "- Check type and size on the server, generate keys yourself, keep buckets private."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Where should a tutor's uploaded photo be stored?",
      options: ["In a Postgres bytea column", "On the API server's disk", "In object storage (S3, R2, …), with its key in the database", "In Redis"],
      answer: 2,
      explanation: "Object storage is cheap, durable and shared; the database keeps a pointer.",
      hints: ["Not the database, not the disk.", "Buckets."],
    },
    {
      kind: "choice",
      prompt: "What's a presigned URL?",
      options: ["A URL with a password in it", "A short-lived URL with a signature that lets someone upload or download one specific object", "A URL shortener", "A redirect to the API"],
      answer: 1,
      explanation: "The signature covers what it allows and until when.",
      hints: ["Signed by whom?", "Your server, with the storage secret."],
    },
    {
      kind: "output",
      code: js(`
const u = new URL("https://files.example.test/uploads/ana/1.png?expires=1000&sig=abc");
console.log(u.pathname.slice(1), u.searchParams.get("expires"), typeof u.searchParams.get("expires"));
`),
      options: ["uploads/ana/1.png 1000 string", "/uploads/ana/1.png 1000 number", "uploads/ana/1.png 1000 number", "1.png 1000 string"],
      explanation: "Search params are always strings.",
      hints: ["slice(1) drops the slash.", "searchParams.get gives text."],
    },
    {
      kind: "choice",
      prompt: "Why send big files straight to storage instead of through your API?",
      options: ["It's required by S3", "Your server doesn't hold the bytes in memory or hit request time limits", "It's more secure in every case", "Browsers can't post to APIs"],
      answer: 1,
      explanation: "The API only signs; storage does the heavy lifting.",
      hints: ["What happens to a 500 MB file in your server?", "Memory and time."],
    },
  ],
  check: [
    {
      kind: "mistake",
      code: js(`
function keyFor(userId, file) {
  return "uploads/" + userId + "/" + file.name;
}
console.log(keyFor("ana", { name: "../bo/photo.png" }));
`),
      wrongLine: 2,
      fixed: "  return \"uploads/\" + userId + \"/\" + \"f1\" + \".png\";",
      explanation: "Using the client's file name lets it pick the path (here someone else's folder) and overwrite files. Generate the key yourself, e.g. with a UUID.",
    },
    {
      kind: "multi",
      prompt: "Which checks belong on the server for an upload?",
      options: ["Size limit", "Allowed types, checked from the file's first bytes after upload", "That the user may upload there", "That the file name ends in .png, trusted as proof of type"],
      answer: [0, 1, 2],
      explanation: "File names and declared types can lie.",
    },
    {
      kind: "output",
      code: js(`
const ALLOWED = ["image/png", "image/jpeg"];
const MAX = 1000;
const check = (f) => (!ALLOWED.includes(f.type) ? "type" : f.size > MAX ? "size" : "ok");
console.log([{ type: "image/png", size: 1000 }, { type: "image/gif", size: 10 }, { type: "image/jpeg", size: 1001 }].map(check));
`),
      options: ["[ 'ok', 'type', 'size' ]", "[ 'size', 'type', 'size' ]", "[ 'ok', 'type', 'ok' ]", "[ 'ok', 'size', 'size' ]"],
      explanation: "Exactly the limit is allowed; gif isn't in the list.",
    },
    {
      kind: "choice",
      prompt: "Students' hand-in PDFs should be readable only by them and their tutor. How?",
      options: ["A public bucket with long random names", "A private bucket, and short-lived signed GET URLs issued after a permission check", "Email them", "Store them in localStorage"],
      answer: 1,
      explanation: "Hard-to-guess isn't the same as private.",
    },
    {
      kind: "write",
      prompt: "Write `photoKey(userId, type, id)` returning `photos/<userId>/<id>.jpg` or `.png` for `image/jpeg` / `image/png`, and throwing `new Error(\"Unsupported type\")` for anything else.",
      starter: js(`
function photoKey(userId, type, id) {
  // your code
}
`) + "\n",
      solution: js(`
function photoKey(userId, type, id) {
  const ext = { "image/jpeg": ".jpg", "image/png": ".png" }[type];
  if (!ext) throw new Error("Unsupported type");
  return "photos/" + userId + "/" + id + ext;
}
`),
      tests: [
        { call: 'console.log(photoKey("ana", "image/png", "u1"), photoKey("bo", "image/jpeg", "u2"));' },
        { call: 'try { photoKey("ana", "image/svg+xml", "u3"); } catch (e) { console.log(e.message); }' },
        { call: 'try { photoKey("ana", "text/html", "x"); } catch (e) { console.log(e.message); } console.log(photoKey("z", "image/jpeg", "9"));', hidden: true },
      ],
      explanation: "An allow-list of types, and a key you build yourself.",
    },
    {
      kind: "output",
      code: js(`
const enc = new TextEncoder();
async function sig(text) {
  const key = await crypto.subtle.importKey("raw", enc.encode("s"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)))[0];
}
async function main() {
  const a = await sig("uploads/ana/1.png:1000");
  const b = await sig("uploads/ana/1.png:1000");
  const c = await sig("uploads/ana/1.png:9999");
  console.log(a === b, a === c || "differs");
}
main();
`),
      options: ["true differs", "true true", "false differs", "false true"],
      explanation: "Same input, same signature; changing the expiry changes it (these first bytes happen to differ).",
    },
    {
      kind: "choice",
      prompt: "After a direct-to-storage upload, how does your API learn the file arrived?",
      options: ["It doesn't need to", "The browser calls the API (\"upload complete\", with the key), or storage sends an event; the API then checks and records it", "It polls the bucket every second", "The presigned URL calls it"],
      answer: 1,
      explanation: "Then a job can process the file.",
    },
    {
      kind: "choice",
      prompt: "Why resize uploaded photos in a background job?",
      options: ["Jobs are more secure", "Image processing is slow; the upload response shouldn't wait for it", "Resizing is impossible in a route", "To use more memory"],
      answer: 1,
      explanation: "Lesson 2's rule: slow work goes to a queue.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const HOOK_TOP = js(`
const express = require("express");
const request = require("supertest");

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const SECRET = "whsec_dev_only";
async function sign(text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
}
function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

let now = 1100; // seconds, a pretend clock
const paid = [];
const app = express();
`);
const HOOK_0 = js(`
app.post("/webhooks/payments", express.json(), (req, res) => {
  paid.push(req.body.data.bookingId);
  res.json({ received: true });
});
`);
const HOOK_1 = js(`
app.post("/webhooks/payments", express.text({ type: "application/json" }), async (req, res) => {
  const parts = Object.fromEntries((req.get("Webhook-Signature") ?? "").split(",").map((p) => p.split("=")));
  const expected = await sign(parts.t + "." + req.body);
  if (!parts.v1 || !sameText(parts.v1, expected)) return res.status(400).json({ error: "Bad signature" });
  const event = JSON.parse(req.body);
  paid.push(event.data.bookingId);
  res.json({ received: true });
});
`);
const HOOK_2 = js(`
app.post("/webhooks/payments", express.text({ type: "application/json" }), async (req, res) => {
  const parts = Object.fromEntries((req.get("Webhook-Signature") ?? "").split(",").map((p) => p.split("=")));
  const expected = await sign(parts.t + "." + req.body);
  if (!parts.v1 || !sameText(parts.v1, expected)) return res.status(400).json({ error: "Bad signature" });
  if (now - Number(parts.t) > 300) return res.status(400).json({ error: "Too old" });
  const event = JSON.parse(req.body);
  paid.push(event.data.bookingId);
  res.json({ received: true });
});
`);
const HOOK_3 = js(`
const handled = new Set(); // real: a table with a unique event id

app.post("/webhooks/payments", express.text({ type: "application/json" }), async (req, res) => {
  const parts = Object.fromEntries((req.get("Webhook-Signature") ?? "").split(",").map((p) => p.split("=")));
  const expected = await sign(parts.t + "." + req.body);
  if (!parts.v1 || !sameText(parts.v1, expected)) return res.status(400).json({ error: "Bad signature" });
  if (now - Number(parts.t) > 300) return res.status(400).json({ error: "Too old" });
  const event = JSON.parse(req.body);
  if (handled.has(event.id)) return res.json({ received: true, duplicate: true });
  handled.add(event.id);
  paid.push(event.data.bookingId);
  res.json({ received: true });
});
`);
const HOOK_MAIN = js(`
// Plays the payment provider: signs "t.body" and posts it.
async function deliver(event, { tamper = false, signature, t = 1000 } = {}) {
  const body = JSON.stringify(event);
  const header = signature ?? "t=" + t + ",v1=" + (await sign(t + "." + body));
  const sent = tamper ? body.replace("b1", "b9") : body;
  const r = await request(app).post("/webhooks/payments").set("Content-Type", "application/json").set("Webhook-Signature", header).send(sent);
  return r.status + " " + JSON.stringify(r.body);
}
const event = (id, bookingId) => ({ id, type: "payment.succeeded", data: { bookingId } });

async function main() {
  console.log("valid   ", await deliver(event("evt_1", "b1")));
  console.log("tampered", await deliver(event("evt_2", "b1"), { tamper: true }));
  console.log("forged  ", await deliver(event("evt_3", "b3"), { signature: "t=1000,v1=00ff" }));
  console.log("old     ", await deliver(event("evt_4", "b4"), { t: 100 }));
  console.log("again   ", await deliver(event("evt_1", "b1")));
  console.log("paid:", paid.join(", "));
}
main();
`);

const L4: LessonSource = {
  title: "4. Webhooks",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Your API calls other services; sometimes they need to call you. When a student pays, the payment provider (Stripe, Midtrans, Xendit) tells your API with a **webhook**: an HTTP POST to a URL you registered, describing the event. Anyone on the internet can POST to that URL, so you must prove each request really came from the provider, and cope with the provider sending the same event twice, late, or out of order.",
      "",
      "**You will learn:**",
      "- verifying a webhook's signature over the raw body",
      "- refusing old (replayed) events",
      "- idempotent handling by event id",
      "- answering fast, and sending webhooks of your own"
    ),
    md(
      "## How providers sign webhooks",
      "",
      "Most use the same idea: a shared secret, and an HMAC over a timestamp plus the **exact bytes** of the body, sent in a header.",
      "",
      "```text",
      "POST /webhooks/payments",
      "Content-Type: application/json",
      "Webhook-Signature: t=1766140800,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd",
      "",
      "{\"id\":\"evt_1\",\"type\":\"payment.succeeded\",\"data\":{\"bookingId\":\"b1\"}}",
      "```",
      "",
      "Your route recomputes `HMAC(secret, t + \".\" + body)` and compares. It must use the body **as received**: if `express.json()` parses it first and you `JSON.stringify` it back, spacing or key order can differ and the signature fails. So the webhook route gets the raw body (`express.raw()` or `express.text()`) and parses it after checking. With Stripe's library:",
      "",
      "```ts",
      "router.post(\"/webhooks/stripe\", express.raw({ type: \"application/json\" }), async (req, res) => {",
      "  const event = stripe.webhooks.constructEvent(req.body, req.get(\"Stripe-Signature\")!, config.STRIPE_WEBHOOK_SECRET);",
      "  await paymentsQueue.add(event.type, event);   // do the work in a job",
      "  res.json({ received: true });",
      "});",
      "```",
      "",
      "Register webhook routes **before** `app.use(express.json())`, or the JSON parser takes the body first."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A safe webhook receiver",
      intro: "`deliver` plays the payment provider. It sends a valid event, a tampered one, one with a forged signature, one signed long ago, and the first event again. Right now the route believes them all. " + GUIDED_TAIL,
      starterCode: [HOOK_TOP, HOOK_0, HOOK_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Check the signature on the raw body",
          instructions: "Use `express.text({ type: \"application/json\" })` so `req.body` is the raw text. Split the `Webhook-Signature` header (`t=…,v1=…`) into parts, compute `sign(parts.t + \".\" + req.body)`, and answer **400** `{ error: \"Bad signature\" }` unless `parts.v1` matches (use `sameText`). Only then `JSON.parse` the body. Tampered and forged get 400; **paid: b1, b4, b1**.",
          codeChecks: [{ pattern: "express\\.text\\(", message: "Read the raw body with express.text." }],
          hints: ["const parts = Object.fromEntries((req.get(\"Webhook-Signature\") ?? \"\").split(\",\").map((p) => p.split(\"=\")));", "if (!parts.v1 || !sameText(parts.v1, expected)) return res.status(400).json({ error: \"Bad signature\" });"],
          solution: [HOOK_TOP, HOOK_1, HOOK_MAIN].join("\n\n"),
        },
        {
          title: "Refuse old events",
          instructions: "Someone who captured a real webhook could send it again later. After the signature check, answer **400** `{ error: \"Too old\" }` when `now - t` is more than 300 seconds. The old event is refused: **paid: b1, b1**.",
          codeChecks: [{ pattern: "300", message: "Allow at most 300 seconds." }],
          hints: ["if (now - Number(parts.t) > 300) return res.status(400).json({ error: \"Too old\" });", "The timestamp is signed too, so it can't be changed."],
          solution: [HOOK_TOP, HOOK_2, HOOK_MAIN].join("\n\n"),
        },
        {
          title: "Handle each event once",
          instructions: "Providers retry, so the same event can arrive twice. Keep a `Set` of handled event ids; for a repeat, answer `{ received: true, duplicate: true }` without paying again. The last line becomes **paid: b1**.",
          codeChecks: [{ pattern: "duplicate", message: "Answer duplicate: true for a repeated event." }],
          hints: ["const handled = new Set();", "if (handled.has(event.id)) return res.json({ received: true, duplicate: true }); handled.add(event.id);"],
          solution: [HOOK_TOP, HOOK_3, HOOK_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## More rules for receiving",
      "",
      "- **Answer 2xx quickly** (within a few seconds), then do the work in a job. Slow answers count as failures and get retried.",
      "- **Don't rely on order.** `payment.refunded` can arrive before `payment.succeeded`. Store each event, and when in doubt fetch the current state from the provider's API.",
      "- **Store handled event ids** in a table with a unique constraint, inside the same transaction as the work.",
      "- **Test locally** with the provider's CLI (`stripe listen --forward-to localhost:3000/webhooks/stripe`) or a tunnel.",
      "",
      "## Sending webhooks",
      "",
      "If TutorBook tells other systems about bookings, do what good providers do: sign each delivery, include an event id and timestamp, retry failures with backoff from a queue, record each delivery attempt, and let receivers see and replay them.",
      "",
      "## Summary",
      "",
      "- Verify an HMAC over the timestamp and the raw body, in constant time.",
      "- Refuse events older than a few minutes.",
      "- Idempotent by event id; answer fast and queue the work.",
      "- Webhook routes come before the JSON parser."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "What is a webhook?",
      options: ["A React hook", "An HTTP request another service sends to your URL when something happens", "A database trigger", "A cron job"],
      answer: 1,
      explanation: "The provider calls you, instead of you polling it.",
      hints: ["Who calls whom?", "The provider calls your API."],
    },
    {
      kind: "output",
      code: js(`
const header = "t=1766140800,v1=abc123";
const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
console.log(parts.t, parts.v1, typeof parts.t);
`),
      options: ["1766140800 abc123 string", "1766140800 abc123 number", "t=1766140800 v1=abc123 string", "undefined undefined undefined"],
      explanation: "Split on commas, then on =; the values stay strings.",
      hints: ["Two pairs.", "Strings."],
    },
    {
      kind: "choice",
      prompt: "Why must the signature be checked on the raw body, not on JSON.stringify(req.body)?",
      options: ["Raw bodies are faster", "Re-serialising can change spacing or key order, so the bytes (and the HMAC) no longer match what was signed", "JSON.stringify is insecure", "Express forbids it"],
      answer: 1,
      explanation: "The signature covers exact bytes.",
      hints: ["Is the re-stringified text always identical?", "Not always."],
    },
    {
      kind: "choice",
      prompt: "The same payment event arrives twice. What should your handler do the second time?",
      options: ["Process it again", "Recognise its event id and answer 2xx without processing again", "Return 500 so it stops", "Return 409"],
      answer: 1,
      explanation: "A non-2xx answer makes the provider retry again.",
      hints: ["Should the student be credited twice?", "No: skip it."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const raw = '{"b":2, "a":1}';
const again = JSON.stringify(JSON.parse(raw));
console.log(again, again === raw);
`),
      options: ["{\"b\":2,\"a\":1} false", "{\"a\":1,\"b\":2} false", "{\"b\":2, \"a\":1} true", "{\"b\":2,\"a\":1} true"],
      explanation: "Key order survives, but the space doesn't: the bytes differ, so a signature over the raw text would fail.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/webhooks/payments", express.text({ type: "application/json" }), (req, res) => {
  res.json({ bodyType: typeof req.body });
});
request(app).post("/webhooks/payments").set("Content-Type", "application/json").send('{"id":"evt_1"}').then((r) => console.log(r.body.bodyType));
`),
      wrongLine: 4,
      fixed: "app.use((req, res, next) => (req.path.startsWith(\"/webhooks\") ? next() : express.json()(req, res, next)));",
      explanation: "The global JSON parser runs first and turns the body into an object, so the webhook route never sees the raw text. Skip it for webhooks (or mount webhook routes before it).",
    },
    {
      kind: "multi",
      prompt: "Which make a webhook receiver safe?",
      options: ["Verifying the HMAC signature", "Refusing timestamps older than a few minutes", "Trusting requests that come from the provider's IP range only", "Ignoring event ids already handled"],
      answer: [0, 1, 3],
      explanation: "IP allow-lists can help, but on their own they're not proof.",
    },
    {
      kind: "choice",
      prompt: "Your handler takes 20 seconds to generate a receipt PDF. What happens, and what's the fix?",
      options: [
        "Nothing; providers wait forever",
        "The provider times out, counts it as failed and retries, so the work repeats; answer 200 at once and do the PDF in a job",
        "The PDF gets smaller",
        "Return 202 after the PDF",
      ],
      answer: 1,
      explanation: "Answer fast, work in the background.",
    },
    {
      kind: "output",
      code: js(`
const now = 2000;
const ok = (t) => now - t <= 300;
console.log([1700, 1699, 2000, 2400].map(ok));
`),
      options: ["[ true, false, true, true ]", "[ true, true, true, false ]", "[ false, false, true, true ]", "[ true, false, true, false ]"],
      explanation: "1700 is exactly 300 s ago (allowed); 1699 isn't; a timestamp in the future passes this check (some providers also limit that).",
    },
    {
      kind: "write",
      prompt: "Write `parseSignature(header)` returning `{ t: <number>, v1: <string> }` from a header like `\"t=1000,v1=abc\"`, or `null` when either part is missing or `t` isn't a number.",
      starter: js(`
function parseSignature(header) {
  // your code
}
`) + "\n",
      solution: js(`
function parseSignature(header) {
  const parts = Object.fromEntries((header ?? "").split(",").map((p) => p.split("=")));
  const t = Number(parts.t);
  if (!parts.t || !parts.v1 || Number.isNaN(t)) return null;
  return { t, v1: parts.v1 };
}
`),
      tests: [
        { call: 'console.log(parseSignature("t=1000,v1=abc"));' },
        { call: 'console.log(parseSignature("v1=abc"), parseSignature("t=x,v1=abc"), parseSignature(undefined));' },
        { call: 'console.log(parseSignature("t=5,v1=ff,v0=old"), parseSignature("t=5"));', hidden: true },
      ],
      explanation: "Treat a malformed header as a bad signature.",
    },
    {
      kind: "choice",
      prompt: "payment.refunded arrives before payment.succeeded for the same payment. What's a robust approach?",
      options: ["Assume events are always in order", "Store events and make decisions from the latest known state (or fetch it from the provider's API)", "Drop the refund", "Return 409 to the provider"],
      answer: 1,
      explanation: "Webhooks don't guarantee order.",
    },
    {
      kind: "choice",
      prompt: "How do you try webhooks against your laptop's API?",
      options: ["You can't", "Use the provider's CLI to forward events (or a tunnel like ngrok) to localhost", "Deploy every change", "Ask the provider to call 127.0.0.1"],
      answer: 1,
      explanation: "e.g. stripe listen --forward-to localhost:3000/webhooks/stripe.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const RT_MAIN = js(`
const hub = createHub();
const inbox = { ana: [], bo: [] };
const offAna = hub.subscribe("ana", (frame) => inbox.ana.push(frame));
hub.subscribe("bo", (frame) => inbox.bo.push(frame));

hub.publish("booking.created", { bookingId: "b1" }, "ana");
hub.publish("slot.taken", { slot: "Mon 10:00" }); // for everyone
offAna(); // ana's tab loses its connection
hub.publish("booking.cancelled", { bookingId: "b1" }, "ana");
hub.subscribe("ana", (frame) => inbox.ana.push(frame), 2); // reconnects with Last-Event-ID: 2

console.log("ana:", JSON.stringify(inbox.ana));
console.log("bo:", JSON.stringify(inbox.bo));
`);
const HUB_0 = js(`
function sseFrame(id, type, data) {
  return JSON.stringify(data); // step 1
}

function createHub() {
  const subscribers = [];
  let nextId = 1;
  return {
    subscribe(userId, send, lastEventId) {
      subscribers.push({ userId, send });
      return () => {}; // step 2
    },
    publish(type, data, toUserId) {
      const id = nextId++;
      for (const s of subscribers) s.send(sseFrame(id, type, data));
    },
  };
}
`);
const FRAME = js(`
function sseFrame(id, type, data) {
  return "id: " + id + "\\nevent: " + type + "\\ndata: " + JSON.stringify(data) + "\\n\\n";
}
`);
const HUB_1 = js(`
function createHub() {
  const subscribers = [];
  let nextId = 1;
  return {
    subscribe(userId, send, lastEventId) {
      subscribers.push({ userId, send });
      return () => {}; // step 2
    },
    publish(type, data, toUserId) {
      const id = nextId++;
      for (const s of subscribers) {
        if (toUserId === undefined || s.userId === toUserId) s.send(sseFrame(id, type, data));
      }
    },
  };
}
`);
const HUB_2 = js(`
function createHub() {
  const subscribers = new Set();
  let nextId = 1;
  return {
    subscribe(userId, send, lastEventId) {
      const sub = { userId, send };
      subscribers.add(sub);
      return () => subscribers.delete(sub);
    },
    publish(type, data, toUserId) {
      const id = nextId++;
      for (const s of subscribers) {
        if (toUserId === undefined || s.userId === toUserId) s.send(sseFrame(id, type, data));
      }
    },
  };
}
`);
const HUB_3 = js(`
function createHub() {
  const subscribers = new Set();
  const history = []; // real: the last few minutes, in Redis or the database
  let nextId = 1;
  const isFor = (event, userId) => event.toUserId === undefined || event.toUserId === userId;
  return {
    subscribe(userId, send, lastEventId) {
      if (lastEventId !== undefined) {
        for (const e of history) if (e.id > lastEventId && isFor(e, userId)) send(sseFrame(e.id, e.type, e.data));
      }
      const sub = { userId, send };
      subscribers.add(sub);
      return () => subscribers.delete(sub);
    },
    publish(type, data, toUserId) {
      const event = { id: nextId++, type, data, toUserId };
      history.push(event);
      for (const s of subscribers) if (isFor(event, s.userId)) s.send(sseFrame(event.id, type, data));
    },
  };
}
`);

const L5: LessonSource = {
  title: "5. Real-Time Updates",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Two students look at the same tutor's slots. One books Monday 10:00. The other should see it disappear without reloading. HTTP is request-and-answer, so the server can't speak first, unless the browser keeps a connection open. **Server-Sent Events** (SSE) and **WebSockets** do that.",
      "",
      "**You will learn:**",
      "- polling, SSE and WebSockets: which to use",
      "- SSE in Express, and its wire format",
      "- sending events to the right users, and catching up after a reconnect",
      "- running real-time on several servers, and on serverless hosts"
    ),
    md(
      "## The options",
      "",
      "| | Polling | Server-Sent Events | WebSockets |",
      "| --- | --- | --- | --- |",
      "| Direction | client asks every N seconds | server → client | both ways |",
      "| Protocol | plain HTTP | plain HTTP, `text/event-stream` | its own protocol after an HTTP upgrade |",
      "| Reconnects | n/a | automatic in the browser (`EventSource`), with `Last-Event-ID` | you write it (or Socket.IO does) |",
      "| Good for | rare updates, simplest | notifications, live lists, progress, AI token streams | chat, games, collaborative editing |",
      "",
      "For most API features (\"something changed\"), **SSE is enough** and simpler. Reach for WebSockets (`ws`, Socket.IO) when the client sends a stream of messages too.",
      "",
      "## SSE in Express",
      "",
      "```ts",
      "router.get(\"/events\", requireUser, (req, res) => {",
      "  res.set({ \"Content-Type\": \"text/event-stream\", \"Cache-Control\": \"no-cache\", Connection: \"keep-alive\" });",
      "  res.flushHeaders();",
      "  const lastId = Number(req.get(\"Last-Event-ID\")) || undefined;",
      "  const off = hub.subscribe(req.user.id, (frame) => res.write(frame), lastId);",
      "  const ping = setInterval(() => res.write(\": ping\\n\\n\"), 25000);   // keeps proxies from closing it",
      "  req.on(\"close\", () => { off(); clearInterval(ping); });",
      "});",
      "```",
      "",
      "```js",
      "// In the browser",
      "const events = new EventSource(\"/api/events\", { withCredentials: true });",
      "events.addEventListener(\"slot.taken\", (e) => markTaken(JSON.parse(e.data).slot));",
      "```",
      "",
      "Each event is a few `field: value` lines ending with a blank line: `id`, `event` and `data`. The browser remembers the last `id` and sends it as `Last-Event-ID` when it reconnects, so the server can send what was missed."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "An event hub",
      intro: "`createHub` keeps the open connections; `publish` sends an event to everyone or to one user. `main` connects ana and bo, publishes three events, drops ana's connection in the middle, and reconnects her. " + GUIDED_TAIL,
      starterCode: [HUB_0, RT_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "SSE frames, to the right user",
          instructions: "Make `sseFrame(id, type, data)` return `\"id: <id>\\nevent: <type>\\ndata: <JSON>\\n\\n\"`, and make `publish` send only to `toUserId`'s connections when it's given. bo no longer gets ana's booking events.",
          codeChecks: [{ pattern: "\"id: \"", message: "Start the frame with \"id: \"." }],
          hints: ["\"id: \" + id + \"\\nevent: \" + type + \"\\ndata: \" + JSON.stringify(data) + \"\\n\\n\"", "if (toUserId === undefined || s.userId === toUserId) s.send(…)"],
          solution: [FRAME, HUB_1, RT_MAIN].join("\n\n"),
        },
        {
          title: "Unsubscribe",
          instructions: "Keep subscribers in a `Set` and return a function that deletes this one. While ana is disconnected, nothing is sent to her: the cancelled event (id 3) is gone from her inbox.",
          codeChecks: [{ pattern: "subscribers\\.delete\\(", message: "Return a function that calls subscribers.delete." }],
          hints: ["const sub = { userId, send }; subscribers.add(sub);", "return () => subscribers.delete(sub);"],
          solution: [FRAME, HUB_2, RT_MAIN].join("\n\n"),
        },
        {
          title: "Catch up after a reconnect",
          instructions: "Store every published event (`{ id, type, data, toUserId }`) in a `history` array. When someone subscribes with a `lastEventId`, first send them the events after it that are meant for them. ana gets the cancelled event back, as id 3.",
          codeChecks: [{ pattern: "history", message: "Keep published events in history." }],
          hints: ["for (const e of history) if (e.id > lastEventId && isFor(e, userId)) send(sseFrame(e.id, e.type, e.data));", "const isFor = (event, userId) => event.toUserId === undefined || event.toUserId === userId;"],
          solution: [FRAME, HUB_3, RT_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Real-time in production",
      "",
      "- **Several servers:** ana may be connected to server 1 while the booking happens on server 2. Publish through **Redis pub/sub** (or Postgres `LISTEN/NOTIFY`) so every server hears every event and forwards it to its own connections.",
      "- **Authorise on connect,** with the session cookie, and send each user only what they may see (lesson 4 of Chapter 5).",
      "- **Serverless hosts** (Vercel functions) aren't built for connections that stay open for hours. Use a long-running server, or a managed service (Pusher, Ably, Supabase Realtime) that the API publishes to.",
      "- **Treat events as hints:** after reconnecting, it's often simplest to refetch the data (TanStack Query's `invalidateQueries`) rather than replay every event.",
      "",
      "## On your laptop: TutorBook API v2",
      "",
      "Grow the API from Chapter 4 with what Chapters 5–7 taught:",
      "",
      "1. **Sign-in and permissions** (Chapter 5): students and tutors with hashed passwords, session cookies, `requireUser`, and `can()` on every booking route; rate-limit `POST /api/login`.",
      "2. **Layers** (Chapter 6): routes, services and repositories per module; a composition root; AppError codes; pino with request ids.",
      "3. **Cache** `GET /api/tutors` and `GET /api/tutors/:id` in Redis (run it with `docker run -p 6379:6379 redis`), invalidated when a tutor changes.",
      "4. **A job:** booking queues a confirmation email with BullMQ; in development the mailer just logs.",
      "5. **Tutor photos:** `POST /api/me/photo` (multer, 2 MB, JPEG/PNG) to a local MinIO or an R2 bucket.",
      "6. **Live slots:** `GET /api/tutors/:id/events` sends `slot.taken` when a slot is booked.",
      "",
      "**Done when:** signing in, booking and cancelling work with `curl` and a cookie jar (`curl -c jar -b jar`), the second `GET /api/tutors` in a row doesn't query Postgres, a booking's email appears in the worker's log, and an open `curl -N` on the events URL prints `slot.taken` when you book from another terminal.",
      "",
      "## Summary",
      "",
      "- Polling for rare changes, SSE for server → client streams, WebSockets for two-way.",
      "- SSE frames: `id`, `event`, `data`, blank line; `Last-Event-ID` lets clients catch up.",
      "- Send each event only to the users it's for; clean up on disconnect.",
      "- Several servers need pub/sub; serverless needs a managed service."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "Which is the simplest way for the server to push \"slot taken\" updates to browsers?",
      options: ["WebSockets with a custom protocol", "Server-Sent Events", "Email", "A cron job"],
      answer: 1,
      explanation: "One-way server → browser over plain HTTP.",
      hints: ["Only the server sends.", "EventSource."],
    },
    {
      kind: "output",
      code: js(`
const frame = "id: 7\\nevent: slot.taken\\ndata: " + JSON.stringify({ slot: "Mon" }) + "\\n\\n";
console.log(frame.split("\\n").filter(Boolean));
`),
      options: [
        "[ 'id: 7', 'event: slot.taken', 'data: {\"slot\":\"Mon\"}' ]",
        "[ 'id: 7', 'event: slot.taken', 'data: {\"slot\":\"Mon\"}', '', '' ]",
        "[ 'id: 7\\nevent: slot.taken' ]",
        "[ 'data: {\"slot\":\"Mon\"}' ]",
      ],
      explanation: "Three lines, then the blank line that ends the event (filtered out here).",
      hints: ["Split on line breaks.", "Empty strings are removed."],
    },
    {
      kind: "choice",
      prompt: "When an EventSource reconnects, how does the server know what it missed?",
      options: ["It doesn't", "The browser sends the last event id it saw in the Last-Event-ID header", "The cookie stores it", "The URL changes"],
      answer: 1,
      explanation: "So events need ids and the server needs recent history.",
      hints: ["A header.", "Last-Event-ID."],
    },
    {
      kind: "choice",
      prompt: "When are WebSockets a better fit than SSE?",
      options: ["For a notification badge", "When the client also streams many messages to the server, as in chat or collaborative editing", "For progress bars", "Never"],
      answer: 1,
      explanation: "SSE is server-to-client only.",
      hints: ["Which direction do messages flow?", "Both."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const subs = new Set();
const sub = (name) => { const s = { name }; subs.add(s); return () => subs.delete(s); };
const offA = sub("a");
sub("b");
const offC = sub("c");
offA();
offA();
offC();
console.log([...subs].map((s) => s.name), subs.size);
`),
      options: ["[ 'b' ] 1", "[ 'a', 'b' ] 2", "[ 'b', 'c' ] 2", "[] 0"],
      explanation: "Deleting twice is harmless; only b is left.",
    },
    {
      kind: "mistake",
      code: js(`
const history = [{ id: 1, to: "ana" }, { id: 2, to: "bo" }, { id: 3, to: "ana" }, { id: 4 }];
function missed(userId, lastId) {
  return history.filter((e) => e.id > lastId).map((e) => e.id);
}
console.log(missed("bo", 1));
`),
      wrongLine: 3,
      fixed: "  return history.filter((e) => e.id > lastId && (e.to === undefined || e.to === userId)).map((e) => e.id);",
      explanation: "The replay sends bo ana's private events. Filter by who each event is for.",
    },
    {
      kind: "choice",
      prompt: "Your API runs on three servers. A booking on server 2 must reach a student connected to server 1. What's needed?",
      options: ["Nothing", "A pub/sub channel (Redis, Postgres LISTEN/NOTIFY) that every server listens to", "Sticky sessions only", "A bigger server"],
      answer: 1,
      explanation: "Each server forwards events to its own connections.",
    },
    {
      kind: "multi",
      prompt: "Which belong in an SSE route?",
      options: ["Content-Type: text/event-stream", "A periodic comment line (\": ping\") to keep the connection alive", "Unsubscribing and clearing timers when the request closes", "res.json() at the end"],
      answer: [0, 1, 2],
      explanation: "The response stays open; you write frames, not one JSON body.",
    },
    {
      kind: "write",
      prompt: "Write `sseFrame(event)` for an object `{ id, type, data }`: the lines `id: …`, `event: …` and `data: <JSON of data>`, each ending with a line break, then one more line break. Leave out the `event:` line when `type` is missing.",
      starter: js(`
function sseFrame(event) {
  // your code
}
`) + "\n",
      solution: js(`
function sseFrame(event) {
  let frame = "id: " + event.id + "\\n";
  if (event.type) frame += "event: " + event.type + "\\n";
  return frame + "data: " + JSON.stringify(event.data) + "\\n\\n";
}
`),
      tests: [
        { call: 'console.log(JSON.stringify(sseFrame({ id: 1, type: "slot.taken", data: { slot: "Mon" } })));' },
        { call: "console.log(JSON.stringify(sseFrame({ id: 2, data: [1, 2] })));" },
        { call: 'console.log(sseFrame({ id: 3, type: "x", data: "hi" }).split("\\n").length);', hidden: true },
      ],
      explanation: "The blank line tells the browser the event is complete.",
    },
    {
      kind: "choice",
      prompt: "Why can't you simply run SSE in a Vercel serverless function for hours?",
      options: ["SSE is deprecated", "Functions have time limits and aren't meant to hold connections open; use a long-running server or a managed real-time service", "Vercel blocks HTTP", "Browsers refuse"],
      answer: 1,
      explanation: "Pick the hosting to match the connection style.",
    },
    {
      kind: "output",
      code: js(`
let polls = 0;
let changes = 0;
for (let second = 0; second < 600; second += 5) {
  polls++;
  if (second === 120 || second === 450) changes++;
}
console.log(polls, changes);
`),
      options: ["120 2", "600 2", "120 0", "119 2"],
      explanation: "Polling every 5 s for 10 minutes makes 120 requests to learn about 2 changes: the waste SSE avoids.",
    },
    {
      kind: "choice",
      prompt: "A client reconnects after a long time and the server's history no longer covers its Last-Event-ID. What's sensible?",
      options: ["Send nothing", "Tell the client to refetch the current data, then continue with new events", "Replay everything since the server started", "Close the connection forever"],
      answer: 1,
      explanation: "Events are hints; the API's normal GET is the source of truth.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "What does a TTL on a cached value do?",
    options: ["Encrypts it", "Limits how long the value is used before it's loaded again", "Makes it permanent", "Shares it with the browser"],
    answer: 1,
    explanation: "Time to live bounds staleness.",
  },
  {
    kind: "output",
    code: js(`
let now = 0;
const store = new Map();
const put = (k, v, ttl) => store.set(k, { v, exp: now + ttl });
const read = (k) => { const e = store.get(k); return e && now < e.exp ? e.v : "miss"; };
put("x", "A", 30);
now = 10;
put("y", "B", 5);
now = 20;
console.log(read("x"), read("y"), read("z"));
`),
    options: ["A miss miss", "A B miss", "miss miss miss", "A B undefined"],
    explanation: "x lives until 30; y expired at 15; z was never set.",
  },
  {
    kind: "choice",
    prompt: "A tutor updates their bio. What's the right cache action?",
    options: ["Nothing", "Delete (or overwrite) the cached keys that contain that tutor", "Flush the whole Redis", "Restart the server"],
    answer: 1,
    explanation: "Invalidate exactly what changed.",
  },
  {
    kind: "multi",
    prompt: "Which are good candidates for caching?",
    options: ["The public tutor list", "A tutor's public profile", "A student's account balance right before charging them", "Static config loaded at start-up"],
    answer: [0, 1, 3],
    explanation: "Money decisions read fresh data.",
  },
  {
    kind: "choice",
    prompt: "What is a cache stampede?",
    options: ["Too many keys", "Many requests miss the same expired key at once and all hit the database", "Redis running out of memory", "A CDN outage"],
    answer: 1,
    explanation: "Coalescing in-flight loads (or refreshing early) prevents it.",
  },
  {
    kind: "choice",
    prompt: "Why put emails in a queue instead of sending them in the booking route?",
    options: ["Emails are illegal in routes", "The response doesn't wait for the provider, and failed sends are retried", "Queues make emails shorter", "It's required by SMTP"],
    answer: 1,
    explanation: "Fast responses, reliable work.",
  },
  {
    kind: "output",
    code: js(`
const queue = [{ id: 1, tries: 0 }, { id: 2, tries: 0 }];
const done = [];
const dead = [];
const fails = { 1: 1, 2: 5 };
while (queue.length) {
  const job = queue.shift();
  job.tries++;
  if (fails[job.id] >= job.tries) (job.tries < 3 ? queue.push(job) : dead.push(job.id));
  else done.push(job.id + "@" + job.tries);
}
console.log(done, dead);
`),
    options: ["[ '1@2' ] [ 2 ]", "[ '1@1' ] [ 2 ]", "[ '1@2', '2@3' ] []", "[] [ 1, 2 ]"],
    explanation: "Job 1 fails once and succeeds on try 2; job 2 fails all 3 tries.",
  },
  {
    kind: "choice",
    prompt: "Why must background jobs be idempotent?",
    options: ["To run faster", "Queues deliver at least once, so a job can run twice", "Redis requires it", "To save memory"],
    answer: 1,
    explanation: "Running twice must not send two emails or charge twice.",
  },
  {
    kind: "choice",
    prompt: "Where do uploaded files belong?",
    options: ["In the database as base64", "In object storage, with the key in the database", "In the git repository", "In environment variables"],
    answer: 1,
    explanation: "Durable, cheap and shared by every server.",
  },
  {
    kind: "mistake",
    code: js(`
const MAX = 2 * 1024 * 1024;
function accept(file) {
  if (file.size > MAX) return "too large";
  if (file.name.endsWith(".png")) return "ok";
  return "bad type";
}
console.log(accept({ name: "virus.exe.png", size: 10, firstBytes: "MZ" }));
`),
    wrongLine: 4,
    fixed: "  if (file.firstBytes === \"\\x89PNG\") return \"ok\";",
    explanation: "A file name proves nothing. Check the real content (PNG files start with the bytes 89 50 4E 47).",
  },
  {
    kind: "choice",
    prompt: "What two things does a presigned URL's signature protect?",
    options: ["The file's colour and size", "What may be accessed (the key and method) and until when (the expiry)", "The user's password and email", "Nothing"],
    answer: 1,
    explanation: "Change either and the signature fails.",
  },
  {
    kind: "output",
    code: js(`
const u = new URL("https://files.example.test/uploads/ana/1.png?expires=900&sig=ab");
u.searchParams.set("expires", "99999");
console.log(u.search, u.pathname);
`),
    options: ["?expires=99999&sig=ab /uploads/ana/1.png", "?expires=900&sig=ab /uploads/ana/1.png", "?sig=ab&expires=99999 /uploads/ana/1.png", "?expires=99999 uploads/ana/1.png"],
    explanation: "Anyone can edit the expiry in the URL; that's why it must be covered by the signature.",
  },
  {
    kind: "choice",
    prompt: "A webhook arrives. What must you verify before trusting it?",
    options: ["Its User-Agent", "Its signature, computed over the timestamp and raw body with the shared secret", "That it's JSON", "Its Content-Length"],
    answer: 1,
    explanation: "Anyone can POST to your webhook URL.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/hook", express.text({ type: "application/json" }), (req, res) => res.json({ type: typeof req.body, length: req.body.length }));
request(app).post("/hook").set("Content-Type", "application/json").send('{"a": 1}').then((r) => console.log(r.body));
`),
    options: ["{ type: 'string', length: 8 }", "{ type: 'object', length: undefined }", "{ type: 'string', length: 7 }", "{}"],
    explanation: "express.text keeps the exact text, space included: 8 characters.",
  },
  {
    kind: "choice",
    prompt: "Why do webhook signatures include a timestamp?",
    options: ["For logging", "So a captured request can't be replayed days later: old timestamps are refused", "To sort events", "Providers like dates"],
    answer: 1,
    explanation: "The timestamp is signed, so it can't be changed.",
  },
  {
    kind: "choice",
    prompt: "Your webhook handler returns 500 because your database is briefly down. What will a typical provider do?",
    options: ["Give up immediately", "Retry the delivery later, with backoff", "Delete the event", "Send an email to the student"],
    answer: 1,
    explanation: "Which is why handlers must handle duplicates.",
  },
  {
    kind: "blanks",
    prompt: "Fill in the SSE frame for event 5, type slot.taken.",
    code: js(`
const frame = "[___]: 5\\n" + "[___]: slot.taken\\n" + "[___]: " + JSON.stringify({ slot: "Mon" }) + "\\n\\n";
console.log(frame.split("\\n")[0], frame.split("\\n")[1]);
`),
    answers: [["id"], ["event"], ["data"]],
    explanation: "id, event, data, then a blank line.",
  },
  {
    kind: "choice",
    prompt: "Which browser API receives Server-Sent Events and reconnects automatically?",
    options: ["fetch", "EventSource", "WebSocket", "XMLHttpRequest"],
    answer: 1,
    explanation: "EventSource handles reconnecting and Last-Event-ID.",
  },
  {
    kind: "choice",
    prompt: "A chat feature where both sides send many messages per second. Which fits?",
    options: ["Polling every minute", "SSE", "WebSockets", "Webhooks"],
    answer: 2,
    explanation: "Two-way, low-latency.",
  },
  {
    kind: "output",
    code: js(`
const history = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];
const since = (last) => history.filter((e) => e.id > last).map((e) => e.id);
console.log(since(2), since(4), since(0).length);
`),
    options: ["[ 3, 4 ] [] 4", "[ 2, 3, 4 ] [ 4 ] 4", "[ 3, 4 ] [ 4 ] 3", "[ 3 ] [] 4"],
    explanation: "Strictly after the last id seen.",
  },
  {
    kind: "write",
    prompt: "Write `isFresh(entry, now)` for a cache entry `{ value, storedAt, ttlMs }`: true when `now` is before `storedAt + ttlMs`. A missing entry is not fresh.",
    starter: js(`
function isFresh(entry, now) {
  // your code
}
`) + "\n",
    solution: js(`
function isFresh(entry, now) {
  return Boolean(entry) && now < entry.storedAt + entry.ttlMs;
}
`),
    tests: [
      { call: "console.log(isFresh({ value: 1, storedAt: 100, ttlMs: 50 }, 120), isFresh({ value: 1, storedAt: 100, ttlMs: 50 }, 150));" },
      { call: "console.log(isFresh(undefined, 0), isFresh(null, 0));" },
      { call: "console.log(isFresh({ value: 0, storedAt: 0, ttlMs: 1 }, 0));", hidden: true },
    ],
    explanation: "At exactly storedAt + ttlMs the entry has expired.",
  },
  {
    kind: "choice",
    prompt: "Students' private hand-ins are in a bucket. How should the app let a tutor open one?",
    options: ["Make the bucket public", "Check the tutor may see it, then redirect to a signed GET URL that expires in minutes", "Email the file", "Put the file in the HTML"],
    answer: 1,
    explanation: "Permission check, then a short-lived link.",
  },
  {
    kind: "multi",
    prompt: "Which are true of a separate worker process?",
    options: ["It can be scaled independently of the API", "A slow job doesn't slow API requests", "It needs its own copy of config and database access", "It must run in the browser"],
    answer: [0, 1, 2],
    explanation: "Same code base, different entry point (src/worker.ts).",
  },
  {
    kind: "choice",
    prompt: "Where should a webhook route be registered relative to app.use(express.json())?",
    options: ["After it", "Before it (or the JSON parser must skip it), so the route can read the raw body", "It doesn't matter", "In a different app only"],
    answer: 1,
    explanation: "Otherwise the body is already parsed.",
  },
  {
    kind: "choice",
    prompt: "What's the best HTTP Cache-Control for GET /api/me?",
    options: ["public, max-age=3600", "private, no-store (or no-cache)", "immutable", "s-maxage=600"],
    answer: 1,
    explanation: "Never let a shared cache keep a user's private data.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
let reads = 0;
const cache = new Map();
const inFlight = new Map();
const load = (id) => new Promise((r) => { reads++; setTimeout(() => r(id.toUpperCase()), 10); });
function get(id) {
  if (cache.has(id)) return Promise.resolve(cache.get(id));
  if (!inFlight.has(id)) inFlight.set(id, load(id).then((v) => (cache.set(id, v), inFlight.delete(id), v)));
  return inFlight.get(id);
}
async function main() {
  const r = await Promise.all([get("a"), get("a"), get("b"), get("a")]);
  await get("b");
  console.log(r.join(""), reads, inFlight.size);
}
main();
`),
    options: ["AABA 2 0", "AABA 4 0", "AABA 2 2", "aaba 2 0"],
    explanation: "Concurrent loads of a share one promise; b loads once; nothing is left in flight.",
  },
  {
    kind: "choice",
    prompt: "The tutor list is cached for 5 minutes under keys like tutors:level=1:page=2. A new tutor is added. What's a practical way to invalidate every list page?",
    options: [
      "Delete keys one by one with KEYS tutors:* in production",
      "Put a version number in the keys (tutors:v7:…) and bump it on any tutor change, so old keys simply expire",
      "Wait for 5 minutes, always",
      "Restart Redis",
    ],
    answer: 1,
    explanation: "Versioned keys make \"invalidate a whole group\" one write. KEYS blocks Redis on big datasets.",
  },
  {
    kind: "mistake",
    code: js(`
const cache = new Map();
let calls = 0;
async function findTutor(id) { calls++; return null; }
async function getTutor(id) {
  if (cache.get(id)) return cache.get(id);
  const t = await findTutor(id);
  cache.set(id, t);
  return t;
}
getTutor("ghost").then(() => getTutor("ghost")).then(() => getTutor("ghost")).then(() => console.log(calls));
`),
    wrongLine: 5,
    fixed: "  if (cache.has(id)) return cache.get(id);",
    explanation: "A cached null is falsy, so \"not found\" is never served from the cache and every request hits the database. Check has(), not the value.",
  },
  {
    kind: "write",
    prompt: "Write `createLru(max)` with `get(key)` and `set(key, value)`: it keeps at most `max` entries, and when full, `set` removes the least recently used one (a `get` or `set` counts as a use). Also `keys()` returning the keys from oldest to newest use.",
    starter: js(`
function createLru(max) {
  // your code
}
`) + "\n",
    solution: js(`
function createLru(max) {
  const map = new Map();
  return {
    get(key) {
      if (!map.has(key)) return undefined;
      const value = map.get(key);
      map.delete(key);
      map.set(key, value);
      return value;
    },
    set(key, value) {
      map.delete(key);
      map.set(key, value);
      if (map.size > max) map.delete(map.keys().next().value);
    },
    keys: () => [...map.keys()],
  };
}
`),
    tests: [
      { call: 'const c = createLru(2); c.set("a", 1); c.set("b", 2); c.get("a"); c.set("c", 3); console.log(c.keys(), c.get("b"));' },
      { call: 'const c = createLru(1); c.set("x", 1); c.set("x", 2); console.log(c.keys(), c.get("x"));' },
      { call: 'const c = createLru(3); ["a","b","c","d"].forEach((k, i) => c.set(k, i)); c.get("b"); c.set("e", 9); console.log(c.keys());', hidden: true },
    ],
    explanation: "A Map remembers insertion order, so re-inserting on use makes it an LRU.",
  },
  {
    kind: "choice",
    prompt: "A booking is saved, then the API adds a job to Redis, but the process crashes in between. What happened, and what fixes it?",
    options: [
      "Nothing: Redis saves it anyway",
      "The booking exists without its confirmation job; add the job in the same transaction (Postgres queue or an outbox table)",
      "The booking is rolled back automatically",
      "Use a bigger Redis",
    ],
    answer: 1,
    explanation: "Two systems, no shared transaction: the outbox pattern from Chapter 6.",
  },
  {
    kind: "output",
    code: js(`
const delays = [];
for (let attempt = 1; attempt <= 6; attempt++) delays.push(Math.min(500 * 2 ** (attempt - 1), 10000));
console.log(delays.join(" "), delays.reduce((a, b) => a + b, 0));
`),
    options: ["500 1000 2000 4000 8000 10000 25500", "500 1000 2000 4000 8000 16000 31500", "500 1000 1500 2000 2500 3000 10500", "1000 2000 4000 8000 10000 10000 35000"],
    explanation: "Doubling from 500, capped at 10000.",
  },
  {
    kind: "multi",
    prompt: "A \"send reminder 24 h before each session\" job runs hourly. Which make it correct?",
    options: [
      "Only one instance runs the schedule",
      "Each reminder records reminderSentAt, and the job skips sessions already reminded",
      "The job queries sessions starting between 24 and 25 hours from now",
      "It uses setInterval in every API process",
    ],
    answer: [0, 1, 2],
    explanation: "One runner, a time window, and a marker against repeats.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const queue = [];
async function sendEmail() { throw new Error("SMTP timeout"); }
app.post("/bookings", async (req, res) => {
  const booking = { id: "b1" }; // saved
  await sendEmail(booking);
  res.status(201).json(booking);
});
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));
request(app).post("/bookings").then((r) => console.log(r.status, queue.length));
`),
    wrongLine: 8,
    fixed: "  queue.push({ type: \"email\", bookingId: booking.id });",
    explanation: "The booking was saved, but the student gets a 500 because the email provider is down. Queue the email and answer 201.",
  },
  {
    kind: "choice",
    prompt: "A user uploads a 2 GB video. Which design works?",
    options: [
      "multer.memoryStorage in the API",
      "A presigned (multipart) upload straight to object storage, then a job to process it",
      "Base64 in a JSON body",
      "Store it in Postgres",
    ],
    answer: 1,
    explanation: "Keep big bytes away from your API.",
  },
  {
    kind: "output",
    code: js(`
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
async function sign(text) {
  const key = await crypto.subtle.importKey("raw", enc.encode("k"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
}
async function main() {
  const s = await sign("uploads/ana/1.png:1000");
  console.log(s.length, s === (await sign("uploads/ana/1.png:1000")), s === (await sign("uploads/ana/1.png:1001")));
}
main();
`),
    options: ["64 true false", "32 true false", "64 true true", "64 false false"],
    explanation: "A SHA-256 HMAC is 32 bytes, 64 hex characters; any change to the input gives a different signature.",
  },
  {
    kind: "write",
    prompt: "Write `canRead(user, file)` for signed-download decisions: `file` is `{ ownerId, tutorId, public }`. Public files: always true. Otherwise true only for the owner, the file's tutor, or an admin (`user.role === \"admin\"`); a missing user gets false.",
    starter: js(`
function canRead(user, file) {
  // your code
}
`) + "\n",
    solution: js(`
function canRead(user, file) {
  if (file.public) return true;
  if (!user) return false;
  return user.role === "admin" || user.id === file.ownerId || user.id === file.tutorId;
}
`),
    tests: [
      { call: 'const f = { ownerId: "ana", tutorId: "rina", public: false }; console.log(canRead({ id: "ana" }, f), canRead({ id: "rina" }, f), canRead({ id: "bo" }, f));' },
      { call: 'console.log(canRead(null, { public: true }), canRead(null, { ownerId: "ana", public: false }), canRead({ id: "x", role: "admin" }, { ownerId: "ana" }));' },
      { call: 'console.log(canRead(undefined, { ownerId: "ana" }), canRead({ id: "ana" }, { ownerId: "ana" }));', hidden: true },
    ],
    explanation: "Decide first; only then hand out a signed URL.",
  },
  {
    kind: "choice",
    prompt: "Two webhook deliveries of the same event arrive at the same moment on two servers. Both check \"already handled?\" and see no. How do you stop double processing?",
    options: [
      "Check twice",
      "Insert the event id into a table with a unique constraint as the first step; the second insert fails and that delivery stops",
      "Sleep a random time",
      "Process on only one server forever",
    ],
    answer: 1,
    explanation: "Let the database decide the race.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/hooks", express.text({ type: "application/json" }), (req, res) => res.json({ got: req.body ?? null }));
app.post("/hooks2", express.text(), (req, res) => res.json({ got: req.body ?? null }));
async function main() {
  const a = await request(app).post("/hooks").set("Content-Type", "application/json").send('{"x":1}');
  const b = await request(app).post("/hooks2").set("Content-Type", "application/json").send('{"x":1}');
  console.log(a.body.got, b.body.got);
}
main();
`),
    options: ["{\"x\":1} null", "{\"x\":1} {\"x\":1}", "null null", "{ x: 1 } null"],
    explanation: "express.text() only reads text/plain by default; the second route's body stays undefined.",
  },
  {
    kind: "mistake",
    code: js(`
const handled = new Set();
const credits = { ana: 0 };
function onPayment(event) {
  credits[event.userId] += event.amount;
  if (handled.has(event.id)) return "duplicate";
  handled.add(event.id);
  return "ok";
}
const e = { id: "evt_1", userId: "ana", amount: 5 };
onPayment(e);
onPayment(e);
console.log(credits.ana);
`),
    wrongLine: 4,
    fixed: "  if (handled.has(event.id)) return \"duplicate\"; credits[event.userId] += event.amount;",
    explanation: "It credits the account before checking for a duplicate. Check first, then act.",
  },
  {
    kind: "choice",
    prompt: "Your payment provider's webhook says \"succeeded\" but the amount differs from the booking's price. What should the handler do?",
    options: [
      "Mark the booking paid",
      "Not mark it paid; record the mismatch and alert someone (verify amount, currency and booking id against your data)",
      "Return 400 forever",
      "Refund automatically without checking",
    ],
    answer: 1,
    explanation: "Even a genuine webhook should be checked against what you expected.",
  },
  {
    kind: "output",
    code: js(`
function createHub() {
  const subs = new Map();
  return {
    subscribe(user, fn) { (subs.get(user) ?? subs.set(user, new Set()).get(user)).add(fn); return () => subs.get(user).delete(fn); },
    publish(user, msg) { for (const fn of subs.get(user) ?? []) fn(msg); return subs.get(user)?.size ?? 0; },
  };
}
const hub = createHub();
const got = [];
const off1 = hub.subscribe("ana", (m) => got.push("tab1:" + m));
hub.subscribe("ana", (m) => got.push("tab2:" + m));
const n1 = hub.publish("ana", "a");
off1();
const n2 = hub.publish("ana", "b");
console.log(got, n1, n2, hub.publish("bo", "c"));
`),
    options: [
      "[ 'tab1:a', 'tab2:a', 'tab2:b' ] 2 1 0",
      "[ 'tab1:a', 'tab2:a', 'tab1:b', 'tab2:b' ] 2 2 0",
      "[ 'tab1:a', 'tab2:b' ] 1 1 0",
      "[ 'tab2:a', 'tab2:b' ] 2 1 0",
    ],
    explanation: "A user can have several tabs open; closing one leaves the other.",
  },
  {
    kind: "choice",
    prompt: "Your API runs on Vercel functions, and you want live slot updates. What's the pragmatic choice?",
    options: [
      "Hold SSE connections open in functions for hours",
      "Publish events from the API to a managed real-time service (Pusher, Ably, Supabase Realtime) that browsers subscribe to",
      "Have browsers poll every 100 ms",
      "Give up on real-time",
    ],
    answer: 1,
    explanation: "Let a service built for connections hold them.",
  },
  {
    kind: "multi",
    prompt: "Which steps make an SSE endpoint safe?",
    options: [
      "Check the session on connect (requireUser)",
      "Send each user only events they may see",
      "Remove the subscription when the connection closes",
      "Allow any origin with credentials in CORS",
    ],
    answer: [0, 1, 2],
    explanation: "Reflecting any origin with credentials is the CORS mistake from Chapter 5.",
  },
  {
    kind: "write",
    prompt: "Write `parseSse(text)` that turns a stream of SSE frames (separated by a blank line) into an array of `{ id, event, data }` objects, with `data` parsed as JSON. `id` stays a string; missing fields are `undefined`.",
    starter: js(`
function parseSse(text) {
  // your code
}
const stream = "id: 1\\nevent: a\\ndata: {\\"n\\":1}\\n\\nid: 2\\ndata: [2]\\n\\n";
`) + "\n",
    solution: js(`
function parseSse(text) {
  return text
    .split("\\n\\n")
    .filter((block) => block.trim())
    .map((block) => {
      const fields = {};
      for (const line of block.split("\\n")) {
        const i = line.indexOf(": ");
        if (i > 0) fields[line.slice(0, i)] = line.slice(i + 2);
      }
      return { id: fields.id, event: fields.event, data: fields.data === undefined ? undefined : JSON.parse(fields.data) };
    });
}
const stream = "id: 1\\nevent: a\\ndata: {\\"n\\":1}\\n\\nid: 2\\ndata: [2]\\n\\n";
`),
    tests: [
      { call: "console.log(JSON.stringify(parseSse(stream)));" },
      { call: 'console.log(parseSse("").length, JSON.stringify(parseSse("event: ping\\n\\n")));' },
      { call: 'console.log(JSON.stringify(parseSse("id: 9\\nevent: x\\ndata: \\"hi\\"\\n\\nid: 10\\ndata: null\\n\\n")));', hidden: true },
    ],
    explanation: "This is what EventSource does for you in the browser.",
  },
  {
    kind: "choice",
    prompt: "A client reconnects with Last-Event-ID: 40, but the server only keeps events 100–150. Best answer?",
    options: [
      "Send 100–150 and hope",
      "Send a special event telling the client to refetch the data, then continue live",
      "Close the connection",
      "Send nothing",
    ],
    answer: 1,
    explanation: "When the gap can't be filled, resync from the source of truth.",
  },
  {
    kind: "output",
    code: js(`
const events = [
  { id: "e1", type: "payment.succeeded", at: 3 },
  { id: "e2", type: "payment.refunded", at: 5 },
  { id: "e1", type: "payment.succeeded", at: 3 },
];
const seen = new Set();
let state = "unpaid";
let latest = 0;
for (const e of [events[1], events[0], events[2]]) {
  if (seen.has(e.id)) continue;
  seen.add(e.id);
  if (e.at > latest) { latest = e.at; state = e.type === "payment.refunded" ? "refunded" : "paid"; }
}
console.log(state, seen.size);
`),
    options: ["refunded 2", "paid 2", "refunded 3", "paid 3"],
    explanation: "Deliveries came out of order, but the newest event (at 5) wins and the duplicate is skipped.",
  },
  {
    kind: "choice",
    prompt: "Which Redis setting stops it from failing writes when memory is full, for a cache?",
    options: ["appendonly yes", "maxmemory with maxmemory-policy allkeys-lru", "requirepass", "databases 16"],
    answer: 1,
    explanation: "Evict old keys instead of refusing new ones. (For queues, don't evict: use a separate Redis.)",
  },
  {
    kind: "choice",
    prompt: "Why use a separate Redis (or separate settings) for BullMQ than for the cache?",
    options: [
      "BullMQ needs a newer Redis",
      "A cache may evict keys under memory pressure; evicting queue data would lose jobs",
      "Caches are faster on their own",
      "It's cheaper",
    ],
    answer: 1,
    explanation: "Queues need noeviction; caches want eviction.",
  },
  {
    kind: "multi",
    prompt: "Which belong in TutorBook API v2's booking flow?",
    options: [
      "Save the booking in a transaction (409 for a taken slot)",
      "Queue the confirmation email",
      "Invalidate the tutor's cached slots",
      "Publish slot.taken to that tutor's event stream",
    ],
    answer: [0, 1, 2, 3],
    explanation: "Each chapter's piece in its place.",
  },
  {
    kind: "choice",
    prompt: "What should the booking response wait for?",
    options: ["The email to be delivered", "Only the saved booking (and anything the response shows)", "The cache to be rebuilt", "Every SSE client to receive the event"],
    answer: 1,
    explanation: "Everything else happens after, or in the background.",
  },
];

export const BACKEND_CH7: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 7: Beyond Request and Response",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
