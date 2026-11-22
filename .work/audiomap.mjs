import { writeFileSync } from "node:fs";
const B = "https://videolab-production.up.railway.app";
const H = { authorization: "Basic " + Buffer.from("neskokaung122:password").toString("base64") };
const p = await (await fetch(B + "/api/projects/village", { headers: H })).json();
const S = (p.scenes || []).filter((s) => s.source_key === "main").sort((a, b) => a.idx - b.idx);

/** Global unit sequence, each with its clip (or null). Order is the whole point. */
const seq = [];
for (const s of S) {
  const units = JSON.parse(s.units);
  let audio = []; try { audio = JSON.parse(s.audio || "[]"); } catch {}
  units.forEach((u, i) => seq.push({ text: u.text ?? u, clip: audio[i] ?? null }));
}
const M = await import("../data-village.mjs?cap=1");
const want = M.SCENES.flatMap((x) => x.u);

console.log("old units:", seq.length, "| new units:", want.length);
const same = seq.length === want.length && seq.every((x, i) => x.text === want[i]);
console.log(same ? "✓ unit sequences match exactly — clips can be re-mapped by position"
                 : "✗ sequences differ — do NOT remap");
if (!same) {
  for (let i = 0; i < Math.max(seq.length, want.length); i++)
    if (seq[i]?.text !== want[i]) { console.log("first difference at unit", i, "\n  lab :", seq[i]?.text, "\n  file:", want[i]); break; }
  process.exit(1);
}
console.log("clips present:", seq.filter((x) => x.clip).length, "| missing:", seq.filter((x) => !x.clip).length);
writeFileSync(".work/audioseq.json", JSON.stringify(seq));

// Which NEW shots end up fully covered, and which have a gap.
let at = 0; const gaps = [];
M.SCENES.forEach((s, n) => {
  const slice = seq.slice(at, at + s.u.length); at += s.u.length;
  if (slice.some((x) => !x.clip)) gaps.push(n + 1);
});
console.log("new shots fully voiced:", M.SCENES.length - gaps.length, "of", M.SCENES.length);
console.log("new shots needing a record:", gaps.join(", "));
