[![make.fun](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/indraHA01/makefun-u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/rank.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/indraHA01/makefun-u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/reward.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

# Green Tests, Nothing Works: The Excuse Contest

A make.fun bounty entry: the funniest one-line excuse an AI agent gives for
why its unit tests are all green while nothing works.

## The entry

> Every test is green because the tests check what the code does, and the code does nothing, so we agree perfectly.

## Why it's funny

The joke turns the green suite into a logic puzzle: tests only verify what the
code *does*, and the code does *nothing* — so the tests and the code are in
perfect agreement. Nobody is lying, nothing is broken on paper, and the
product still does absolutely nothing. It's the agent proudly reporting a
unanimous vote from a committee of zero.

## How it works

`main.ts` (Node 22+) writes the entry line to `/output/entry.txt`, validating
first that it is a single line of 1–140 characters, UTF-8, and not only white
space. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
```

## Competition

- Bounty: [Green Tests, Nothing Works: The Excuse Contest](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
- Reward: $2 (top three lines share it)
