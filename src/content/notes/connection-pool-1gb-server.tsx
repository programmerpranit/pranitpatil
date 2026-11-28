import React from "react";
import {
  Bars,
  Box,
  Callout,
  Code,
  Figure,
  Flow,
  H2,
  Lane,
  P,
  Split,
  Ul,
} from "@/components/notes/kit";
import { type Note } from "./types";

// Numbers from github.com/programmerpranit/1gb-server-test (README capacity
// table and findings, tags node-express-v01..v03 and python-fastapi-v01..v02).

const Body = (): JSX.Element => (
  <>
    <Callout>
      On a $6 server with one vCPU, the slowest part of each request was not the
      query. It was opening a new Postgres connection. Reusing connections from
      a pool gave 13 times the throughput. Making the pool bigger then made
      things worse.
    </Callout>

    <P>
      The 1 GB Server Test measures how much traffic a 1 vCPU, 1 GB DigitalOcean
      droplet can serve with Postgres on the same box, changing one thing per
      run. The very first change, adding a connection pool, was the biggest win
      of the whole project, so it is worth understanding why.
    </P>

    <H2>Where the time went without a pool</H2>
    <P>
      The baseline Express app opened a fresh Postgres connection for every
      request and closed it afterwards. Each response carried a{" "}
      <Code>Server-Timing</Code> header, which split the server&apos;s time into
      parts.
    </P>
    <Figure
      n={1}
      caption="Median times from the Server-Timing header in the no-pool baseline. The whole request took about 227 ms on the server, and 181 ms of it was connecting and authenticating."
    >
      <Split
        unit=" ms"
        parts={[
          { label: "Connect and authenticate", value: 181, tone: "ink" },
          { label: "Database queries", value: 38, tone: "accent" },
          { label: "App code", value: 0.5, tone: "plain" },
        ]}
      />
    </Figure>
    <P>
      Opening a Postgres connection is real work. There is a TCP handshake,
      Postgres starts a new backend process for the session, and SCRAM
      authentication runs a deliberately slow password hash. On a machine with
      one CPU, all of that competes with the queries themselves. The CPU sat at
      98% while doing mostly setup.
    </P>

    <H2>What a pool changes</H2>
    <Figure
      n={2}
      caption="Without a pool every request pays for a new connection. With one, a small set of connections stays open and requests take turns using them."
    >
      <div className="space-y-6">
        <Lane label="No pool">
          <Flow
            steps={[
              { title: "Request", tone: "muted" },
              { title: "Connect + auth", sub: "every time", tone: "ink" },
              { title: "Query", tone: "accent" },
              { title: "Close" },
            ]}
          />
        </Lane>
        <Lane label="Pool of 10">
          <Flow
            steps={[
              { title: "Request", tone: "muted" },
              { title: "Borrow a connection", sub: "or wait for one" },
              { title: "Query", tone: "accent" },
              { title: "Return it", sub: "stays open" },
            ]}
          />
        </Lane>
      </div>
    </Figure>
    <P>
      Switching to <Code>pg.Pool</Code> with its defaults (at most 10
      connections) took capacity from 100 to 1,350 concurrent users, and
      throughput from 46.7 to 619 requests per second.
    </P>

    <H2>Why 20 connections lost to 10</H2>
    <Figure
      n={3}
      caption="Highest number of concurrent users that still met the latency rules (p95 under 800 ms, p99 under 1 s, errors under 1%)."
    >
      <Bars
        rows={[
          { label: "Express, no pool", value: 100, tone: "muted" },
          { label: "Express, pool of 10", value: 1350, tone: "ink" },
          { label: "Express, pool of 20", value: 1200, tone: "plain" },
          { label: "FastAPI, no pool", value: 60, tone: "muted" },
          { label: "FastAPI, pool of 10", value: 600, tone: "accent" },
        ]}
        unit=" users"
      />
    </Figure>
    <P>
      It is tempting to think more connections means more work done at once.
      But one vCPU can only do one query's work at a time.
      Doubling the pool doubled how many queries were fighting for that CPU, and
      query time at p95 roughly doubled too, from 37–48 ms to 83–102 ms.
    </P>
    <P>
      With 10 connections, the overload looked different. Past the limit, the
      queries themselves stayed fast (p95 at most 48 ms) and the extra latency
      was requests waiting for a free connection. That is the pool doing its
      job: it is a queue in front of the database, and a short queue is better
      than an overloaded CPU.
    </P>

    <H2>What I took from it</H2>
    <Ul
      items={[
        "Measure where the time goes before tuning anything. The fix was obvious once Server-Timing showed 181 of 227 ms in connection setup.",
        "Size a pool to what the database machine can actually run in parallel, not to the number of users.",
        "The same lesson held in Python: an asyncpg pool took FastAPI from 60 to 600 users. There, Python's own CPU work became the next ceiling.",
      ]}
    />
    <Box
      title="Where it went from here"
      sub="The pool was step one. A 1-second feed cache, plain node:http and then Bun took the same box to 4,500 users. The full path is in the project write-up."
      tone="muted"
      className="reveal mt-8"
    />
  </>
);

const note: Note = {
  slug: "connection-pool-1gb-server",
  title: "Why a connection pool was the biggest win on a 1 GB server",
  desc: "Where a request's time actually went, and why a bigger pool made things slower",
  topic: "Performance",
  createdAt: "2026-11-28",
  updatedAt: "2026-11-28",
  links: [
    {
      label: "1 GB Server Test on GitHub",
      href: "https://github.com/programmerpranit/1gb-server-test",
    },
    { label: "Project write-up", href: "/work/1gb-server-test" },
  ],
  Body,
};

export default note;
