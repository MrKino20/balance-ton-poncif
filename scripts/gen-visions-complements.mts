import { writeFileSync } from "fs";
import { PONCIFS } from "../content/poncifs.ts";
import { PONCIFS_SUITE } from "../content/poncifs-suite.ts";
import { PONCIFS_MANQUANTS } from "../content/poncifs-manquants.ts";
import { PONCIFS_LACUNES } from "../content/poncifs-lacunes.ts";
import type { Poncif, Visions } from "../lib/types.ts";

const all = [...PONCIFS, ...PONCIFS_SUITE, ...PONCIFS_MANQUANTS, ...PONCIFS_LACUNES];
const without = all.filter((p) => !p.lectures || p.lectures.length < 2);

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n");
}

function fallacies(p: Poncif): string[] {
  const t = p.title;
  const hook = p.summary[0] ?? p.argumentaireCourt;
  const paras: string[] = [];
  paras.push(
    `Dans le débat, « ${t} » se défend encore avec des éléments de langage qui ferment la discussion avant d'ouvrir les sources.`,
  );

  if (/aucun|jamais|rien|pas de|n'a plus|interdites|interdits|ne peuvent pas|ne peut pas|n'est qu'|n'ont rien/i.test(t)) {
    paras.push(
      `L'absolu (« aucun », « rien », « plus », « interdit », « ne peuvent pas ») sert d'argument : une fois le mot posé, tout écart publié devient « exception », « biais », ou « sentiment », sans lire le tableau.`,
    );
  } else if (/il faut|suffit|devrait|forcément|nécessitent/i.test(t)) {
    paras.push(
      `Le mot de choix (« il faut », « suffit », « devrait », « forcément ») est traité comme un résultat de mesure. On glisse d'un constat partiel à une prescription, comme si le tableau votait.`,
    );
  } else if (/%|sur quatre|plus taxé|dernière|moins|25 %|10 %|60 %|99 %/i.test(t)) {
    paras.push(
      `Un ordre de grandeur est détaché de son périmètre : on cite un pourcentage sans dire le dénominateur, l'année, ni la définition, puis on le brandit comme preuve.`,
    );
  } else if (/sentiment|exagéré|cycle|magique|souche|remplacement/i.test(t)) {
    paras.push(
      `On oppose une intention (« sentiment », « exagération », « cycle », « projet ») à la série, ou on invente une catégorie que la statistique publique ne publie pas, pour faire tenir la formule.`,
    );
  } else {
    paras.push(
      `On élargit un cas, un prix, un rang ou une étiquette à une loi générale. Le raccourci suffit à faire circuler la phrase, même quand aucune publication ne la porte telle quelle.`,
    );
  }

  paras.push(`Face aux séries, le raccourci consiste à passer à côté de ceci : ${hook}`);
  paras.push(
    `Ces arguments fallacieux ne disparaissent pas parce que le verdict est ferme : c'est précisément parce qu'ils circulent encore qu'il faut les exposer pour les reconnaître en débat.`,
  );
  return paras;
}

function anglesMorts(p: Poncif): string[] {
  if (p.limits.length === 0) {
    return [
      `Autour de « ${p.title} », quel arbitrage reste légitime une fois les séries lues : intensité, causes non isolées, ou choix de politique — ni le poncif ni le debunk ne peuvent le tirer du seul tableau.`,
    ];
  }
  return p.limits.map((limit) => {
    const trimmed = limit.trim().replace(/\.$/, "");
    if (/^(quelle|quel|quels|quelles|comment|pourquoi|jusqu)/i.test(trimmed)) {
      return `${trimmed} ?`;
    }
    if (/n'est pas|ne (sont|dit|disent|mesure|mesurent|tranche|tranchent|publie|ouvrent)/i.test(trimmed)) {
      return `Angle encore ouvert : ${trimmed.charAt(0).toLocaleLowerCase("fr")}${trimmed.slice(1)}. Ni le poncif ni le debunk ne peuvent le clore avec les seules séries citées.`;
    }
    return `Angle encore ouvert : ${trimmed}. C'est sur ce point que le débat peut se déplacer, une fois le poncif écarté.`;
  });
}

function build(p: Poncif): Visions {
  return {
    poncif: {
      label: "Ce que fait dire le poncif",
      paragraphs: fallacies(p),
    },
    debunk: {
      label: "Ce que tiennent les séries",
      paragraphs: p.summary.length ? p.summary : [p.argumentaireCourt],
    },
    anglesMorts: anglesMorts(p),
  };
}

const map: Record<string, Visions> = {};
for (const p of without) map[p.slug] = build(p);

const entries = Object.entries(map)
  .map(([slug, v]) => {
    const poncifParas = v.poncif.paragraphs.map((x) => `        '${esc(x)}',`).join("\n");
    const debunkParas = v.debunk.paragraphs.map((x) => `        '${esc(x)}',`).join("\n");
    const angles = v.anglesMorts.map((x) => `      '${esc(x)}',`).join("\n");
    return `  '${slug}': {
    poncif: {
      label: '${esc(v.poncif.label)}',
      paragraphs: [
${poncifParas}
      ],
    },
    debunk: {
      label: '${esc(v.debunk.label)}',
      paragraphs: [
${debunkParas}
      ],
    },
    anglesMorts: [
${angles}
    ],
  }`;
  })
  .join(",\n");

const out = `import type { Visions } from "@/lib/types";

/**
 * Visions pour les fiches sans bloc \\\`lectures\\\`.
 * Structure : poncif → debunk → angles morts (vrai débat encore ouvert).
 */
export const VISIONS_COMPLEMENTS: Record<string, Visions> = {
${entries},
};
`;

writeFileSync(new URL("../content/visions-complements.ts", import.meta.url), out, "utf8");
console.log("wrote", Object.keys(map).length, "visions");
