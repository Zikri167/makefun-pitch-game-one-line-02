# Last Word Leap

[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Zikri167/makefun-pitch-game-one-line-02/rank.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Zikri167/makefun-pitch-game-one-line-02/reward.svg)](https://make.fun/bounties/u-shino-pitch-a-game-in-one-line-a0014c57)

Last Word Leap: Speak a word and it hardens into a step over the void, but you can never speak that word again.

Each crossing asks you to spend language itself: say a word aloud and it turns solid beneath your feet just long enough to step forward. The cost never resets, because every word you spend leaves your vocabulary for good. Safe words run out fast, so each gap forces a harder choice about which part of your voice to give up next.

## Run it

```sh
MAKEFUN_OUTPUT_DIR="$PWD/test-out" node main.ts
cat test-out/entry.txt
```

## How it works

The program validates the pitch before writing anything, rejecting text outside 1-140 characters, text with a newline, non-ASCII text, or whitespace-only text. It then creates the output directory from `MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR` and then `/output`, and writes `entry.txt` as UTF-8 with no trailing newline. It uses only the Node.js standard library (`node:fs` and `node:path`), so it runs deterministically and fully offline.
