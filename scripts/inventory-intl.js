const fs = require("fs");
const path = require("path");

const contentDir = path.join(__dirname, "..", "content");
const all = fs.readdirSync(contentDir).filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"));
const ailleursFiles = ["ailleurs.ts", "ailleurs-reste.ts", "ailleurs-lot-intl.ts"].filter((f) =>
  fs.existsSync(path.join(contentDir, f)),
);
const ailleursText = ailleursFiles.map((f) => fs.readFileSync(path.join(contentDir, f), "utf8")).join("\n");
const aKeys = [...ailleursText.matchAll(/"([a-z0-9-]+)":\s*\[/g)].map((m) => m[1]);
const aSet = new Set(aKeys);

const rows = [];
for (const f of all) {
  const t = fs.readFileSync(path.join(contentDir, f), "utf8");
  const blocks = t.split(/slug:\s*"/);
  for (let i = 1; i < blocks.length; i++) {
    const slug = blocks[i].slice(0, blocks[i].indexOf('"'));
    const nextSlug = blocks[i + 1] ? blocks[i].lastIndexOf("slug:") : -1;
    const chunk = blocks[i];
    const titleM = chunk.match(/title:\s*"([^"]+)"/);
    const themesM = chunk.match(/themes:\s*\[([^\]]+)\]/);
    const intlStart = chunk.indexOf("international:");
    let n = 0;
    if (intlStart >= 0) {
      const after = chunk.slice(intlStart);
      const bracket = after.indexOf("[");
      let depth = 0;
      let end = -1;
      for (let j = bracket; j < after.length; j++) {
        if (after[j] === "[") depth++;
        if (after[j] === "]") {
          depth--;
          if (depth === 0) {
            end = j;
            break;
          }
        }
      }
      const body = after.slice(bracket + 1, end);
      n = [...body.matchAll(/"(?:\\.|[^"\\])*"/g)].length;
    }
    rows.push({
      file: f,
      slug,
      title: titleM?.[1] || "",
      themes: (themesM?.[1] || "").replace(/"/g, ""),
      intl: n,
      hasAilleurs: aSet.has(slug),
    });
  }
}

console.log("total", rows.length);
console.log("avec ailleurs", rows.filter((r) => r.hasAilleurs).length);
console.log("avec intl notes", rows.filter((r) => r.intl > 0).length);
const thin = rows.filter((r) => r.intl === 0 && !r.hasAilleurs);
console.log("sans rien", thin.length);
thin.forEach((r) => console.log(`THIN\t${r.slug}\t${r.themes}\t${r.title}`));
rows
  .filter((r) => r.intl > 0 || r.hasAilleurs)
  .forEach((r) => console.log(`${r.hasAilleurs ? "A" : "-"}${r.intl > 0 ? "I" : "-"}\t${r.slug}\tintl=${r.intl}`));
