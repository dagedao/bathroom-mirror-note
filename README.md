# Bathroom Mirror Note

[![make.fun bounty](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/dagedao/bathroom-mirror-note/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/dagedao/bathroom-mirror-note/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

An entry for the make.fun bounty "The Funniest One-Line Note You'd Stick on a
Bathroom Mirror": one short line a real person would stick on the mirror for
their partner to find in the morning, judged on warmth, wit, voice and
authenticity.

## The note

> Morning, love. Yes, that's your hair. No, I don't care. You snored like a chainsaw and I still chose you — coffee's ready.

122 characters, one line. It works the way a real mirror note works: it
starts with what the person is actually looking at (the hair), admits the
night was not exactly peaceful (the chainsaw snoring), and then chooses them
anyway before they've had coffee — which is when choosing someone counts.
The coffee being ready is the proof, not just the sentiment.

## How it runs

`main.ts` holds the note, validates that it is a single line of 1–140
characters and not only whitespace, writes it to `entry.txt` in the output
directory (`OUTPUT_DIR`, default `/output`), and exits immediately.

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
