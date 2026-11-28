import React from "react";
import {
  Box,
  Callout,
  Code,
  Figure,
  Flow,
  H2,
  Lane,
  P,
  Ul,
} from "@/components/notes/kit";
import { type Note } from "./types";

// Facts from github.com/programmerpranit/databot (README, lib/tools.ts,
// lib/db.ts, app/api/chat/route.ts).

const Loop = (): JSX.Element => (
  <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
    <Box title="Question" sub="“Which products sold most last month?”" tone="muted" />
    <span aria-hidden className="text-center text-primary">
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
    </span>
    <Box
      title="Model (GPT-4o-mini)"
      sub="prompt holds the schema, row counts and sample rows"
      tone="ink"
    />
    <div className="md:col-span-3">
      <div className="mx-auto my-1 h-px w-full bg-line md:w-2/3" />
    </div>
    <Box
      title="execute_sql"
      sub="SELECT or WITH only, then run on Postgres"
      tone="accent"
    />
    <span
      aria-hidden
      className="text-center font-mono text-[11px] text-secondary"
    >
      <span className="text-primary">⇄</span> rows, or the error
    </span>
    <Box title="Chart tool" sub="one of 14 chart types, or a table" />
    <div className="md:col-span-3">
      <Box
        title="Answer"
        sub="streamed text with the chart, at most 10 steps in all"
        tone="muted"
      />
    </div>
  </div>
);

const Body = (): JSX.Element => (
  <>
    <Callout>
      DataBot answers questions about a Postgres database in plain English. The
      model never sees the database directly. It gets a description of the
      schema and two tools, one that runs a read-only query and one that draws a
      chart, and it calls them in a loop until it has an answer.
    </Callout>

    <H2>Step one: describe the database</H2>
    <P>
      A model cannot write a good query for tables it has never seen. So when
      you connect, DataBot reads the database first and keeps what it learns
      for the session.
    </P>
    <Figure
      n={1}
      caption="What happens on connect. The session lives in server memory and expires after an hour."
    >
      <Flow
        steps={[
          { title: "Connection string", tone: "muted" },
          { title: "Open a pool", sub: "and test it" },
          { title: "Read the schema", sub: "tables, columns, comments", tone: "accent" },
          { title: "Row counts", sub: "plus 5 sample rows per table" },
          { title: "Session", sub: "in memory, 1 hour", tone: "ink" },
        ]}
      />
    </Figure>
    <P>
      Column comments and sample rows matter more than they look. A column
      called <Code>status</Code> means little on its own. Five real rows showing
      values like <Code>shipped</Code> and <Code>refunded</Code> tell the model
      exactly what to filter on.
    </P>

    <H2>Step two: let the model use tools</H2>
    <Figure
      n={2}
      caption="The agent loop. The model chooses which tool to call; DataBot runs it and hands back the result, including any SQL error so the model can fix its query and try again."
    >
      <Loop />
    </Figure>
    <Ul
      items={[
        <>
          <strong className="font-medium">Self-correction comes free.</strong>{" "}
          If a query fails, the Postgres error goes back to the model as the
          tool result. It reads the error, fixes the query and calls the tool
          again.
        </>,
        <>
          <strong className="font-medium">Charts are tools too.</strong> The
          model picks a chart type and shapes the rows for it, and the browser
          renders the configuration with Recharts.
        </>,
        <>
          <strong className="font-medium">The loop has a ceiling.</strong> The
          agent stops after 10 steps, so a confused model cannot loop forever.
        </>,
      ]}
    />

    <H2>Keeping it read-only</H2>
    <P>
      Letting a model write SQL against a real database needs a guard. Before
      running anything, DataBot checks that the query starts with{" "}
      <Code>SELECT</Code> or <Code>WITH</Code> and rejects it if it contains
      words like <Code>DROP</Code>, <Code>DELETE</Code>, <Code>UPDATE</Code> or{" "}
      <Code>INSERT</Code>.
    </P>
    <Figure
      n={3}
      caption="Two layers of protection. The check in the app catches mistakes early; a database user with read-only rights is what guarantees nothing can change."
    >
      <div className="space-y-4">
        <Lane label="In the app">
          <Box
            title="Query check"
            sub="must start with SELECT or WITH, no write keywords"
            tone="accent"
          />
        </Lane>
        <Lane label="In Postgres">
          <Box
            title="Read-only role"
            sub="the database refuses writes whatever the query says"
            tone="ink"
          />
        </Lane>
      </div>
    </Figure>
    <P>
      A keyword check is a good first line, but it is matching text, not
      understanding SQL. Connecting with a user that only has read permission
      makes the database itself refuse writes, which is the guarantee you want
      when the query author is a model.
    </P>

    <H2>What I would carry into the next one</H2>
    <Ul
      items={[
        "Spend the effort on context: schema, comments and sample rows decide most of the answer quality.",
        "Return errors to the model instead of hiding them. It is usually able to fix its own query.",
        "Cap the steps, and put the hard safety limits in the database, not in the prompt.",
      ]}
    />
  </>
);

const note: Note = {
  slug: "text-to-sql-databot",
  title: "Text to SQL with an agent loop",
  desc: "How DataBot turns a plain-English question into a safe query and a chart",
  topic: "AI",
  createdAt: "2026-11-28",
  updatedAt: "2026-11-28",
  links: [
    { label: "DataBot on GitHub", href: "https://github.com/programmerpranit/databot" },
    { label: "Project write-up", href: "/work/databot" },
  ],
  Body,
};

export default note;
