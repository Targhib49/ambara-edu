/**
 * Backend Development with Node.js, Express and Prisma — Chapter 9: Shipping
 * (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b9.
 *
 * Docker, managed Postgres, migrations in deploys, health checks and
 * observability. Docker and real infrastructure can't run in the browser, so
 * programs model one idea each (a layer cache, a connection string, risky
 * migration SQL, readiness, latency percentiles); listings show the real files.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const DOCKER_TOP = js(`
const files = {
  "package.json": "deps v1",
  "package-lock.json": "lock v1",
  "src/server.js": "code v1",
  ".env": "SESSION_SECRET=dev",
  "node_modules/express/index.js": "express",
};
// A tiny, stable string hash, standing in for Docker's content digests.
const hash = (text) => {
  let h = 7;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16);
};
`);
const DF_1 = js(`
const DOCKERFILE = [
  "FROM node:22-slim",
  "WORKDIR /app",
  "COPY . .",
  "RUN npm ci",
  "CMD node src/server.js",
];
`);
const DF_2 = js(`
const DOCKERFILE = [
  "FROM node:22-slim",
  "WORKDIR /app",
  "COPY package.json package-lock.json ./",
  "RUN npm ci",
  "COPY . .",
  "CMD node src/server.js",
];
`);
const IGNORE_0 = js(`
const DOCKERIGNORE = [];
`);
const IGNORE_3 = js(`
const DOCKERIGNORE = ["node_modules", ".env"];
`);
const BUILD_0 = js(`
function build(dockerfile, files, cache, ignore) {
  const visible = Object.keys(files).filter((f) => !ignore.some((p) => f === p || f.startsWith(p + "/"))).sort();
  const steps = [];
  const image = [];
  for (const step of dockerfile) {
    if (step.startsWith("COPY ")) {
      const what = step.slice(5).split(" ").slice(0, -1);
      image.push(...visible.filter((f) => what.includes(".") || what.includes(f)));
    }
    steps.push("built"); // step 1: reuse cached layers
  }
  return { steps, image: [...new Set(image)] };
}
`);
const BUILD_1 = js(`
function build(dockerfile, files, cache, ignore) {
  const visible = Object.keys(files).filter((f) => !ignore.some((p) => f === p || f.startsWith(p + "/"))).sort();
  const steps = [];
  const image = [];
  let key = "";
  for (const step of dockerfile) {
    let input = step;
    if (step.startsWith("COPY ")) {
      const what = step.slice(5).split(" ").slice(0, -1);
      const copied = visible.filter((f) => what.includes(".") || what.includes(f));
      image.push(...copied);
      input += "|" + copied.map((f) => f + "=" + files[f]).join(",");
    }
    key = hash(key + "|" + input);
    steps.push(cache.has(key) ? "cached" : "built");
    cache.add(key);
  }
  return { steps, image: [...new Set(image)] };
}
`);
const DOCKER_MAIN = js(`
const cache = new Set();
console.log("first: ", build(DOCKERFILE, files, cache, DOCKERIGNORE).steps.join(" "));
files["src/server.js"] = "code v2"; // you change one line of code
const second = build(DOCKERFILE, files, cache, DOCKERIGNORE);
console.log("second:", second.steps.join(" "));
console.log("image:", second.image.join(", "));
`);

const L1: LessonSource = {
  title: "1. Docker",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "\"It works on my machine\" happens because your machine has a particular Node version, particular packages and particular settings. A **container image** packs the app with exactly what it needs to run, so it runs the same on your laptop, in CI and on any host. Docker is the standard way to build one, and most hosts (Render, Railway, Fly.io, Cloud Run, Kubernetes) run images.",
      "",
      "**You will learn:**",
      "- a production Dockerfile for the API, built in stages",
      "- layer caching, and why the order of lines matters",
      "- `.dockerignore`, secrets and running as a non-root user",
      "- Docker Compose for Postgres and Redis on your laptop"
    ),
    md(
      "## A Dockerfile for TutorBook API",
      "",
      "```dockerfile",
      "# Stage 1: install and build",
      "FROM node:22-slim AS build",
      "WORKDIR /app",
      "COPY package.json package-lock.json ./",
      "RUN npm ci",
      "COPY . .",
      "RUN npx prisma generate && npm run build",
      "RUN npm prune --omit=dev",
      "",
      "# Stage 2: only what's needed to run",
      "FROM node:22-slim",
      "WORKDIR /app",
      "ENV NODE_ENV=production",
      "COPY --from=build /app/node_modules ./node_modules",
      "COPY --from=build /app/dist ./dist",
      "COPY --from=build /app/prisma ./prisma",
      "COPY package.json ./",
      "USER node",
      "EXPOSE 3000",
      "CMD [\"node\", \"dist/server.js\"]",
      "```",
      "",
      "- Each instruction makes a **layer**. Docker reuses a layer from its cache if the instruction and everything before it are unchanged, and, for `COPY`, the copied files are unchanged.",
      "- **Multi-stage:** compilers and dev dependencies stay in the build stage; the final image is smaller and has less to attack.",
      "- **`USER node`:** don't run as root.",
      "- **No secrets in the image.** Settings come from environment variables when the container starts (`docker run -e DATABASE_URL=…`, or the host's settings page).",
      "",
      "```bash",
      "docker build -t tutorbook-api .",
      "docker run -p 3000:3000 --env-file .env.docker tutorbook-api",
      "```"
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A model of Docker's layer cache",
      intro: "`build` walks a Dockerfile and reports for each instruction whether Docker could reuse a cached layer. The program builds once, changes one line of code, and builds again. Right now nothing is ever cached. " + GUIDED_TAIL,
      starterCode: [DOCKER_TOP, DF_1, IGNORE_0, BUILD_0, DOCKER_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Reuse cached layers",
          instructions: "Give each instruction a cache key: `hash(previousKey + \"|\" + input)`, where `input` is the instruction plus, for `COPY`, the copied files' names and contents (`name=content`, joined with commas). If `cache` already has the key the step is `cached`, otherwise `built`; add the key to `cache`. The second build becomes **cached cached built built built**: one changed line reinstalls every package.",
          codeChecks: [{ pattern: "cache\\.has\\(", message: "Check the cache with cache.has(key)." }],
          hints: ["let key = \"\"; … key = hash(key + \"|\" + input);", "input += \"|\" + copied.map((f) => f + \"=\" + files[f]).join(\",\");"],
          solution: [DOCKER_TOP, DF_1, IGNORE_0, BUILD_1, DOCKER_MAIN].join("\n\n"),
        },
        {
          title: "Copy the lockfile first",
          instructions: "Change `DOCKERFILE` so it copies only `package.json package-lock.json ./`, runs `npm ci`, and only then `COPY . .`. A code change now only rebuilds the last two layers: **cached cached cached cached built built**.",
          codeChecks: [{ pattern: "COPY package\\.json package-lock\\.json \\./", message: "Add COPY package.json package-lock.json ./ before RUN npm ci." }],
          hints: ["Six instructions now.", "\"COPY package.json package-lock.json ./\", \"RUN npm ci\", \"COPY . .\""],
          solution: [DOCKER_TOP, DF_2, IGNORE_0, BUILD_1, DOCKER_MAIN].join("\n\n"),
        },
        {
          title: "A .dockerignore",
          instructions: "The image contains your `.env` (secrets!) and your laptop's `node_modules`. Set `DOCKERIGNORE` to `[\"node_modules\", \".env\"]`. The image line becomes **image: package-lock.json, package.json, src/server.js**.",
          codeChecks: [{ pattern: "\"\\.env\"", message: "Ignore .env." }],
          hints: ["const DOCKERIGNORE = [\"node_modules\", \".env\"];", "npm ci builds node_modules inside the image instead."],
          solution: [DOCKER_TOP, DF_2, IGNORE_3, BUILD_1, DOCKER_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Compose for local services",
      "",
      "```yaml",
      "# compose.yaml",
      "services:",
      "  db:",
      "    image: postgres:17",
      "    environment: { POSTGRES_PASSWORD: postgres, POSTGRES_DB: tutorbook }",
      "    ports: [\"5432:5432\"]",
      "    volumes: [\"pgdata:/var/lib/postgresql/data\"]",
      "  db-test:",
      "    image: postgres:17",
      "    environment: { POSTGRES_PASSWORD: postgres, POSTGRES_DB: tutorbook_test }",
      "    ports: [\"5433:5432\"]",
      "  redis:",
      "    image: redis:7",
      "    ports: [\"6379:6379\"]",
      "volumes: { pgdata: {} }",
      "```",
      "",
      "`docker compose up -d` starts everything the API needs; a new teammate is running in minutes.",
      "",
      "## Summary",
      "",
      "- An image packs the app and its runtime; it runs the same everywhere.",
      "- Order layers from least to most often changed: lockfile and `npm ci` before your code.",
      "- Multi-stage builds, `USER node`, `.dockerignore`, no secrets in images.",
      "- Compose runs Postgres and Redis for development and tests."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "What problem do container images solve?",
      options: ["Slow databases", "\"Works on my machine\": the app ships with its exact runtime and dependencies, so it runs the same everywhere", "Writing tests", "CORS"],
      answer: 1,
      explanation: "Same image on your laptop, in CI and in production.",
      hints: ["Same everywhere.", "Packed with its runtime."],
    },
    {
      kind: "choice",
      prompt: "Why copy package.json and package-lock.json and run npm ci before copying the rest of the code?",
      options: ["Docker requires it", "So a code change doesn't invalidate the cached npm ci layer", "It makes the image larger", "To skip installing"],
      answer: 1,
      explanation: "Dependencies change rarely; code changes all the time.",
      hints: ["What changes more often?", "Your code."],
    },
    {
      kind: "choice",
      prompt: "Which files should .dockerignore usually exclude?",
      options: ["src/", "node_modules and .env", "package.json", "Dockerfile only"],
      answer: 1,
      explanation: "Installed inside the image; secrets never go in.",
      hints: ["Built inside the image.", "And secrets."],
    },
    {
      kind: "choice",
      prompt: "Where does a container get DATABASE_URL in production?",
      options: ["Baked into the image", "From environment variables set when it starts (the host's settings or docker run -e)", "From the Dockerfile's comments", "From the README"],
      answer: 1,
      explanation: "One image, different settings per environment.",
      hints: ["Not in the image.", "At start-up."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const layers = ["FROM", "WORKDIR", "COPY lock", "RUN npm ci", "COPY src", "CMD"];
const changedAt = (i) => layers.map((l, j) => (j < i ? "cached" : "built"));
console.log(changedAt(4).filter((s) => s === "built").length, changedAt(2).filter((s) => s === "built").length);
`),
      options: ["2 4", "4 2", "1 3", "6 6"],
      explanation: "Everything from the first changed layer on is rebuilt: a code change rebuilds 2, a lockfile change 4.",
    },
    {
      kind: "multi",
      prompt: "What does a multi-stage build give you?",
      options: ["A smaller final image without compilers and dev dependencies", "Less to attack in production", "Faster npm ci on every build no matter what", "Build tools available in the build stage only"],
      answer: [0, 1, 3],
      explanation: "Speed comes from layer order, not stages.",
    },
    {
      kind: "mistake",
      code: js(`
const dockerfile = [
  "FROM node:22-slim",
  "WORKDIR /app",
  "COPY . .",
  "RUN npm ci",
  "ENV SESSION_SECRET=prod-7f3a9c",
  "USER node",
];
console.log(dockerfile.filter((l) => /SECRET|PASSWORD|KEY/.test(l)).length);
`),
      wrongLine: 6,
      fixed: "  \"ENV NODE_ENV=production\",",
      explanation: "A secret in the Dockerfile ends up in every copy of the image and its history. Pass secrets at run time.",
    },
    {
      kind: "choice",
      prompt: "Why `USER node` near the end of the Dockerfile?",
      options: ["Node requires it", "The app runs as an unprivileged user, so a break-in gets less power", "It makes builds faster", "To name the image"],
      answer: 1,
      explanation: "Least privilege.",
    },
    {
      kind: "write",
      prompt: "Write `firstRebuilt(dockerfile, changed)`: `dockerfile` is an array of instructions and `changed` a list of changed files. A `COPY <files…> <dest>` instruction is affected if it copies `.` or any changed file. Return the index of the first affected instruction (every later one rebuilds too), or `-1` if none.",
      starter: js(`
function firstRebuilt(dockerfile, changed) {
  // your code
}
const DF = ["FROM node:22-slim", "WORKDIR /app", "COPY package.json package-lock.json ./", "RUN npm ci", "COPY . .", "CMD node src/server.js"];
`) + "\n",
      solution: js(`
function firstRebuilt(dockerfile, changed) {
  return dockerfile.findIndex((step) => {
    if (!step.startsWith("COPY ")) return false;
    const what = step.slice(5).split(" ").slice(0, -1);
    return what.includes(".") || what.some((f) => changed.includes(f));
  });
}
const DF = ["FROM node:22-slim", "WORKDIR /app", "COPY package.json package-lock.json ./", "RUN npm ci", "COPY . .", "CMD node src/server.js"];
`),
      tests: [
        { call: 'console.log(firstRebuilt(DF, ["src/app.js"]), firstRebuilt(DF, ["package-lock.json"]));' },
        { call: 'console.log(firstRebuilt(["FROM x", "RUN echo"], ["a"]), firstRebuilt(["FROM x", "COPY . ."], []));' },
        { call: 'console.log(firstRebuilt(["FROM x", "COPY a.txt b.txt /d", "COPY c.txt /d"], ["c.txt"]));', hidden: true },
      ],
      explanation: "COPY . . is affected by any change, which is why it goes last.",
    },
    {
      kind: "choice",
      prompt: "What does `docker compose up -d` do with the compose.yaml above?",
      options: ["Deploys to production", "Starts Postgres, a test Postgres and Redis in the background on your machine", "Builds the API image only", "Runs the tests"],
      answer: 1,
      explanation: "Local services in one command.",
    },
    {
      kind: "choice",
      prompt: "Why does the Postgres service in compose.yaml use a named volume?",
      options: ["For speed", "So the data survives when the container is removed and recreated", "To share it with production", "Volumes are required"],
      answer: 1,
      explanation: "Containers are disposable; volumes keep data.",
    },
    {
      kind: "choice",
      prompt: "`npm prune --omit=dev` in the build stage does what?",
      options: ["Deletes the app", "Removes devDependencies (Vitest, TypeScript…) before node_modules is copied to the final image", "Updates packages", "Removes the lockfile"],
      answer: 1,
      explanation: "Production doesn't need test tools.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const CFG_TOP = js(`
// What the host gives the app (real: process.env).
const env = {
  DATABASE_URL: "postgresql://app:s3cr%40t@db.example.test:5432/tutorbook?sslmode=require&connection_limit=10",
  INSTANCES: "4",
  MAX_CONNECTIONS: "40",
};
`);
const DESCRIBE_0 = js(`
function describeDb(url) {
  return "?"; // step 1
}
`);
const DESCRIBE_1 = js(`
function describeDb(url) {
  const u = new URL(url);
  return u.username + "@" + u.hostname + ":" + u.port + "/" + u.pathname.slice(1) + " ssl=" + u.searchParams.get("sslmode");
}
`);
const REDACT_0 = js(`
function redact(url) {
  return url; // step 2
}
`);
const REDACT_2 = js(`
function redact(url) {
  const u = new URL(url);
  if (u.password) u.password = "***";
  return u.toString();
}
`);
const POOL_0 = js(`
function checkPool(env) {
  return "?"; // step 3
}
`);
const POOL_3 = js(`
function checkPool(env) {
  const perInstance = Number(new URL(env.DATABASE_URL).searchParams.get("connection_limit"));
  const total = perInstance * Number(env.INSTANCES);
  const max = Number(env.MAX_CONNECTIONS);
  const verdict = total > max * 0.8 ? "too many: use a pooler or a lower connection_limit" : "ok";
  return "pool: " + env.INSTANCES + " x " + perInstance + " = " + total + " of " + max + ", " + verdict;
}
`);
const CFG_MAIN = js(`
console.log(describeDb(env.DATABASE_URL));
console.log("log line:", redact(env.DATABASE_URL));
console.log(checkPool(env));
`);

const L2: LessonSource = {
  title: "2. Configuration and Managed Postgres",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "In production your API runs on a host you don't log into, against a database someone else operates. Everything that differs between environments comes in through configuration, and the database's limits (connections, TLS, backups) become your problem in new ways.",
      "",
      "**You will learn:**",
      "- configuration from the environment, checked at start-up (the twelve-factor way)",
      "- managed Postgres: Neon, Supabase, RDS, Cloud SQL, and what they do for you",
      "- connection strings, TLS, and connection limits with pooling",
      "- backups and restore drills"
    ),
    md(
      "## Configuration",
      "",
      "One image, many environments: the code reads settings from environment variables, and the host sets them per environment. Chapter 1's `loadConfig` (Zod over `process.env`) fails at start-up with every missing name, which is exactly when you want to know.",
      "",
      "| Kind | Examples | Where it lives |",
      "| --- | --- | --- |",
      "| Secrets | `DATABASE_URL`, `SESSION_SECRET`, API keys | the host's secret settings; never git, logs or images |",
      "| Per environment | `NODE_ENV`, `APP_URL`, `LOG_LEVEL` | host settings |",
      "| Same everywhere | page sizes, rules | code |",
      "",
      "## Managed Postgres",
      "",
      "A managed database (Neon, Supabase, AWS RDS, Google Cloud SQL, Render, Railway) runs Postgres for you: patches, automatic backups, point-in-time restore, replicas, monitoring. You still own the schema, the queries, the connection settings and checking that restores work.",
      "",
      "```text",
      "postgresql://app:PASSWORD@db.example.test:5432/tutorbook?sslmode=require&connection_limit=10",
      "           user  password   host          port  database  TLS required   Prisma pool size",
      "```",
      "",
      "- **TLS** (`sslmode=require`): the connection crosses networks; encrypt it.",
      "- **Connections are limited** (often 20–100 on small plans). Each app instance opens a pool. 10 instances × 10 connections = 100: the database refuses the 101st. Serverless makes it worse (each function instance has its own pool). Use the provider's **pooler** (PgBouncer, Supavisor, Neon's pooled URL) for the app, and a **direct** URL for migrations (`directUrl` in Prisma's config).",
      "- **Least privilege:** the app's database user doesn't need to create databases."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Reading a connection string safely",
      intro: "`env` is what a host would give the app. You'll describe the connection, make it safe to log, and check the connection maths before it bites. " + GUIDED_TAIL,
      starterCode: [CFG_TOP, DESCRIBE_0, REDACT_0, POOL_0, CFG_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Describe it",
          instructions: "With `new URL(url)`, return `user@host:port/database ssl=<sslmode>`. The first line becomes **app@db.example.test:5432/tutorbook ssl=require**.",
          codeChecks: [{ pattern: "new URL\\(", message: "Parse the URL with new URL." }],
          hints: ["u.username, u.hostname, u.port, u.pathname.slice(1)", "u.searchParams.get(\"sslmode\")"],
          solution: [CFG_TOP, DESCRIBE_1, REDACT_0, POOL_0, CFG_MAIN].join("\n\n"),
        },
        {
          title: "Never log the password",
          instructions: "Right now the log line shows the password. In `redact`, set the URL's `password` to `\"***\"` (when it has one) and return `u.toString()`.",
          codeChecks: [{ pattern: "\\.password = ", message: "Replace u.password." }],
          hints: ["const u = new URL(url); if (u.password) u.password = \"***\";", "return u.toString();"],
          solution: [CFG_TOP, DESCRIBE_1, REDACT_2, POOL_0, CFG_MAIN].join("\n\n"),
        },
        {
          title: "Check the connection maths",
          instructions: "Total connections = `connection_limit` × `INSTANCES`. If that's more than 80% of `MAX_CONNECTIONS` (leave room for migrations and admin tools), say `too many: use a pooler or a lower connection_limit`, else `ok`. The last line becomes **pool: 4 x 10 = 40 of 40, too many: use a pooler or a lower connection_limit**.",
          codeChecks: [{ pattern: "connection_limit", message: "Read connection_limit from the URL." }],
          hints: ["Number(new URL(env.DATABASE_URL).searchParams.get(\"connection_limit\"))", "total > max * 0.8"],
          solution: [CFG_TOP, DESCRIBE_1, REDACT_2, POOL_3, CFG_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Backups you have tested",
      "",
      "Managed databases take backups; that doesn't mean you can restore. Once, before launch and then regularly: restore a backup (or a point in time) into a new database, point a copy of the app at it, and check the data. Write down how long it took. A backup you've never restored is a hope, not a plan.",
      "",
      "## Summary",
      "",
      "- Settings from the environment, checked at start-up; secrets only in the host's secret store.",
      "- Managed Postgres handles operations; you handle schema, queries, connections and restore drills.",
      "- TLS on; pooled URL for the app, direct URL for migrations; mind the connection maths.",
      "- Redact secrets before anything is logged."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: js(`
const u = new URL("postgresql://app:pw@db.example.test:6543/tutorbook?pgbouncer=true");
console.log(u.hostname, u.port, u.pathname, u.searchParams.get("pgbouncer"));
`),
      options: ["db.example.test 6543 /tutorbook true", "db.example.test 6543 tutorbook true", "app 6543 /tutorbook true", "db.example.test 5432 /tutorbook true"],
      explanation: "The path keeps its leading slash; query values are strings.",
      hints: ["Port is in the URL.", "pathname starts with /."],
    },
    {
      kind: "choice",
      prompt: "What does a managed Postgres service do for you?",
      options: ["Writes your queries", "Runs the server: patches, backups, restores, monitoring", "Designs your schema", "Removes the need for migrations"],
      answer: 1,
      explanation: "You still own schema, queries and restore drills.",
      hints: ["Operations.", "Not your design."],
    },
    {
      kind: "output",
      code: js(`
console.log(5 * 10, 5 * 10 > 60 * 0.8);
`),
      options: ["50 true", "50 false", "60 true", "10 false"],
      explanation: "5 instances × 10 connections = 50, more than 80% of 60.",
      hints: ["60 × 0.8 = 48.", "50 > 48."],
    },
    {
      kind: "choice",
      prompt: "Where should SESSION_SECRET live in production?",
      options: ["In the git repository", "In the host's secret settings, read from the environment", "In the Docker image", "In the front end"],
      answer: 1,
      explanation: "Never in git, images or logs.",
      hints: ["Secrets.", "The host's settings."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const u = new URL("postgresql://app:hunter2@db.example.test:5432/tutorbook");
u.password = "***";
console.log(u.toString(), u.username);
`),
      options: ["postgresql://app:***@db.example.test:5432/tutorbook app", "postgresql://***@db.example.test:5432/tutorbook app", "postgresql://app:hunter2@db.example.test:5432/tutorbook app", "postgresql://app@db.example.test:5432/tutorbook app"],
      explanation: "Only the password part changes.",
    },
    {
      kind: "multi",
      prompt: "Your API on a serverless host gets \"too many connections\" from Postgres. Which help?",
      options: ["Use the provider's pooled connection URL (PgBouncer/Supavisor)", "Lower connection_limit per instance", "Open a new PrismaClient per request", "Use the direct URL only for migrations"],
      answer: [0, 1, 3],
      explanation: "A client per request makes it much worse.",
    },
    {
      kind: "mistake",
      code: js(`
const config = { DATABASE_URL: "postgresql://app:s3cret@db.example.test/tutorbook" };
function startupLog(cfg) {
  return "connecting to " + cfg.DATABASE_URL;
}
console.log(startupLog(config).includes("s3cret"));
`),
      wrongLine: 3,
      fixed: "  return \"connecting to \" + new URL(cfg.DATABASE_URL).hostname;",
      explanation: "Logging the full URL writes the password into the logs. Log the host only (or a redacted URL).",
    },
    {
      kind: "choice",
      prompt: "Why use a direct (non-pooled) URL for migrations?",
      options: ["Pooled URLs are slower", "Migrations use features (like advisory locks and some DDL) that transaction-mode poolers don't support", "Migrations need a different database", "Poolers can't read"],
      answer: 1,
      explanation: "Prisma takes the direct URL from its config for migrate.",
    },
    {
      kind: "write",
      prompt: "Write `requireEnv(env, names)` returning an object with each named value, or throwing `new Error(\"Missing: \" + <missing names joined with \", \">)` listing every missing (or empty) one at once.",
      starter: js(`
function requireEnv(env, names) {
  // your code
}
`) + "\n",
      solution: js(`
function requireEnv(env, names) {
  const missing = names.filter((n) => !env[n]);
  if (missing.length) throw new Error("Missing: " + missing.join(", "));
  return Object.fromEntries(names.map((n) => [n, env[n]]));
}
`),
      tests: [
        { call: 'console.log(requireEnv({ A: "1", B: "2", C: "3" }, ["A", "B"]));' },
        { call: 'try { requireEnv({ A: "", B: "x" }, ["A", "B", "SECRET"]); } catch (e) { console.log(e.message); }' },
        { call: 'try { requireEnv({}, ["DATABASE_URL"]); } catch (e) { console.log(e.message); } console.log(requireEnv({}, []));', hidden: true },
      ],
      explanation: "Fail at start-up, listing everything at once.",
    },
    {
      kind: "choice",
      prompt: "What's a restore drill?",
      options: ["Deleting backups", "Actually restoring a backup into a new database and checking the app works with it, timed", "Running migrations twice", "A load test"],
      answer: 1,
      explanation: "Proves the backups are usable, and how long recovery takes.",
    },
    {
      kind: "choice",
      prompt: "What does sslmode=require in the connection string do?",
      options: ["Speeds up queries", "Makes the client connect with TLS, so traffic to the database is encrypted", "Requires a password", "Enables backups"],
      answer: 1,
      explanation: "Encrypt connections that cross networks.",
    },
    {
      kind: "choice",
      prompt: "Which setting belongs in code rather than the environment?",
      options: ["DATABASE_URL", "The rule that bookings close 24 hours ahead", "SESSION_SECRET", "APP_URL"],
      answer: 1,
      explanation: "Business rules are the same in every environment.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const MIG_STATEMENTS = js(`
const migration = [
  'ALTER TABLE "Tutor" ADD COLUMN "bio" TEXT',
  'ALTER TABLE "Tutor" ADD COLUMN "timezone" TEXT NOT NULL',
  "ALTER TABLE \\"Tutor\\" ADD COLUMN \\"currency\\" TEXT NOT NULL DEFAULT 'IDR'",
  'ALTER TABLE "Tutor" DROP COLUMN "oldRate"',
  'ALTER TABLE "Booking" RENAME COLUMN "slot" TO "slotTime"',
  'CREATE INDEX "Booking_studentId_idx" ON "Booking"("studentId")',
  'CREATE INDEX CONCURRENTLY "Slot_tutorId_idx" ON "Slot"("tutorId")',
];
`);
const RISK_0 = js(`
function risk(sql) {
  return "ok"; // steps 1–3
}
`);
const RISK_1 = js(`
function risk(sql) {
  const s = sql.toUpperCase();
  if (s.includes(" DROP COLUMN ") || s.startsWith("DROP TABLE")) return "breaks running code";
  return "ok";
}
`);
const RISK_2 = js(`
function risk(sql) {
  const s = sql.toUpperCase();
  if (s.includes(" DROP COLUMN ") || s.startsWith("DROP TABLE")) return "breaks running code";
  if (s.includes(" ADD COLUMN ") && s.includes(" NOT NULL") && !s.includes(" DEFAULT ")) return "fails on existing rows";
  return "ok";
}
`);
const RISK_3 = js(`
function risk(sql) {
  const s = sql.toUpperCase();
  if (s.includes(" DROP COLUMN ") || s.startsWith("DROP TABLE")) return "breaks running code";
  if (s.includes(" ADD COLUMN ") && s.includes(" NOT NULL") && !s.includes(" DEFAULT ")) return "fails on existing rows";
  if (s.includes(" RENAME COLUMN ")) return "breaks running code";
  if (s.startsWith("CREATE INDEX ") && !s.includes(" CONCURRENTLY ")) return "blocks writes while it builds";
  return "ok";
}
`);
const MIG_MAIN = js(`
for (const sql of migration) console.log(risk(sql).padEnd(30), sql.slice(12, 60));
`);

const L3: LessonSource = {
  title: "3. Migrations in Deploys",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Locally, `prisma migrate dev` changes your schema and nobody notices a few seconds of breakage. In production, the old version of the app keeps serving requests while the new one starts, and the tables may hold millions of rows. A careless migration can take the site down, lose data, or lock a table for minutes. Two habits prevent most of it: **apply migrations as a deploy step**, and **only make changes the running code can survive**.",
      "",
      "**You will learn:**",
      "- `migrate deploy` as a release step, before the new code starts",
      "- which changes are dangerous, and why",
      "- expand and contract: renaming and removing columns without downtime",
      "- backfills, and rolling back"
    ),
    md(
      "## Where migrations run",
      "",
      "```text",
      "push to main → CI (lint, types, tests) → build image → release step: npx prisma migrate deploy → start new instances → stop old ones",
      "```",
      "",
      "`migrate deploy` applies migrations that are committed and not yet applied, in order, and never creates new ones. Most hosts have a **release** or **pre-deploy command** for this (Render, Railway, Fly.io `release_command`, Heroku `release`). If it fails, the deploy stops and the old version keeps running.",
      "",
      "During the switch, **old and new code run at the same time** against the **new schema**. So each migration must work with the code that's already running. That rules out some changes in a single step:",
      "",
      "| Change | What goes wrong | Do instead |",
      "| --- | --- | --- |",
      "| Drop a column | old code still selects it → errors | stop using it in one deploy, drop it in a later one |",
      "| Rename a column | old code uses the old name | add the new column, write both, backfill, switch reads, then drop the old (expand/contract) |",
      "| Add `NOT NULL` without a default | fails: existing rows have no value | add nullable or with a default, backfill, then add `NOT NULL` |",
      "| `CREATE INDEX` on a big table | blocks writes until it's built | `CREATE INDEX CONCURRENTLY` (in its own migration) |",
      "",
      "Prisma writes these SQL files for you; **read them** before you commit (`prisma/migrations/*/migration.sql`). Rename a field in the schema and Prisma may generate a drop plus an add, which loses the data."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A migration reviewer",
      intro: "`migration` is a list of SQL statements a teammate wants to deploy. `risk` should flag the dangerous ones; right now it approves everything. " + GUIDED_TAIL,
      starterCode: [MIG_STATEMENTS, RISK_0, MIG_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Drops",
          instructions: "Work on `sql.toUpperCase()`. Return `breaks running code` for a statement containing ` DROP COLUMN ` or starting with `DROP TABLE`.",
          codeChecks: [{ pattern: "DROP COLUMN", message: "Check for DROP COLUMN." }],
          hints: ["const s = sql.toUpperCase();", "if (s.includes(\" DROP COLUMN \") || s.startsWith(\"DROP TABLE\")) return \"breaks running code\";"],
          solution: [MIG_STATEMENTS, RISK_1, MIG_MAIN].join("\n\n"),
        },
        {
          title: "NOT NULL without a default",
          instructions: "Return `fails on existing rows` for ` ADD COLUMN ` with ` NOT NULL` and no ` DEFAULT `. The `timezone` line is flagged; `currency` (with a default) is fine.",
          codeChecks: [{ pattern: "DEFAULT", message: "Allow NOT NULL columns that have a DEFAULT." }],
          hints: ["s.includes(\" ADD COLUMN \") && s.includes(\" NOT NULL\") && !s.includes(\" DEFAULT \")", "Put it after the drop check."],
          solution: [MIG_STATEMENTS, RISK_2, MIG_MAIN].join("\n\n"),
        },
        {
          title: "Renames and locking indexes",
          instructions: "Renames also break running code. And `CREATE INDEX` without `CONCURRENTLY` gets `blocks writes while it builds`. Only `bio`, `currency` and the concurrent index stay `ok`.",
          codeChecks: [{ pattern: "CONCURRENTLY", message: "Allow CREATE INDEX CONCURRENTLY." }],
          hints: ["if (s.includes(\" RENAME COLUMN \")) return \"breaks running code\";", "if (s.startsWith(\"CREATE INDEX \") && !s.includes(\" CONCURRENTLY \")) return \"blocks writes while it builds\";"],
          solution: [MIG_STATEMENTS, RISK_3, MIG_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "Tools such as Squawk and `strong_migrations`-style linters do this for real SQL in CI.",
      "",
      "## Rolling back",
      "",
      "Rolling back code is easy (redeploy the previous image). Rolling back a schema change often isn't: a dropped column's data is gone. So: **migrations go forward**. If one causes trouble, write a new migration that fixes it. Keep each migration small, compatible with the code before and after it, and you rarely need to undo anything. Take (or check) a backup before risky ones.",
      "",
      "## Summary",
      "",
      "- `prisma migrate deploy` runs as a release step before new code starts.",
      "- Old and new code share the new schema during a deploy: every migration must suit both.",
      "- Expand, migrate data, contract: never rename or drop in one step.",
      "- Read the generated SQL; build big indexes concurrently; fix forward."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Which Prisma command applies committed migrations in production?",
      options: ["prisma migrate dev", "prisma migrate deploy", "prisma db push", "prisma migrate reset"],
      answer: 1,
      explanation: "dev creates migrations and may reset; reset wipes data; db push skips migration history.",
      hints: ["Deploy.", "Never dev or reset in production."],
    },
    {
      kind: "choice",
      prompt: "During a deploy, which code runs against the new schema?",
      options: ["Only the new code", "Both the old and the new code, for a while", "Neither", "Only the old code"],
      answer: 1,
      explanation: "Hence backwards-compatible migrations.",
      hints: ["Instances switch over gradually.", "Both."],
    },
    {
      kind: "output",
      code: js(`
const sql = 'ALTER TABLE "Tutor" ADD COLUMN "tz" TEXT NOT NULL';
const s = sql.toUpperCase();
console.log(s.includes(" NOT NULL"), s.includes(" DEFAULT "));
`),
      options: ["true false", "true true", "false false", "false true"],
      explanation: "NOT NULL and no default: this fails on a table that has rows.",
      hints: ["Look for each phrase.", "No DEFAULT."],
    },
    {
      kind: "choice",
      prompt: "What's the safe way to rename a column used by running code?",
      options: ["RENAME COLUMN in one deploy", "Expand and contract: add the new column, write both, backfill, switch reads, then drop the old", "Drop it and re-add it", "Rename it in the app only"],
      answer: 1,
      explanation: "Several small, compatible steps.",
      hints: ["More than one deploy.", "Expand, then contract."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which single-step changes are safe while old code is still running?",
      options: ["Add a nullable column", "Add a new table", "Drop a column the old code reads", "Create an index CONCURRENTLY"],
      answer: [0, 1, 3],
      explanation: "Old code doesn't know new columns and tables exist; it does still read the old column.",
    },
    {
      kind: "output",
      code: js(`
const steps = ["add column email_new", "write to both", "backfill old rows", "read from email_new", "drop email"];
const deploys = [[0, 1], [2], [3], [4]];
console.log(deploys.length, deploys.map((d) => d.map((i) => steps[i]).join(" + ")).join(" | "));
`),
      options: [
        "4 add column email_new + write to both | backfill old rows | read from email_new | drop email",
        "1 add column email_new + write to both + backfill old rows + read from email_new + drop email",
        "5 add column email_new | write to both | backfill old rows | read from email_new | drop email",
        "4 add column email_new | write to both | backfill old rows | drop email",
      ],
      explanation: "Expand and contract spreads one change over several safe deploys.",
    },
    {
      kind: "mistake",
      code: js(`
const plan = ["build image", "start new instances", "npx prisma migrate deploy", "stop old instances"];
const migrateAt = plan.indexOf("npx prisma migrate deploy");
const startAt = plan.indexOf("start new instances");
console.log(migrateAt < startAt ? "safe" : "new code starts before its schema exists");
`),
      wrongLine: 1,
      fixed: "const plan = [\"build image\", \"npx prisma migrate deploy\", \"start new instances\", \"stop old instances\"];",
      explanation: "The new code starts before its schema exists. Run migrations as a release step before new instances start.",
    },
    {
      kind: "choice",
      prompt: "A migration has been deployed and causes problems. What's the usual fix?",
      options: ["Edit the applied migration file", "Write a new migration that corrects it (fix forward)", "Delete the _prisma_migrations table", "prisma migrate reset in production"],
      answer: 1,
      explanation: "Applied migrations are history; never edit them.",
    },
    {
      kind: "write",
      prompt: "Write `nullableFirst(sql)`: given an `ADD COLUMN … NOT NULL` statement without `DEFAULT`, return the safe first step: the same statement with ` NOT NULL` removed. Any other statement is returned unchanged.",
      starter: js(`
function nullableFirst(sql) {
  // your code
}
`) + "\n",
      solution: js(`
function nullableFirst(sql) {
  const s = sql.toUpperCase();
  if (s.includes(" ADD COLUMN ") && s.includes(" NOT NULL") && !s.includes(" DEFAULT ")) return sql.replace(/ NOT NULL/i, "");
  return sql;
}
`),
      tests: [
        { call: 'console.log(nullableFirst(\'ALTER TABLE "Tutor" ADD COLUMN "tz" TEXT NOT NULL\'));' },
        { call: 'console.log(nullableFirst(\'ALTER TABLE "Tutor" ADD COLUMN "c" TEXT NOT NULL DEFAULT \\\'IDR\\\'\'));' },
        { call: 'console.log(nullableFirst(\'alter table "T" add column "x" int not null\'), nullableFirst("DROP TABLE x"));', hidden: true },
      ],
      explanation: "Then backfill, then add NOT NULL in a later migration.",
    },
    {
      kind: "choice",
      prompt: "You rename `rate` to `hourlyRate` in schema.prisma and run migrate dev. What should you check in the generated SQL?",
      options: ["Nothing", "Whether Prisma generated DROP COLUMN + ADD COLUMN (losing the data) instead of a rename; edit or split it into expand/contract", "The file name", "The comments"],
      answer: 1,
      explanation: "Always read migration.sql before committing.",
    },
    {
      kind: "choice",
      prompt: "Why must CREATE INDEX CONCURRENTLY usually be in its own migration?",
      options: ["Postgres can't run it inside a transaction, and migrations often wrap statements in one", "It's faster that way", "Prisma requires one index per file", "It can only run at night"],
      answer: 0,
      explanation: "Concurrent index builds can't run in a transaction block.",
    },
    {
      kind: "choice",
      prompt: "What happens to the running site if the release step (migrate deploy) fails?",
      options: ["The site goes down", "The deploy stops and the old version keeps serving", "The database is reset", "The new code starts anyway"],
      answer: 1,
      explanation: "That's why migrations run before the switch.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const HEALTH_TOP = js(`
const express = require("express");
const request = require("supertest");

let dbUp = true;
let shuttingDown = false; // real: set by process.on("SIGTERM", …)
const db = {
  async ping() {
    if (!dbUp) throw new Error("connection refused");
  },
};
const app = express();
`);
const HEALTH_0 = js(`
app.get("/health", async (req, res) => {
  await db.ping();
  res.json({ ok: true });
});
app.get("/ready", (req, res) => res.json({ ok: true }));
app.use((err, req, res, next) => res.status(503).json({ ok: false }));
`);
const HEALTH_1 = js(`
app.get("/health", async (req, res) => {
  await db.ping();
  res.json({ ok: true });
});
app.get("/ready", async (req, res) => {
  try {
    await db.ping();
  } catch {
    return res.status(503).json({ ok: false, reason: "database" });
  }
  res.json({ ok: true });
});
app.use((err, req, res, next) => res.status(503).json({ ok: false }));
`);
const HEALTH_2 = js(`
app.get("/health", async (req, res) => {
  await db.ping();
  res.json({ ok: true });
});
app.get("/ready", async (req, res) => {
  if (shuttingDown) return res.status(503).json({ ok: false, reason: "shutting down" });
  try {
    await db.ping();
  } catch {
    return res.status(503).json({ ok: false, reason: "database" });
  }
  res.json({ ok: true });
});
app.use((err, req, res, next) => res.status(503).json({ ok: false }));
`);
const HEALTH_3 = js(`
// Liveness: is the process able to answer at all? Never depends on other services.
app.get("/health", (req, res) => res.json({ ok: true }));
// Readiness: should this instance get traffic right now?
app.get("/ready", async (req, res) => {
  if (shuttingDown) return res.status(503).json({ ok: false, reason: "shutting down" });
  try {
    await db.ping();
  } catch {
    return res.status(503).json({ ok: false, reason: "database" });
  }
  res.json({ ok: true });
});
app.use((err, req, res, next) => res.status(503).json({ ok: false }));
`);
const HEALTH_MAIN = js(`
async function check(label) {
  const live = await request(app).get("/health");
  const ready = await request(app).get("/ready");
  console.log(label.padEnd(14), "health", live.status, "ready", ready.status, JSON.stringify(ready.body));
}
async function main() {
  await check("normal");
  dbUp = false;
  await check("db down");
  dbUp = true;
  shuttingDown = true;
  await check("shutting down");
}
main();
`);

const L4: LessonSource = {
  title: "4. Health Checks, Shutdown and Deploys",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Hosts start, stop and replace your API's instances all the time: on every deploy, when a machine fails, when traffic grows. To do it without dropping requests, the host needs to ask each instance two questions, \"are you alive?\" and \"can you take traffic?\", and each instance needs to finish its work politely when told to stop.",
      "",
      "**You will learn:**",
      "- liveness vs readiness checks",
      "- graceful shutdown on `SIGTERM`",
      "- rolling and blue-green deploys, and rolling back"
    ),
    md(
      "## Two health checks",
      "",
      "| Check | Question | When it fails, the host… | Should check |",
      "| --- | --- | --- | --- |",
      "| **Liveness** (`/health`) | Is the process stuck? | restarts the instance | only that the process can answer |",
      "| **Readiness** (`/ready`) | Should I send traffic here now? | stops routing to it (no restart) | dependencies (database), start-up done, not shutting down |",
      "",
      "A classic mistake: a liveness check that queries the database. When the database has a hiccup, every instance \"dies\" and gets restarted at once, which makes the outage worse."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Liveness and readiness",
      intro: "`main` calls both checks in three situations: normal, database down, and shutting down. Right now `/health` checks the database (a mistake) and `/ready` always says yes. " + GUIDED_TAIL,
      starterCode: [HEALTH_TOP, HEALTH_0, HEALTH_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Ready only with a database",
          instructions: "Make `/ready` ping the database and answer **503** `{ ok: false, reason: \"database\" }` when it fails. The db-down line becomes `ready 503 {\"ok\":false,\"reason\":\"database\"}`.",
          codeChecks: [{ pattern: "reason: \"database\"", message: "Answer reason: \"database\" when the ping fails." }],
          hints: ["app.get(\"/ready\", async (req, res) => { try { await db.ping(); } catch { … } res.json({ ok: true }); });", "return res.status(503).json({ ok: false, reason: \"database\" });"],
          solution: [HEALTH_TOP, HEALTH_1, HEALTH_MAIN].join("\n\n"),
        },
        {
          title: "Not ready while shutting down",
          instructions: "When `shuttingDown` is true, `/ready` answers **503** `{ ok: false, reason: \"shutting down\" }` first, so the load balancer stops sending new requests while this instance finishes the ones it has.",
          codeChecks: [{ pattern: "if \\(shuttingDown\\)", message: "Check shuttingDown first." }],
          hints: ["if (shuttingDown) return res.status(503).json({ ok: false, reason: \"shutting down\" });", "Put it before the ping."],
          solution: [HEALTH_TOP, HEALTH_2, HEALTH_MAIN].join("\n\n"),
        },
        {
          title: "Liveness without dependencies",
          instructions: "`/health` still fails when the database is down, which would make the host restart every instance. Make it answer `{ ok: true }` without pinging anything. The db-down line becomes **health 200 ready 503**.",
          codeChecks: [{ pattern: "app\\.get\\(\"/health\", \\(req, res\\)", message: "Make /health a plain handler without the ping." }],
          hints: ["app.get(\"/health\", (req, res) => res.json({ ok: true }));", "Liveness is about this process only."],
          solution: [HEALTH_TOP, HEALTH_3, HEALTH_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Graceful shutdown",
      "",
      "Before stopping an instance, the host sends `SIGTERM` and waits (usually 10–30 seconds) before killing it. Use that time:",
      "",
      "```ts",
      "// src/server.ts",
      "const server = app.listen(config.PORT);",
      "process.on(\"SIGTERM\", async () => {",
      "  logger.info(\"SIGTERM: shutting down\");",
      "  state.shuttingDown = true;              // /ready now says 503",
      "  server.close(async () => {             // stop accepting, finish in-flight requests",
      "    await worker?.close();                // finish the current job",
      "    await prisma.$disconnect();",
      "    await redis.quit();",
      "    process.exit(0);",
      "  });",
      "  setTimeout(() => process.exit(1), 20000).unref();   // don't hang forever",
      "});",
      "```",
      "",
      "## Deploy strategies",
      "",
      "- **Rolling:** replace instances one (or a few) at a time; each new one must be ready before an old one stops. The default on most hosts.",
      "- **Blue-green:** start a full new set (green) next to the old (blue), switch traffic at once, keep blue for a quick switch back.",
      "- **Canary:** send a small share of traffic to the new version, watch errors and latency, then roll out.",
      "",
      "**Rolling back** means redeploying the previous image, which is quick if your migrations were backwards-compatible (lesson 3). Know how to do it on your host before you need it.",
      "",
      "## Summary",
      "",
      "- Liveness: the process answers; readiness: dependencies are fine and it isn't shutting down.",
      "- On `SIGTERM`: stop being ready, finish requests and jobs, close connections, exit.",
      "- Rolling, blue-green and canary deploys; a known, practised rollback."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "When a liveness check fails, what does the host usually do?",
      options: ["Nothing", "Restarts the instance", "Stops the database", "Sends an email only"],
      answer: 1,
      explanation: "A failed readiness check instead stops traffic without restarting.",
      hints: ["Alive or not?", "Restart if not."],
    },
    {
      kind: "choice",
      prompt: "Which signal does a host send before stopping your container?",
      options: ["SIGKILL immediately", "SIGTERM, then SIGKILL after a grace period", "SIGINT only", "None"],
      answer: 1,
      explanation: "Use the grace period to shut down cleanly.",
      hints: ["TERM first.", "Then KILL."],
    },
    {
      kind: "output",
      code: js(`
const state = { db: false, shuttingDown: false };
const live = () => 200;
const ready = () => (state.shuttingDown || !state.db ? 503 : 200);
console.log(live(), ready());
state.db = true;
state.shuttingDown = true;
console.log(live(), ready());
`),
      options: ["200 503\n200 503", "503 503\n200 200", "200 200\n200 503", "200 503\n503 503"],
      explanation: "Liveness stays 200; readiness is 503 when the database is down or when shutting down.",
      hints: ["live never changes.", "Either condition makes ready 503."],
    },
    {
      kind: "choice",
      prompt: "In a rolling deploy, when may an old instance stop?",
      options: ["Before the new one starts", "Once a new instance passes its readiness check", "Never", "At midnight"],
      answer: 1,
      explanation: "So capacity never drops.",
      hints: ["Keep serving.", "New one ready first."],
    },
  ],
  check: [
    {
      kind: "mistake",
      code: js(`
const deps = { db: false, redis: true };
function liveness() {
  if (!deps.db) return 503;
  return 200;
}
console.log(liveness());
`),
      wrongLine: 3,
      fixed: "  // liveness doesn't depend on other services",
      explanation: "A liveness check that depends on the database makes the host restart every instance during a database blip. Put dependencies in readiness.",
    },
    {
      kind: "multi",
      prompt: "What should a SIGTERM handler do?",
      options: ["Mark the instance not ready", "Stop accepting new connections and let in-flight requests finish", "Close database and Redis connections", "Exit immediately without finishing requests"],
      answer: [0, 1, 2],
      explanation: "Finishing requests is the whole point.",
    },
    {
      kind: "choice",
      prompt: "Why keep a timeout (e.g. 20 s) that forces exit during shutdown?",
      options: ["To speed up deploys", "So a stuck request or connection can't keep the old instance alive forever", "Node requires it", "To log more"],
      answer: 1,
      explanation: "And call .unref() so the timer itself doesn't keep the process alive.",
    },
    {
      kind: "output",
      code: js(`
let inFlight = 3;
let accepting = true;
const log = [];
function onSigterm() {
  accepting = false;
  log.push("stop accepting");
  while (inFlight > 0) { inFlight--; log.push("finished one"); }
  log.push("exit 0");
}
onSigterm();
console.log(log.length, log[0], log.at(-1), accepting);
`),
      options: ["5 stop accepting exit 0 false", "4 stop accepting exit 0 false", "5 finished one exit 0 true", "2 stop accepting exit 0 false"],
      explanation: "Stop accepting, finish the three, exit.",
    },
    {
      kind: "choice",
      prompt: "What's a canary release?",
      options: ["Releasing on Fridays", "Sending a small share of traffic to the new version first and watching errors and latency before rolling it out", "Deploying to a test server only", "A deploy that can't be rolled back"],
      answer: 1,
      explanation: "Limit the damage of a bad release.",
    },
    {
      kind: "write",
      prompt: "Write `readiness(state)` returning `[status, body]`: `[503, { ok: false, reason: \"shutting down\" }]` when `state.shuttingDown`; otherwise `[503, { ok: false, reason: <first failing dependency> }]` where `state.deps` maps names to booleans (check in the object's order); otherwise `[200, { ok: true }]`.",
      starter: js(`
function readiness(state) {
  // your code
}
`) + "\n",
      solution: js(`
function readiness(state) {
  if (state.shuttingDown) return [503, { ok: false, reason: "shutting down" }];
  const failing = Object.keys(state.deps).find((name) => !state.deps[name]);
  if (failing) return [503, { ok: false, reason: failing }];
  return [200, { ok: true }];
}
`),
      tests: [
        { call: 'console.log(JSON.stringify(readiness({ shuttingDown: false, deps: { database: true, redis: true } })));' },
        { call: 'console.log(JSON.stringify(readiness({ shuttingDown: false, deps: { database: true, redis: false } })), JSON.stringify(readiness({ shuttingDown: true, deps: { database: false } })));' },
        { call: 'console.log(JSON.stringify(readiness({ shuttingDown: false, deps: {} })), JSON.stringify(readiness({ shuttingDown: false, deps: { a: false, b: false } })));', hidden: true },
      ],
      explanation: "Shutting down wins; then the first broken dependency.",
    },
    {
      kind: "choice",
      prompt: "A new release has a bug. What's the fastest safe response, if migrations were backwards-compatible?",
      options: ["Fix it live on the server", "Roll back: redeploy the previous image, then fix forward calmly", "Restore last night's database backup", "Delete the new migration"],
      answer: 1,
      explanation: "Code rollbacks are quick; data rollbacks rarely are.",
    },
    {
      kind: "choice",
      prompt: "Blue-green deployment means…",
      options: ["Two colours in the UI", "Running the new version beside the old, switching traffic at once, and keeping the old for a quick switch back", "Deploying twice", "Testing in production only"],
      answer: 1,
      explanation: "Instant switch, instant rollback, double resources for a while.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const OBS_TOP = js(`
// One minute of request logs from the API: [path, status, ms].
const requests = [
  ["/api/tutors", 200, 42], ["/api/tutors", 200, 38], ["/api/tutors/rina", 200, 55], ["/api/bookings", 201, 120],
  ["/api/tutors", 200, 41], ["/api/bookings", 409, 35], ["/api/tutors", 200, 47], ["/api/me", 401, 3],
  ["/api/bookings", 201, 140], ["/api/tutors", 200, 900], ["/api/tutors", 200, 44], ["/api/bookings", 500, 2100],
  ["/api/tutors/budi", 200, 52], ["/api/tutors", 200, 39], ["/api/bookings", 201, 115], ["/api/tutors", 200, 40],
  ["/api/tutors", 200, 45], ["/api/bookings", 500, 1900], ["/api/tutors", 200, 43], ["/api/tutors", 200, 48],
];
`);
const PCT_0 = js(`
function percentile(values, p) {
  return values[0]; // step 1
}
`);
const PCT_1 = js(`
// Nearest-rank percentile: sort, then take the value at rank ceil(p/100 × n).
function percentile(values, p) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.ceil((p / 100) * sorted.length) - 1];
}
`);
const RATE_0 = js(`
function errorRate(requests) {
  return 0; // step 2
}
`);
const RATE_2 = js(`
function errorRate(requests) {
  return requests.filter(([, status]) => status >= 500).length / requests.length;
}
`);
const ALERT_0 = js(`
function alerts(requests) {
  return []; // step 3
}
`);
const ALERT_3 = js(`
function alerts(requests) {
  const out = [];
  const rate = errorRate(requests);
  const p95 = percentile(requests.map(([, , ms]) => ms), 95);
  if (rate > 0.02) out.push("error rate " + (rate * 100).toFixed(1) + "% > 2%");
  if (p95 > 500) out.push("p95 " + p95 + " ms > 500 ms");
  return out;
}
`);
const OBS_MAIN = js(`
const ms = requests.map(([, , ms]) => ms);
console.log("p50", percentile(ms, 50), "p95", percentile(ms, 95), "p99", percentile(ms, 99));
console.log("errors", (errorRate(requests) * 100).toFixed(1) + "%");
console.log("alerts:", alerts(requests).join("; ") || "none");
`);

const L5: LessonSource = {
  title: "5. Running It: Observability",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Once the API is live, you need to know it's working before users tell you it isn't. **Observability** is being able to answer \"what's wrong, and where?\" from what the system reports: logs (Chapter 6), metrics, traces and error reports. This lesson turns them into the few numbers and alerts that matter.",
      "",
      "**You will learn:**",
      "- the RED metrics: rate, errors, duration",
      "- percentiles, and why averages hide problems",
      "- alerts on symptoms, and SLOs",
      "- OpenTelemetry, error tracking and uptime checks"
    ),
    md(
      "## RED metrics",
      "",
      "For each route (or the API as a whole), track:",
      "",
      "- **Rate:** requests per second.",
      "- **Errors:** the share of requests that fail with 5xx. (4xx are usually the client's mistakes; watch them separately, a spike of 401s can mean a broken front end.)",
      "- **Duration:** how long requests take, as **percentiles**: p50 (the typical request), p95 and p99 (the slow tail).",
      "",
      "Averages hide the tail: 99 requests at 40 ms and one at 4 seconds average 80 ms, which looks fine, while one user in a hundred waits 4 seconds. Percentiles show it."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "From logs to numbers to alerts",
      intro: "`requests` is one minute of the API's request log. You'll compute latency percentiles and the error rate, then decide what to alert on. " + GUIDED_TAIL,
      starterCode: [OBS_TOP, PCT_0, RATE_0, ALERT_0, OBS_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Percentiles",
          instructions: "Write a nearest-rank `percentile(values, p)`: sort a copy numerically and take the item at position `Math.ceil(p / 100 * n) - 1`. The first line becomes **p50 45 p95 1900 p99 2100**: the typical request is fast, the slow tail isn't.",
          codeChecks: [{ pattern: "Math\\.ceil\\(", message: "Find the rank with Math.ceil." }],
          hints: ["const sorted = [...values].sort((a, b) => a - b);", "return sorted[Math.ceil((p / 100) * sorted.length) - 1];"],
          solution: [OBS_TOP, PCT_1, RATE_0, ALERT_0, OBS_MAIN].join("\n\n"),
        },
        {
          title: "Error rate",
          instructions: "`errorRate` is the share of requests with status 500 or more (not 4xx: a 409 or 401 is the API working correctly). **errors 10.0%**.",
          codeChecks: [{ pattern: ">= 500", message: "Count statuses >= 500." }],
          hints: ["requests.filter(([, status]) => status >= 500).length", "Divide by requests.length."],
          solution: [OBS_TOP, PCT_1, RATE_2, ALERT_0, OBS_MAIN].join("\n\n"),
        },
        {
          title: "Alert on symptoms",
          instructions: "`alerts` returns a message when the error rate is over 2% (`error rate 10.0% > 2%`) and when p95 is over 500 ms (`p95 1900 ms > 500 ms`). Both fire.",
          codeChecks: [{ pattern: "0\\.02", message: "Compare the error rate with 0.02." }],
          hints: ["if (rate > 0.02) out.push(\"error rate \" + (rate * 100).toFixed(1) + \"% > 2%\");", "if (p95 > 500) out.push(\"p95 \" + p95 + \" ms > 500 ms\");"],
          solution: [OBS_TOP, PCT_1, RATE_2, ALERT_3, OBS_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Alerts and SLOs",
      "",
      "Alert on **symptoms users feel** (errors, slowness, the site being down), not on every cause (CPU at 80%). Each alert should be urgent, actionable and rare; noisy alerts get ignored. A **service level objective** makes it concrete: \"99.5% of booking requests succeed in under 500 ms, measured over 30 days\". The 0.5% left over is your **error budget**: spend it on shipping, and slow down when it runs out.",
      "",
      "## The tools",
      "",
      "- **OpenTelemetry** (`@opentelemetry/sdk-node` with auto-instrumentation for HTTP, Express, Prisma, Redis) produces traces and metrics in a standard format; send them to Grafana, Honeycomb, Datadog, New Relic or your host's built-in view.",
      "- **Error tracking** (Sentry): every unhandled error with its stack trace, request and release, grouped, with alerts for new ones.",
      "- **Uptime checks** from outside (Better Stack, UptimeRobot, your host): hit `/health` every minute from several regions.",
      "- **Logs** (pino JSON) shipped to a searchable store, with the request id linking logs, traces and error reports.",
      "",
      "## On your laptop: TutorBook API v4, live",
      "",
      "1. **Dockerfile** (multi-stage, `USER node`, `.dockerignore`) and `compose.yaml` for local Postgres and Redis.",
      "2. **Host it** on Render, Railway or Fly.io with managed Postgres and Redis; config from the host's settings; TLS to the database; pooled URL for the app.",
      "3. **Release step:** `npx prisma migrate deploy`; **health checks:** `/health` and `/ready`; graceful shutdown on `SIGTERM`.",
      "4. **Deploys from CI:** after the Chapter 8 checks pass on `main`.",
      "5. **Observe:** pino logs with request ids in the host's log view; Sentry for errors; an uptime check on `/health`.",
      "",
      "**Done when:** the live URL answers `/health`, a booking works end to end on it, a deploy with a new migration goes out without errors, and a test error shows up in Sentry with its request id.",
      "",
      "## Summary",
      "",
      "- Rate, errors (5xx), duration percentiles: per route and overall.",
      "- p95/p99 show the slow tail that averages hide.",
      "- Alert on user-facing symptoms; set SLOs and an error budget.",
      "- OpenTelemetry for traces and metrics, Sentry for errors, outside uptime checks."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "What do the RED metrics stand for?",
      options: ["Redis, Express, Docker", "Rate, Errors, Duration", "Read, Edit, Delete", "Requests, Events, Data"],
      answer: 1,
      explanation: "The three numbers every API should have.",
      hints: ["How many, how many fail, how long.", "Rate, errors, duration."],
    },
    {
      kind: "output",
      code: js(`
const ms = [40, 40, 40, 40, 40, 40, 40, 40, 40, 4000];
const avg = ms.reduce((a, b) => a + b) / ms.length;
const sorted = [...ms].sort((a, b) => a - b);
console.log(avg, sorted[Math.ceil(0.5 * 10) - 1], sorted[Math.ceil(0.95 * 10) - 1]);
`),
      options: ["436 40 4000", "40 40 40", "436 40 40", "4000 40 4000"],
      explanation: "The average is misleading; p50 is typical; p95 shows the slow request.",
      hints: ["Sum is 4360.", "Rank 10 of 10 for p95."],
    },
    {
      kind: "choice",
      prompt: "Which should count as errors in the API's error rate?",
      options: ["All 4xx and 5xx", "5xx responses", "Only 404", "Slow requests"],
      answer: 1,
      explanation: "4xx usually means the API correctly refused a bad request.",
      hints: ["Whose fault is a 409?", "The server's failures: 5xx."],
    },
    {
      kind: "choice",
      prompt: "What's a good alert?",
      options: ["CPU above 60%", "Booking error rate above 2% for 5 minutes", "Any log line at info level", "Every deploy"],
      answer: 1,
      explanation: "A user-facing symptom, sustained, actionable.",
      hints: ["What do users feel?", "Errors."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const pct = (v, p) => [...v].sort((a, b) => a - b)[Math.ceil((p / 100) * v.length) - 1];
const ms = [120, 80, 95, 300, 110, 90, 105, 85, 100, 1000];
console.log(pct(ms, 50), pct(ms, 90), pct(ms, 100));
`),
      options: ["100 300 1000", "105 1000 1000", "100 1000 1000", "95 300 1000"],
      explanation: "Sorted: 80 85 90 95 100 105 110 120 300 1000: rank 5, rank 9, rank 10.",
    },
    {
      kind: "multi",
      prompt: "Which tools fit which job?",
      options: ["Sentry → grouped errors with stack traces", "OpenTelemetry → traces and metrics in a standard format", "Uptime checks → is /health reachable from outside", "Prettier → latency percentiles"],
      answer: [0, 1, 2],
      explanation: "Prettier formats code.",
    },
    {
      kind: "mistake",
      code: js(`
const reqs = [[200], [201], [404], [409], [500], [200], [503], [200], [401], [200]];
function errorRate(list) {
  return list.filter(([s]) => s >= 400).length / list.length;
}
console.log(errorRate(reqs));
`),
      wrongLine: 3,
      fixed: "  return list.filter(([s]) => s >= 500).length / list.length;",
      explanation: "Counting 4xx makes a correct 409 or 401 look like an outage. Server errors are 5xx.",
    },
    {
      kind: "choice",
      prompt: "Your SLO is 99.5% of bookings succeeding. This month 99.8% did. What does the error budget suggest?",
      options: ["Freeze all deploys", "There's budget left: it's fine to keep shipping changes at the normal pace", "Lower the SLO", "Remove monitoring"],
      answer: 1,
      explanation: "When the budget runs out, slow down and fix reliability.",
    },
    {
      kind: "write",
      prompt: "Write `byRoute(requests)`: `requests` is an array of `[path, status, ms]`. Return an object mapping each path to `{ count, errors }` (errors = status ≥ 500), with paths in the order they first appear.",
      starter: js(`
function byRoute(requests) {
  // your code
}
`) + "\n",
      solution: js(`
function byRoute(requests) {
  const out = {};
  for (const [path, status] of requests) {
    out[path] ??= { count: 0, errors: 0 };
    out[path].count++;
    if (status >= 500) out[path].errors++;
  }
  return out;
}
`),
      tests: [
        { call: 'console.log(JSON.stringify(byRoute([["/a", 200, 1], ["/b", 500, 2], ["/a", 503, 3], ["/a", 404, 1]])));' },
        { call: "console.log(JSON.stringify(byRoute([])));" },
        { call: 'console.log(JSON.stringify(byRoute([["/x", 500, 1], ["/x", 500, 1]])));', hidden: true },
      ],
      explanation: "Per-route numbers show which endpoint is the problem.",
    },
    {
      kind: "choice",
      prompt: "A user reports \"booking failed at 14:02\". With good observability, what's the path to the cause?",
      options: ["Guess", "Find the request (by user or the request id in the error response) in logs, open its trace or Sentry event, see the failing step", "Restart the server", "Ask the user to try again forever"],
      answer: 1,
      explanation: "The request id ties logs, traces and errors together.",
    },
    {
      kind: "choice",
      prompt: "Why run uptime checks from outside your hosting provider?",
      options: ["They're cheaper", "Internal checks can't see DNS, TLS or network problems users hit; outside checks see what users see", "Hosts forbid internal checks", "For SEO"],
      answer: 1,
      explanation: "Check from where your users are.",
    },
    {
      kind: "output",
      code: js(`
const windowErrors = [0.5, 0.8, 3.1, 4.2, 2.6, 0.9];
const firing = [];
for (let i = 2; i < windowErrors.length; i++) {
  const lastThree = windowErrors.slice(i - 2, i + 1);
  if (lastThree.every((e) => e > 2)) firing.push(i);
}
console.log(firing);
`),
      options: ["[ 4 ]", "[ 2, 3, 4 ]", "[]", "[ 3, 4, 5 ]"],
      explanation: "Requiring three bad minutes in a row avoids alerting on one blip: only minute 4 qualifies.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "What is a Docker image?",
    options: ["A screenshot of the app", "A packaged, read-only bundle of the app, its runtime and dependencies, from which containers run", "A virtual machine", "A database backup"],
    answer: 1,
    explanation: "Containers are running instances of an image.",
  },
  {
    kind: "choice",
    prompt: "When does Docker reuse a cached layer?",
    options: ["Always", "When the instruction and every layer before it are unchanged (and, for COPY, the copied files)", "Never on CI", "Only for FROM"],
    answer: 1,
    explanation: "A change invalidates that layer and everything after it.",
  },
  {
    kind: "output",
    code: js(`
const steps = ["FROM", "WORKDIR", "COPY . .", "RUN npm ci", "CMD"];
const firstChanged = steps.indexOf("COPY . .");
console.log(steps.slice(firstChanged).length);
`),
    options: ["3", "2", "5", "1"],
    explanation: "Copying everything first means any code change reruns npm ci.",
  },
  {
    kind: "multi",
    prompt: "Which belong in a production Dockerfile for the API?",
    options: ["A multi-stage build", "USER node", "ENV DATABASE_URL=postgresql://…password…", "npm ci from the lockfile"],
    answer: [0, 1, 3],
    explanation: "Secrets come from the environment at run time.",
  },
  {
    kind: "choice",
    prompt: "Why does docker compose suit local development?",
    options: ["It deploys to production", "One command starts Postgres, Redis and other services with known versions and settings", "It replaces npm", "It writes migrations"],
    answer: 1,
    explanation: "New teammates are running in minutes.",
  },
  {
    kind: "output",
    code: js(`
const u = new URL("postgresql://app:p%40ss@db.example.test:5432/tutorbook?sslmode=require");
console.log(u.username, decodeURIComponent(u.password), u.searchParams.get("sslmode"));
`),
    options: ["app p@ss require", "app p%40ss require", "app p@ss null", "db.example.test p@ss require"],
    explanation: "Special characters in passwords are percent-encoded in connection strings.",
  },
  {
    kind: "choice",
    prompt: "What does \"twelve-factor\" configuration mean for the API?",
    options: ["Twelve config files", "Config that varies per environment comes from environment variables, not code", "Twelve servers", "Config in the database"],
    answer: 1,
    explanation: "Same code and image everywhere.",
  },
  {
    kind: "choice",
    prompt: "Your Postgres plan allows 60 connections. You run 8 instances with connection_limit=10. What happens under load?",
    options: ["Nothing", "The database refuses connections beyond 60: requests fail", "Postgres adds connections automatically", "Prisma queues forever without errors"],
    answer: 1,
    explanation: "80 > 60. Use a pooler or a lower limit.",
  },
  {
    kind: "mistake",
    code: js(`
const env = { DATABASE_URL: "postgresql://app:pw@db.example.test/tutorbook?sslmode=require" };
const u = new URL(env.DATABASE_URL);
u.searchParams.set("sslmode", "disable");
console.log(u.searchParams.get("sslmode"));
`),
    wrongLine: 3,
    fixed: "u.searchParams.set(\"connection_limit\", \"5\");",
    explanation: "Turning TLS off sends passwords and data unencrypted over the network. Keep sslmode=require.",
  },
  {
    kind: "choice",
    prompt: "Which command runs in the release step of a deploy?",
    options: ["npx prisma migrate dev", "npx prisma migrate deploy", "npx prisma db seed --force", "npx prisma studio"],
    answer: 1,
    explanation: "Applies committed migrations, nothing else.",
  },
  {
    kind: "multi",
    prompt: "Which migrations can break the version of the app that's still running?",
    options: ["Dropping a column it reads", "Renaming a column it uses", "Adding a nullable column", "Adding a NOT NULL column without a default to a table with rows (fails outright)"],
    answer: [0, 1, 3],
    explanation: "A new nullable column is invisible to old code.",
  },
  {
    kind: "choice",
    prompt: "What's the second step of expand and contract for renaming `slot` to `slotTime`?",
    options: ["Drop slot", "Write to both columns from the app (after adding slotTime)", "Rename the table", "Restore a backup"],
    answer: 1,
    explanation: "Add, write both, backfill, read new, drop old.",
  },
  {
    kind: "output",
    code: js(`
const sql = ['CREATE INDEX "a" ON "T"("x")', 'CREATE INDEX CONCURRENTLY "b" ON "T"("y")'];
console.log(sql.map((s) => (s.includes("CONCURRENTLY") ? "online" : "locks writes")).join(", "));
`),
    options: ["locks writes, online", "online, online", "locks writes, locks writes", "online, locks writes"],
    explanation: "Plain CREATE INDEX blocks writes until it finishes.",
  },
  {
    kind: "choice",
    prompt: "What does a readiness check answer?",
    options: ["Is the code compiled?", "Should this instance receive traffic right now?", "Is the disk full?", "Has the user signed in?"],
    answer: 1,
    explanation: "Failing it removes the instance from the load balancer, without a restart.",
  },
  {
    kind: "blanks",
    prompt: "Fill in the readiness route.",
    code: js(`
const express = require("express");
const request = require("supertest");
const db = { ping: async () => { throw new Error("down"); } };
const app = express();
app.get("/ready", async (req, res) => {
  try {
    await db.[___]();
  } catch {
    return res.status([___]).json({ ok: false });
  }
  res.json({ ok: true });
});
request(app).get("/ready").then((r) => console.log(r.status));
`),
    answers: [["ping"], ["503"]],
    explanation: "503 Service Unavailable: not ready.",
  },
  {
    kind: "choice",
    prompt: "What should the API do first when it receives SIGTERM?",
    options: ["Exit immediately", "Report not ready, so no new traffic arrives, then finish in-flight work", "Run migrations", "Delete logs"],
    answer: 1,
    explanation: "Then close connections and exit.",
  },
  {
    kind: "output",
    code: js(`
const old = ["v1", "v1", "v1"];
const log = [];
for (let i = 0; i < old.length; i++) {
  old[i] = "v2";
  log.push(old.join(""));
}
console.log(log.join(" "));
`),
    options: ["v2v1v1 v2v2v1 v2v2v2", "v2v2v2 v2v2v2 v2v2v2", "v1v1v1 v2v1v1 v2v2v1", "v2v1v1 v2v1v1 v2v1v1"],
    explanation: "A rolling deploy: old and new versions serve side by side for a while.",
  },
  {
    kind: "choice",
    prompt: "What's the quickest response to a bad release when migrations were backwards-compatible?",
    options: ["Restore the database", "Redeploy the previous image", "Delete the instances", "Wait"],
    answer: 1,
    explanation: "Then fix forward.",
  },
  {
    kind: "choice",
    prompt: "Why do percentiles beat averages for latency?",
    options: ["They're easier to compute", "They show the slow tail that an average smooths over", "They're always smaller", "Averages are illegal"],
    answer: 1,
    explanation: "p95 and p99 are what your unluckiest users feel.",
  },
  {
    kind: "output",
    code: js(`
const status = [200, 201, 500, 404, 200, 200, 502, 409, 200, 200];
const errors = status.filter((s) => s >= 500).length;
console.log(errors / status.length * 100 + "%");
`),
    options: ["20%", "40%", "10%", "2%"],
    explanation: "Two 5xx out of ten. 404 and 409 are correct answers, not failures.",
  },
  {
    kind: "choice",
    prompt: "Which is the best alert for TutorBook API?",
    options: ["Memory above 50%", "p95 booking latency above 1 s for 10 minutes", "Every 404", "Each deploy finished"],
    answer: 1,
    explanation: "A sustained, user-facing symptom.",
  },
  {
    kind: "choice",
    prompt: "What does Sentry add beyond logs?",
    options: ["Database backups", "Errors grouped by cause with stack traces, releases and alerts for new ones", "Faster deploys", "Health checks"],
    answer: 1,
    explanation: "You see each new problem once, with context.",
  },
  {
    kind: "choice",
    prompt: "What does an SLO such as \"99.5% of requests succeed within 500 ms over 30 days\" give the team?",
    options: ["A marketing slogan", "A target to measure against and an error budget that says when to slow down and fix reliability", "Free hosting", "A legal contract"],
    answer: 1,
    explanation: "Reliability work becomes a decision, not a feeling.",
  },
  {
    kind: "multi",
    prompt: "Which are part of TutorBook API v4?",
    options: ["A Dockerfile and compose.yaml", "migrate deploy as a release step", "/health and /ready with graceful shutdown", "Running prisma migrate reset on every deploy"],
    answer: [0, 1, 2],
    explanation: "reset would wipe production.",
  },
  {
    kind: "choice",
    prompt: "Where should the API's logs go in production?",
    options: ["A file inside the container", "Standard output as JSON, collected by the host and shipped to a searchable store", "Email", "Nowhere"],
    answer: 1,
    explanation: "Containers are disposable; their files vanish.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "write",
    prompt: "Write `layerStatus(prev, next)`: both are arrays of layer inputs (strings). Return an array saying `\"cached\"` for each layer of `next` up to the first one that differs from `prev` at the same position, and `\"built\"` from there on.",
    starter: js(`
function layerStatus(prev, next) {
  // your code
}
`) + "\n",
    solution: js(`
function layerStatus(prev, next) {
  let changed = false;
  return next.map((input, i) => {
    if (input !== prev[i]) changed = true;
    return changed ? "built" : "cached";
  });
}
`),
    tests: [
      { call: 'console.log(layerStatus(["a", "b", "c"], ["a", "x", "c"]));' },
      { call: 'console.log(layerStatus(["a", "b"], ["a", "b"]), layerStatus([], ["a"]));' },
      { call: 'console.log(layerStatus(["a", "b"], ["a", "b", "c", "d"]));', hidden: true },
    ],
    explanation: "Once a layer changes, everything after it rebuilds even if its own input is the same.",
  },
  {
    kind: "choice",
    prompt: "A teammate's image is 1.4 GB and takes 6 minutes to build on every commit. Which changes help most?",
    options: [
      "Use a bigger build machine only",
      "Copy the lockfile and npm ci before the code, add a .dockerignore, use a multi-stage build with a slim base and prune dev dependencies",
      "Remove the lockfile",
      "Build without a Dockerfile",
    ],
    answer: 1,
    explanation: "Cache order, less context, smaller final stage.",
  },
  {
    kind: "mistake",
    code: js(`
const dockerignore = [".git", "coverage"];
const context = ["src/app.js", ".env", "node_modules/x/index.js", ".git/HEAD", "package.json"];
const ignored = (f) => dockerignore.some((p) => f === p || f.startsWith(p + "/"));
const sent = context.filter((f) => !ignored(f));
console.log(sent.includes(".env") ? "secret in the image" : "ok");
`),
    wrongLine: 1,
    fixed: "const dockerignore = [\".git\", \"coverage\", \"node_modules\", \".env\"];",
    explanation: "Without .env in .dockerignore, COPY . . puts your local secrets in the image.",
  },
  {
    kind: "output",
    code: js(`
function redact(url) {
  const u = new URL(url);
  if (u.password) u.password = "***";
  return u.toString();
}
console.log(redact("postgresql://app:pw@h:5432/db"));
console.log(redact("postgresql://h:5432/db"));
`),
    options: [
      "postgresql://app:***@h:5432/db\npostgresql://h:5432/db",
      "postgresql://app:***@h:5432/db\npostgresql://***@h:5432/db",
      "postgresql://***:***@h:5432/db\npostgresql://h:5432/db",
      "postgresql://app:pw@h:5432/db\npostgresql://h:5432/db",
    ],
    explanation: "Only an existing password is replaced.",
  },
  {
    kind: "write",
    prompt: "Write `poolPlan(maxConnections, instances, reserve)`: the database allows `maxConnections`; keep `reserve` for migrations and admin tools. Return the largest whole `connection_limit` per instance such that `instances × limit ≤ maxConnections − reserve`, or `0` if even 1 doesn't fit.",
    starter: js(`
function poolPlan(maxConnections, instances, reserve) {
  // your code
}
`) + "\n",
    solution: js(`
function poolPlan(maxConnections, instances, reserve) {
  return Math.max(0, Math.floor((maxConnections - reserve) / instances));
}
`),
    tests: [
      { call: "console.log(poolPlan(100, 4, 10), poolPlan(60, 8, 10));" },
      { call: "console.log(poolPlan(20, 30, 5), poolPlan(25, 5, 5));" },
      { call: "console.log(poolPlan(10, 1, 20), poolPlan(97, 3, 7));", hidden: true },
    ],
    explanation: "Too many instances for the plan → a pooler, not a smaller limit.",
  },
  {
    kind: "choice",
    prompt: "You've never restored a backup. Your database provider says backups run nightly. What's the risk?",
    options: [
      "None",
      "You don't know if the backups work, how long a restore takes, or how to point the app at the restored copy, and you'll find out during an outage",
      "Backups slow the database",
      "Restores are always instant",
    ],
    answer: 1,
    explanation: "Run a restore drill.",
  },
  {
    kind: "output",
    code: js(`
const plan = [
  { deploy: 1, sql: "ADD COLUMN slotTime (nullable)", app: "write slot and slotTime" },
  { deploy: 2, sql: "UPDATE: copy slot into slotTime", app: "read slotTime" },
  { deploy: 3, sql: "SET slotTime NOT NULL; DROP COLUMN slot", app: "only slotTime" },
];
const dropAt = plan.find((p) => p.sql.includes("DROP")).deploy;
const lastReadOfOld = plan.filter((p) => p.app.includes("slot ")).map((p) => p.deploy);
console.log(dropAt, lastReadOfOld);
`),
    options: ["3 [ 1 ]", "3 [ 1, 2 ]", "1 [ 1 ]", "3 []"],
    explanation: "The old column is dropped two deploys after the last code that used it was replaced.",
  },
  {
    kind: "mistake",
    code: js(`
const migrations = [
  { name: "20261201_add_bio", applied: true, sql: "ADD COLUMN bio" },
  { name: "20261205_add_tz", applied: true, sql: "ADD COLUMN tz" },
];
migrations[1].sql = "ADD COLUMN timezone";
const pending = migrations.filter((m) => !m.applied).map((m) => m.name);
console.log(pending.length, migrations[1].sql);
`),
    wrongLine: 5,
    fixed: "migrations.push({ name: \"20261210_rename_tz\", applied: false, sql: \"expand/contract tz → timezone\" });",
    explanation: "Editing an applied migration never runs anywhere it was already applied; production and your files disagree. Add a new migration.",
  },
  {
    kind: "write",
    prompt: "Write `reviewMigration(statements)`: return an array of `\"<index>: <reason>\"` for risky statements, checked case-insensitively: ` DROP COLUMN ` → `drop`, ` RENAME COLUMN ` → `rename`, ` ADD COLUMN ` with ` NOT NULL` and no ` DEFAULT ` → `not null without default`, `CREATE INDEX ` without ` CONCURRENTLY ` → `locking index`. One reason per statement, in that order of checks.",
    starter: js(`
function reviewMigration(statements) {
  // your code
}
`) + "\n",
    solution: js(`
function reviewMigration(statements) {
  const out = [];
  statements.forEach((sql, i) => {
    const s = sql.toUpperCase();
    let reason = null;
    if (s.includes(" DROP COLUMN ")) reason = "drop";
    else if (s.includes(" RENAME COLUMN ")) reason = "rename";
    else if (s.includes(" ADD COLUMN ") && s.includes(" NOT NULL") && !s.includes(" DEFAULT ")) reason = "not null without default";
    else if (s.startsWith("CREATE INDEX ") && !s.includes(" CONCURRENTLY ")) reason = "locking index";
    if (reason) out.push(i + ": " + reason);
  });
  return out;
}
`),
    tests: [
      { call: 'console.log(reviewMigration(["ALTER TABLE t ADD COLUMN a TEXT", "ALTER TABLE t DROP COLUMN b", "CREATE INDEX i ON t(a)"]));' },
      { call: 'console.log(reviewMigration(["alter table t add column c int not null", "alter table t add column d int not null default 0", "create index concurrently j on t(d)"]));' },
      { call: 'console.log(reviewMigration([]), reviewMigration(["ALTER TABLE t RENAME COLUMN a TO b"]));', hidden: true },
    ],
    explanation: "Run a check like this (or Squawk) in CI on every migration.",
  },
  {
    kind: "choice",
    prompt: "Your host runs `prisma migrate deploy` in the release step, and it fails halfway through a migration. What protects you?",
    options: [
      "Nothing",
      "The deploy stops so new code never starts, and Postgres runs each migration in a transaction where possible, so a failed one is rolled back",
      "Prisma retries forever",
      "The old code is deleted",
    ],
    answer: 1,
    explanation: "Small migrations make failures easy to fix forward.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const state = { shuttingDown: false, dbUp: true };
const app = express();
app.get("/health", (req, res) => res.json({ ok: true }));
app.get("/ready", (req, res) => {
  if (state.shuttingDown) return res.status(503).json({ ok: false, reason: "shutting down" });
  if (!state.dbUp) return res.status(503).json({ ok: false, reason: "database" });
  res.json({ ok: true });
});
async function main() {
  state.dbUp = false;
  state.shuttingDown = true;
  const h = await request(app).get("/health");
  const r = await request(app).get("/ready");
  console.log(h.status, r.status, r.body.reason);
}
main();
`),
    options: ["200 503 shutting down", "503 503 database", "200 503 database", "200 200 undefined"],
    explanation: "Shutting down is checked first; liveness doesn't care about either.",
  },
  {
    kind: "mistake",
    code: js(`
const events = [];
function onSigterm(server, db) {
  db.disconnect();
  server.close(() => events.push("closed"));
}
const db = { disconnect: () => events.push("db disconnected") };
const server = { close: (cb) => { events.push("finishing requests"); cb(); } };
onSigterm(server, db);
console.log(events.join(" → "));
`),
    wrongLine: 3,
    fixed: "  server.close(() => { db.disconnect(); events.push(\"closed\"); }); return;",
    explanation: "Disconnecting the database before in-flight requests finish makes those requests fail. Close the server first, then the database.",
  },
  {
    kind: "choice",
    prompt: "During a rolling deploy, users report occasional 502 errors exactly when old instances stop. Most likely cause?",
    options: [
      "A bug in the new code",
      "Old instances exit on SIGTERM without finishing in-flight requests or failing readiness first",
      "DNS",
      "The database is down",
    ],
    answer: 1,
    explanation: "Graceful shutdown fixes it.",
  },
  {
    kind: "write",
    prompt: "Write `percentile(values, p)` (nearest rank: sort a copy ascending, take index `Math.ceil(p / 100 × n) − 1`, at least 0) and return `undefined` for an empty array.",
    starter: js(`
function percentile(values, p) {
  // your code
}
`) + "\n",
    solution: js(`
function percentile(values, p) {
  if (values.length === 0) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil((p / 100) * sorted.length) - 1)];
}
`),
    tests: [
      { call: "console.log(percentile([5, 1, 4, 2, 3], 50), percentile([5, 1, 4, 2, 3], 100));" },
      { call: "console.log(percentile([], 95), percentile([7], 0), percentile([10, 20, 30, 40], 95));" },
      { call: "const v = [3, 1, 2]; percentile(v, 50); console.log(v);", hidden: true },
    ],
    explanation: "Don't sort the caller's array in place.",
  },
  {
    kind: "output",
    code: js(`
const minutes = [
  { total: 1000, errors: 5 },
  { total: 1200, errors: 40 },
  { total: 50, errors: 5 },
];
const rates = minutes.map((m) => ((m.errors / m.total) * 100).toFixed(1));
const overall = (minutes.reduce((a, m) => a + m.errors, 0) / minutes.reduce((a, m) => a + m.total, 0) * 100).toFixed(1);
console.log(rates.join(" "), overall);
`),
    options: ["0.5 3.3 10.0 2.2", "0.5 3.3 10.0 4.6", "0.5 3.3 10.0 10.0", "5 40 5 2.2"],
    explanation: "A quiet minute with 5 errors looks scary in percent; the overall rate weighs by traffic.",
  },
  {
    kind: "choice",
    prompt: "Why might an alert need a minimum request count (e.g. only when there were at least 100 requests)?",
    options: ["To save money", "With little traffic, one error is a huge percentage; the alert would fire on noise", "Alerts need round numbers", "Hosts require it"],
    answer: 1,
    explanation: "Combine a rate threshold with enough volume, sustained over minutes.",
  },
  {
    kind: "mistake",
    code: js(`
const latencies = [40, 42, 38, 45, 41, 39, 44, 43, 40, 3000];
const avg = latencies.reduce((a, b) => a + b) / latencies.length;
const alert = avg > 500 ? "slow!" : "fine";
console.log(alert);
`),
    wrongLine: 3,
    fixed: "const alert = [...latencies].sort((a, b) => a - b)[Math.ceil(0.95 * latencies.length) - 1] > 500 ? \"slow!\" : \"fine\";",
    explanation: "The average (337 ms) hides the 3-second request; alert on p95 instead.",
  },
  {
    kind: "multi",
    prompt: "A request id is generated per request (Chapter 6). Where should it appear so you can follow one booking through the system?",
    options: ["Every log line for that request", "The error response's body or header", "The Sentry event and the trace", "The Docker image name"],
    answer: [0, 1, 2],
    explanation: "One id ties everything together.",
  },
  {
    kind: "choice",
    prompt: "What does OpenTelemetry's auto-instrumentation give you for TutorBook API with no code changes in the routes?",
    options: ["Unit tests", "Traces of each request through Express, Prisma queries and Redis calls, with timings", "Database backups", "A Dockerfile"],
    answer: 1,
    explanation: "You see which step of a slow request is slow.",
  },
  {
    kind: "output",
    code: js(`
const budget = 0.005;
const months = [{ total: 200000, failed: 400 }, { total: 180000, failed: 1260 }];
console.log(months.map((m) => (m.failed / m.total <= budget ? "within budget" : "over budget")).join(", "));
`),
    options: ["within budget, over budget", "within budget, within budget", "over budget, over budget", "over budget, within budget"],
    explanation: "0.2% is within 0.5%; 0.7% is over: time to prioritise reliability.",
  },
  {
    kind: "choice",
    prompt: "The deploy pipeline runs: CI tests → build image → migrate deploy → rolling restart. Which ordering mistake would be most dangerous?",
    options: [
      "Building the image before tests",
      "Running migrate deploy after the new instances already serve traffic",
      "Running tests twice",
      "Tagging images with the commit hash",
    ],
    answer: 1,
    explanation: "New code would query columns that don't exist yet.",
  },
  {
    kind: "write",
    prompt: "Write `shouldAlert(windows, { minRequests, maxRate, consecutive })`: `windows` is an array of `{ total, errors }`, one per minute. Return `true` when the last `consecutive` windows each have at least `minRequests` requests and an error rate above `maxRate` (a fraction).",
    starter: js(`
function shouldAlert(windows, { minRequests, maxRate, consecutive }) {
  // your code
}
`) + "\n",
    solution: js(`
function shouldAlert(windows, { minRequests, maxRate, consecutive }) {
  const last = windows.slice(-consecutive);
  if (last.length < consecutive) return false;
  return last.every((w) => w.total >= minRequests && w.errors / w.total > maxRate);
}
`),
    tests: [
      { call: "const r = { minRequests: 100, maxRate: 0.02, consecutive: 3 }; console.log(shouldAlert([{ total: 500, errors: 20 }, { total: 400, errors: 30 }, { total: 450, errors: 25 }], r), shouldAlert([{ total: 500, errors: 20 }, { total: 400, errors: 3 }, { total: 450, errors: 25 }], r));" },
      { call: "const r = { minRequests: 100, maxRate: 0.02, consecutive: 2 }; console.log(shouldAlert([{ total: 20, errors: 10 }, { total: 30, errors: 15 }], r), shouldAlert([{ total: 200, errors: 10 }], r));" },
      { call: "console.log(shouldAlert([{ total: 100, errors: 3 }, { total: 100, errors: 2 }], { minRequests: 100, maxRate: 0.02, consecutive: 2 }));", hidden: true },
    ],
    explanation: "Enough traffic, above the threshold, sustained.",
  },
  {
    kind: "choice",
    prompt: "Your uptime monitor checks /health and says 100% uptime, but users can't book because the database is down. What's missing?",
    options: [
      "Nothing",
      "A check of what users need: an outside check of /ready or a real read-only API call, plus error-rate alerts",
      "More /health checks",
      "A bigger server",
    ],
    answer: 1,
    explanation: "Liveness says the process runs, not that the product works.",
  },
  {
    kind: "choice",
    prompt: "Where should the steps \"deploy to production\" run, relative to Chapter 8's CI?",
    options: ["Before CI", "After CI passes on main, from the pipeline, not from a laptop", "Whenever someone remembers", "In the test job"],
    answer: 1,
    explanation: "Every production change is tested and repeatable.",
  },
  {
    kind: "choice",
    prompt: "A secret (SESSION_SECRET) was accidentally committed and pushed. What must you do?",
    options: [
      "Delete the commit and carry on",
      "Rotate it: generate a new secret, set it in the host's settings, redeploy; treat the old one as known to others (history and clones keep it)",
      "Make the repository private",
      "Nothing if nobody noticed",
    ],
    answer: 1,
    explanation: "Removing it from git doesn't un-leak it. Rotation does.",
  },
];

export const BACKEND_CH9: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 9: Shipping",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
