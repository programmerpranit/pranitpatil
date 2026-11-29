// Recent projects shown on the homepage and at /work/<slug>.
// Every claim here comes from the project's own repo (README, code, results).
// Don't add numbers that the repo doesn't show.

export type CoverMotif = "bars" | "reel" | "layers" | "chat" | "ids";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CapacityPoint {
  label: string;
  stack: string;
  vus: number;
}

export interface Project {
  slug: string;
  title: string;
  desc: string;
  kind: string;
  date: string; // "Mon YYYY", from the repo's latest work
  motif: CoverMotif;
  stack: string[];
  links: ProjectLink[];
  problem: string;
  built: string[];
  outcome: string;
  findings?: string[];
  capacity?: CapacityPoint[];
}

export const projects: Project[] = [
  {
    slug: "1gb-server-test",
    title: "1 GB Server Test",
    desc: "How far a $6 server goes, measured one change at a time",
    kind: "Benchmark lab",
    date: "Oct 2026",
    motif: "bars",
    stack: [
      "Node.js",
      "Bun",
      "Python · FastAPI",
      "PostgreSQL",
      "k6",
      "DigitalOcean",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/programmerpranit/1gb-server-test",
      },
      {
        label: "Reports with charts",
        href: "https://programmerpranit.github.io/1gb-server-test/",
      },
    ],
    problem:
      "Advice about server performance is mostly opinion. I wanted a number: how much real traffic can a $6/month DigitalOcean droplet (1 vCPU, 1 GB of RAM) serve with Postgres on the same box, and which of the usual tricks actually move that number?",
    built: [
      "The same small social-feed API, written in Express, plain node:http on Node and on Bun, and Python with FastAPI, all against one frozen Postgres schema and API contract.",
      "One frozen k6 stress test for every run: a 60 second ramp to N virtual users, then a 60 second hold. A level passes only if p50 stays under 500 ms, p95 under 800 ms, p99 under 1 second and errors under 1%.",
      "Fair runs by construction. Load comes from a separate droplet in the same region and private network, and every run starts from a fresh database clone, a restarted Postgres and a dropped page cache.",
      "One variable per tag. Each configuration is a git tag and a GitHub release with its code, raw results and a written analysis. The README's capacity table updates itself, and a GitHub Actions workflow publishes the chart reports.",
    ],
    outcome:
      "Capacity went from 100 concurrent users (46.7 req/s) for the no-pool Express baseline to 4,500 users (2,324 req/s) on Bun.serve with Bun.sql and a 1 second feed cache. Same $6 box, 45 times the users.",
    findings: [
      "A connection pool alone gave 13 times the baseline throughput.",
      "Doubling the pool from 10 to 20 made it worse. On one vCPU, more concurrent queries just doubled database time.",
      "Single-statement writes and prepared statements were within noise.",
      "A 1 second in-process feed cache gave 2.4 times more, at the labelled cost of a feed up to a second stale.",
      "FastAPI with a pool topped out at 600 users. Python's own CPU work was the ceiling.",
    ],
    capacity: [
      { label: "Express, no pool", stack: "Node", vus: 100 },
      { label: "Express + pg.Pool", stack: "Node", vus: 1350 },
      { label: "Pool size 20", stack: "Node", vus: 1200 },
      { label: "CTE writes", stack: "Node", vus: 1400 },
      { label: "Prepared statements", stack: "Node", vus: 1400 },
      { label: "1 s feed cache", stack: "Node", vus: 3000 },
      { label: "Plain node:http", stack: "Node", vus: 3200 },
      { label: "Same code on Bun", stack: "Bun", vus: 4200 },
      { label: "Bun.serve + Bun.sql", stack: "Bun", vus: 4500 },
      { label: "FastAPI, no pool", stack: "Python", vus: 60 },
      { label: "FastAPI + asyncpg pool", stack: "Python", vus: 600 },
    ],
  },
  {
    slug: "uncached",
    title: "Uncached",
    desc: "A spin-the-reel game that turns team learning into a habit",
    kind: "Learning tool",
    date: "Nov 2026",
    motif: "reel",
    stack: ["React 19", "TypeScript", "Vite", "Web Audio API", "Markdown"],
    links: [
      { label: "Live app", href: "https://uncached.vercel.app" },
      {
        label: "Repository",
        href: "https://github.com/programmerpranit/uncached",
      },
    ],
    problem:
      "Team learning sessions stall on the first question: what do we talk about? Easy topics waste the hour, and picking hard ones by hand keeps landing on the same few.",
    built: [
      "One person spins, the reel slows over 5 seconds and lands on one of 270 intermediate to hard topics across 9 categories, from consistent hashing to MVCC.",
      "127 long-form deep dives in Markdown, with diagrams, worked examples, real-world use cases, discussion questions and references. Each is a lazy-loaded chunk with its own shareable URL.",
      "Sound effects (a whoosh, a click per reel step, a chime on landing) synthesized with the Web Audio API, so the app ships no audio files.",
      "No backend and no login. Progress lives in localStorage, covered topics are skipped on later spins, and removed topics are pruned from history automatically.",
    ],
    outcome:
      "Live as a static Vite build that redeploys on every push. Adding a topic is one line in a typed data file, and TypeScript flags a new category that has no topics.",
  },
  {
    slug: "small-redis",
    title: "Small-Redis",
    desc: "A Redis-compatible database in Go, built on an LSM tree",
    kind: "Systems",
    date: "Jan 2026",
    motif: "layers",
    stack: ["Go", "RESP protocol", "LSM tree", "Write-ahead log"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/programmerpranit/redis",
      },
    ],
    problem:
      "Key-value stores are easy to use and hard to understand. The goal was to learn how a storage engine stays fast on writes and survives a crash, by building one from scratch.",
    built: [
      "A TCP server that speaks RESP, Redis's wire protocol, so redis-cli and ordinary clients like redis-py and ioredis work against it unchanged.",
      "An LSM-tree engine. Writes land in an in-memory memtable, which turns immutable and is flushed to sorted SSTable files on disk.",
      "A write-ahead log, so every write is recorded before it's applied and replayed after an unclean shutdown.",
      "Compaction that merges SSTables to keep reads fast and disk use down, with tombstones for deletes. About 1,600 lines of Go in all.",
    ],
    outcome:
      "Supports PING, ECHO, SET, GET and DEL, survives restarts and loads its SSTables on startup. I also reviewed my own code and keep an issues log, including two race conditions to fix next.",
  },
  {
    slug: "databot",
    title: "DataBot",
    desc: "Ask a Postgres database questions in plain English, get charts back",
    kind: "AI product",
    date: "Nov 2025",
    motif: "chat",
    stack: [
      "Next.js 16",
      "React 19",
      "Vercel AI SDK",
      "OpenAI",
      "PostgreSQL",
      "Recharts",
    ],
    links: [
      {
        label: "Repository",
        href: "https://github.com/programmerpranit/databot",
      },
    ],
    problem:
      "The people who need answers from a database usually can't write SQL, so every question becomes a ticket for someone who can. DataBot does that analyst's loop itself: read the schema, write the query, check the result, pick the chart.",
    built: [
      "Schema introspection on connect: tables, columns, comments, row counts and sample rows, so the model knows what the data means and not only its shape.",
      "A multi-step agent on the Vercel AI SDK that writes SQL, runs it, reads the error when a query fails and corrects itself.",
      "Read-only by design. Only SELECT queries run, writes and DDL are blocked before they reach the database, and connections are per session and expire after an hour.",
      "14 chart types, from bar and line to heatmaps, small multiples and slope charts, with the model choosing the one that fits the answer.",
    ],
    outcome:
      "A working analytics chat over any Postgres database: a plain-English question in, the SQL, a chart and a written explanation out.",
  },
  {
    slug: "randomid",
    title: "RandomID",
    desc: "Nearly 50 ID formats, generated in the browser",
    kind: "Developer tool",
    date: "Sep 2026",
    motif: "ids",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    links: [
      { label: "Live site", href: "https://randomid.pranitpatil.com" },
      {
        label: "Repository",
        href: "https://github.com/programmerpranit/randomid",
      },
    ],
    problem:
      "Developers reach for a UUID, ULID or NanoID several times a week, and choosing between them is a real decision: sortable or not, how long, how collision-safe. I wanted one place that generates all of them and explains the trade-offs.",
    built: [
      "Generators for nearly 50 formats, including UUID v1 to v8, ULID, KSUID, Snowflake, NanoID, CUID2, ShortUUID, base encodings and SHA and BLAKE2 hashes.",
      "IDs are generated in the browser, with one-click copy.",
      "Every format has its own page that explains how it works and when to use it.",
      "Built for search: per-page metadata, canonical URLs, structured data, a sitemap and robots rules.",
    ],
    outcome: "Live at randomid.pranitpatil.com on Vercel.",
  },
];

const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";
const monthIndex = (date: string): number => {
  const [mon, year] = date.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(mon) / 3;
};

// Newest first.
projects.sort((a, b) => monthIndex(b.date) - monthIndex(a.date));

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
