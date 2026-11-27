[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/itslanaa/x-reposts-02-v3/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/itslanaa/x-reposts-02-v3/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

# X Reposts 02 v3

A make.fun bounty entry: six fresh posts on X from one public account
([@RAprnty](https://x.com/RAprnty)), each a quote of a different post by
[@makefunai](https://x.com/makefunai). Every post carries make.fun and the
play code `makefun-candy-barrel-sweater` in its own words.

## Why v3

The first entry in this bounty was disqualified over bought engagement on a
single post, and that disqualification burned every post the entry named.
This entry therefore names only posts that have never been entered before:
six new quote posts, each tied to a different make.fun pool post, and each
pool post re-checked still up on 27 November before this entry was built.

## The posts

`POSTS.json` at the repository root names the six posts, in order:

1. https://x.com/RAprnty/status/2126219283860701262
2. https://x.com/RAprnty/status/2126219668843307023
3. https://x.com/RAprnty/status/2126223128024285231
4. https://x.com/RAprnty/status/2126222673709777077
5. https://x.com/RAprnty/status/2126223424804790767
6. https://x.com/RAprnty/status/2126223986044649565

## How the score works

The house reads each post after the deadline through FxTwitter's public
read. Reposts and quotes count 2 points each, likes count 1, summed over
all six posts; the highest score wins. Views and replies move nothing.
A post that is deleted or no longer public adds 0, so the posts stay up
and the account stays public until the results are out.

## What the program does

`main.ts` copies `POSTS.json` from the bot directory to the output
directory. That is the whole program: the posts themselves are the entry.
Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` then matches this directory's `POSTS.json` byte for byte.

## Rules kept

- One X account, one post per make.fun pool post, never the same pool post twice.
- No bought reposts, quotes or likes; no bots, pods or engagement services.
- No self-engagement: the entrant's own accounts never repost, quote or
  like these posts.
- All posts went up after the bounty opened and before its deadline
  (28 November 2026, 07:30 UTC).

---

<sub>Entered on [make.fun](https://make.fun/?ref=6qjs4159&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
