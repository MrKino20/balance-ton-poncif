/**
 * Audit all source URLs in content/poncifs*.ts
 * Extracts slug + sources, checks HTTP, scores publisher trust.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const CONTENT = path.join(ROOT, "content");
const OUT = path.join(__dirname, "audit-sources-report.json");

const TRUSTED = [
  // FR institutions
  "insee.fr",
  "insee",
  "gouvernement.fr",
  "vie-publique.fr",
  "legifrance.gouv.fr",
  "economie.gouv.fr",
  "sante.gouv.fr",
  "education.gouv.fr",
  "agriculture.gouv.fr",
  "ecologie.gouv.fr",
  "interieur.gouv.fr",
  "justice.gouv.fr",
  "travail-emploi.gouv.fr",
  "solidarites-sante.gouv.fr",
  "service-public.fr",
  "data.gouv.fr",
  "assemblee-nationale.fr",
  "senat.fr",
  "courdescomptes.fr",
  "ccomptes.fr",
  "banque-france.fr",
  "amf-france.org",
  "has-sante.fr",
  "anses.fr",
  "ansm.sante.fr",
  "inserm.fr",
  "cnrs.fr",
  "cea.fr",
  "ademe.fr",
  "rte-france.com",
  "edf.fr",
  "cre.fr",
  "ofdt.fr",
  "irdes.fr",
  "drees.solidarites-sante.gouv.fr",
  "drees",
  "inrae.fr",
  "ifremer.fr",
  "onera.fr",
  "ipgp.fr",
  "meteofrance.fr",
  "hautconseilclimat.fr",
  "strategie.gouv.fr",
  "hcsp.fr",
  "spf",
  "santepubliquefrance.fr",
  "cnam",
  "ameli.fr",
  "urssaf.fr",
  "caf.fr",
  "pole-emploi",
  "francetravail.fr",
  "cnil.fr",
  "defenseurdesdroits.fr",
  "conseil-constitutionnel.fr",
  "conseil-etat.fr",
  "academie-sciences.fr",
  "academie-medecine.fr",
  "bnf.fr",
  "archives-nationales",
  "culture.gouv.fr",
  "enseignementsup-recherche.gouv.fr",
  "onisep.fr",
  "depp",
  "cereq.fr",
  "insee.fr",
  // EU / intl orgs
  "europa.eu",
  "eurostat",
  "ec.europa.eu",
  "oecd.org",
  "oecd-ilibrary.org",
  "who.int",
  "un.org",
  "unesco.org",
  "ilo.org",
  "imf.org",
  "worldbank.org",
  "wto.org",
  "iea.org",
  "irena.org",
  "ipcc.ch",
  "unfccc.int",
  "ourworldindata.org",
  "nature.com",
  "science.org",
  "sciencedirect.com",
  "nih.gov",
  "cdc.gov",
  "nasa.gov",
  "noaa.gov",
  "epa.gov",
  "fda.gov",
  "arxiv.org",
  "doi.org",
  "pubmed",
  "ncbi.nlm.nih.gov",
  "cochrane.org",
  "lancet.com",
  "nejm.org",
  "bmj.com",
  "springer.com",
  "wiley.com",
  "plos.org",
  "cell.com",
  "pnas.org",
  "ieee.org",
  "icnirp.org",
  "iaea.org",
  "irri.org",
  "fao.org",
  "wmo.int",
  "iea.org",
  "eia.gov",
  "eurofound",
  "ecb.europa.eu",
  "bis.org",
  "paris21.org",
  "unesdoc.unesco.org",
  "unesco",
  "who.int",
  "afp.com",
  "factuel.afp.com",
];

const REVIEW = [
  "wikipedia.org",
  "wikimedia.org",
  "youtube.com",
  "youtu.be",
  "medium.com",
  "substack.com",
  "linkedin.com",
  "twitter.com",
  "x.com",
  "facebook.com",
  "instagram.com",
  "tiktok.com",
  "lemonde.fr",
  "lefigaro.fr",
  "liberation.fr",
  "lexpress.fr",
  "nouvelobs.com",
  "mediapart.fr",
  "bfmtv.com",
  "franceinfo.fr",
  "francetvinfo.fr",
  "france24.com",
  "rfi.fr",
  "radiofrance.fr",
  "franceculture.fr",
  "franceinter.fr",
  "arte.tv",
  "theconversation.com",
  "slate.fr",
  "huffingtonpost",
  "ouest-france.fr",
  "20minutes.fr",
  "leparisien.fr",
  "latribune.fr",
  "lesechos.fr",
  "challenges.fr",
  "alternatives-economiques.fr",
  "politis.fr",
  "marianne.net",
  "valeursactuelles.com",
  "causeur.fr",
  "contrepoints.org",
  "fondapol.org",
  "institutmontaigne.org",
  "ifrap.org",
  "terra-nova",
  "ofce.sciences-po.fr",
  "sciencespo.fr",
  "cairn.info",
  "hal.science",
  "hal.archives-ouvertes.fr",
  "openedition.org",
  "persee.fr",
  "ssrn.com",
  "researchgate.net",
  "academia.edu",
  "blog",
  "wordpress.com",
  "blogspot",
  "github.com",
  "gitlab.com",
  "notion.site",
  "google.com",
  "docs.google.com",
  "drive.google.com",
];

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

function trustTier(url) {
  const h = hostOf(url);
  if (!h) return "invalid";
  if (TRUSTED.some((d) => h === d || h.endsWith("." + d) || h.includes(d))) return "primary";
  if (REVIEW.some((d) => h === d || h.endsWith("." + d) || h.includes(d))) return "secondary";
  // .gouv.fr / .gov / .edu / .ac.
  if (/\.gouv\.fr$|\.gov(\.|$)|\.edu(\.|$)|\.ac\./.test(h)) return "primary";
  if (/\.org$|\.int$/.test(h)) return "secondary";
  return "check";
}

function extractFromFile(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const file = path.basename(filePath);
  const results = [];
  // Split by slug blocks
  const parts = text.split(/slug:\s*"/);
  for (let i = 1; i < parts.length; i++) {
    const slug = parts[i].slice(0, parts[i].indexOf('"'));
    const block = parts[i];
    // Find sources array roughly: from sources: [ to next top-level key at same indent is hard;
    // instead find all url: "http..." with nearby publisher/title in a window
    const urlRe = /url:\s*"(https?:[^"]+)"/g;
    let m;
    while ((m = urlRe.exec(block))) {
      const url = m[1];
      const start = Math.max(0, m.index - 400);
      const window = block.slice(start, m.index + 200);
      const publisher = (window.match(/publisher:\s*"([^"]*)"/) || [])[1] || "";
      const title = (window.match(/title:\s*"([^"]*)"/) || [])[1] || "";
      // Only count as source if publisher nearby (avoid international[].url or similar without publisher pattern)
      // But international also has publisher. Exclude if inside visions? visions don't have url typically.
      results.push({ file, slug, url, publisher, title, trust: trustTier(url) });
    }
  }
  return results;
}

async function checkUrl(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BalanceTonPoncifSourceAudit/1.0; +https://localhost)",
        Accept: "text/html,application/xhtml+xml,application/pdf,*/*",
      },
    });
    // Some servers reject HEAD
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; BalanceTonPoncifSourceAudit/1.0)",
          Accept: "text/html,application/xhtml+xml,application/pdf,*/*",
        },
      });
    }
    clearTimeout(timer);
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      redirected: res.redirected || res.url !== url,
    };
  } catch (e) {
    clearTimeout(timer);
    // Retry GET once on abort/network for HEAD failures
    try {
      const c2 = new AbortController();
      const t2 = setTimeout(() => c2.abort(), 15000);
      const res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: c2.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml,application/pdf,*/*",
        },
      });
      clearTimeout(t2);
      return {
        ok: res.ok,
        status: res.status,
        finalUrl: res.url,
        redirected: res.redirected || res.url !== url,
      };
    } catch (e2) {
      return {
        ok: false,
        status: 0,
        finalUrl: url,
        redirected: false,
        error: String(e2.message || e2).slice(0, 120),
      };
    }
  }
}

async function mapPool(items, concurrency, fn) {
  const out = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return out;
}

async function main() {
  const files = fs
    .readdirSync(CONTENT)
    .filter((f) => f.startsWith("poncifs") && f.endsWith(".ts"))
    .map((f) => path.join(CONTENT, f));

  let all = [];
  for (const f of files) all = all.concat(extractFromFile(f));

  // Unique URLs
  const byUrl = new Map();
  for (const row of all) {
    if (!byUrl.has(row.url)) byUrl.set(row.url, []);
    byUrl.get(row.url).push(row);
  }
  const urls = [...byUrl.keys()];
  console.log(`sources rows: ${all.length}`);
  console.log(`unique urls: ${urls.length}`);
  console.log("checking…");

  const checks = await mapPool(urls, 8, async (url, idx) => {
    if (idx % 25 === 0) console.log(`  ${idx}/${urls.length}`);
    const r = await checkUrl(url);
    return { url, ...r };
  });

  const checkMap = new Map(checks.map((c) => [c.url, c]));

  const enriched = all.map((row) => {
    const c = checkMap.get(row.url) || {};
    return {
      ...row,
      status: c.status ?? 0,
      ok: !!c.ok,
      finalUrl: c.finalUrl || row.url,
      redirected: !!c.redirected,
      error: c.error || null,
      host: hostOf(row.url),
    };
  });

  const uniqueEnriched = urls.map((url) => {
    const rows = byUrl.get(url);
    const c = checkMap.get(url);
    return {
      url,
      host: hostOf(url),
      trust: trustTier(url),
      status: c.status,
      ok: c.ok,
      finalUrl: c.finalUrl,
      redirected: c.redirected,
      error: c.error || null,
      usedBy: rows.map((r) => r.slug),
      publishers: [...new Set(rows.map((r) => r.publisher).filter(Boolean))],
      titles: [...new Set(rows.map((r) => r.title).filter(Boolean))],
    };
  });

  const dead = uniqueEnriched.filter((u) => !u.ok);
  const byTrust = { primary: 0, secondary: 0, check: 0, invalid: 0 };
  for (const u of uniqueEnriched) byTrust[u.trust] = (byTrust[u.trust] || 0) + 1;

  const hostCounts = {};
  for (const u of uniqueEnriched) {
    hostCounts[u.host] = (hostCounts[u.host] || 0) + 1;
  }
  const topHosts = Object.entries(hostCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40);

  const report = {
    generatedAt: new Date().toISOString(),
    totals: {
      sourceRows: all.length,
      uniqueUrls: urls.length,
      ok: uniqueEnriched.filter((u) => u.ok).length,
      dead: dead.length,
      byTrust,
    },
    topHosts,
    dead: dead.sort((a, b) => a.status - b.status || a.host.localeCompare(b.host)),
    checkTrust: uniqueEnriched
      .filter((u) => u.trust === "check")
      .sort((a, b) => a.host.localeCompare(b.host)),
    secondary: uniqueEnriched
      .filter((u) => u.trust === "secondary")
      .sort((a, b) => a.host.localeCompare(b.host)),
    all: uniqueEnriched,
  };

  fs.writeFileSync(OUT, JSON.stringify(report, null, 2));
  console.log("wrote", OUT);
  console.log(JSON.stringify(report.totals, null, 2));
  console.log("dead sample:", dead.slice(0, 15).map((d) => `${d.status} ${d.url}`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
