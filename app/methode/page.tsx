import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Méthode",
  description:
    "Ce qui est publié : une phrase exacte, un verdict calibré, des séries primaires, et la limite de ce que ces séries ne mesurent pas. Puis comment s'en servir en débat.",
  alternates: { canonical: "/methode" },
};

const usage = [
  {
    title: "Ouvre le brief « 30 secondes »",
    text: "En haut de chaque fiche : trois phrases. 1) le poncif. 2) ce que tiennent les séries. 3) le vrai débat encore ouvert. Copie-les telles quelles dans une conversation.",
  },
  {
    title: "Ne gagne pas le badge — déplace le sujet",
    text: "Le but n'est pas d'humilier l'autre avec FAUX. C'est d'écarter le slogan, puis de proposer l'angle mort : la question que ni le poncif ni le debunk ne ferment.",
  },
  {
    title: "Si l'autre insiste sur le slogan",
    text: "Renvoie au périmètre (année, définition, champ) et à une source primaire de l'onglet Faits. Sans source, on ne tranche pas. Avec source, on peut enfin parler du fond.",
  },
];

const rules = [
  {
    title: "La phrase d'abord — même caricaturale",
    text: "Chaque dossier cite la formulation en circulation, entre guillemets — y compris les slogans de comptoir les plus absurdes. On ne l'adoucit pas pour la rendre plus facile à contredire. Un poncif débile reste le poncif à balancer.",
  },
  {
    title: "Pointer le vide et le jugement stérile",
    text: "Quand la phrase ne repose sur aucune série, ou quand c'est un jugement moral (« tous », « forcément », « le Mal »), le badge NON ÉTABLI / solidité 5 le dit clairement. Le but n'est pas de « respecter » le slogan : c'est de montrer qu'il ne construit aucun débat vérifiable.",
  },
  {
    title: "Sources primaires",
    text: "Insee, DGFiP, ministères, Dares, RTE, OCDE, EFSA, Anses, OMS, AIE, IPCC, service-public.fr, Journal officiel lorsqu'il est repris par ces publications. Un article de presse peut signaler un document. Il ne remplace pas le document. Objectif éditorial : au moins trois sources primaires quand le verdict tranche (sauf non établi / jugement de valeur assumé).",
  },
  {
    title: "Deux usages des sources hors France",
    text: "Sur le vivant, la santé, l'énergie, le climat ou l'environnement, une série française est bienvenue — mais si elle manque, une publication étrangère ou internationale (EFSA, FDA, OMS, IRRI, AIE, IPCC…) peut alimenter l'onglet Faits : le mécanisme concerne les humains, pas un code postal. Sur l'économie, les institutions, la fiscalité ou un « modèle » de pays, l'exemple ailleurs sert surtout le vrai débat : ça marche là-bas, donc on peut s'en rapprocher — jamais un copié-collé. Norvège, Danemark, Canada : repères pour avancer le sujet, pas des faits transplantés. Toujours nommer le pays et le périmètre.",
  },
  {
    title: "Le verdict suit la mesure",
    text: "FAUX si la phrase est contredite. TRÈS EXAGÉRÉ si un ordre de grandeur réel est sorti de son périmètre. PLUTÔT VRAI · TROP ABSOLU si le fond penche vrai mais la formulation (« forcément », « tout », « uniquement ») dépasse les séries. EN PARTIE / PARTIELLEMENT FAUX si une moitié tient. PLUTÔT FAUX · TROP CATÉGORIQUE si l'absolu penche faux face aux tables. NON ÉTABLI si aucun indicateur officiel ne tranche la formule.",
  },
  {
    title: "Cinq niveaux, sans surclassement",
    text: "1, consensus factuel : la mesure est répétée et peu sensible à la définition. 2, très fortement démontré : les publications sérieuses vont dans le même sens. 3, majoritairement étayé : les données penchent, le débat porte sur l'âge, le champ ou la causalité. 4, débattu : les définitions ne tranchent pas. 5, jugement de valeur : la phrase est surtout morale, et les faits ne la confirment ni ne l'infirment.",
  },
  {
    title: "Deux onglets : les faits, puis le vrai débat",
    text: "L'onglet Faits repose le constat : phrase exacte, séries, périmètre, sources. L'onglet Vrai débat fait trois choses. 1) Exposer l'argumentaire du poncif — éléments de langage et arguments fallacieux encore utilisés, pour les reconnaître. 2) Le debunk ancré dans les publications. 3) Les angles morts : questions encore ouvertes formulées pour déplacer la discussion. Les visions nomment des raisonnements, pas des camps.",
  },
  {
    title: "Le périmètre est obligatoire",
    text: "Année, champ géographique, définition (immigré ou étranger, mis en cause ou condamné, électricité ou énergie) et ce que le chiffre ne dit pas figurent dans la fiche.",
  },
  {
    title: "Pas de tribune",
    text: "Aucune recommandation de vote, de réforme ou de camp. Aucun mot de camp dans les fiches. « Il faut » reste marqué comme un choix, pas comme un résultat. Une donnée étrangère est écrite comme étrangère — et rangée soit dans les Faits (sujets universels), soit dans le débat / « Ailleurs » (modèles et institutions), jamais présentée comme la règle française par magie.",
  },
  {
    title: "Les erreurs et les idées se proposent",
    text: "Un chiffre mal lu, une mauvaise année, un lien mort : la page Contribuer prépare un rapport. On peut aussi enrichir une fiche (source, ailleurs, angle) ou proposer un poncif manquant — la phrase exacte suffit pour démarrer. Rien n'est stocké tant qu'une adresse de réception n'est pas configurée.",
  },
];

export default function MethodePage() {
  return (
    <main className="shell mx-auto w-full max-w-3xl py-10 sm:py-16">
      <p className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Règle du jeu</p>
      <h1 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
        Que des faits qui se vérifient.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-mist">
        Le site confronte des phrases politiques et médiatiques à des publications officielles. Il ne distribue pas les
        phrases entre amis et adversaires. Une phrase exacte reste sans badge « faux ». Le but : nuancer, apprendre, et
        débattre sur le fond.
      </p>

      <section className="mt-12" aria-labelledby="usage">
        <p className="text-xs font-bold tracking-[0.22em] text-amber uppercase">En pratique</p>
        <h2 id="usage" className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Comment utiliser une fiche en débat
        </h2>
        <ol className="mt-6 space-y-4">
          {usage.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-amber/30 bg-amber/5 p-5 sm:p-6">
              <p className="font-display text-xs font-bold tracking-[0.18em] text-amber">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-2 text-xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-mute">
          Exemple : ouvre{" "}
          <Link href="/poncifs/pib-reponse-a-tout" className="text-paper underline decoration-accent underline-offset-4">
            le PIB comme réponse à tout
          </Link>{" "}
          et copie le brief.
        </p>
      </section>

      <ol className="mt-12 space-y-4">
        {rules.map((rule, index) => (
          <li key={rule.title} className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight">{rule.title}</h2>
            <p className="mt-2 leading-relaxed text-mist">{rule.text}</p>
          </li>
        ))}
      </ol>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold">Ce qui n&apos;est pas une source, ici</h2>
        <p className="mt-3 leading-relaxed text-mist">
          Un sondage d&apos;opinion n&apos;établit pas un fait matériel. Un thread, une chaîne ou une tribune ne
          remplacent pas le tableau. Une corrélation publiée n&apos;est pas réécrite en causalité. Quand deux organismes
          officiels donnent deux totaux à cause du périmètre, les deux sont cités, ils ne sont pas moyennés.
        </p>
      </section>
    </main>
  );
}
