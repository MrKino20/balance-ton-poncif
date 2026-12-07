const ids = [
  "qGh9p01p-74",
  "s28iXSYDlvs",
  "RLkbL6MHmqw",
  "3TTsUqm61ZU",
  "eOlc9GXRmy0",
  "aSGhvNMGe7A",
  "hc6Sfnzvv9s",
  "BtcOBnHL09Y",
];

(async () => {
  for (const id of ids) {
    const url = "https://www.youtube.com/watch?v=" + id;
    const html = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const m = html.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
    let desc = m ? m[1] : "";
    desc = desc
      .replace(/\\n/g, "\n")
      .replace(/\\u0026/g, "&")
      .replace(/\\"/g, '"')
      .slice(0, 2200);
    console.log("\n====", id);
    console.log(desc);
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
