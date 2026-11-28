import React from "react";
import {
  Bars,
  Callout,
  Code,
  Figure,
  Flow,
  H2,
  P,
  Ul,
} from "@/components/notes/kit";
import { type Note } from "./types";

// Study notes from my own research on tensors, training cost on a laptop and
// the bigram model. Training times are back-of-envelope estimates, not runs.

const Sup = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <sup className="text-[0.7em]">{children}</sup>
);

const Pre = ({ children }: { children: string }): JSX.Element => (
  <pre className="reveal mt-6 overflow-x-auto rounded-lg border border-line bg-surface px-4 py-4 font-mono text-[13px] leading-relaxed text-ink md:px-5">
    <code>{children}</code>
  </pre>
);

// ---------- Fig 1: tensor ranks ----------

const Cells = ({
  rows,
  cols,
  tone = "ink",
}: {
  rows: number;
  cols: number;
  tone?: "ink" | "accent";
}): JSX.Element => (
  <div
    className="grid gap-[3px]"
    style={{ gridTemplateColumns: `repeat(${cols}, 1.1rem)` }}
  >
    {Array.from({ length: rows * cols }).map((_, i) => (
      <span
        key={i}
        className={`block h-[1.1rem] w-[1.1rem] rounded-[3px] ${
          tone === "ink" ? "bg-ink" : "border border-primary bg-primary/10"
        }`}
      />
    ))}
  </div>
);

const Rank = ({
  rank,
  name,
  shape,
  children,
}: {
  rank: number;
  name: string;
  shape: string;
  children: React.ReactNode;
}): JSX.Element => (
  <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-surface px-3 py-4">
    <div className="flex h-24 items-center justify-center">{children}</div>
    <p className="text-[15px] font-medium text-ink">
      Rank {rank}: {name}
    </p>
    <p className="font-mono text-xs text-secondary">shape {shape}</p>
  </div>
);

const TensorRanks = (): JSX.Element => (
  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
    <Rank rank={0} name="scalar" shape="()">
      <Cells rows={1} cols={1} tone="accent" />
    </Rank>
    <Rank rank={1} name="vector" shape="(3,)">
      <Cells rows={1} cols={3} />
    </Rank>
    <Rank rank={2} name="matrix" shape="(3, 4)">
      <Cells rows={3} cols={4} />
    </Rank>
    <Rank rank={3} name="stack" shape="(3, 3, 3)">
      <div className="relative h-[4.6rem] w-[5.2rem]">
        {[0, 1, 2].map((d) => (
          <div
            key={d}
            className="absolute"
            style={{ left: `${(2 - d) * 0.6}rem`, top: `${d * 0.6}rem` }}
          >
            <div
              className="grid gap-[3px] rounded-[4px] bg-paper p-[2px]"
              style={{ gridTemplateColumns: "repeat(3, 0.95rem)" }}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className={`block h-[0.95rem] w-[0.95rem] rounded-[3px] ${
                    d === 2 ? "bg-ink" : d === 1 ? "bg-ink/60" : "bg-ink/30"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Rank>
  </div>
);

// ---------- Fig 4: pairs from ".emma." ----------

const WORD = [".", "e", "m", "m", "a", "."];

const Pairs = (): JSX.Element => (
  <div className="overflow-x-auto">
    <div className="mx-auto w-max">
      <div className="flex gap-2">
        {WORD.map((c, i) => (
          <span
            key={i}
            className={`flex h-11 w-11 items-center justify-center rounded-md font-mono text-lg ${
              c === "."
                ? "border border-line bg-surface text-secondary"
                : "bg-ink text-paper"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-2 pl-[1.625rem]">
        {WORD.slice(0, -1).map((c, i) => (
          <span
            key={i}
            className="flex h-9 w-11 items-center justify-center rounded-md border border-primary bg-primary/10 font-mono text-[13px] text-ink"
          >
            {c}
            {WORD[i + 1]}
          </span>
        ))}
      </div>
      <p className="mt-3 text-center font-mono text-xs text-secondary">
        each pair adds 1 to N[current][next]
      </p>
    </div>
  </div>
);

// ---------- Fig 5 and 6: counts from a names list ----------

const ALPHA = ".abcdefghijklmnopqrstuvwxyz";

// A couple of hundred common first names, enough to show the pattern.
const NAMES = (
  "emma olivia ava isabella sophia charlotte mia amelia harper evelyn abigail emily " +
  "elizabeth mila ella avery sofia camila aria scarlett victoria madison luna grace " +
  "chloe penelope layla riley zoey nora lily eleanor hannah lillian addison aubrey " +
  "ellie stella natalie zoe leah hazel violet aurora savannah audrey brooklyn bella " +
  "claire skylar lucy paisley everly anna caroline nova genesis emilia kennedy " +
  "samantha maya willow kinsley naomi aaliyah elena sarah ariana allison gabriella " +
  "alice madelyn cora ruby eva serenity autumn adeline hailey gianna valentina isla " +
  "eliana quinn nevaeh ivy sadie piper lydia alexa josephine emery julia delilah " +
  "arianna vivian kaylee sophie brielle madeline noah liam oliver elijah james " +
  "william benjamin lucas henry theodore jack levi alexander jackson mateo daniel " +
  "michael mason sebastian ethan logan owen samuel jacob asher aiden john joseph " +
  "wyatt david leo luke julian hudson grayson matthew ezra gabriel carter isaac " +
  "jayden luca anthony dylan lincoln thomas maverick elias josiah charles caleb " +
  "christopher ezekiel miles jaxon isaiah andrew joshua nathan nolan adrian cameron " +
  "santiago eli aaron ryan angel cooper waylon easton kai christian landon colton " +
  "roman axel brooks jonathan robert jameson ian everett greyson wesley jeremiah " +
  "hunter leonardo jordan jose bennett silas nicholas parker beau weston austin " +
  "connor carson dominic xavier"
).split(" ");

const COUNTS: number[][] = (() => {
  const n = Array.from({ length: 27 }, () => Array<number>(27).fill(0));
  for (const name of NAMES) {
    const s = `.${name}.`;
    for (let i = 0; i < s.length - 1; i++) {
      n[ALPHA.indexOf(s[i])][ALPHA.indexOf(s[i + 1])] += 1;
    }
  }
  return n;
})();

const MAX = Math.max(...COUNTS.flat());

const Heatmap = (): JSX.Element => (
  <div className="overflow-x-auto">
    <div
      className="mx-auto grid min-w-[19rem] max-w-[36rem] gap-px font-mono text-[9px] text-secondary md:text-[10px]"
      style={{ gridTemplateColumns: "repeat(28, minmax(0, 1fr))" }}
      role="img"
      aria-label="A 27 by 27 grid of counts. Rows are the current character, columns the next. Darker cells are pairs seen more often."
    >
      <span />
      {[...ALPHA].map((c) => (
        <span key={c} className="text-center leading-4">
          {c}
        </span>
      ))}
      {COUNTS.map((row, r) => (
        <React.Fragment key={r}>
          <span className="text-center leading-none">{ALPHA[r]}</span>
          {row.map((v, c) => (
            <span
              key={c}
              title={`${ALPHA[r]} → ${ALPHA[c]}: ${v}`}
              className={`block aspect-square rounded-[2px] ${
                v === 0 ? "bg-surface" : "bg-primary"
              }`}
              style={
                v === 0
                  ? undefined
                  : { opacity: 0.15 + 0.85 * Math.sqrt(v / MAX) }
              }
            />
          ))}
        </React.Fragment>
      ))}
    </div>
  </div>
);

// Row "." normalized with +1 smoothing: which letter a name starts with.
const START_ROWS = (() => {
  const row = COUNTS[0];
  const total = row.reduce((a, b) => a + b, 0) + 27;
  return row
    .map((v, i) => ({ c: ALPHA[i], p: ((v + 1) / total) * 100 }))
    .filter((x) => x.c !== ".")
    .sort((a, b) => b.p - a.p)
    .slice(0, 6)
    .map((x, i) => ({
      label: `. → ${x.c}`,
      value: Math.round(x.p * 10) / 10,
      tone: i === 0 ? ("accent" as const) : ("ink" as const),
    }));
})();

// ---------- Body ----------

const Body = (): JSX.Element => (
  <>
    <Callout label="Status">
      Study notes from my own reading, on the way to training a small GPT-2
      style model. The training times are back-of-envelope estimates from
      published numbers, not runs on my machine. A short benchmark that measures
      tokens per second is the real test, and I will add it here.
    </Callout>

    <H2>What a tensor is</H2>
    <P>
      In machine learning a tensor is an n-dimensional array of numbers.
      Inputs, weights, activations and outputs are all tensors. The{" "}
      <strong>rank</strong> is how many dimensions it has, and the{" "}
      <strong>shape</strong> is how long each one is.
    </P>
    <Figure
      n={1}
      caption="Each rank adds one dimension. A colour image is (height, width, 3), and a batch of 32 images is (32, height, width, 3)."
    >
      <TensorRanks />
    </Figure>
    <P>
      A framework tensor in PyTorch or TensorFlow does three things a plain
      array does not:
    </P>
    <Ul
      items={[
        "It can live on a GPU, where operations like matrix multiplication run across thousands of cores at once.",
        "It supports autograd: the framework records each operation so it can compute gradients for backpropagation. That is how a model learns.",
        <>
          It has one dtype for all its numbers, such as <Code>float32</Code>,{" "}
          <Code>float16</Code> / <Code>bfloat16</Code> or <Code>int8</Code>.
        </>,
      ]}
    />

    <H2>Where tensors show up in an LLM</H2>
    <Ul
      items={[
        <>
          <strong>Embeddings:</strong> 10 tokens, each a 4,096-number vector,
          make a <Code>(10, 4096)</Code> tensor. A batch of 8 sentences is{" "}
          <Code>(8, 10, 4096)</Code>.
        </>,
        <>
          <strong>Weights:</strong> a 7B model is about 7 billion numbers spread
          across its layers&apos; weight tensors.
        </>,
        <>
          <strong>Quantization:</strong> storing those weights as{" "}
          <Code>int8</Code> or <Code>int4</Code> instead of 2-byte{" "}
          <Code>float16</Code> shrinks memory 2 to 4 times.
        </>,
        <>
          <strong>KV cache:</strong> roughly{" "}
          <Code>(layers, 2, batch, heads, seq_len, head_dim)</Code>, and it
          grows with every token in the sequence.
        </>,
      ]}
    />

    <H2>How long training takes on a laptop</H2>
    <P>
      Training costs roughly <Code>6 × parameters × tokens</Code> floating-point
      operations. The Chinchilla rule of thumb is about 20 training tokens per
      parameter, so a 200M-parameter model wants about 4B tokens: 6 × 200M ×
      4B ≈ 4.8 × 10<Sup>18</Sup> FLOPs.
    </P>
    <P>
      The base M4 GPU peaks around 4 TFLOPS. PyTorch on Apple&apos;s MPS backend
      typically reaches a quarter to a third of that, call it 1.2 TFLOPS, or
      about 1,000 to 2,000 tokens a second. A fanless MacBook Air also slows
      itself down over a multi-day run.
    </P>
    <Figure
      n={2}
      caption="Estimated time for a 200M-parameter model on a MacBook Air M4 (24 GB), by amount of training data. Upper end of each range, in days."
    >
      <Bars
        unit=" days"
        rows={[
          {
            label: "100M tokens",
            value: 2,
            tone: "plain",
            note: "toy model, basic grammar: 1 to 2 days",
          },
          {
            label: "500M tokens",
            value: 8,
            tone: "plain",
            note: "coherent simple stories (TinyStories): 5 to 8 days",
          },
          {
            label: "1B tokens",
            value: 14,
            tone: "ink",
            note: "a usable small model: about 2 weeks",
          },
          {
            label: "4B tokens",
            value: 56,
            tone: "accent",
            note: "Chinchilla-optimal: 6 to 8 weeks",
          },
        ]}
      />
    </Figure>
    <P>
      Memory is not the problem. Weights, gradients and AdamW state come to
      about 3.2 GB in fp32, which fits in 24 GB with a modest batch and gradient
      accumulation. Compute is the bottleneck.
    </P>

    <H2>And GPT-2 Small?</H2>
    <P>
      GPT-2 Small has 124M parameters. The original recipe, as reproduced in
      Karpathy&apos;s llm.c, trains on about 10B tokens: 7.4 ×
      10<Sup>18</Sup> FLOPs. That is roughly 70 to 90 days nonstop on the Air,
      against about 90 minutes on eight A100s.
    </P>
    <P>
      The community nanoGPT speedrun reaches the same quality with under 1B
      tokens, using the Muon optimizer and other tricks. That brings it to
      about 1 to 2 weeks on the Air, though parts of that code are built for
      NVIDIA GPUs and would need porting to MPS or MLX.
    </P>
    <Figure
      n={3}
      caption="The plan that comes out of the arithmetic: learn on the laptop, train for real on a rented GPU, and use the laptop for what it is good at."
    >
      <Flow
        steps={[
          {
            title: "Tiny model locally",
            sub: "10–30M params, nanoGPT, overnight",
            tone: "muted",
          },
          {
            title: "Real run in the cloud",
            sub: "one H100 for a few hours",
            tone: "accent",
          },
          {
            title: "Mac for the rest",
            sub: "inference and LoRA fine-tuning with MLX",
            tone: "ink",
          },
        ]}
      />
    </Figure>

    <H2>The bigram model</H2>
    <P>
      The simplest language model there is, and the first step toward GPT-2. It
      predicts the next character from the current one only. Trained on a list
      of names, the whole recipe is five steps.
    </P>
    <Figure
      n={4}
      caption="Wrap each name in “.” to mark its start and end, then slide a two-character window along it."
    >
      <Pairs />
    </Figure>
    <Figure
      n={5}
      caption="From data to a model you can sample from. The count table is highlighted because it is the whole model."
    >
      <Flow
        steps={[
          { title: "1. Data", sub: "names, wrapped in .", tone: "muted" },
          { title: "2. Pairs", sub: "2-character sliding window" },
          {
            title: "3. Count",
            sub: "N[cur][next] += 1 in a 27 × 27 tensor",
            tone: "accent",
          },
          { title: "4. Normalize", sub: "P = (N + 1) / row sum" },
          { title: "5. Sample", sub: "start at ., draw until .", tone: "ink" },
        ]}
      />
    </Figure>
    <P>
      The 27 × 27 count table covers 26 letters plus the dot, so the model is
      729 numbers with no layers and no neurons. Here it is for about two
      hundred common first names.
    </P>
    <Figure
      n={6}
      caption="Count table N. Rows are the current character, columns the next one. Darker means the pair appears more often. The top row is how names start and the first column is how they end."
    >
      <Heatmap />
    </Figure>
    <P>
      Normalizing a row turns counts into probabilities for the next
      character. Adding 1 to every count first (smoothing) means no pair gets
      0%, which would otherwise make the loss infinite for an unseen pair.
    </P>
    <Figure
      n={7}
      caption="The top row normalized: the most likely first letters for this names list, in percent."
    >
      <Bars
        rows={START_ROWS}
        unit="%"
        format={(v) => v.toFixed(1)}
      />
    </Figure>

    <H2>Scoring it</H2>
    <P>
      The model is scored by the average negative log-likelihood (NLL) of the
      pairs in the data. Lower is better. Guessing uniformly among 27
      characters scores ln(27) ≈ 3.30, and a bigram model on names gets to about
      2.45.
    </P>
    <Callout label="The limitation">
      One character of memory. After an <Code>a</Code>, the model cannot tell
      whether the name so far is “emma” or “isabella”, so its samples sound
      name-ish but are often nonsense.
    </Callout>

    <H2>The same model as a neural net</H2>
    <P>
      You can learn the same table with gradient descent instead of counting.
      One-hot encode the current character and multiply by a 27 × 27 weight
      matrix <Code>W</Code>, which is the same as looking up a row. Softmax
      gives probabilities, and training minimizes cross-entropy. <Code>W</Code>{" "}
      ends up close to the log of the count table.
    </P>
    <Pre>{`import torch, torch.nn.functional as F

# xs, ys: tensors of character indices for every (current, next) pair
W = torch.randn(27, 27, requires_grad=True)
for step in range(200):
    logits = W[xs]                       # row lookup = one_hot(xs) @ W
    loss = F.cross_entropy(logits, ys)   # softmax + NLL in one call
    W.grad = None
    loss.backward()
    W.data -= 50 * W.grad                # plain gradient descent`}</Pre>
    <P>
      That ties it back to tensors: <Code>W</Code> is a rank-2 tensor, and
      training nudges it until each row matches the data.
    </P>

    <H2>From bigram to GPT-2</H2>
    <Figure
      n={8}
      caption="Each step gives the model more context. Karpathy's makemore series builds this ladder in code, starting from this exact bigram model."
    >
      <Flow
        steps={[
          { title: "Bigram", sub: "1 character of context", tone: "accent" },
          { title: "N-gram", sub: "2–3 characters, table grows as 27ⁿ" },
          { title: "MLP", sub: "learned embeddings over several characters" },
          {
            title: "Transformer",
            sub: "attention over every earlier token (GPT-2)",
            tone: "ink",
          },
        ]}
      />
    </Figure>
  </>
);

const note: Note = {
  slug: "tensors-to-bigrams",
  title: "Tensors, training time on a laptop and the bigram model",
  desc: "Study notes on what a tensor is, how long a small GPT-2 style model takes to train on a MacBook Air M4, and the simplest language model there is",
  topic: "Machine learning",
  status: "Study notes",
  createdAt: "2026-11-28",
  updatedAt: "2026-11-28",
  links: [],
  Body,
};

export default note;
