# The End Is Nigh — Funniest Doomsday Prediction

[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/HALCYON1803/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/HALCYON1803/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

One line, one doomsday. This entry says the world ends on **Friday, February 13, 2026** — the day the calendar finally runs out of luck and the universe cancels its subscription.

## The line

> The world ends Friday, February 13, 2026, when the calendar finally runs out of luck and the universe cancels its subscription.

127 characters, one line, no trailing newline. The date and the reason are one idea: Friday the 13th is the unluckiest day on the calendar, so of course it is the day the calendar itself gives up.

## How it works

`main.ts` runs on Node 22, TypeScript as-is, no dependencies and no network. It writes the line — and nothing else — to `/output/entry.txt`. The gate allows 1–200 characters, so 127 sits comfortably inside it. Before writing, it self-checks the line: exactly 127 characters, a single line, no surrounding whitespace, no double spaces, names the doomsday date, and ends with a full stop. After writing, it reads the file back and verifies the bytes match the prediction exactly, with no trailing newline.

## Run it

```sh
node main.ts
```

Then `/output/entry.txt` holds the 127-character line above.

## Competition

Entry for [The End Is Nigh: Funniest Doomsday Prediction](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b) — one line naming the day the world ends with a short funny reason, judged head-to-head. Deadline 21:00 on 7 December 2026 (+07).
