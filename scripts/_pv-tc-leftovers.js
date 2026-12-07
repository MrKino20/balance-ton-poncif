const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content");
const files = fs.readdirSync(dir).filter((f) => f.startsWith("poncif") && f.endsWith(".ts"));

const issues = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  const indices = [];
  let m;
  while ((m = slugRe.exec(t))) indices.push({ slug: m[1], i: m.index });
  for (let k = 0; k < indices.length; k++) {
    const chunk = t.slice(indices[k].i, k + 1 < indices.length ? indices[k + 1].i : t.length);
    const verdict = chunk.match(/verdict:\s*"([^"]+)"/)?.[1];
    const court = chunk.match(/argumentaireCourt:\s*\n?\s*"((?:\\.|[^"\\])*)"/)?.[1] || "";
    const arg = chunk.match(/argumentaire:\s*\n\s*"((?:\\.|[^"\\])*)"/)?.[1] || "";
    const slug = indices[k].slug;

    if (verdict === "partiellement-vrai") {
      if (/^Trop catégorique/i.test(court)) issues.push({ slug, f, kind: "PV court starts TC" });
      if (/Partiellement vrai \(trop absolu\)\. Trop catégorique/i.test(court))
        issues.push({ slug, f, kind: "PV leftover TC phrase" });
      if (/» est trop catégorique/i.test(arg)) issues.push({ slug, f, kind: "PV arg says TC" });
      if (/» est faux\b/i.test(arg) && !/pas faux|ni faux|n'est pas faux/i.test(arg))
        issues.push({ slug, f, kind: "PV arg says faux", snip: arg.slice(0, 120) });
    }
    if (verdict === "trop-categorique") {
      if (/^Partiellement vrai/i.test(court)) issues.push({ slug, f, kind: "TC court starts PV" });
      if (/» est partiellement vrai/i.test(arg)) issues.push({ slug, f, kind: "TC arg says PV" });
    }
    if (verdict === "partiellement-faux") {
      if (/^Partiellement vrai/i.test(court)) issues.push({ slug, f, kind: "PF court starts PV" });
      if (/» est partiellement vrai \(trop absolu\)/i.test(arg)) issues.push({ slug, f, kind: "PF arg says PV" });
    }
    if (verdict === "faux") {
      if (/^Partiellement vrai/i.test(court) || /^Trop catégorique/i.test(court))
        issues.push({ slug, f, kind: "faux court wrong lean", court: court.slice(0, 60) });
    }
  }
}

console.log("issues", issues.length);
issues.forEach((x) => console.log(JSON.stringify(x)));
