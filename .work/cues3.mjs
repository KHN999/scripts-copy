import { readFileSync, writeFileSync } from "node:fs";
const BIG = new Set([4,14,17,21,22,28,34,39,48,50,57,63,66,71,78]);
const SML = new Set([3,8,12,16,24,27,30,32,36,42,45,52,60,64,68,76]);
const src = readFileSync("data-threepeople.mjs", "utf8");
const mark = "export const SCENES = [\n";
const head = src.slice(0, src.indexOf(mark) + mark.length);
const rest = src.slice(head.length);
const end = rest.indexOf("\n];\n");
const blocks = rest.slice(0, end).split("\n\n");
let n = 0;
const out = blocks.map((b) => {
  if (!b.includes("{ t: ")) return b;            // act comment blocks
  n += 1;
  const x = b.replace(/ c: \[\[1, "(?:big)?stinger"\]\],/, "");
  const cue = BIG.has(n) ? ' c: [[1, "bigstinger"]],' : SML.has(n) ? ' c: [[1, "stinger"]],' : "";
  return cue ? x.replace(/(\{ t: "[^"]*",)/, "$1" + cue) : x;
});
if (n !== 78) throw new Error("expected 78 scenes, saw " + n);
writeFileSync("data-threepeople.mjs", head + out.join("\n\n") + rest.slice(end));
console.log("cues set on", n, "shots");
