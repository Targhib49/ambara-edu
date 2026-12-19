/**
 * Backend Development with Node.js, Express and Prisma — Chapter 4: Prisma
 * (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b4.
 *
 * Prisma can't run in the browser (it needs a database), so Prisma code is
 * shown in listings and run on the laptop. Every runnable program is plain
 * JavaScript: small in-memory models of what Prisma does (a fake delegate, a
 * query counter, a transaction snapshot), checked in Node and in the app's
 * runner like the other chapters. Questions about Prisma's own behaviour are
 * choice questions, answered from Prisma 7's documented behaviour.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const SQL_TOP = js(`
const TUTOR = {
  name: "Tutor",
  fields: [
    { name: "id", type: "String", id: true },
    { name: "email", type: "String", unique: true },
    { name: "name", type: "String" },
    { name: "rate", type: "Int" },
    { name: "bio", type: "String", optional: true },
    { name: "active", type: "Boolean" },
  ],
};
`);
const SQL_MAIN = js(`
console.log(toSql(TUTOR));
`);

const L1: LessonSource = {
  title: "1. Schemas and Migrations",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "So far TutorBook's data has lived in arrays that vanish when the server restarts. Real apps keep data in a database, usually PostgreSQL. **Prisma** is the most used way to do that from TypeScript: you describe your data once in a schema, and Prisma creates the tables, keeps them in step as the schema changes, and gives you a typed client to query them.",
      "",
      "**You will learn:**",
      "- what an ORM is, and what Prisma's three parts do",
      "- writing models in `schema.prisma`: fields, types, ids, defaults, unique fields",
      "- migrations: how a schema change becomes SQL, and `migrate dev` vs `migrate deploy`",
      "- setting Prisma 7 up in a project"
    ),
    md(
      "## Prisma's parts",
      "",
      "An **ORM** (object–relational mapper) lets you work with database rows as objects instead of writing SQL by hand. Prisma has three parts:",
      "",
      "| Part | What it is |",
      "| --- | --- |",
      "| **Schema** (`prisma/schema.prisma`) | your models: the single source of truth for the database's shape |",
      "| **Migrate** (`prisma migrate`) | turns changes to the schema into SQL migration files and runs them |",
      "| **Client** (`prisma generate`) | a query library generated from your schema, with a type for every model |",
      "",
      "Because the client is generated from the schema, `prisma.tutor.findMany({ where: { rate: { gte: 100 } } })` is type-checked: a typo in a field name, or a string where a number belongs, is a compile error, not a 500 in production."
    ),
    md(
      "## A schema",
      "",
      "```prisma",
      "generator client {",
      "  provider = \"prisma-client\"",
      "  output   = \"../src/generated/prisma\"",
      "}",
      "",
      "datasource db {",
      "  provider = \"postgresql\"",
      "}",
      "",
      "model Tutor {",
      "  id        String   @id @default(cuid())",
      "  email     String   @unique",
      "  name      String",
      "  rate      Int                       // per hour, in rupiah: whole numbers, never floats for money",
      "  bio       String?                   // ? = optional (NULL allowed)",
      "  active    Boolean  @default(true)",
      "  createdAt DateTime @default(now())",
      "  updatedAt DateTime @updatedAt       // set by Prisma on every update",
      "}",
      "```",
      "",
      "- Scalar types: `String`, `Int`, `BigInt`, `Float`, `Decimal`, `Boolean`, `DateTime`, `Json`, `Bytes`; `Type[]` for lists (Postgres arrays) and `enum`s.",
      "- `@id` marks the primary key; `@default(cuid())`, `uuid()`, `autoincrement()` or `now()` fill a value when you don't give one.",
      "- `@unique` adds a unique index: a second tutor with the same email is refused.",
      "- Model names are singular and PascalCase (`Tutor`); the client calls it `prisma.tutor`."
    ),
    md(
      "## Migrations",
      "",
      "You change the schema; Prisma works out the SQL that gets the database from the old shape to the new one and saves it as a **migration**, a timestamped folder with a `migration.sql` file that you commit with your code:",
      "",
      "```text",
      "prisma/migrations/",
      "  20261219093000_init/migration.sql",
      "  20261220141500_add_tutor_bio/migration.sql",
      "```",
      "",
      "| Command | Where | Does |",
      "| --- | --- | --- |",
      "| `npx prisma migrate dev --name add_tutor_bio` | your laptop | diffs schema vs. migrations, writes a new migration, applies it, regenerates the client |",
      "| `npx prisma migrate deploy` | production / CI | applies the committed migrations that haven't run yet; never creates new ones |",
      "| `npx prisma migrate status` | anywhere | lists which migrations have run |",
      "| `npx prisma generate` | after install | regenerates the client from the schema |",
      "| `npx prisma db push` | quick prototypes | syncs the schema without a migration file: no history, don't use in production |",
      "| `npx prisma studio` | your laptop | a browser UI for looking at the data |",
      "",
      "Read every generated `migration.sql` before you commit it. Some changes lose data: renaming a field looks to Prisma like dropping one column and adding another, so edit the SQL to a `RENAME COLUMN`. Adding a required column to a table that has rows needs a default, or the migration fails.",
      "",
      "The guided exercise below builds a small version of what `migrate dev` writes for a new model, so you know what to look for in the real file."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "From a model to CREATE TABLE",
      intro: "`TUTOR` describes a model the way the schema does. You'll write `toSql(model)`, which prints the SQL Prisma's first migration would contain for it. " + GUIDED_TAIL,
      starterCode: [SQL_TOP, js(`
function toSql(model) {
  return 'CREATE TABLE "' + model.name + '" ();';
}
`), SQL_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Columns",
          instructions: "Map each field's type to Postgres (`String` → `TEXT`, `Int` → `INTEGER`, `Boolean` → `BOOLEAN`, `DateTime` → `TIMESTAMP(3)`) and write one line per column, indented 4 spaces: `\"name\" TEXT NOT NULL`, leaving out `NOT NULL` for optional fields. Join the lines with `,` and a newline inside the brackets, like Prisma does.",
          codeChecks: [{ pattern: "NOT NULL", message: "Required columns end in NOT NULL." }],
          hints: [
            "const SQL_TYPES = { String: \"TEXT\", Int: \"INTEGER\", Boolean: \"BOOLEAN\", DateTime: \"TIMESTAMP(3)\" };",
            "'    \"' + f.name + '\" ' + SQL_TYPES[f.type] + (f.optional ? \"\" : \" NOT NULL\"), then lines.join(\",\\n\").",
          ],
          solution: [SQL_TOP, js(`
const SQL_TYPES = { String: "TEXT", Int: "INTEGER", Boolean: "BOOLEAN", DateTime: "TIMESTAMP(3)" };

function toSql(model) {
  const lines = model.fields.map((f) => '    "' + f.name + '" ' + SQL_TYPES[f.type] + (f.optional ? "" : " NOT NULL"));
  return 'CREATE TABLE "' + model.name + '" (\\n' + lines.join(",\\n") + "\\n);";
}
`), SQL_MAIN].join("\n\n"),
        },
        {
          title: "The primary key",
          instructions: "After the columns, add a last line for the field marked `id`: `CONSTRAINT \"Tutor_pkey\" PRIMARY KEY (\"id\")` (the name is the model's name plus `_pkey`).",
          codeChecks: [{ pattern: "_pkey", message: "Name the constraint <Model>_pkey." }],
          hints: ["const id = model.fields.find((f) => f.id);", "lines.push('    CONSTRAINT \"' + model.name + '_pkey\" PRIMARY KEY (\"' + id.name + '\")');"],
          solution: [SQL_TOP, js(`
const SQL_TYPES = { String: "TEXT", Int: "INTEGER", Boolean: "BOOLEAN", DateTime: "TIMESTAMP(3)" };

function toSql(model) {
  const lines = model.fields.map((f) => '    "' + f.name + '" ' + SQL_TYPES[f.type] + (f.optional ? "" : " NOT NULL"));
  const id = model.fields.find((f) => f.id);
  lines.push('    CONSTRAINT "' + model.name + '_pkey" PRIMARY KEY ("' + id.name + '")');
  return 'CREATE TABLE "' + model.name + '" (\\n' + lines.join(",\\n") + "\\n);";
}
`), SQL_MAIN].join("\n\n"),
        },
        {
          title: "Unique indexes",
          instructions: "For each `unique` field, add a statement after the table, separated by a blank line: `CREATE UNIQUE INDEX \"Tutor_email_key\" ON \"Tutor\"(\"email\");`.",
          codeChecks: [{ pattern: "CREATE UNIQUE INDEX", message: "Add CREATE UNIQUE INDEX for unique fields." }],
          hints: ["model.fields.filter((f) => f.unique).map((f) => …)", "Join the table and the index statements with \"\\n\\n\"."],
          solution: [SQL_TOP, js(`
const SQL_TYPES = { String: "TEXT", Int: "INTEGER", Boolean: "BOOLEAN", DateTime: "TIMESTAMP(3)" };

function toSql(model) {
  const lines = model.fields.map((f) => '    "' + f.name + '" ' + SQL_TYPES[f.type] + (f.optional ? "" : " NOT NULL"));
  const id = model.fields.find((f) => f.id);
  lines.push('    CONSTRAINT "' + model.name + '_pkey" PRIMARY KEY ("' + id.name + '")');
  const table = 'CREATE TABLE "' + model.name + '" (\\n' + lines.join(",\\n") + "\\n);";
  const indexes = model.fields
    .filter((f) => f.unique)
    .map((f) => 'CREATE UNIQUE INDEX "' + model.name + "_" + f.name + '_key" ON "' + model.name + '"("' + f.name + '");');
  return [table, ...indexes].join("\\n\\n");
}
`), SQL_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## On your laptop: Prisma in tutorbook-api",
      "",
      "Start a local Postgres (Docker: `docker run -d --name pg -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:17`, or a free hosted one such as Neon or Supabase), then:",
      "",
      "```bash",
      "npm install prisma --save-dev",
      "npm install @prisma/client @prisma/adapter-pg",
      "npx prisma init --datasource-provider postgresql",
      "```",
      "",
      "Prisma 7 keeps connection settings in `prisma.config.ts` and connects through a **driver adapter**:",
      "",
      "```ts",
      "// prisma.config.ts",
      "import \"dotenv/config\";",
      "import { defineConfig, env } from \"prisma/config\";",
      "export default defineConfig({",
      "  schema: \"prisma/schema.prisma\",",
      "  datasource: { url: env(\"DATABASE_URL\") },",
      "  migrations: { path: \"prisma/migrations\", seed: \"tsx prisma/seed.ts\" },",
      "});",
      "",
      "// src/db.ts: one client for the whole app",
      "import { PrismaClient } from \"./generated/prisma/client\";",
      "import { PrismaPg } from \"@prisma/adapter-pg\";",
      "export const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });",
      "```",
      "",
      "Add the `Tutor` model above, run `npx prisma migrate dev --name init`, open `prisma/migrations/…_init/migration.sql` and compare it with your `toSql`. Add `src/generated` to `.gitignore`: it's rebuilt by `prisma generate`."
    ),
    md(
      "## Summary",
      "",
      "- The schema is the source of truth; Migrate turns its changes into SQL; the generated client is typed from it.",
      "- `@id`, `@default(…)`, `@unique`, `?` for optional, `@updatedAt`; whole numbers (`Int`, cents) or `Decimal` for money, never `Float`.",
      "- `migrate dev` on your laptop writes and applies migrations; `migrate deploy` in production only applies committed ones.",
      "- Read each `migration.sql`: renames and new required columns need care."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "In schema.prisma, what does the ? in `bio String?` mean?",
      options: ["The field is unique", "The field is optional: the column allows NULL", "The field is an array", "The field is private"],
      answer: 1,
      explanation: "A ? makes the field optional; without it the column is NOT NULL.",
      hints: ["Think of TypeScript's optional properties.", "NULL is allowed."],
    },
    {
      kind: "choice",
      prompt: "Which command applies migrations in production?",
      options: ["npx prisma migrate dev", "npx prisma migrate deploy", "npx prisma db push", "npx prisma studio"],
      answer: 1,
      explanation: "deploy only runs committed migrations that haven't run yet. dev creates new ones and can reset the database.",
      hints: ["Production must never invent migrations.", "Not dev."],
    },
    {
      kind: "choice",
      prompt: "You add a model to the schema. Why does `prisma.course` not exist in your code yet?",
      options: [
        "Models must be added by hand to the client",
        "The client is generated from the schema: run migrate dev (or prisma generate) to regenerate it",
        "Prisma only supports one model",
        "You must restart Postgres",
      ],
      answer: 1,
      explanation: "The client and its types are generated code. Regenerate after every schema change.",
      hints: ["Where does the client come from?", "It's generated."],
    },
    {
      kind: "output",
      code: js(`
const SQL_TYPES = { String: "TEXT", Int: "INTEGER", Boolean: "BOOLEAN" };
const field = { name: "rate", type: "Int" };
console.log('"' + field.name + '" ' + SQL_TYPES[field.type] + (field.optional ? "" : " NOT NULL"));
`),
      options: ["\"rate\" INTEGER NOT NULL", "\"rate\" INTEGER", "\"rate\" Int NOT NULL", "rate INTEGER NOT NULL"],
      explanation: "Int maps to INTEGER, and a field without optional is NOT NULL.",
      hints: ["Is the field optional?", "Look up Int in SQL_TYPES."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Why store a tutor's hourly rate as `Int` (whole rupiah, or cents) rather than `Float`?",
      options: [
        "Ints are smaller on disk",
        "Floats can't represent many decimal amounts exactly, so sums drift (0.1 + 0.2 ≠ 0.3)",
        "Prisma doesn't support Float",
        "Postgres can't sort floats",
      ],
      answer: 1,
      explanation: "Money in whole units (or Decimal) adds up exactly.",
    },
    {
      kind: "output",
      code: js(`
console.log(0.1 + 0.2 === 0.3, 10 + 20 === 30);
`),
      options: ["false true", "true true", "false false", "true false"],
      explanation: "Binary floats can't hold 0.1 or 0.2 exactly; whole numbers are exact.",
    },
    {
      kind: "multi",
      prompt: "Which schema changes need extra care in the generated migration?",
      options: [
        "Renaming a field (Prisma sees a drop and an add, which loses the data)",
        "Adding a required field to a table that already has rows",
        "Adding a new model",
        "Adding an optional field",
      ],
      answer: [0, 1],
      explanation: "A rename should be a RENAME COLUMN; a new required column needs a default for existing rows. New models and optional fields are safe.",
    },
    {
      kind: "choice",
      prompt: "What does `@default(now())` on `createdAt DateTime` do?",
      options: [
        "Updates the time on every change",
        "Fills in the current time when a row is created without a value",
        "Makes the field required",
        "Stores the time zone",
      ],
      answer: 1,
      explanation: "A default applies on create. @updatedAt is the one that changes on every update.",
    },
    {
      kind: "choice",
      prompt: "Where do migration files belong?",
      options: [
        "Nowhere: they're generated each time",
        "In git, with the code, so every environment applies the same SQL in the same order",
        "Only on the production server",
        "In .gitignore",
      ],
      answer: 1,
      explanation: "Migrations are part of the code's history. The generated client is what's ignored.",
    },
    {
      kind: "write",
      prompt: "Write `indexName(model, fields)` that builds Prisma's default unique-index name: the model's name, then each field, then `key`, joined with `_`. For example `indexName(\"Booking\", [\"tutorId\", \"startsAt\"])` is `Booking_tutorId_startsAt_key`.",
      starter: js(`
function indexName(model, fields) {
  // your code
}
`) + "\n",
      solution: js(`
function indexName(model, fields) {
  return [model, ...fields, "key"].join("_");
}
`),
      tests: [
        { call: 'console.log(indexName("Tutor", ["email"]));' },
        { call: 'console.log(indexName("Booking", ["tutorId", "startsAt"]));' },
        { call: 'console.log(indexName("Review", ["studentId", "tutorId", "lessonId"]));', hidden: true },
      ],
      explanation: "Knowing the pattern helps you read migrations and P2002 errors, which name the constraint.",
    },
    {
      kind: "choice",
      prompt: "When is `prisma db push` the right tool?",
      options: [
        "Deploying to production",
        "Trying out a schema quickly on a throwaway database, before you're ready to write a migration",
        "Running migrations in CI",
        "Seeding data",
      ],
      answer: 1,
      explanation: "It syncs without migration history, fine for prototypes, never for a database that matters.",
    },
    {
      kind: "output",
      code: js(`
const fields = [
  { name: "id", id: true },
  { name: "email", unique: true },
  { name: "name" },
  { name: "phone", unique: true },
];
console.log(fields.filter((f) => f.unique).map((f) => "Tutor_" + f.name + "_key").join(" "));
`),
      options: ["Tutor_email_key Tutor_phone_key", "Tutor_email_key", "Tutor_id_key Tutor_email_key Tutor_phone_key", "email phone"],
      explanation: "Only email and phone are unique (the id gets a primary key, not a unique index).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const CRUD_TOP = js(`
const rows = [
  { id: "rina", name: "Rina", level: 2, rate: 120 },
  { id: "budi", name: "Budi", level: 3, rate: 150 },
  { id: "sari", name: "Sari", level: 1, rate: 90 },
  { id: "dewi", name: "Dewi", level: 2, rate: 110 },
];
`);
const CRUD_MAIN = js(`
async function main() {
  console.log(await tutor.findUnique({ where: { id: "budi" } }));
  console.log(await tutor.findUnique({ where: { id: "zed" } }));
  const list = await tutor.findMany({ where: { level: 2 }, orderBy: { rate: "desc" }, take: 5 });
  console.log(list.map((t) => t.id));
  try {
    await tutor.update({ where: { id: "zed" }, data: { rate: 200 } });
  } catch (e) {
    console.log(e.code, e.message);
  }
}
main();
`);
const FIND_UNIQUE = js(`
  async findUnique({ where }) {
    return rows.find((r) => r.id === where.id) ?? null;
  },`);
const STUB_UNIQUE = js(`
  async findUnique() {
    return undefined; // step 1
  },`);
const STUB_MANY = js(`
  async findMany() {
    return []; // step 2
  },`);
const STUB_UPDATE = js(`
  async update() {
    return null; // step 3
  },`);
const FIND_MANY = js(`
  async findMany({ where = {}, orderBy, take } = {}) {
    let list = rows.filter((r) => Object.entries(where).every(([k, v]) => r[k] === v));
    if (orderBy) {
      const [field, dir] = Object.entries(orderBy)[0];
      list = [...list].sort((a, b) => (a[field] - b[field]) * (dir === "desc" ? -1 : 1));
    }
    return take === undefined ? list : list.slice(0, take);
  },`);

const L2: LessonSource = {
  title: "2. Reading and Writing Data",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Every endpoint you wrote in Chapter 3 read or changed an array. With Prisma, each of those becomes one call on a **model delegate**: `prisma.tutor.findMany(…)`, `prisma.booking.create(…)`. Learn a dozen methods and their few rules, and most of your database code writes itself.",
      "",
      "**You will learn:**",
      "- reading: `findUnique`, `findFirst`, `findMany` with `where`, `orderBy`, `take`, `skip`",
      "- writing: `create`, `update`, `upsert`, `delete` and their `…Many` versions",
      "- filter operators, and what each method returns or throws",
      "- turning Prisma errors into HTTP responses"
    ),
    md(
      "## Reading",
      "",
      "```ts",
      "// One row by a unique field (id or @unique): the row, or null.",
      "const tutor = await prisma.tutor.findUnique({ where: { id: \"rina\" } });",
      "",
      "// The first match of any filter: the row, or null.",
      "const cheap = await prisma.tutor.findFirst({ where: { rate: { lt: 100 } }, orderBy: { rate: \"asc\" } });",
      "",
      "// Many rows: always an array (maybe empty).",
      "const page = await prisma.tutor.findMany({",
      "  where: { level: 2, active: true, name: { contains: \"ri\", mode: \"insensitive\" } },",
      "  orderBy: [{ rate: \"desc\" }, { name: \"asc\" }],",
      "  skip: 20,",
      "  take: 10,",
      "});",
      "",
      "const total = await prisma.tutor.count({ where: { level: 2 } });",
      "```",
      "",
      "| Filter | Means |",
      "| --- | --- |",
      "| `{ rate: 120 }` | equals |",
      "| `{ rate: { gt, gte, lt, lte, not } }` | comparisons |",
      "| `{ id: { in: [\"rina\", \"budi\"] } }` | one of a list |",
      "| `{ name: { contains, startsWith, endsWith, mode: \"insensitive\" } }` | text search |",
      "| `{ bio: null }` | is NULL |",
      "| `{ OR: [{…}, {…}] }`, `{ NOT: {…} }` | combine (fields side by side are AND) |",
      "",
      "`findUniqueOrThrow` and `findFirstOrThrow` throw instead of returning `null`, handy when a missing row is a bug."
    ),
    md(
      "## Writing",
      "",
      "```ts",
      "const created = await prisma.tutor.create({ data: { email: \"ana@x.test\", name: \"Ana\", rate: 100 } });",
      "const updated = await prisma.tutor.update({ where: { id: created.id }, data: { rate: { increment: 10 } } });",
      "const saved   = await prisma.tutor.upsert({",
      "  where: { email: \"ana@x.test\" },",
      "  update: { rate: 120 },",
      "  create: { email: \"ana@x.test\", name: \"Ana\", rate: 120 },",
      "});",
      "await prisma.tutor.delete({ where: { id: created.id } });",
      "",
      "const { count } = await prisma.tutor.updateMany({ where: { level: 1 }, data: { active: false } });",
      "```",
      "",
      "Return values and errors you'll handle every day:",
      "",
      "| Call | No matching row | Breaks a unique rule |",
      "| --- | --- | --- |",
      "| `findUnique` / `findFirst` | returns `null` | — |",
      "| `update` / `delete` | throws, code **P2025** | `update`: throws **P2002** |",
      "| `create` | — | throws, code **P2002** |",
      "| `updateMany` / `deleteMany` | returns `{ count: 0 }` | throws P2002 |",
      "",
      "Map them once, in your error handler: `P2025` → 404, `P2002` → 409 (the error's `meta` names the fields). Everything else stays a 500."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A small tutor delegate",
      intro: "To see exactly what these calls return, you'll write a little in-memory `tutor` object with the same methods and rules as `prisma.tutor`. " + GUIDED_TAIL,
      starterCode: [CRUD_TOP, "const tutor = {" + STUB_UNIQUE + STUB_MANY + STUB_UPDATE + "\n};", CRUD_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "findUnique",
          instructions: "Add `async findUnique({ where })`, returning the row whose `id` is `where.id`, or **null** (not undefined) when there's none. The first two lines become Budi's row and `null`.",
          codeChecks: [{ pattern: "\\?\\?\\s*null", message: "Return null when nothing matches (?? null)." }],
          hints: ["rows.find((r) => r.id === where.id)", "find gives undefined when nothing matches: add ?? null."],
          solution: [CRUD_TOP, "const tutor = {" + FIND_UNIQUE + STUB_MANY + STUB_UPDATE + "\n};", CRUD_MAIN].join("\n\n"),
        },
        {
          title: "findMany",
          instructions: "Add `async findMany({ where = {}, orderBy, take } = {})`: keep rows where every field in `where` is equal, sort by the one field in `orderBy` (`\"asc\"` or `\"desc\"`, numbers only), and cut to `take` when given. The third line becomes `[ 'rina', 'dewi' ]`.",
          codeChecks: [{ pattern: "async\\s+findMany", message: "Add async findMany." }],
          hints: [
            "Object.entries(where).every(([k, v]) => r[k] === v)",
            "const [field, dir] = Object.entries(orderBy)[0]; sort by (a[field] - b[field]), flipped for desc.",
          ],
          solution: [CRUD_TOP, "const tutor = {" + FIND_UNIQUE + FIND_MANY + STUB_UPDATE + "\n};", CRUD_MAIN].join("\n\n"),
        },
        {
          title: "update, and P2025",
          instructions: "Add `async update({ where, data })`: find the row by id; if there's none, throw an `Error` with the message `Record to update not found.` and `code` `\"P2025\"`; otherwise merge `data` into it and return the updated row. The last line becomes **P2025 Record to update not found.**",
          codeChecks: [{ pattern: "P2025", message: "Give the error code P2025." }],
          hints: ["const err = new Error(\"Record to update not found.\"); err.code = \"P2025\"; throw err;", "Object.assign(row, data); return row;"],
          solution: [CRUD_TOP, "const tutor = {" + FIND_UNIQUE + FIND_MANY + js(`
  async update({ where, data }) {
    const row = rows.find((r) => r.id === where.id);
    if (!row) {
      const err = new Error("Record to update not found.");
      err.code = "P2025";
      throw err;
    }
    Object.assign(row, data);
    return row;
  },`) + "\n};", CRUD_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## In an Express route",
      "",
      "```ts",
      "tutors.get(\"/:id\", async (req, res) => {",
      "  const tutor = await prisma.tutor.findUnique({ where: { id: req.params.id } });",
      "  if (!tutor) throw new HttpError(404, \"No such tutor\");",
      "  res.json(tutor);",
      "});",
      "",
      "// in handleErrors, before the 500:",
      "if (err.code === \"P2025\") return res.status(404).json({ error: \"Not found\" });",
      "if (err.code === \"P2002\") return res.status(409).json({ error: \"Already exists\", fields: err.meta?.target });",
      "```",
      "",
      "Express 5 passes the rejected promise of an `await prisma…` straight to the error handler, so routes stay short."
    ),
    md(
      "## Summary",
      "",
      "- `findUnique`/`findFirst` → row or `null`; `findMany` → array; `count` → number.",
      "- `where` filters (`gt`, `in`, `contains`, `OR`…), `orderBy`, `skip`/`take` for pages.",
      "- `update`/`delete` on a missing row throw P2025; a unique clash throws P2002; `…Many` returns `{ count }`.",
      "- Map P2025 → 404 and P2002 → 409 in one error handler."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "What does `prisma.tutor.findUnique({ where: { id: \"zed\" } })` give when there's no tutor zed?",
      options: ["null", "undefined", "It throws P2025", "{}"],
      answer: 0,
      explanation: "find… methods return null for no match; update and delete throw.",
      hints: ["It's a read.", "Reads don't throw for a missing row."],
    },
    {
      kind: "choice",
      prompt: "What does findMany return when nothing matches?",
      options: ["null", "An empty array", "It throws", "undefined"],
      answer: 1,
      explanation: "findMany always returns an array.",
      hints: ["The name says many.", "Zero is a fine number of rows."],
    },
    {
      kind: "output",
      code: js(`
const rows = [{ id: "a", rate: 90 }, { id: "b", rate: 150 }, { id: "c", rate: 120 }];
const where = (r) => r.rate >= 100;
console.log(rows.filter(where).sort((x, y) => y.rate - x.rate).map((r) => r.id));
`),
      options: ["[ 'b', 'c' ]", "[ 'c', 'b' ]", "[ 'b', 'c', 'a' ]", "[ 'a' ]"],
      explanation: "This is { where: { rate: { gte: 100 } }, orderBy: { rate: \"desc\" } } by hand.",
      hints: ["Which rates are at least 100?", "desc: biggest first."],
    },
    {
      kind: "choice",
      prompt: "Which status should a P2002 error (a unique constraint failed) usually become?",
      options: ["400", "404", "409", "500"],
      answer: 2,
      explanation: "The request clashes with data that already exists: 409 Conflict.",
      hints: ["Something already exists.", "Conflict."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Which call gets page 3 of tutors, 10 per page, highest rate first?",
      options: [
        "findMany({ orderBy: { rate: \"desc\" }, skip: 30, take: 10 })",
        "findMany({ orderBy: { rate: \"desc\" }, skip: 20, take: 10 })",
        "findMany({ orderBy: { rate: \"asc\" }, skip: 20, take: 10 })",
        "findMany({ orderBy: { rate: \"desc\" }, skip: 3, take: 10 })",
      ],
      answer: 1,
      explanation: "Page 3 skips the first two pages: (3 - 1) × 10 = 20.",
    },
    {
      kind: "output",
      code: js(`
const rows = [{ id: 1, level: 1 }, { id: 2, level: 2 }, { id: 3, level: 1 }];
function updateMany({ where, data }) {
  const hits = rows.filter((r) => r.level === where.level);
  hits.forEach((r) => Object.assign(r, data));
  return { count: hits.length };
}
console.log(updateMany({ where: { level: 1 }, data: { level: 2 } }), updateMany({ where: { level: 9 }, data: {} }));
`),
      options: ["{ count: 2 } { count: 0 }", "2 0", "[ 1, 3 ] []", "{ count: 2 } " + ERROR],
      explanation: "updateMany returns how many rows it changed, and 0 rather than an error when none match.",
    },
    {
      kind: "multi",
      prompt: "Which of these throw when the row doesn't exist?",
      options: ["update", "delete", "findUnique", "findUniqueOrThrow"],
      answer: [0, 1, 3],
      explanation: "update, delete and the …OrThrow reads throw P2025. findUnique returns null; deleteMany returns { count: 0 }.",
    },
    {
      kind: "choice",
      prompt: "What does `where: { level: 2, active: true }` mean?",
      options: ["level is 2 OR active", "level is 2 AND active is true", "Only the first field counts", "It's an error"],
      answer: 1,
      explanation: "Fields side by side are combined with AND. Use OR: [...] for either.",
    },
    {
      kind: "choice",
      prompt: "What does `upsert` do?",
      options: [
        "Updates every row",
        "Updates the row matching where if it exists, otherwise creates it",
        "Inserts twice",
        "Deletes and recreates",
      ],
      answer: 1,
      explanation: "update or insert: great for seed scripts and \"save my settings\".",
    },
    {
      kind: "write",
      prompt: "Write `toHttp(err)` for an error handler: return `{ status: 404, body: { error: \"Not found\" } }` for code P2025, `{ status: 409, body: { error: \"Already exists\", fields: err.meta.target } }` for P2002, and `{ status: 500, body: { error: \"Something went wrong\" } }` otherwise.",
      starter: js(`
function toHttp(err) {
  // your code
}
const prismaError = (code, meta) => Object.assign(new Error("db"), { code, meta });
`) + "\n",
      solution: js(`
function toHttp(err) {
  if (err.code === "P2025") return { status: 404, body: { error: "Not found" } };
  if (err.code === "P2002") return { status: 409, body: { error: "Already exists", fields: err.meta.target } };
  return { status: 500, body: { error: "Something went wrong" } };
}
const prismaError = (code, meta) => Object.assign(new Error("db"), { code, meta });
`),
      tests: [
        { call: 'console.log(JSON.stringify(toHttp(prismaError("P2025"))));' },
        { call: 'console.log(JSON.stringify(toHttp(prismaError("P2002", { target: ["email"] }))));' },
        { call: 'console.log(JSON.stringify(toHttp(new TypeError("x"))));', hidden: true },
      ],
      explanation: "One place turns database errors into HTTP answers.",
    },
    {
      kind: "output",
      code: js(`
const rows = [{ id: "ana", name: "Ana" }, { id: "rina", name: "Rina" }, { id: "arif", name: "Arif" }];
const contains = (text, part) => text.toLowerCase().includes(part.toLowerCase());
console.log(rows.filter((r) => contains(r.name, "AR") || r.id === "ana").map((r) => r.id));
`),
      options: ["[ 'ana', 'arif' ]", "[ 'arif' ]", "[ 'ana', 'rina', 'arif' ]", "[ 'ana' ]"],
      explanation: "Like { OR: [{ name: { contains: \"AR\", mode: \"insensitive\" } }, { id: \"ana\" }] }: Arif matches the text, Ana the id.",
    },
    {
      kind: "choice",
      prompt: "`data: { rate: { increment: 10 } }` instead of reading the rate and writing rate + 10: why?",
      options: [
        "It's shorter only",
        "It's done in one statement in the database, so two requests at once can't overwrite each other's change",
        "increment is required for numbers",
        "It skips validation",
      ],
      answer: 1,
      explanation: "Read-then-write can lose an update when two requests interleave; an atomic increment can't.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const REL_TOP = js(`
const tutors = [
  { id: "rina", name: "Rina", rate: 120 },
  { id: "budi", name: "Budi", rate: 150 },
];
const bookings = [
  { id: "b1", tutorId: "rina", day: "Mon" },
  { id: "b2", tutorId: "rina", day: "Wed" },
  { id: "b3", tutorId: "budi", day: "Tue" },
];
`);
const REL_MAIN = js(`
async function main() {
  console.log(JSON.stringify(await findTutors({})));
  console.log(JSON.stringify(await findTutors({ include: { bookings: true } })));
  console.log(JSON.stringify(await findTutors({ select: { name: true, _count: { bookings: true } } })));
}
main();
`);

const L3: LessonSource = {
  title: "3. Relations, select and include",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Data is connected: a tutor has many bookings, a booking belongs to one student and one tutor, a course has many lessons. Relational databases store those links as **foreign keys**; Prisma lets you declare them in the schema and follow them in queries, and lets you choose exactly which fields come back.",
      "",
      "**You will learn:**",
      "- one-to-many, one-to-one and many-to-many relations in the schema",
      "- `include` to bring related rows, `select` to choose fields, `_count`",
      "- creating related rows with nested writes and `connect`",
      "- what happens to bookings when a tutor is deleted (`onDelete`)"
    ),
    md(
      "## Declaring relations",
      "",
      "```prisma",
      "model Tutor {",
      "  id       String    @id @default(cuid())",
      "  name     String",
      "  bookings Booking[]                       // one tutor → many bookings",
      "  profile  Profile?                        // one tutor → zero or one profile",
      "  subjects Subject[]                       // many ↔ many",
      "}",
      "",
      "model Booking {",
      "  id       String   @id @default(cuid())",
      "  startsAt DateTime",
      "  tutorId  String                                    // the foreign key column",
      "  tutor    Tutor    @relation(fields: [tutorId], references: [id], onDelete: Cascade)",
      "  @@unique([tutorId, startsAt])                       // one booking per tutor per time",
      "  @@index([tutorId])",
      "}",
      "",
      "model Profile {",
      "  id      String @id @default(cuid())",
      "  bio     String",
      "  tutorId String @unique                            // @unique makes it one-to-one",
      "  tutor   Tutor  @relation(fields: [tutorId], references: [id])",
      "}",
      "",
      "model Subject {",
      "  id     String  @id",
      "  tutors Tutor[]                                    // Prisma makes the join table for you",
      "}",
      "```",
      "",
      "The side with `fields:` holds the foreign key column; the other side (`bookings Booking[]`) is virtual: it's not a column, it's how you navigate. `onDelete` says what happens to bookings when their tutor is deleted: `Cascade` (delete them too), `Restrict` (refuse to delete the tutor while bookings exist, the default for required relations) or `SetNull` (for optional ones). Index your foreign keys (`@@index([tutorId])`): Postgres doesn't do it for you, and every \"bookings of this tutor\" query needs it."
    ),
    md(
      "## include and select",
      "",
      "By default a query returns the model's own scalar fields and **no** relations.",
      "",
      "```ts",
      "// Every Tutor field, plus their bookings:",
      "await prisma.tutor.findUnique({ where: { id }, include: { bookings: true } });",
      "",
      "// Only these fields (and only these come back; the type says so):",
      "await prisma.tutor.findMany({ select: { id: true, name: true } });",
      "",
      "// Nest them, filter and sort the related rows, count:",
      "await prisma.tutor.findMany({",
      "  select: {",
      "    name: true,",
      "    bookings: { where: { startsAt: { gte: new Date() } }, orderBy: { startsAt: \"asc\" }, take: 3, select: { startsAt: true } },",
      "    _count: { select: { bookings: true } },",
      "  },",
      "});",
      "",
      "// Filter by a relation: tutors with at least one Monday booking, or none at all",
      "await prisma.tutor.findMany({ where: { bookings: { some: { day: \"Mon\" } } } });",
      "await prisma.tutor.findMany({ where: { bookings: { none: {} } } });",
      "```",
      "",
      "Use `select` in APIs: send only what the client needs, and never a password hash by accident. You can't use `select` and `include` at the same level."
    ),
    md(
      "## Nested writes",
      "",
      "```ts",
      "// Create a tutor with two subjects linked, and a profile, in one call (one transaction):",
      "await prisma.tutor.create({",
      "  data: {",
      "    name: \"Ana\",",
      "    profile: { create: { bio: \"Maths for olympiads\" } },",
      "    subjects: { connect: [{ id: \"maths\" }, { id: \"physics\" }] },",
      "  },",
      "});",
      "",
      "// Book with an existing tutor:",
      "await prisma.booking.create({ data: { startsAt, tutor: { connect: { id: \"rina\" } } } });",
      "// …which is the same as setting the foreign key: data: { startsAt, tutorId: \"rina\" }",
      "```"
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "include, select and _count by hand",
      intro: "`findTutors(args)` should answer like `prisma.tutor.findMany(args)` for the two tables above. " + GUIDED_TAIL,
      starterCode: [REL_TOP, js(`
async function findTutors(args) {
  return [];
}
`), REL_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "No relations by default",
          instructions: "Return a copy of each tutor (`{ ...t }`): a real query gives you new objects, so changing them can't change the table. All three lines become the two tutors with their scalar fields, because nothing handles include or select yet.",
          codeChecks: [{ pattern: "\\.\\.\\.t", message: "Return copies: tutors.map((t) => ({ ...t }))." }],
          hints: ["tutors.map((t) => ({ ...t }))", "A database query always gives you new objects."],
          solution: [REL_TOP, js(`
async function findTutors(args) {
  return tutors.map((t) => ({ ...t }));
}
`), REL_MAIN].join("\n\n"),
        },
        {
          title: "include",
          instructions: "When `args.include?.bookings` is true, add `bookings`: the tutor's bookings as `{ id, tutorId, day }` copies. The second line now has each tutor's bookings.",
          codeChecks: [{ pattern: "include", message: "Check args.include." }],
          hints: ["const own = (t) => bookings.filter((b) => b.tutorId === t.id).map((b) => ({ ...b }));", "if (args.include?.bookings) row.bookings = own(t);"],
          solution: [REL_TOP, js(`
const own = (t) => bookings.filter((b) => b.tutorId === t.id).map((b) => ({ ...b }));

async function findTutors(args) {
  return tutors.map((t) => {
    const row = { ...t };
    if (args.include?.bookings) row.bookings = own(t);
    return row;
  });
}
`), REL_MAIN].join("\n\n"),
        },
        {
          title: "select and _count",
          instructions: "When `args.select` is given, return **only** the selected scalar fields, plus `_count: { bookings: n }` when `select._count.bookings` is true. The third line becomes `[{\"name\":\"Rina\",\"_count\":{\"bookings\":2}},{\"name\":\"Budi\",\"_count\":{\"bookings\":1}}]`.",
          codeChecks: [{ pattern: "_count", message: "Handle select._count." }],
          hints: [
            "for (const [k, on] of Object.entries(args.select)) if (on && k !== \"_count\") row[k] = t[k];",
            "if (args.select._count?.bookings) row._count = { bookings: own(t).length };",
          ],
          solution: [REL_TOP, js(`
const own = (t) => bookings.filter((b) => b.tutorId === t.id).map((b) => ({ ...b }));

async function findTutors(args) {
  return tutors.map((t) => {
    if (args.select) {
      const row = {};
      for (const [k, on] of Object.entries(args.select)) if (on && k !== "_count") row[k] = t[k];
      if (args.select._count?.bookings) row._count = { bookings: own(t).length };
      return row;
    }
    const row = { ...t };
    if (args.include?.bookings) row.bookings = own(t);
    return row;
  });
}
`), REL_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- The side with `@relation(fields: …)` holds the foreign key; list fields (`Booking[]`) are for navigating.",
      "- `@unique` on the foreign key makes one-to-one; two list fields make many-to-many with a hidden join table.",
      "- No relations come back unless you `include` them; `select` returns only what you ask for; `_count` counts.",
      "- `some`/`none`/`every` filter by related rows; nested `create`/`connect` write related rows in one call.",
      "- Choose `onDelete` on purpose, and index foreign keys."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "In `tutor Tutor @relation(fields: [tutorId], references: [id])`, which column is stored in the Booking table?",
      options: ["tutor", "tutorId", "id", "Both tutor and tutorId"],
      answer: 1,
      explanation: "tutorId is the foreign key column; tutor is the relation you navigate in queries.",
      hints: ["Which one is listed in fields?", "Relation fields aren't columns."],
    },
    {
      kind: "choice",
      prompt: "`prisma.tutor.findUnique({ where: { id: \"rina\" } })`: are Rina's bookings in the result?",
      options: ["Yes, always", "No: relations only come back with include or select", "Only the first one", "Only their ids"],
      answer: 1,
      explanation: "By default you get the model's scalar fields only.",
      hints: ["Prisma doesn't load relations unless asked.", "include."],
    },
    {
      kind: "output",
      code: js(`
const tutor = { id: "rina", name: "Rina", passwordHash: "x91k", rate: 120 };
const select = { id: true, name: true };
const row = Object.fromEntries(Object.keys(select).filter((k) => select[k]).map((k) => [k, tutor[k]]));
console.log(row);
`),
      options: ["{ id: 'rina', name: 'Rina' }", "{ id: 'rina', name: 'Rina', passwordHash: 'x91k', rate: 120 }", "{ id: true, name: true }", "[ 'id', 'name' ]"],
      explanation: "select keeps only the chosen fields: the hash never leaves the database.",
      hints: ["Which keys are in select?", "Only those come back."],
    },
    {
      kind: "choice",
      prompt: "What makes a Profile ↔ Tutor relation one-to-one rather than one-to-many?",
      options: ["@unique on Profile.tutorId", "A ? on the field", "@@index", "onDelete: Cascade"],
      answer: 0,
      explanation: "With a unique foreign key, each tutor can have at most one profile.",
      hints: ["How do you stop two profiles pointing at one tutor?", "Unique."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "A tutor with bookings is deleted. The relation has `onDelete: Restrict`. What happens?",
      options: ["The bookings are deleted too", "The delete fails while bookings exist", "The bookings' tutorId becomes NULL", "Nothing: the tutor is deleted and the bookings stay"],
      answer: 1,
      explanation: "Restrict refuses; Cascade deletes the children; SetNull clears the key.",
    },
    {
      kind: "output",
      code: js(`
const tutors = [{ id: "rina" }, { id: "budi" }, { id: "sari" }];
const bookings = [{ tutorId: "rina", day: "Mon" }, { tutorId: "budi", day: "Tue" }, { tutorId: "rina", day: "Tue" }];
const of = (t) => bookings.filter((b) => b.tutorId === t.id);
const some = tutors.filter((t) => of(t).some((b) => b.day === "Tue")).map((t) => t.id);
const none = tutors.filter((t) => of(t).length === 0).map((t) => t.id);
console.log(some, none);
`),
      options: ["[ 'rina', 'budi' ] [ 'sari' ]", "[ 'budi' ] [ 'sari' ]", "[ 'rina', 'budi' ] []", "[ 'rina' ] [ 'sari' ]"],
      explanation: "Like where: { bookings: { some: { day: \"Tue\" } } } and { bookings: { none: {} } }.",
    },
    {
      kind: "choice",
      prompt: "Why use select in an API endpoint instead of returning whole rows?",
      options: [
        "It's required by Prisma",
        "Smaller responses, and fields like password hashes or internal notes can't leak by accident",
        "select is faster to type",
        "Whole rows can't be turned into JSON",
      ],
      answer: 1,
      explanation: "Return exactly what the client needs.",
    },
    {
      kind: "multi",
      prompt: "Which create a booking linked to the existing tutor rina?",
      options: [
        "prisma.booking.create({ data: { startsAt, tutorId: \"rina\" } })",
        "prisma.booking.create({ data: { startsAt, tutor: { connect: { id: \"rina\" } } } })",
        "prisma.booking.create({ data: { startsAt, tutor: { create: { id: \"rina\" } } } })",
        "prisma.booking.create({ data: { startsAt, tutor: \"rina\" } })",
      ],
      answer: [0, 1],
      explanation: "Setting the foreign key and connect do the same. create would try to make a new tutor; a bare string isn't valid for a relation.",
    },
    {
      kind: "choice",
      prompt: "Why add @@index([tutorId]) to Booking?",
      options: [
        "Prisma requires an index on every field",
        "Postgres doesn't index foreign keys automatically, and \"this tutor's bookings\" would scan the whole table",
        "To make tutorId unique",
        "To allow NULL",
      ],
      answer: 1,
      explanation: "Index the columns you filter and join on.",
    },
    {
      kind: "write",
      prompt: "Write `withCounts(tutors, bookings)` returning each tutor as `{ name, _count: { bookings: n } }`, the shape `select: { name: true, _count: { select: { bookings: true } } }` gives.",
      starter: js(`
function withCounts(tutors, bookings) {
  // your code
}
const T = [{ id: "rina", name: "Rina" }, { id: "budi", name: "Budi" }];
const B = [{ tutorId: "rina" }, { tutorId: "rina" }, { tutorId: "budi" }];
`) + "\n",
      solution: js(`
function withCounts(tutors, bookings) {
  return tutors.map((t) => ({ name: t.name, _count: { bookings: bookings.filter((b) => b.tutorId === t.id).length } }));
}
const T = [{ id: "rina", name: "Rina" }, { id: "budi", name: "Budi" }];
const B = [{ tutorId: "rina" }, { tutorId: "rina" }, { tutorId: "budi" }];
`),
      tests: [
        { call: "console.log(JSON.stringify(withCounts(T, B)));" },
        { call: "console.log(JSON.stringify(withCounts(T, [])));" },
        { call: 'console.log(JSON.stringify(withCounts([{ id: "x", name: "X" }], B)));', hidden: true },
      ],
      explanation: "_count gives the number of related rows without loading them.",
    },
    {
      kind: "choice",
      prompt: "What does `@@unique([tutorId, startsAt])` on Booking guarantee?",
      options: [
        "Each tutor has one booking ever",
        "No two bookings have the same tutor and the same start time",
        "startsAt is unique across all tutors",
        "tutorId can't be NULL",
      ],
      answer: 1,
      explanation: "A compound unique rule: a second booking for the same tutor and time throws P2002.",
    },
    {
      kind: "choice",
      prompt: "Students and courses are many-to-many, and you need to store the enrolment date. How do you model it?",
      options: [
        "Two list fields (Prisma's hidden join table)",
        "An explicit Enrollment model with studentId, courseId and enrolledAt, related to both",
        "A String[] of course ids on Student",
        "A Json field",
      ],
      answer: 1,
      explanation: "The hidden join table can't hold extra columns: make the join a model of its own.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const TX_TOP = js(`
const state = {
  tutors: [{ id: "rina" }, { id: "budi" }, { id: "sari" }, { id: "dewi" }],
  bookings: [
    { tutorId: "rina", slot: "Mon 10" },
    { tutorId: "budi", slot: "Mon 10" },
    { tutorId: "rina", slot: "Tue 14" },
  ],
  credits: { ana: 1 },
};

// A pretend database: every call is one query.
let queries = 0;
const db = {
  async tutors() {
    queries++;
    return state.tutors.map((t) => ({ ...t }));
  },
  async bookingsOf(tutorId) {
    queries++;
    return state.bookings.filter((b) => b.tutorId === tutorId);
  },
  async bookingsOfMany(tutorIds) {
    queries++;
    return state.bookings.filter((b) => tutorIds.includes(b.tutorId));
  },
};
`);
const TX_MAIN = js(`
async function main() {
  const list = await listWithBookings();
  console.log(list.map((t) => t.id + ":" + t.bookings.length).join(" "), "| queries:", queries);
  for (const slot of ["Tue 09", "Mon 10", "Wed 11"]) {
    try {
      await book("ana", "rina", slot);
      console.log("booked", slot);
    } catch (e) {
      console.log("failed", slot, "-", e.message);
    }
  }
  console.log("credits:", state.credits.ana, "| bookings:", state.bookings.length);
}
main();
`);
const N1_SLOW = js(`
async function listWithBookings() {
  const tutors = await db.tutors();
  for (const t of tutors) t.bookings = await db.bookingsOf(t.id);
  return tutors;
}
`);
const N1_FAST = js(`
async function listWithBookings() {
  const tutors = await db.tutors();
  const all = await db.bookingsOfMany(tutors.map((t) => t.id));
  for (const t of tutors) t.bookings = all.filter((b) => b.tutorId === t.id);
  return tutors;
}
`);
const BOOK_PLAIN = js(`
async function book(student, tutorId, slot) {
  state.credits[student] -= 1;
  if (state.bookings.some((b) => b.tutorId === tutorId && b.slot === slot)) throw new Error("Slot taken");
  state.bookings.push({ tutorId, slot });
}
`);
const TX_FN = js(`
async function transaction(fn) {
  const saved = structuredClone(state);
  try {
    return await fn();
  } catch (e) {
    Object.assign(state, saved);
    throw e;
  }
}
`);

const L4: LessonSource = {
  title: "4. Transactions and the N+1 Problem",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Two things separate database code that works on your laptop from code that survives real traffic. **Correctness**: when a request changes several rows, either all the changes happen or none do. **Speed**: the number of queries a request makes, which grows quietly as you add features. This lesson covers both.",
      "",
      "**You will learn:**",
      "- transactions: what they guarantee, and Prisma's two forms",
      "- the N+1 problem: spotting it and fixing it",
      "- when to let the database enforce a rule (unique constraints) instead of checking first"
    ),
    md(
      "## Transactions",
      "",
      "Booking a lesson takes a credit from the student **and** creates the booking. If the server crashes, or the slot turns out to be taken, between the two, the student has lost a credit for nothing. A **transaction** groups statements so they commit together or roll back together (the A, for *atomic*, in ACID).",
      "",
      "```ts",
      "// 1. A list of independent writes, run in one transaction:",
      "await prisma.$transaction([",
      "  prisma.student.update({ where: { id }, data: { credits: { decrement: 1 } } }),",
      "  prisma.booking.create({ data: { studentId: id, tutorId, startsAt } }),",
      "]);",
      "",
      "// 2. Interactive: your own logic in between; throw to roll everything back.",
      "await prisma.$transaction(async (tx) => {",
      "  const student = await tx.student.update({ where: { id }, data: { credits: { decrement: 1 } } });",
      "  if (student.credits < 0) throw new HttpError(402, \"No credits left\");",
      "  return tx.booking.create({ data: { studentId: id, tutorId, startsAt } });",
      "});",
      "```",
      "",
      "Inside an interactive transaction use `tx`, not `prisma` (a query on `prisma` runs outside it). Keep them short: no HTTP calls or emails inside, because the rows stay locked until the transaction ends. Nested writes (`create` with `connect`, last lesson) are already one transaction."
    ),
    md(
      "## Let the database say no",
      "",
      "\"Check the slot is free, then insert\" has a race: two requests both check, both see it free, both insert. A unique rule (`@@unique([tutorId, startsAt])`) can't be raced: the second insert fails with **P2002**, which your error handler turns into 409. Check first for a friendly message if you like, but let the constraint be the real guard."
    ),
    md(
      "## The N+1 problem",
      "",
      "```ts",
      "const tutors = await prisma.tutor.findMany();                   // 1 query",
      "for (const t of tutors) {",
      "  t.bookings = await prisma.booking.findMany({ where: { tutorId: t.id } }); // + 1 per tutor",
      "}",
      "```",
      "",
      "With 50 tutors that's 51 round trips to the database; each takes about a millisecond on a laptop, but several on a hosted database, so the page gets slower as the data grows. The fix is to fetch the related rows in **one** query and match them up in memory, which is what `include` does for you:",
      "",
      "```ts",
      "const tutors = await prisma.tutor.findMany({ include: { bookings: true } }); // 2 queries, however many tutors",
      "```",
      "",
      "Watch for N+1 wherever a loop contains an `await` on the database. To see the queries Prisma sends, create the client with `log: [\"query\"]`."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Fewer queries, and a booking that can't half-happen",
      intro: "`db` counts queries. `listWithBookings` makes one query per tutor, and `book` takes a credit even when the slot is taken. " + GUIDED_TAIL,
      starterCode: [TX_TOP, N1_SLOW, BOOK_PLAIN, TX_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Fix the N+1",
          instructions: "Rewrite `listWithBookings` to make **2** queries whatever the number of tutors: the tutors, then all their bookings with `db.bookingsOfMany(ids)`, matched up in memory. The first line ends in **queries: 2** instead of 5.",
          codeChecks: [{ pattern: "bookingsOfMany\\(", message: "Use db.bookingsOfMany(ids)." }],
          hints: ["const all = await db.bookingsOfMany(tutors.map((t) => t.id));", "t.bookings = all.filter((b) => b.tutorId === t.id);"],
          solution: [TX_TOP, N1_FAST, BOOK_PLAIN, TX_MAIN].join("\n\n"),
        },
        {
          title: "A transaction",
          instructions: "Write `transaction(fn)`: save a copy of `state` with `structuredClone`, run `await fn()`, and if it throws, put the saved values back (`Object.assign(state, saved)`) and throw again. Wrap the body of `book` in it. Now the failed Monday booking keeps its credit: the last line becomes **credits: -1**, not -2, and Wednesday still goes through.",
          codeChecks: [{ pattern: "structuredClone\\(", message: "Save the state with structuredClone." }],
          hints: ["try { return await fn(); } catch (e) { Object.assign(state, saved); throw e; }", "return transaction(async () => { …the old body… });"],
          solution: [TX_TOP, N1_FAST, TX_FN, js(`
async function book(student, tutorId, slot) {
  return transaction(async () => {
    state.credits[student] -= 1;
    if (state.bookings.some((b) => b.tutorId === tutorId && b.slot === slot)) throw new Error("Slot taken");
    state.bookings.push({ tutorId, slot });
  });
}
`), TX_MAIN].join("\n\n"),
        },
        {
          title: "No credit, no booking",
          instructions: "Ana has one credit. Inside the transaction, after taking the credit, throw `new Error(\"No credits left\")` when the balance is below 0. Wednesday now fails, and the last line becomes **credits: 0 | bookings: 4**.",
          codeChecks: [{ pattern: "No credits left", message: "Throw \"No credits left\"." }],
          hints: ["if (state.credits[student] < 0) throw new Error(\"No credits left\");", "The transaction puts the credit back when you throw."],
          solution: [TX_TOP, N1_FAST, TX_FN, js(`
async function book(student, tutorId, slot) {
  return transaction(async () => {
    state.credits[student] -= 1;
    if (state.credits[student] < 0) throw new Error("No credits left");
    if (state.bookings.some((b) => b.tutorId === tutorId && b.slot === slot)) throw new Error("Slot taken");
    state.bookings.push({ tutorId, slot });
  });
}
`), TX_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "A real database does what `transaction` does far better: other requests don't see the half-finished changes, and a crash rolls back too. The shape of your code is the same as with `prisma.$transaction(async (tx) => …)`."
    ),
    md(
      "## Summary",
      "",
      "- Several writes that belong together go in a transaction: `$transaction([…])` or `$transaction(async (tx) => …)`; throw to roll back.",
      "- Use `tx` inside, keep it short, nothing slow or external in it.",
      "- Let unique constraints guard against races; map P2002 to 409.",
      "- An `await` on the database inside a loop is usually N+1: fetch related rows in one query (`include`, `in`)."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "What does a transaction guarantee?",
      options: [
        "The queries run faster",
        "Its changes all happen, or none of them do",
        "The data is encrypted",
        "Other users are logged out",
      ],
      answer: 1,
      explanation: "Atomicity: all or nothing.",
      hints: ["Think about a half-finished booking.", "All or nothing."],
    },
    {
      kind: "output",
      code: js(`
let queries = 0;
const q = async () => { queries++; return []; };
async function main() {
  const tutors = [1, 2, 3, 4, 5, 6];
  await q();
  for (const t of tutors) await q();
  console.log(queries);
}
main();
`),
      options: ["7", "6", "2", "1"],
      explanation: "One query for the list plus one per tutor: N + 1.",
      hints: ["One before the loop.", "One per tutor."],
    },
    {
      kind: "choice",
      prompt: "Inside `prisma.$transaction(async (tx) => …)`, which client should you use?",
      options: ["prisma", "tx", "Either", "A new PrismaClient"],
      answer: 1,
      explanation: "Queries on tx are part of the transaction; on prisma they aren't.",
      hints: ["The callback gives you one.", "tx."],
    },
    {
      kind: "choice",
      prompt: "How do you cancel an interactive transaction?",
      options: ["Call tx.cancel()", "Throw an error inside the callback", "Return false", "Call prisma.$disconnect()"],
      answer: 1,
      explanation: "A thrown error rolls everything back and rejects the $transaction call.",
      hints: ["What makes a promise reject?", "Throw."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Two requests check that Monday 10:00 is free at the same moment, then both insert a booking. What stops a double booking?",
      options: [
        "Checking twice",
        "A unique constraint on (tutorId, startsAt): the second insert fails with P2002",
        "A longer timeout",
        "Using findFirst",
      ],
      answer: 1,
      explanation: "Only the database can see both inserts; the constraint makes it refuse the second.",
    },
    {
      kind: "output",
      code: js(`
const state = { credits: 3, log: [] };
async function transaction(fn) {
  const saved = structuredClone(state);
  try { return await fn(); } catch (e) { Object.assign(state, saved); throw e; }
}
async function main() {
  await transaction(async () => { state.credits -= 1; state.log.push("a"); });
  await transaction(async () => { state.credits -= 1; state.log.push("b"); throw new Error("x"); }).catch(() => {});
  console.log(state.credits, state.log);
}
main();
`),
      options: ["2 [ 'a' ]", "1 [ 'a', 'b' ]", "2 [ 'a', 'b' ]", "1 [ 'a' ]"],
      explanation: "The second transaction throws, so its changes are rolled back.",
    },
    {
      kind: "choice",
      prompt: "Why shouldn't a transaction call an email API before it commits?",
      options: [
        "Emails can't be sent from Node",
        "It holds locks while waiting on the network, and if the transaction then rolls back the email has still gone out",
        "Prisma forbids fetch inside transactions",
        "Emails are too slow to send at all",
      ],
      answer: 1,
      explanation: "Do the database work, commit, then send the email (or queue it: Chapter 7).",
    },
    {
      kind: "mistake",
      code: js(`
let queries = 0;
const db = {
  tutors: async () => (queries++, [{ id: "a" }, { id: "b" }, { id: "c" }]),
  reviewsOf: async (id) => (queries++, []),
  reviewsOfMany: async (ids) => (queries++, []),
};
async function main() {
  const tutors = await db.tutors();
  for (const t of tutors) t.reviews = await db.reviewsOf(t.id);
  console.log("queries:", queries);
}
main();
`),
      wrongLine: 9,
      fixed: "  const all = await db.reviewsOfMany(tutors.map((t) => t.id)); for (const t of tutors) t.reviews = all.filter((r) => r.tutorId === t.id);",
      explanation: "One query per tutor is the N+1 problem. Fetch every tutor's reviews in one query and match them in memory.",
    },
    {
      kind: "multi",
      prompt: "Which are good uses of a transaction?",
      options: [
        "Take a credit and create the booking",
        "Move a lesson to another chapter and renumber both chapters' lessons",
        "Read one tutor by id",
        "Wait for a payment provider's webhook",
      ],
      answer: [0, 1],
      explanation: "Several writes that must agree belong in one. A single read needs none, and waiting on the outside world must not happen inside one.",
    },
    {
      kind: "write",
      prompt: "Write `attach(parents, children, key, as)`: for each parent, set `parent[as]` to the children whose `child[key]` equals `parent.id`. It's what Prisma does after the second query of an `include`.",
      starter: js(`
function attach(parents, children, key, as) {
  // your code
}
const tutors = [{ id: "rina" }, { id: "budi" }];
const bookings = [{ id: "b1", tutorId: "rina" }, { id: "b2", tutorId: "rina" }, { id: "b3", tutorId: "budi" }];
`) + "\n",
      solution: js(`
function attach(parents, children, key, as) {
  for (const p of parents) p[as] = children.filter((c) => c[key] === p.id);
  return parents;
}
const tutors = [{ id: "rina" }, { id: "budi" }];
const bookings = [{ id: "b1", tutorId: "rina" }, { id: "b2", tutorId: "rina" }, { id: "b3", tutorId: "budi" }];
`),
      tests: [
        { call: 'attach(tutors, bookings, "tutorId", "bookings"); console.log(JSON.stringify(tutors));' },
        { call: 'const t = [{ id: "x" }]; attach(t, bookings, "tutorId", "bookings"); console.log(JSON.stringify(t));' },
        { call: 'const s = [{ id: "b1" }]; attach(s, [{ bookingId: "b1", n: 1 }], "bookingId", "notes"); console.log(JSON.stringify(s));', hidden: true },
      ],
      explanation: "Two queries plus matching in memory, instead of one query per parent.",
    },
    {
      kind: "choice",
      prompt: "How can you see the SQL queries Prisma runs while developing?",
      options: ["You can't", "new PrismaClient({ log: [\"query\"], … })", "prisma studio", "console.log(prisma)"],
      answer: 1,
      explanation: "Query logging shows each statement: a quick way to spot N+1.",
    },
    {
      kind: "output",
      code: js(`
const taken = new Set(["rina|Mon 10"]);
function insert(tutorId, slot) {
  const key = tutorId + "|" + slot;
  if (taken.has(key)) throw Object.assign(new Error("Unique constraint failed"), { code: "P2002" });
  taken.add(key);
  return "ok";
}
const tryInsert = (t, s) => { try { return insert(t, s); } catch (e) { return e.code; } };
console.log(tryInsert("rina", "Mon 11"), tryInsert("budi", "Mon 10"), tryInsert("rina", "Mon 10"));
`),
      options: ["ok ok P2002", "ok P2002 P2002", "P2002 ok ok", "ok ok ok"],
      explanation: "Only the same tutor at the same time clashes.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const SEED_TOP = js(`
// A pretend Prisma model: just enough to write a seed script.
const db = { tutors: [], nextId: 1 };
const tutor = {
  async create({ data }) {
    const row = { id: db.nextId++, ...data };
    db.tutors.push(row);
    return row;
  },
  async findUnique({ where }) {
    return db.tutors.find((t) => t.email === where.email) ?? null;
  },
  async update({ where, data }) {
    const row = db.tutors.find((t) => t.email === where.email);
    return Object.assign(row, data);
  },
};

const SEED = [
  { email: "rina@tutorbook.test", name: "Rina", rate: 120 },
  { email: "budi@tutorbook.test", name: "Budi", rate: 150 },
  { email: "sari@tutorbook.test", name: "Sari", rate: 90 },
];
`);
const SEED_MAIN = js(`
async function main() {
  console.log("first:", await seed());
  SEED[0].rate = 130;
  console.log("second:", await seed());
  console.log(db.tutors.length, "tutors; Rina's rate:", db.tutors.find((t) => t.name === "Rina").rate);
}
main();
`);
const UPSERT = js(`
tutor.upsert = async function ({ where, update, create }) {
  const found = await tutor.findUnique({ where });
  return found ? tutor.update({ where, data: update }) : tutor.create({ data: create });
};
`);

const L5: LessonSource = {
  title: "5. Seeding, and Prisma in an Express App",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "You now know the queries. This lesson is about putting them in an app properly: test data that anyone on the team can load with one command, one client shared by the whole app, database code kept in one layer, and the TutorBook API moved from arrays to Postgres.",
      "",
      "**You will learn:**",
      "- seed scripts that can run again safely",
      "- one `PrismaClient` per app, and connection pooling",
      "- repositories: where Prisma calls live",
      "- the laptop milestone: TutorBook API v1 on Postgres"
    ),
    md(
      "## Seeding",
      "",
      "A **seed** script fills a fresh database with the data you need to work: a few tutors, a student, some slots. Prisma runs the command in `migrations.seed` (`prisma.config.ts`) after `migrate reset`, or when you call `npx prisma db seed`.",
      "",
      "A good seed is **idempotent**: running it twice gives the same database as running it once. `upsert` on a unique field makes that easy, where `create` would make duplicates or fail with P2002:",
      "",
      "```ts",
      "// prisma/seed.ts",
      "import { prisma } from \"../src/db\";",
      "",
      "const tutors = [{ email: \"rina@tutorbook.test\", name: \"Rina\", rate: 120 }, /* … */];",
      "",
      "for (const t of tutors) {",
      "  await prisma.tutor.upsert({ where: { email: t.email }, update: t, create: t });",
      "}",
      "await prisma.$disconnect();",
      "```",
      "",
      "Use obviously fake data (`.test` email addresses, made-up names), never a copy of production."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A seed script you can run twice",
      intro: "`main` runs the seed, changes Rina's rate in `SEED`, and runs it again. With `create`, the second run doubles every tutor. " + GUIDED_TAIL,
      starterCode: [SEED_TOP, js(`
async function seed() {
  for (const t of SEED) await tutor.create({ data: t });
}
`), SEED_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "upsert",
          instructions: "Add `tutor.upsert({ where, update, create })`: update the row if `findUnique({ where })` finds one, otherwise create it. Use it in `seed` with `where: { email }`, `update: {}` (leave existing rows alone) and `create: t`. The last line becomes **3 tutors; Rina's rate: 120**.",
          codeChecks: [{ pattern: "upsert\\(", message: "Call tutor.upsert in seed." }],
          hints: ["const found = await tutor.findUnique({ where });", "return found ? tutor.update({ where, data: update }) : tutor.create({ data: create });"],
          solution: [SEED_TOP, UPSERT, js(`
async function seed() {
  for (const t of SEED) await tutor.upsert({ where: { email: t.email }, update: {}, create: t });
}
`), SEED_MAIN].join("\n\n"),
        },
        {
          title: "The seed's values win",
          instructions: "Change `update: {}` to `update: t`, so re-running the seed brings existing rows back to the seed's values. Rina's rate becomes **130**.",
          codeChecks: [{ pattern: "update:\\s*t\\b", message: "Pass update: t." }],
          hints: ["One word changes.", "update: t"],
          solution: [SEED_TOP, UPSERT, js(`
async function seed() {
  for (const t of SEED) await tutor.upsert({ where: { email: t.email }, update: t, create: t });
}
`), SEED_MAIN].join("\n\n"),
        },
        {
          title: "Report what it did",
          instructions: "Make `seed` return `{ created, updated }`: check `findUnique` before each upsert and count. The first two lines become `first: { created: 3, updated: 0 }` and `second: { created: 0, updated: 3 }`.",
          codeChecks: [{ pattern: "created", message: "Count created and updated." }],
          hints: ["const exists = await tutor.findUnique({ where: { email: t.email } });", "if (exists) updated++; else created++; … return { created, updated };"],
          solution: [SEED_TOP, UPSERT, js(`
async function seed() {
  let created = 0;
  let updated = 0;
  for (const t of SEED) {
    const exists = await tutor.findUnique({ where: { email: t.email } });
    if (exists) updated++;
    else created++;
    await tutor.upsert({ where: { email: t.email }, update: t, create: t });
  }
  return { created, updated };
}
`), SEED_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## One client, and repositories",
      "",
      "Each `new PrismaClient()` opens its own pool of database connections. Create **one** in `src/db.ts` and import it everywhere; creating one per request soon runs the database out of connections. (In Next.js dev, hot reload re-runs modules, so the client is kept on `globalThis`; in an Express server one module-level client is enough.)",
      "",
      "Hosted Postgres allows few connections, so serverless deploys go through a **pooler** (PgBouncer, Supabase's or Neon's pooled URL) for the app, and a direct URL for migrations.",
      "",
      "Keep Prisma calls in **repositories**, the layer from Chapter 3, so routes and services never import the client:",
      "",
      "```ts",
      "// src/repositories/tutors.ts",
      "import { prisma } from \"../db\";",
      "",
      "const publicFields = { id: true, name: true, level: true, rate: true } as const;",
      "",
      "export const tutorsRepo = {",
      "  list: ({ level, skip, take }: { level?: number; skip: number; take: number }) =>",
      "    prisma.tutor.findMany({ where: { level, active: true }, select: publicFields, orderBy: { name: \"asc\" }, skip, take }),",
      "  count: (level?: number) => prisma.tutor.count({ where: { level, active: true } }),",
      "  find: (id: string) => prisma.tutor.findUnique({ where: { id }, select: publicFields }),",
      "};",
      "",
      "// src/server.ts",
      "const app = createApp({ tutors: tutorsRepo });",
      "```",
      "",
      "`where: { level }` with `level` undefined means \"no filter on level\": Prisma ignores undefined fields, which makes optional filters easy (but `null` means IS NULL). Because the app takes its repositories as arguments, the tests from Chapter 3 keep using fakes, and Chapter 8 adds tests against a real test database."
    ),
    md(
      "## On your laptop: TutorBook API v1",
      "",
      "Move the API from Chapter 3 onto Postgres:",
      "",
      "1. **Schema:** `Tutor`, `Student`, `Slot` (tutorId, startsAt, length), `Booking` (studentId, slotId `@unique`, status enum `BOOKED | CANCELLED`), with relations, indexes on foreign keys, `onDelete` chosen on purpose. Migrate with `migrate dev --name init` and read the SQL.",
      "2. **Seed:** an idempotent `prisma/seed.ts` with three tutors, two students and a week of slots.",
      "3. **Repositories** for tutors, slots and bookings; `createApp` gets them as arguments. Routes and their responses don't change.",
      "4. **Booking** in an interactive transaction: mark the slot taken and create the booking; P2002 (slot already booked) becomes 409.",
      "5. **No N+1:** `GET /api/tutors/:id/slots` returns the slots with whether each is booked in at most 2 queries; check with `log: [\"query\"]`.",
      "",
      "**Done when:** the same `curl` requests as v0 give the same answers, the data survives a restart, two terminals booking the same slot at once give one 201 and one 409, and `npx prisma migrate reset` rebuilds everything from scratch."
    ),
    md(
      "## Summary",
      "",
      "- Seeds are idempotent: `upsert` on a unique field; fake data only.",
      "- One `PrismaClient` per app; use a pooled URL for serverless, a direct one for migrations.",
      "- Prisma calls live in repositories; the app gets them as dependencies.",
      "- Undefined in `where` means no filter; null means IS NULL."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "What does idempotent mean for a seed script?",
      options: ["It runs fast", "Running it twice leaves the same data as running it once", "It deletes everything first", "It can't fail"],
      answer: 1,
      explanation: "Safe to run again, with no duplicates.",
      hints: ["What happens on the second run?", "Same result."],
    },
    {
      kind: "choice",
      prompt: "Why create one PrismaClient for the whole app instead of one per request?",
      options: [
        "Clients are expensive to type",
        "Each client opens its own connection pool; many clients exhaust the database's connections",
        "Prisma allows only one",
        "Requests can't share objects",
      ],
      answer: 1,
      explanation: "One client, one pool, shared by every request.",
      hints: ["What does a client hold?", "Connections."],
    },
    {
      kind: "output",
      code: js(`
const where = { level: undefined, active: true };
const used = Object.entries(where).filter(([, v]) => v !== undefined).map(([k]) => k);
console.log(used);
`),
      options: ["[ 'active' ]", "[ 'level', 'active' ]", "[]", "[ 'level' ]"],
      explanation: "Like Prisma, which ignores undefined fields: only active filters.",
      hints: ["Which value is undefined?", "It's dropped."],
    },
    {
      kind: "choice",
      prompt: "Where should prisma.tutor.findMany(…) calls live in a layered Express app?",
      options: ["In route handlers", "In repositories", "In server.js", "In middleware"],
      answer: 1,
      explanation: "Repositories are the only layer that talks to the database.",
      hints: ["Chapter 3's layers.", "The database layer."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const rows = [];
const upsert = ({ where, update, create }) => {
  const found = rows.find((r) => r.email === where.email);
  if (found) return Object.assign(found, update);
  rows.push({ ...create });
  return rows[rows.length - 1];
};
upsert({ where: { email: "a" }, update: { n: 2 }, create: { email: "a", n: 1 } });
upsert({ where: { email: "a" }, update: { n: 2 }, create: { email: "a", n: 1 } });
console.log(rows);
`),
      options: ["[ { email: 'a', n: 2 } ]", "[ { email: 'a', n: 1 } ]", "[ { email: 'a', n: 1 }, { email: 'a', n: 1 } ]", "[ { email: 'a', n: 1 }, { email: 'a', n: 2 } ]"],
      explanation: "The first call creates (n: 1); the second finds the row and updates it (n: 2).",
    },
    {
      kind: "choice",
      prompt: "What is `where: { bio: null }`?",
      options: ["No filter on bio", "Rows whose bio IS NULL", "An error", "Rows with any bio"],
      answer: 1,
      explanation: "null filters for NULL; undefined means no filter.",
    },
    {
      kind: "choice",
      prompt: "Your app runs on a serverless host and the database is Supabase. Which URL should the app's client use?",
      options: [
        "The direct URL, for every query",
        "The pooled URL (through the pooler), with the direct URL kept for migrations",
        "Any: it doesn't matter",
        "localhost",
      ],
      answer: 1,
      explanation: "Many short-lived functions would each open connections; the pooler shares a few. Migrations need a direct connection.",
    },
    {
      kind: "multi",
      prompt: "Which belong in a seed script?",
      options: ["A few fake tutors with .test emails", "upsert on a unique field", "A copy of the production users table", "Students' real phone numbers"],
      answer: [0, 1],
      explanation: "Seeds use made-up data, never real people's.",
    },
    {
      kind: "write",
      prompt: "Write `listArgs(query)` that turns validated query values into Prisma findMany arguments: `{ where: { level, active: true }, orderBy: { name: \"asc\" }, skip: (page - 1) * limit, take: limit }`, where `level` may be undefined.",
      starter: js(`
function listArgs({ level, page, limit }) {
  // your code
}
`) + "\n",
      solution: js(`
function listArgs({ level, page, limit }) {
  return { where: { level, active: true }, orderBy: { name: "asc" }, skip: (page - 1) * limit, take: limit };
}
`),
      tests: [
        { call: "console.log(JSON.stringify(listArgs({ level: 2, page: 1, limit: 10 })));" },
        { call: "console.log(JSON.stringify(listArgs({ page: 3, limit: 20 })));" },
        { call: "console.log(listArgs({ level: 1, page: 2, limit: 5 }).skip);", hidden: true },
      ],
      explanation: "JSON leaves out undefined, as Prisma ignores it: no level filter when none was asked for.",
    },
    {
      kind: "choice",
      prompt: "Why does createApp take tutorsRepo as an argument instead of importing it?",
      options: [
        "Imports are slow",
        "So tests can pass a fake repository and run without a database",
        "Express requires it",
        "To avoid TypeScript",
      ],
      answer: 1,
      explanation: "Dependency injection, from Chapter 3: real repository in server.ts, fake in tests.",
    },
    {
      kind: "output",
      code: js(`
const publicFields = { id: true, name: true, rate: true };
const row = { id: "rina", name: "Rina", rate: 120, email: "rina@tutorbook.test", passwordHash: "h" };
const out = {};
for (const k of Object.keys(publicFields)) out[k] = row[k];
console.log(Object.keys(out).length, "email" in out);
`),
      options: ["3 false", "5 true", "3 true", "5 false"],
      explanation: "A shared select object keeps private fields out of every response.",
    },
    {
      kind: "choice",
      prompt: "What does `npx prisma migrate reset` do on your laptop?",
      options: [
        "Deletes the migrations folder",
        "Drops the database, re-applies every migration, then runs the seed",
        "Undoes the last migration only",
        "Pushes the schema to production",
      ],
      answer: 1,
      explanation: "A clean rebuild from scratch: never run it against a database you care about.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which part of Prisma turns schema changes into SQL files?",
    options: ["Prisma Client", "Prisma Migrate", "Prisma Studio", "The driver adapter"],
    answer: 1,
    explanation: "Migrate writes and applies migrations; Client runs queries; Studio is a data browser.",
  },
  {
    kind: "choice",
    prompt: "Which field gives each new row an id automatically?",
    options: ["id String @unique", "id String @id @default(cuid())", "id String?", "id String @updatedAt"],
    answer: 1,
    explanation: "@id makes it the primary key; @default(cuid()) fills it in.",
  },
  {
    kind: "choice",
    prompt: "In Prisma 7, where does the database URL for the CLI go?",
    options: ["In the generator block", "In prisma.config.ts (datasource.url)", "In package.json", "In each migration"],
    answer: 1,
    explanation: "Prisma 7 moved connection settings to prisma.config.ts; the app connects through a driver adapter.",
  },
  {
    kind: "multi",
    prompt: "Which are true of `npx prisma migrate dev`?",
    options: [
      "It can create a new migration from schema changes",
      "It applies pending migrations to your local database",
      "It's the command for production deploys",
      "It regenerates the client",
    ],
    answer: [0, 1, 3],
    explanation: "Production uses migrate deploy, which never creates migrations.",
  },
  {
    kind: "output",
    code: js(`
const total = [0.1, 0.2, 0.3].reduce((a, b) => a + b, 0);
const cents = [10, 20, 30].reduce((a, b) => a + b, 0);
console.log(total === 0.6, cents / 100 === 0.6);
`),
    options: ["false true", "true true", "false false", "true false"],
    explanation: "Floats drift; whole cents add up exactly.",
  },
  {
    kind: "choice",
    prompt: "What does prisma.tutor.findFirst({ where: { rate: { lt: 50 } } }) return when no tutor is that cheap?",
    options: ["[]", "null", "It throws P2025", "undefined"],
    answer: 1,
    explanation: "findFirst returns null for no match.",
  },
  {
    kind: "choice",
    prompt: "prisma.booking.delete({ where: { id: \"b404\" } }) on a booking that doesn't exist:",
    options: ["returns null", "returns { count: 0 }", "throws with code P2025", "does nothing silently"],
    answer: 2,
    explanation: "delete and update throw P2025 for a missing row. deleteMany returns { count: 0 }.",
  },
  {
    kind: "output",
    code: js(`
const rows = [{ id: 1, rate: 90 }, { id: 2, rate: 150 }, { id: 3, rate: 120 }, { id: 4, rate: 110 }];
const page = rows.filter((r) => r.rate >= 100).sort((a, b) => a.rate - b.rate).slice(1, 3).map((r) => r.id);
console.log(page);
`),
    options: ["[ 3, 2 ]", "[ 4, 3 ]", "[ 2, 3 ]", "[ 3 ]"],
    explanation: "gte 100 → 2, 3, 4; ascending rate → 4, 3, 2; skip 1, take 2 → 3, 2.",
  },
  {
    kind: "choice",
    prompt: "Which filter finds tutors whose name contains \"ri\", ignoring case?",
    options: [
      "{ name: \"ri\" }",
      "{ name: { contains: \"ri\", mode: \"insensitive\" } }",
      "{ name: { like: \"%ri%\" } }",
      "{ name: { startsWith: \"ri\" } }",
    ],
    answer: 1,
    explanation: "contains with mode insensitive (on Postgres).",
  },
  {
    kind: "choice",
    prompt: "Your API gets P2002 from prisma.student.create. What should the client receive?",
    options: ["500", "404", "409 with which field clashed", "200"],
    answer: 2,
    explanation: "A unique rule failed (e.g. the email is taken): 409 Conflict.",
  },
  {
    kind: "choice",
    prompt: "Which side of a one-to-many relation holds the foreign key?",
    options: ["The \"one\" side (Tutor)", "The \"many\" side (Booking), with @relation(fields: …)", "Both", "Neither: Prisma stores it elsewhere"],
    answer: 1,
    explanation: "Each booking stores its tutorId.",
  },
  {
    kind: "output",
    code: js(`
const tutor = { id: "rina", name: "Rina", rate: 120 };
const bookings = [{ id: "b1", tutorId: "rina" }, { id: "b2", tutorId: "budi" }];
const withInclude = { ...tutor, bookings: bookings.filter((b) => b.tutorId === tutor.id) };
console.log(Object.keys(withInclude).join(","), withInclude.bookings.length);
`),
    options: ["id,name,rate,bookings 1", "bookings 1", "id,name,rate 2", "id,name,rate,bookings 2"],
    explanation: "include keeps every field and adds the related rows.",
  },
  {
    kind: "choice",
    prompt: "Which query returns only each tutor's name and number of bookings?",
    options: [
      "findMany({ include: { bookings: true } })",
      "findMany({ select: { name: true, _count: { select: { bookings: true } } } })",
      "findMany({ select: { name: true, bookings: true } })",
      "count({ include: { bookings: true } })",
    ],
    answer: 1,
    explanation: "select picks the fields; _count counts related rows without loading them.",
  },
  {
    kind: "choice",
    prompt: "A Course has many Lessons with onDelete: Cascade. What happens when a course is deleted?",
    options: ["The delete fails", "Its lessons are deleted too", "The lessons' courseId becomes NULL", "The lessons move to another course"],
    answer: 1,
    explanation: "Cascade deletes the children with the parent.",
  },
  {
    kind: "write",
    prompt: "Write `pick(row, select)` returning a new object with only the keys of `select` whose value is `true`, like Prisma's select for scalar fields.",
    starter: js(`
function pick(row, select) {
  // your code
}
const row = { id: "rina", name: "Rina", rate: 120, passwordHash: "h" };
`) + "\n",
    solution: js(`
function pick(row, select) {
  const out = {};
  for (const [k, on] of Object.entries(select)) if (on === true) out[k] = row[k];
  return out;
}
const row = { id: "rina", name: "Rina", rate: 120, passwordHash: "h" };
`),
    tests: [
      { call: "console.log(pick(row, { id: true, name: true }));" },
      { call: "console.log(pick(row, { rate: true, passwordHash: false }));" },
      { call: "console.log(pick(row, {}));", hidden: true },
    ],
    explanation: "Only what's selected comes back.",
  },
  {
    kind: "choice",
    prompt: "Why put a taken-credit and the new booking in one transaction?",
    options: [
      "It's faster",
      "So a failure between them can't leave the credit taken without a booking",
      "Prisma requires it for creates",
      "To log both",
    ],
    answer: 1,
    explanation: "All or nothing.",
  },
  {
    kind: "output",
    code: js(`
let queries = 0;
const q = async (n) => { queries++; return n; };
async function main() {
  const ids = await q([1, 2, 3, 4, 5]);
  await Promise.all(ids.map((id) => q(id)));
  const before = queries;
  queries = 0;
  await q(ids);
  await q("all children at once");
  console.log(before, queries);
}
main();
`),
    options: ["6 2", "5 2", "6 1", "2 6"],
    explanation: "Running the per-row queries in parallel is still N + 1 queries; batching makes it 2.",
  },
  {
    kind: "choice",
    prompt: "Inside prisma.$transaction(async (tx) => { … }), you call prisma.log.create(…). What's wrong?",
    options: [
      "Nothing",
      "It runs outside the transaction, so it isn't rolled back if the transaction fails",
      "It deadlocks always",
      "prisma isn't defined there",
    ],
    answer: 1,
    explanation: "Use tx for every query that belongs to the transaction.",
  },
  {
    kind: "choice",
    prompt: "A seed script uses create for each tutor and fails on the second run with P2002. The fix:",
    options: ["Delete the unique rule", "Use upsert on the unique field", "Catch and ignore every error", "Run it only once ever"],
    answer: 1,
    explanation: "upsert makes the seed idempotent.",
  },
  {
    kind: "output",
    code: js(`
const db = [];
const upsert = (email, data) => {
  const found = db.find((r) => r.email === email);
  found ? Object.assign(found, data) : db.push({ email, ...data });
};
for (let run = 0; run < 3; run++) {
  upsert("rina@x.test", { runs: run + 1 });
  upsert("budi@x.test", {});
}
console.log(db.length, db[0].runs);
`),
    options: ["2 3", "6 3", "2 1", "3 3"],
    explanation: "Three runs, still two rows; Rina's row was updated each time.",
  },
  {
    kind: "choice",
    prompt: "What does Prisma do with `where: { level: undefined }`?",
    options: ["Finds rows where level IS NULL", "Ignores the level filter", "Throws", "Finds no rows"],
    answer: 1,
    explanation: "undefined means \"not given\"; null means IS NULL.",
  },
  {
    kind: "choice",
    prompt: "Why should foreign key columns usually have an index?",
    options: [
      "Prisma requires it",
      "Queries like \"bookings of this tutor\" and deletes on the parent would otherwise scan the whole table",
      "Indexes make columns unique",
      "To store them in order",
    ],
    answer: 1,
    explanation: "Postgres doesn't add these indexes for you.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps: tutors that have at least one booking, with their next three bookings.",
    code: js(`
const query = {
  where: { bookings: { [___]: {} } },
  [___]: { bookings: { orderBy: { startsAt: "asc" }, [___]: 3 } },
};
console.log(JSON.stringify(query));
`),
    answers: [["some"], ["include"], ["take"]],
    explanation: "some filters by related rows; include brings them; take limits how many.",
  },
  {
    kind: "choice",
    prompt: "Many-to-many between Student and Course, where you also need the enrolment date. Best model?",
    options: [
      "Course[] on Student and Student[] on Course",
      "An Enrollment model with studentId, courseId, enrolledAt and @@unique([studentId, courseId])",
      "A courseIds String[] on Student",
      "A Json column",
    ],
    answer: 1,
    explanation: "An explicit join model can carry extra fields.",
  },
  {
    kind: "choice",
    prompt: "Where should a new PrismaClient be created in an Express app?",
    options: ["In every route handler", "Once, in src/db.ts, imported by the repositories", "In each repository function", "In the error handler"],
    answer: 1,
    explanation: "One client means one connection pool.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "choice",
    prompt: "You rename `name` to `fullName` in the schema and run migrate dev. What do you check in the generated SQL?",
    options: [
      "Nothing: renames are always safe",
      "That it renames the column instead of dropping name and adding fullName (which would lose every name)",
      "That it creates an index",
      "That it seeds the data",
    ],
    answer: 1,
    explanation: "Edit the migration to ALTER TABLE … RENAME COLUMN before applying it.",
  },
  {
    kind: "choice",
    prompt: "You add `phone String` (required) to Student, which has 40 rows. What happens on migrate?",
    options: [
      "Prisma fills it with random values",
      "The migration fails unless you give a default or make it optional first and fill it in",
      "The existing rows are deleted",
      "Nothing: required fields are only checked by the client",
    ],
    answer: 1,
    explanation: "Existing rows can't have a NULL in a NOT NULL column.",
  },
  {
    kind: "output",
    code: js(`
let rate = 100;
const sleep = () => new Promise((r) => setTimeout(r, 5));
async function readThenWrite() {
  const current = rate;
  await sleep();
  rate = current + 10;
}
async function atomic() {
  rate += 10;
}
async function main() {
  await Promise.all([readThenWrite(), readThenWrite()]);
  const lost = rate;
  rate = 100;
  await Promise.all([atomic(), atomic()]);
  console.log(lost, rate);
}
main();
`),
    options: ["110 120", "120 120", "110 110", "120 110"],
    explanation: "Both reads see 100, so one +10 is lost. An atomic increment ({ increment: 10 }) can't lose one.",
  },
  {
    kind: "multi",
    prompt: "A request lists 20 tutors with their subjects and their latest review. Which avoid N+1?",
    options: [
      "findMany({ include: { subjects: true, reviews: { orderBy: { createdAt: \"desc\" }, take: 1 } } })",
      "A loop with await prisma.review.findFirst per tutor",
      "One findMany for tutors, then one for reviews with where: { tutorId: { in: ids } }, matched in memory",
      "Promise.all of 20 findMany calls",
    ],
    answer: [0, 2],
    explanation: "include or a batched in query keep the number of queries constant. Promise.all only runs the 20 queries at once.",
  },
  {
    kind: "write",
    prompt: "Write `groupBy(rows, key)` returning a Map from each value of `row[key]` to the rows with it, in their original order. It's the in-memory half of batching a relation.",
    starter: js(`
function groupBy(rows, key) {
  // your code
}
const bookings = [{ id: 1, tutorId: "rina" }, { id: 2, tutorId: "budi" }, { id: 3, tutorId: "rina" }];
`) + "\n",
    solution: js(`
function groupBy(rows, key) {
  const map = new Map();
  for (const row of rows) {
    if (!map.has(row[key])) map.set(row[key], []);
    map.get(row[key]).push(row);
  }
  return map;
}
const bookings = [{ id: 1, tutorId: "rina" }, { id: 2, tutorId: "budi" }, { id: 3, tutorId: "rina" }];
`),
    tests: [
      { call: 'const m = groupBy(bookings, "tutorId"); console.log([...m.keys()], m.get("rina").map((b) => b.id));' },
      { call: 'console.log(groupBy([], "tutorId").size);' },
      { call: 'console.log(groupBy(bookings, "id").get(2)[0].tutorId);', hidden: true },
    ],
    explanation: "One pass builds the lookup, instead of filtering the whole list for every parent.",
  },
  {
    kind: "choice",
    prompt: "prisma.$transaction([a, b, c]) vs prisma.$transaction(async (tx) => …): when do you need the second form?",
    options: [
      "Never",
      "When a later step depends on the result of an earlier one, or you decide to abort in your own code",
      "When there are more than three steps",
      "Only for reads",
    ],
    answer: 1,
    explanation: "The array form runs independent queries; the callback form lets your logic run between them.",
  },
  {
    kind: "output",
    code: js(`
const state = { slots: { s1: "free" }, bookings: [] };
async function transaction(fn) {
  const saved = structuredClone(state);
  try { return await fn(); } catch (e) { Object.assign(state, saved); throw e; }
}
const book = (slot, who) =>
  transaction(async () => {
    if (state.slots[slot] !== "free") throw new Error("taken");
    state.slots[slot] = "booked";
    state.bookings.push(who);
    if (who === "zed") throw new Error("no such student");
  });
async function main() {
  const results = [];
  for (const who of ["zed", "ana", "bo"]) results.push(await book("s1", who).then(() => "ok", (e) => e.message));
  console.log(results.join(" "), state.bookings);
}
main();
`),
    options: [
      "no such student ok taken [ 'ana' ]",
      "no such student taken taken [ 'zed' ]",
      "no such student ok taken [ 'zed', 'ana' ]",
      "ok ok taken [ 'zed', 'ana' ]",
    ],
    explanation: "zed's booking rolls back, so the slot is free again for ana; bo finds it taken.",
  },
  {
    kind: "choice",
    prompt: "An interactive transaction calls a payment API and waits 8 seconds. What's the risk?",
    options: [
      "None",
      "Rows stay locked for 8 seconds, blocking other requests, and the transaction may time out (Prisma's default is 5 s)",
      "Payments can't be made from Node",
      "The client disconnects",
    ],
    answer: 1,
    explanation: "Call slow services before or after the transaction, never inside.",
  },
  {
    kind: "mistake",
    code: js(`
const rows = [{ id: "a", bio: null }, { id: "b", bio: "Maths" }, { id: "c" }];
function where(row, filter) {
  return Object.entries(filter).every(([k, v]) => v === undefined || row[k] === v);
}
const bioFilter = null;
console.log(rows.filter((r) => where(r, { bio: bioFilter ?? undefined })).map((r) => r.id));
`),
    wrongLine: 6,
    fixed: "console.log(rows.filter((r) => where(r, { bio: bioFilter })).map((r) => r.id));",
    explanation: "Turning null into undefined drops the filter, so every row comes back. In Prisma, null means IS NULL and undefined means no filter: keep the null when you mean it.",
  },
  {
    kind: "choice",
    prompt: "Two students book the last free slot at the same moment. Which design guarantees one booking?",
    options: [
      "findFirst to check, then create",
      "A unique constraint on Booking.slotId, catching P2002 as 409",
      "A setTimeout between check and create",
      "Checking twice",
    ],
    answer: 1,
    explanation: "The database enforces it even when both checks pass at once.",
  },
  {
    kind: "output",
    code: js(`
const tutors = [{ id: "rina", subjects: ["maths", "python"] }, { id: "budi", subjects: ["physics"] }, { id: "sari", subjects: [] }];
const has = (s) => tutors.filter((t) => t.subjects.includes(s)).map((t) => t.id);
const none = tutors.filter((t) => t.subjects.length === 0).map((t) => t.id);
const every = tutors.filter((t) => t.subjects.every((s) => s !== "physics")).map((t) => t.id);
console.log(has("maths"), none, every);
`),
    options: [
      "[ 'rina' ] [ 'sari' ] [ 'rina', 'sari' ]",
      "[ 'rina' ] [ 'sari' ] [ 'rina' ]",
      "[ 'rina' ] [] [ 'rina', 'sari' ]",
      "[ 'rina', 'budi' ] [ 'sari' ] [ 'rina', 'sari' ]",
    ],
    explanation: "every is true for an empty list, so sari counts, just like Prisma's every on a relation.",
  },
  {
    kind: "choice",
    prompt: "Prisma's every filter: `where: { bookings: { every: { status: \"DONE\" } } }`. Which tutors match?",
    options: [
      "Tutors whose bookings are all DONE, including tutors with no bookings",
      "Only tutors with at least one booking, all DONE",
      "Tutors with any DONE booking",
      "Tutors with no bookings only",
    ],
    answer: 0,
    explanation: "\"Every one of zero bookings is DONE\" is true. Add bookings: { some: {} } to exclude them.",
  },
  {
    kind: "write",
    prompt: "Write `nextPage(rows, cursor, take)`: `rows` are sorted by id. Return the `take` rows after the one whose id is `cursor` (from the start when cursor is null), like Prisma's `cursor` + `skip: 1`.",
    starter: js(`
function nextPage(rows, cursor, take) {
  // your code
}
const ROWS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
`) + "\n",
    solution: js(`
function nextPage(rows, cursor, take) {
  const start = cursor === null ? 0 : rows.findIndex((r) => r.id === cursor) + 1;
  return rows.slice(start, start + take);
}
const ROWS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
`),
    tests: [
      { call: "console.log(nextPage(ROWS, null, 2).map((r) => r.id));" },
      { call: "console.log(nextPage(ROWS, 2, 2).map((r) => r.id));" },
      { call: "console.log(nextPage(ROWS, 4, 3).map((r) => r.id), nextPage(ROWS, 5, 2).length);", hidden: true },
    ],
    explanation: "Start just after the cursor row.",
  },
  {
    kind: "choice",
    prompt: "A booking table stores `price Float`. Monthly totals are off by small amounts. Fix?",
    options: [
      "Round in the front end",
      "Store whole rupiah or cents as Int (or use Decimal) and migrate the data",
      "Use Double",
      "Sum in JavaScript instead",
    ],
    answer: 1,
    explanation: "Money must be exact.",
  },
  {
    kind: "output",
    code: js(`
function toHttp(err) {
  if (err.code === "P2025") return 404;
  if (err.code === "P2002") return 409;
  if (err.code === "P2003") return 400;
  return 500;
}
const e = (code) => Object.assign(new Error(), { code });
console.log([e("P2025"), e("P2003"), e("P2002"), new RangeError()].map(toHttp));
`),
    options: ["[ 404, 400, 409, 500 ]", "[ 404, 409, 400, 500 ]", "[ 500, 400, 409, 500 ]", "[ 404, 400, 409, 404 ]"],
    explanation: "P2003 (a foreign key failed: e.g. a booking for a tutor that doesn't exist) is the client's mistake, a 400 here.",
  },
  {
    kind: "choice",
    prompt: "A route does `res.json(await prisma.student.findUnique({ where: { id } }))`. What's the risk?",
    options: [
      "None",
      "It sends every column, including any hash, token or private notes, and null (as 200) when the student doesn't exist",
      "findUnique is slow",
      "res.json can't send Prisma objects",
    ],
    answer: 1,
    explanation: "select the public fields, and turn null into a 404.",
  },
  {
    kind: "choice",
    prompt: "Where should the seed command be set up in Prisma 7?",
    options: ["package.json \"prisma\" key", "prisma.config.ts, migrations.seed", "schema.prisma", ".env"],
    answer: 1,
    explanation: "prisma.config.ts holds the seed command (e.g. \"tsx prisma/seed.ts\").",
  },
  {
    kind: "output",
    code: js(`
const queries = [];
const db = { find: async (sql) => (queries.push(sql), []) };
async function slots(tutorIds) {
  const all = await db.find("slots WHERE tutorId IN (" + tutorIds.join(",") + ")");
  const bookings = await db.find("bookings WHERE slotId IN (...)");
  return { all, bookings };
}
async function main() {
  await slots(["rina", "budi", "sari", "dewi"]);
  console.log(queries.length, queries[0]);
}
main();
`),
    options: ["2 slots WHERE tutorId IN (rina,budi,sari,dewi)", "5 slots WHERE tutorId IN (rina,budi,sari,dewi)", "8 slots WHERE tutorId IN (rina)", "2 slots WHERE tutorId IN (rina)"],
    explanation: "Two batched queries, whatever the number of tutors.",
  },
  {
    kind: "multi",
    prompt: "Which should run in CI or on deploy, before the new code starts?",
    options: ["npx prisma migrate deploy", "npx prisma generate (or the build that runs it)", "npx prisma migrate dev", "npx prisma migrate reset"],
    answer: [0, 1],
    explanation: "Apply committed migrations and generate the client. dev and reset are laptop-only.",
  },
  {
    kind: "choice",
    prompt: "In what order should you ship a change that adds a column the new code reads?",
    options: [
      "Deploy the code, then migrate",
      "Migrate the database first, then deploy the code",
      "Both at random",
      "Only deploy: the column is created on first use",
    ],
    answer: 1,
    explanation: "Code that reads a missing column fails on every request; the column must exist first.",
  },
  {
    kind: "write",
    prompt: "Write `migrationOrder(names)`: migration folders are named `<14-digit timestamp>_<name>`. Return the names sorted in the order they must run, oldest first.",
    starter: js(`
function migrationOrder(names) {
  // your code
}
`) + "\n",
    solution: js(`
function migrationOrder(names) {
  return [...names].sort((a, b) => a.slice(0, 14).localeCompare(b.slice(0, 14)));
}
`),
    tests: [
      { call: 'console.log(migrationOrder(["20261220141500_add_bio", "20261219093000_init"]));' },
      { call: 'console.log(migrationOrder(["20270101000000_c", "20261231235959_b", "20261219093000_a"]));' },
      { call: 'console.log(migrationOrder([]));', hidden: true },
    ],
    explanation: "The timestamp prefix makes the order explicit, and the same in every environment.",
  },
  {
    kind: "choice",
    prompt: "A student is deleted. Their bookings have `onDelete: Cascade`, and invoices reference those bookings with `Restrict`. What happens?",
    options: [
      "Everything is deleted",
      "The delete fails: cascading to the bookings is blocked by the invoices that point at them",
      "Only the student is deleted",
      "The invoices are deleted",
    ],
    answer: 1,
    explanation: "Restrict anywhere down the cascade stops the whole delete. Decide these rules deliberately (and usually keep financial records).",
  },
  {
    kind: "output",
    code: js(`
const rows = [];
let id = 0;
const create = (data) => { rows.push({ id: ++id, ...data }); };
const SEED = [{ email: "a@x.test" }, { email: "b@x.test" }];
const seedBad = () => SEED.forEach(create);
const seedGood = () => SEED.forEach((t) => rows.some((r) => r.email === t.email) || create(t));
seedBad(); seedBad();
const bad = rows.length;
rows.length = 0;
seedGood(); seedGood();
console.log(bad, rows.length);
`),
    options: ["4 2", "2 2", "4 4", "2 4"],
    explanation: "Plain creates duplicate on the second run; checking the unique field first (like upsert) doesn't.",
  },
  {
    kind: "choice",
    prompt: "Which is the best reason to keep Prisma calls in repositories rather than in route handlers?",
    options: [
      "Routes can't use await",
      "Database details stay in one layer: routes stay about HTTP, queries can be reused and tuned in one place, and tests can swap the repository",
      "Prisma is faster in repositories",
      "It's required by Express",
    ],
    answer: 1,
    explanation: "Separation of concerns, which Chapter 6 takes further.",
  },
  {
    kind: "choice",
    prompt: "A tutor list endpoint is slow. `log: [\"query\"]` shows 1 query for tutors and 120 identical-looking queries for subjects. What's the fix?",
    options: [
      "Add more servers",
      "include: { subjects: true } (or one batched query with in)",
      "Cache the 120 queries",
      "Run them with Promise.all",
    ],
    answer: 1,
    explanation: "It's N+1: fetch the relation in one query.",
  },
];

export const BACKEND_CH4: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 4: Prisma",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
