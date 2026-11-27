// Entry program for makefun-x-reposts-02 (v3).
//
// The entry is the six X posts named in POSTS.json at this repository's root:
// fresh quote posts from one public X account, each quoting a different post of
// @makefunai, each carrying make.fun and the play code in its own words.
// All this program does is hand that list to the grader: it reads POSTS.json
// out of the bot directory and writes the same bytes to the output directory.
// It uses only the Node standard library, touches no network, reads no clock,
// and writes nothing outside the output directory, so both runs agree byte
// for byte.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const listed = readFileSync(join(botDir, "POSTS.json"));
const data = JSON.parse(listed.toString("utf8")) as { posts: unknown };
if (!Array.isArray(data.posts)) throw new Error("POSTS.json must hold a posts array");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), listed);
