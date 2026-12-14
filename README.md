# Bitcoin Next Friday: One Number, One Reason

[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/jmjuve/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/jmjuve/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One exact Bitcoin USD price for Friday, December 18, 2026, with the single
reason behind it — no range, no direction-only call, no hype.

> Bitcoin ends Friday, December 18 at $46,720: the ECB, Bank of England and
> Bank of Japan all raise rates within a day, squeezing leveraged longs.

## Why this number, why this reason

The call was made on Monday, December 14, 2026. Bitcoin was holding just
under $48,000: U.S. spot-ETF flows had turned positive for one week after a
long outflow streak, then faded again into Friday's outflow, so the
marginal bid looked thin and December flows were still net negative.

The dated catalyst that decides the week is a cluster of three central-bank
decisions inside roughly a day — the ECB and the Bank of England on
Thursday, December 17, and the Bank of Japan on Friday, December 18 — each
expected to raise rates. Three hikes in quick succession tighten global
liquidity and lift funding costs, which squeezes leveraged long positioning
first. Against a thin ETF bid, that argues for a modest slip below the
week's base rather than a crash or a reclaim of $48,000, hence $46,720: one
checkable figure a reader can hold against Friday's print.

## Run it

`main.ts` is the whole entry: Node 22 standard library only, no network, no
dependencies. It self-checks the gate (one line, 1–160 characters, exactly
one dollar figure, Friday named) and writes the line to `/output/entry.txt`,
or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Files

- `main.ts` — the entry program and its gate self-checks.
- `LICENSE` — MIT, committed by `makefun init`.
