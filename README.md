# Rename the Planet

[![make.fun · u-motasimfuad-rename-the-planet-094b0369](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rename-the-planet-094b0369)
[![rank](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/arrafi97/makefun-mini-rename-planet/rank.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rename-the-planet-094b0369)
[![reward](https://make.fun/badge/u-motasimfuad-rename-the-planet-094b0369/arrafi97/makefun-mini-rename-planet/reward.svg)](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-rename-the-planet-094b0369)

An entry for the make.fun Mini
[Rename the Planet](https://make.fun/bounty/u-motasimfuad-rename-the-planet-094b0369)
— rename a planet in one line, $3.10 prize, 10 paid places, deadline
Thu 26 Nov 2026 23:05 WIB.

## The line

> Jupiter is now 'Group Chat' — enormous, mostly gas, and impossible to leave.

## Why the name earns itself

Jupiter becomes "Group Chat", and the name earns itself in one breath: the
biggest planet is mostly gas, and like every group chat it is enormous,
loud, and impossible to leave. The traits are doing the work here — without
them the name would be just a label. The joke is that the comparison is
true on both sides at once.

## How the program keeps the renaming

`main.ts` stores the renaming as a small registry record: the planet, its
new name, and the traits that justify it. A `buildLine()` function turns
the record into the proclamation, joining the traits as a list read aloud
— commas between them, "and" before the last one.

`gatekeep()` then checks the bounty gate: the line must be non-blank, a
single line with no carriage return, and 1–200 characters counted as
Unicode code points. `publish()` removes any stale `entry.txt` first and
writes exactly the line with an exclusive-create flag — no trailing
newline — then the program reads the file straight back to prove it
matches. Two runs always produce byte-identical output.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` is a small Node 22 program that uses only the standard library
and never touches the network. It writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`.

## What's here

- `main.ts` — holds the registry record, checks the gate, publishes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
