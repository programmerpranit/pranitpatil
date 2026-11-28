import React from "react";
import {
  Bars,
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

// Study notes for a planned LLMOps project. No results here yet: every number
// is arithmetic from a model's published shape, not a measurement.

const TOKENS = ["The", "cat", "sat", "on", "the"];
const LAYERS = 4;

const KvGrid = (): JSX.Element => (
  <div className="overflow-x-auto">
    <table className="mx-auto border-separate border-spacing-1.5 font-mono text-[12px]">
      <thead>
        <tr>
          <th className="pr-2 text-left font-normal text-secondary">layer</th>
          {TOKENS.map((t, i) => (
            <th
              key={i}
              className={`px-1 pb-1 font-normal ${
                i === TOKENS.length - 1 ? "text-primary" : "text-ink"
              }`}
            >
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: LAYERS }).map((_, l) => (
          <tr key={l}>
            <td className="pr-2 text-secondary">{l + 1}</td>
            {TOKENS.map((_, i) => {
              const isNew = i === TOKENS.length - 1;
              return (
                <td key={i}>
                  <span
                    className={`flex h-8 w-12 items-center justify-center gap-1 rounded ${
                      isNew
                        ? "border border-primary bg-primary/10 text-ink"
                        : "bg-ink text-paper"
                    }`}
                  >
                    K V
                  </span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
    <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-secondary">
      <span className="inline-flex items-center gap-2">
        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-ink" />
        cached, read again for every new token
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="inline-block h-2.5 w-2.5 rounded-sm border border-primary bg-primary/10" />
        computed once for the new token, then cached
      </span>
    </div>
  </div>
);

const Body = (): JSX.Element => (
  <>
    <Callout label="Status">
      These are study notes for a project I am about to start: take a small
      open model, quantize it, run it on a cloud GPU, manage its KV cache and
      put an API in front of it. The numbers below are worked out from the
      model&apos;s published shape, not measured. I will add real measurements
      as the project runs.
    </Callout>

    <H2>The pipeline</H2>
    <Figure
      n={1}
      caption="The five pieces of serving a model. Most of the engineering is in the middle two: fitting the model in GPU memory and keeping the GPU busy."
    >
      <Flow
        steps={[
          { title: "Pick a model", sub: "small, open weights", tone: "muted" },
          { title: "Quantize", sub: "fewer bits per weight", tone: "accent" },
          { title: "Load on a GPU", sub: "weights + KV cache must fit" },
          { title: "Inference server", sub: "batching, KV cache", tone: "ink" },
          { title: "HTTP API", sub: "streamed tokens" },
        ]}
      />
    </Figure>

    <H2>Memory is the first constraint</H2>
    <P>
      A model&apos;s weights take roughly{" "}
      <Code>parameters × bytes per parameter</Code>. For an 8 billion parameter
      model like Llama 3.1 8B, that is about 16 GB at 16-bit precision, before
      anything else is loaded.
    </P>
    <Figure
      n={2}
      caption="Approximate weight memory for an 8B model at each precision. 4-bit formats also store a scale for each small group of weights, so real files are a bit larger than this."
    >
      <Bars
        rows={[
          { label: "FP16 / BF16 (2 bytes)", value: 16, tone: "ink" },
          { label: "INT8 (1 byte)", value: 8, tone: "plain" },
          { label: "4-bit (half a byte)", value: 4, tone: "accent" },
        ]}
        unit=" GB"
      />
    </Figure>

    <H2>What quantization does</H2>
    <P>
      Quantization stores each weight in fewer bits. Weights are split into
      small groups, each group gets a scale, and each weight becomes a small
      integer that is multiplied back by the scale when it is used. Methods such
      as GPTQ and AWQ choose those values carefully so the model&apos;s outputs
      change as little as possible, and GGUF is the file format llama.cpp uses
      for quantized models.
    </P>
    <Ul
      items={[
        "Gain: a quarter of the memory at 4 bits, and often faster generation, because reading weights from memory is usually the bottleneck.",
        "Cost: some loss of quality, which grows as the bits shrink. The thing to measure is how much, on my own prompts.",
      ]}
    />

    <H2>The KV cache</H2>
    <P>
      A model writes one token at a time, and each new token attends to every
      token before it. Inside attention, every token produces a key and a value
      at every layer. Those do not change once computed, so the server keeps
      them: that store is the KV cache. Without it, each new token would
      recompute keys and values for the entire conversation.
    </P>
    <Figure
      n={3}
      caption="Generating the word after “on”: the new token computes its own key and value at each layer and reads all the earlier ones from the cache."
    >
      <KvGrid />
    </Figure>
    <P>
      The cache grows with every token, for every request in flight. Its size
      per token is{" "}
      <Code>2 × layers × KV heads × head size × bytes</Code>. For Llama 3.1 8B
      that is 2 × 32 × 8 × 128 × 2 bytes, which is 128 KB per token. A single
      8,000-token conversation needs about 1 GB.
    </P>
    <Figure
      n={4}
      caption="A 24 GB GPU, roughly, before activations and runtime overhead. Shrinking the weights is mostly about leaving room for more conversations at once."
    >
      <div className="space-y-6">
        <Lane label="16-bit">
          <Split
            unit=" GB"
            parts={[
              { label: "Weights", value: 16, tone: "ink" },
              { label: "KV cache, about 8 long chats", value: 8, tone: "accent" },
            ]}
          />
        </Lane>
        <Lane label="4-bit">
          <Split
            unit=" GB"
            parts={[
              { label: "Weights", value: 5, tone: "ink" },
              { label: "KV cache, about 19 long chats", value: 19, tone: "accent" },
            ]}
          />
        </Lane>
      </div>
    </Figure>

    <H2>Managing the cache</H2>
    <P>
      Reserving one long block of memory per request wastes most of it, because
      you do not know in advance how long a reply will be. vLLM&apos;s
      PagedAttention borrows the idea of memory pages from operating systems: the
      cache is split into small fixed-size blocks that are handed out as a
      sequence grows and freed when it ends. That is what lets one GPU hold many
      conversations at once.
    </P>
    <P>
      The other half is batching. Continuous batching adds new requests to the
      running batch as soon as others finish, instead of waiting for a whole
      batch to complete, so the GPU stays busy.
    </P>

    <H2>The API and what to measure</H2>
    <P>
      Servers like vLLM expose an OpenAI-compatible HTTP API, so existing
      clients work unchanged, and they stream tokens as they are generated. The
      numbers I plan to track:
    </P>
    <Ul
      items={[
        "Time to first token: mostly the prefill, where the whole prompt is processed in one parallel pass.",
        "Tokens per second, per request and in total: the decode, one token at a time, limited by memory bandwidth.",
        "GPU memory use and how many requests run at once before latency climbs.",
        "Cost per million tokens on the GPU I rent.",
      ]}
    />
  </>
);

const note: Note = {
  slug: "serving-a-small-llm",
  title: "Serving a small LLM: quantization, the KV cache and an API",
  desc: "Study notes on fitting a model in GPU memory, why the KV cache matters and what to measure",
  topic: "LLMOps",
  status: "Study notes, in progress",
  createdAt: "2026-11-28",
  updatedAt: "2026-11-28",
  links: [],
  Body,
};

export default note;
