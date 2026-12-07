const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "_scilabus-videos.json");

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept-Language": "fr-FR,fr;q=0.9",
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function extractVideos(html) {
  const map = new Map();
  const re =
    /"videoId":"([A-Za-z0-9_-]{11})".{0,1200}?"title":\{"runs":\[\{"text":"([^"\\]*(?:\\.[^"\\]*)*)"\}/gs;
  let m;
  while ((m = re.exec(html))) {
    const id = m[1];
    const title = m[2]
      .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
      .replace(/\\"/g, '"');
    if (!map.has(id)) map.set(id, title);
  }
  return [...map.entries()].map(([id, title]) => ({
    id,
    title,
    url: `https://www.youtube.com/watch?v=${id}`,
  }));
}

async function main() {
  // Common handles for Scilabus / Vivianne Lafay? SciLabus is often @Scilabus
  const bases = [
    "https://www.youtube.com/@Scilabus/videos",
    "https://www.youtube.com/@Scilabus/search?query=mythe",
    "https://www.youtube.com/@Scilabus/search?query=faux",
    "https://www.youtube.com/@Scilabus/search?query=vrai",
    "https://www.youtube.com/@Scilabus/search?query=idée+reçue",
    "https://www.youtube.com/@Scilabus/search?query=alimentation",
    "https://www.youtube.com/@Scilabus/search?query=cancer",
    "https://www.youtube.com/@Scilabus/search?query=vaccin",
    "https://www.youtube.com/@Scilabus/search?query=OGM",
    "https://www.youtube.com/@Scilabus/search?query=climat",
    "https://www.youtube.com/@Scilabus/search?query=cerveau",
    "https://www.youtube.com/@Scilabus/search?query=sommeil",
    "https://www.youtube.com/@Scilabus/search?query=sucre",
    "https://www.youtube.com/@Scilabus/search?query=détox",
    "https://www.youtube.com/@Scilabus/search?query=homeopathie",
    "https://www.youtube.com/@Scilabus/search?query=nucléaire",
  ];

  const all = new Map();
  for (const url of bases) {
    try {
      console.log("fetch", url);
      const html = await fetchText(url);
      const vids = extractVideos(html);
      console.log(" ", vids.length);
      for (const v of vids) if (!all.has(v.id)) all.set(v.id, v);
      if (vids.length === 0 && url.includes("/videos")) {
        // try alternate casing
        console.log("retry @scilabus");
      }
    } catch (e) {
      console.error("fail", url, e.message);
    }
  }

  // Fallback channel search
  if (all.size < 5) {
    const html = await fetchText("https://www.youtube.com/results?search_query=scilabus+cha%C3%AEne");
    const ch = html.match(/"channelId":"(UC[\w-]+)".{0,200}?[Ss]cilabus/);
    console.log("channel hint", ch && ch[1]);
  }

  const list = [...all.values()].sort((a, b) => a.title.localeCompare(b.title, "fr"));
  fs.writeFileSync(OUT, JSON.stringify(list, null, 2));
  console.log("unique", list.length);
  for (const v of list) console.log("-", v.title);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
