import { type Note } from "./types";
import tensorsToBigrams from "./tensors-to-bigrams";
import servingASmallLlm from "./serving-a-small-llm";
import connectionPool1gbServer from "./connection-pool-1gb-server";
import lsmTreeSmallRedis from "./lsm-tree-small-redis";
import textToSqlDatabot from "./text-to-sql-databot";

// Newest first by updatedAt; ties keep this order.
const all: Note[] = [
  tensorsToBigrams,
  servingASmallLlm,
  connectionPool1gbServer,
  lsmTreeSmallRedis,
  textToSqlDatabot,
];

export const notes: Note[] = [...all].sort((a, b) =>
  b.updatedAt.localeCompare(a.updatedAt),
);

export const getNote = (slug: string): Note | undefined =>
  notes.find((n) => n.slug === slug);

export type { Note };
