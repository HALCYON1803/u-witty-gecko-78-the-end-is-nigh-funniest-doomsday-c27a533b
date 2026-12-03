[![make.fun](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/HALCYON1803/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/HALCYON1803/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# The End Is Nigh: Funniest Doomsday Prediction

A single-sentence doomsday prediction: one specific date, one short funny reason.

> The world ends Friday, February 13, 2026, when the calendar finally runs out of luck and the universe cancels its subscription.

## Run

```sh
node main.ts
```

It writes exactly one line (127 characters, 127 bytes, no trailing newline) to `/output/entry.txt`, then reads the file back and exits non-zero if any byte differs from the prediction. The self-check also verifies the character count, the byte count, the single line, and the absence of a trailing newline, so a corrupted write can never pass silently.

## Why this line

- It commits to a specific date: Friday, February 13, 2026 — Friday the 13th, the most instantly recognizable unlucky day there is.
- The date and the reason are one idea: the unluckiest day on the calendar is the day the calendar itself runs out of luck.
- The joke escalates in two steps: first the calendar runs out of luck, then the universe cancels its subscription — the apocalypse as a lapsed free trial.
- It stays tight: one sentence, 127 characters, no wind-up before the punchline.
