import { readFileSync, writeFileSync } from "node:fs";
const BIG = new Set([14,18,22,24,26,28,31,38,42,44,46,53,65]);
const SML = new Set([5,10,12,17,21,27,32,37,41,48,56,60,62]);
const src = readFileSync("data-village.mjs", "utf8");
const mark = "export const SCENES = [\n";
const head = src.slice(0, src.indexOf(mark) + mark.length);
const rest = src.slice(head.length);
const endIdx = rest.indexOf("\n];\n");
const blocks = rest.slice(0, endIdx).split("\n\n");
if (blocks.length !== 65) throw new Error("expected 65 blocks, got " + blocks.length);
const out = blocks.map((b, i) => {
  const n = i + 1;
  const x = b.replace(/ c: \[\[1, "(?:big)?stinger"\]\],/, "");
  const cue = BIG.has(n) ? ' c: [[1, "bigstinger"]],' : SML.has(n) ? ' c: [[1, "stinger"]],' : "";
  return cue ? x.replace(/^(  \{ t: "[^"]*",)/, "$1" + cue) : x;
});
writeFileSync("data-village.mjs", head + out.join("\n\n") + rest.slice(endIdx));
console.log("cues rewritten");
