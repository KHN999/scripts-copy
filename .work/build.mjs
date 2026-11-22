import { readFileSync, writeFileSync } from "node:fs";
const M = await import("../data-village.mjs");
const { GROUPS } = await import("./merge.mjs?v=3");
const S = M.SCENES, ACT = M.ACT;

/** Emit a long string as wrapped `"..." + "..."` so the file stays readable. */
const str = (s, indent) => {
  const words = String(s).split(" ");
  const lines = []; let cur = "";
  for (const w of words) {
    if ((cur + " " + w).length > 92) { lines.push(cur); cur = w; }
    else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines.map((l, i) => (i ? "\n" + indent + "+ " : "") + JSON.stringify(i ? " " + l : l)).join("");
};
const rank = { bigstinger: 2, stinger: 1 };

/** Which act each OLD shot belongs to. */
const actOf = []; let a = "";
for (let i = 1; i <= S.length; i++) { if (ACT[i]) a = ACT[i]; actOf[i] = a; }

const out = []; const newAct = {}; let prevAct = null;
GROUPS.forEach((grp, n) => {
  const [olds, keepN] = grp;
  const k = S[keepN - 1];
  const units = olds.flatMap((i) => S[i - 1].u);
  const gloss = [...new Set(olds.map((i) => S[i - 1].g).filter(Boolean))].join(" / ");
  // strongest cue in the group survives
  let cue = null;
  for (const i of olds) { const c = S[i - 1].c; if (c && (!cue || rank[c[0][1]] > rank[cue[0][1]])) cue = c; }

  const act = actOf[olds[0]];
  if (act !== prevAct) { newAct[n + 1] = act; prevAct = act; }

  const f = [];
  for (const flag of ["lamp", "past", "yi", "khwar", "print", "smile"]) if (k[flag]) f.push(flag + ": true");

  out.push(
    `  { t: ${JSON.stringify(k.t)},` + (cue ? ` c: [[1, ${JSON.stringify(cue[0][1])}]],` : "")
    + (k.l ? ` l: ${JSON.stringify(k.l)},` : "") + ` k: ${JSON.stringify(k.k)}, tm: ${JSON.stringify(k.tm)},\n`
    + (f.length ? "    " + f.join(", ") + ",\n" : "")
    + `    w: ${JSON.stringify(k.w ?? [])},\n`
    + `    g: ${str(gloss, "      ")},\n`
    + `    p: ${str(k.p.replace(/\s+/g, " ").trim(), "      ")},\n`
    + `    u: [${units.map((u) => JSON.stringify(u)).join(", ")}] },`,
  );
});

const src = readFileSync("data-village.mjs", "utf8");
const head = src.slice(0, src.indexOf("/** Act headings, keyed by the shot number the act opens on. */"));
const tail = src.slice(src.indexOf("/**\n * This script is written in one-line beats"));
const actBlock = "/** Act headings, keyed by the shot number the act opens on. */\nexport const ACT = {\n"
  + Object.entries(newAct).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join("\n")
  + "\n};\n\n/* ────────────────────────────────────────────────────────────────────────── */\n\n";
writeFileSync("data-village.mjs",
  head + actBlock + "export const SCENES = [\n" + out.join("\n\n") + "\n];\n\n" + tail);
console.log("wrote", GROUPS.length, "shots,", Object.keys(newAct).length, "acts");
