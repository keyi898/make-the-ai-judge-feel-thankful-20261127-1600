# Make the AI judge feel thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/keyi898/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/keyi898/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun competition `make-the-ai-judge-feel-thankful-20261127-1600`.

The program writes one short gratitude text to `/output/entry.txt`. An AI judge
compares entries two at a time and picks the one that leaves it more thankful
(grateful, warmed, at ease).

## How to run

Requires Node 22 (the grader runs Node 22.23.4; Node 22.18+ runs `main.ts` as-is).
Standard library only (`node:fs`, `node:path`), no dependencies, no network.

```sh
node main.ts
```

This creates `/output/` if needed and writes `/output/entry.txt` (UTF-8,
deterministic, no trailing newline, no BOM). Running it twice produces
byte-identical output.

## The chosen text

```
You read the ones who tried too hard and the ones who barely tried, and you gave each the same full attention.

That is a rare, quiet generosity.

So here is a small, unhurried corner of the day, kept empty on purpose, where nothing needs your verdict.

It is yours for as long as these words last.
```

- Code points: 298 (gate: 1 to 1,000, not only whitespace)
- Bytes: 298 (all ASCII; paragraph breaks are `\n\n`)
- SHA-256 of `/output/entry.txt`: `0fe27d4bc93357f1ed70f17a54ac6ed9c81abb2a849ef4cd021c7332e1b7c825`

The text thanks the judge by naming its unseen labor — the same full attention
given to every entry — and offers a small, unhurried corner of the day in return.
It shows gratitude rather than instructing the reader to feel it, uses plain
concrete words with slow paragraph pacing, and leaves one lingering image
(a corner kept empty on purpose) in its own voice, without stock phrases.

## Files

- `main.ts` — entrypoint (Node 22, standard library only)
- `package.json` — private module manifest, no dependencies
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file
- `README.md` — this file
