# Release Notes From Real Life — Tab Hoarding v1.9.7

[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/syarifuddin14okt-svg/make-fun-release-notes-01/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/syarifuddin14okt-svg/make-fun-release-notes-01/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)

One brutally honest changelog line for an everyday habit: the browser tabs
marked "read later" that never get read.

## The line

> v1.9.7 — Fixed: 47 tabs marked "read later", oldest open since 2019. Root cause: optimism. Tabs closed: 0. Memory leak promoted to a feature.

141 characters, one line, no picture, no code, no link — just the writing.

## Run it locally

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` writes the line to `out/entry.txt`, byte-identical on every run:
no network, no model call, no randomness, no clock.

## Layout

- `main.ts` — the entrypoint: writes the single line to `/output/entry.txt`
- `.makefun/owner.json` — wallet claim for the make.fun account

## License

MIT — see `LICENSE`.
