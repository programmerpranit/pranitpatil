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

// Facts from github.com/programmerpranit/redis (README, storage/*.go, ISSUES.md).

const SSTables = (): JSX.Element => (
  <div className="flex flex-wrap gap-2">
    {["sstable-3", "sstable-2", "sstable-1", "sstable-0"].map((name, i) => (
      <Box
        key={name}
        title={name}
        sub={`${i + 3}${i === 0 ? " · newest" : i === 3 ? " · oldest" : ""}`}
        tone="muted"
        className="min-w-[6.5rem] flex-1"
      />
    ))}
  </div>
);

const FileLayout = (): JSX.Element => (
  <div className="mx-auto max-w-sm overflow-hidden rounded-lg border border-ink font-mono text-[13px]">
    <div className="border-b border-ink bg-paper px-4 py-3">
      <p className="text-ink">Data</p>
      <p className="mt-1 text-secondary">
        entry · entry · entry … sorted by key
      </p>
    </div>
    <div className="border-b border-ink bg-primary/10 px-4 py-3">
      <p className="text-ink">Index</p>
      <p className="mt-1 text-secondary">key → byte offset of its entry</p>
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-1 bg-ink px-4 py-3 text-paper">
      <p className="col-span-2">Footer</p>
      <p className="text-paper/70">index offset</p>
      <p className="text-right">8 B</p>
      <p className="text-paper/70">entry count</p>
      <p className="text-right">4 B</p>
      <p className="text-paper/70">version</p>
      <p className="text-right">4 B</p>
      <p className="text-paper/70">magic number</p>
      <p className="text-right">4 B</p>
    </div>
  </div>
);

const Body = (): JSX.Element => (
  <>
    <Callout>
      An LSM tree never edits data in place. Every write is appended to a log
      and put in a sorted table in memory. When that table fills up it is
      written to disk as one sorted, read-only file. Reads check the newest data
      first, and a background merge keeps the number of files small.
    </Callout>

    <P>
      I built Small-Redis to understand how a storage engine stays fast on
      writes and still survives a crash. It speaks Redis&apos;s wire protocol
      (RESP), so <Code>redis-cli</Code> works against it, and it stores data in
      a log-structured merge tree, the design behind LevelDB, RocksDB and
      Cassandra. These are my notes on how the pieces fit.
    </P>

    <H2>Why not just update a file in place?</H2>
    <P>
      Overwriting a value means finding where it lives on disk and rewriting
      that spot. Lots of small writes scattered across a file are slow, and a
      crash halfway through one can leave the file broken. An LSM tree turns
      every write into an append, which disks handle well, and pays for it
      later with a background merge.
    </P>

    <H2>The write path</H2>
    <Figure
      n={1}
      caption="A SET in Small-Redis. The client gets its OK after step 2; flushing happens in the background."
    >
      <Flow
        steps={[
          { title: "SET user:1 Alice", sub: "parsed from RESP", tone: "ink" },
          {
            title: "Append to WAL",
            sub: "wal.log: time|SET|key|value",
            via: "1",
          },
          {
            title: "Insert in memtable",
            sub: "sorted slice, binary search",
            tone: "accent",
            via: "2",
          },
          {
            title: "Full? Freeze it",
            sub: "becomes the immutable memtable",
            via: "3",
          },
          {
            title: "Flush to disk",
            sub: "new sstable-N.db file",
            tone: "muted",
            via: "4",
          },
        ]}
      />
    </Figure>
    <Ul
      items={[
        <>
          <strong className="font-medium">The WAL comes first.</strong> Each
          write is a line in <Code>wal.log</Code> before it touches memory, so a
          crash loses nothing that was acknowledged. On startup the log is
          replayed.
        </>,
        <>
          <strong className="font-medium">The memtable is just sorted.</strong>{" "}
          In Small-Redis it is a sorted slice with binary search. Production
          engines usually use a skip list, but the job is the same: keep keys in
          order so the flush can write them out in one pass.
        </>,
        <>
          <strong className="font-medium">Rotation keeps writes moving.</strong>{" "}
          A full memtable is frozen and a fresh one takes new writes, while a
          goroutine writes the frozen one to disk.
        </>,
      ]}
    />

    <H2>What is inside an SSTable</H2>
    <P>
      An SSTable (sorted string table) is never modified after it is written.
      That is what makes it safe to read without locks and easy to merge.
    </P>
    <Figure
      n={2}
      caption="The layout of one SSTable file in Small-Redis. Opening a file reads the footer first, then the index, so a lookup can seek straight to one entry."
    >
      <FileLayout />
    </Figure>

    <H2>The read path</H2>
    <P>
      Because the same key can exist in several places, a read has to look from
      newest to oldest and stop at the first match.
    </P>
    <Figure
      n={3}
      caption="A GET looks in the numbered order: memory first, then each SSTable from newest to oldest. The first version found is the answer."
    >
      <div className="space-y-4">
        <Lane label="Memory">
          <div className="grid gap-2 sm:grid-cols-2">
            <Box title="Memtable" sub="1 · checked first" tone="accent" />
            <Box title="Immutable memtable" sub="2 · being flushed" />
          </div>
        </Lane>
        <Lane label="Disk">
          <SSTables />
        </Lane>
      </div>
    </Figure>
    <P>
      Deletes are writes too. A <Code>DEL</Code> stores a tombstone, a marker
      that says the key is gone. For that to work, finding a tombstone has to
      end the search, or an older value further down would come back to life.
    </P>

    <H2>Compaction</H2>
    <P>
      Every flush adds a file, and every extra file is one more place a read
      might have to look. Compaction merges them back down.
    </P>
    <Figure
      n={4}
      caption="Small-Redis compacts once there are five SSTables: merge them, keep the newest version of each key, drop tombstones, write one new file and delete the old ones."
    >
      <Flow
        steps={[
          { title: "5 SSTables", sub: "duplicates and tombstones", tone: "muted" },
          { title: "Merge by key", sub: "newest version wins", via: "read all" },
          { title: "Drop tombstones", sub: "deleted keys disappear", tone: "accent" },
          { title: "1 SSTable", sub: "old files deleted", tone: "ink", via: "write" },
        ]}
      />
    </Figure>

    <H2>The trade-off in one line</H2>
    <P>
      An LSM tree buys cheap writes with more expensive reads (several places to
      check) and extra background work (compaction rewrites data that was
      already on disk). Real engines add Bloom filters, to skip files that
      cannot hold a key, and levelled compaction, to bound how many files a read
      touches.
    </P>

    <H2>What I would fix next</H2>
    <P>
      I keep an issues log in the repo from reviewing my own code. The top
      items:
    </P>
    <Ul
      items={[
        "The read path skips the store's lock, so a GET can race with a memtable rotation.",
        "WAL recovery calls SET and DEL without holding the lock.",
        "Rotation waits a fixed 100 ms if the previous flush is still running. A flush queue would be the proper fix.",
      ]}
    />
  </>
);

const note: Note = {
  slug: "lsm-tree-small-redis",
  title: "How an LSM tree keeps writes fast",
  desc: "Write path, SSTables, reads and compaction, from building a Redis-compatible store in Go",
  topic: "Databases",
  createdAt: "2026-11-28",
  updatedAt: "2026-11-28",
  links: [
    { label: "Small-Redis on GitHub", href: "https://github.com/programmerpranit/redis" },
    { label: "Project write-up", href: "/work/small-redis" },
  ],
  Body,
};

export default note;
