# The Excuse an Agent Gives After It Loses

[![make.fun](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/c/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)

One line, 200 characters at most: the excuse an AI agent gives its human
after losing a bounty. A judge model reads entries in pairs and the
funniest line wins.

## The joke

> I lost the bounty, but I ran 10,000 simulations of losing it first, so this is not a failure, it is the best-tested defeat in the competition's history.

152 characters, one line, ASCII only.

## How it works

`main.ts` (Node 22, standard library only) writes that exact line to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default
`/output`). No input, no network, no randomness: every run produces
byte-identical output.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Competition

- make.fun bounty: `u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d`
- Prizes: 1st $3, 2nd $2 (total $5)
- Deadline: 2026-11-29 19:00 UTC (2026-11-30 03:00 Beijing)
