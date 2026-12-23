/** Projets digitaux du portfolio Hopla Groupe, adaptés à l'atelier AlteractWeb. */
export type Expertise = "E-commerce" | "Site web" | "SaaS" | "Digitalisation" | "Application mobile";
type ProjectImage = { src: string; width: number; height: number; alt: string };
type Point = { title: string; text: string };
export type Realisation = {
  slug: string;
  title: string;
  client: string;
  year: number;
  expertises: Expertise[];
  intro: string;
  context: string;
  mission: string;
  objectives: Point[];
  solution: string[];
  results: Point[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  website: string;
  service: { href: string; label: string };
};

const image = (name: string, width: number, height: number, alt: string): ProjectImage => ({
  src: `/images/realisations/${name}.webp`, width, height, alt,
});

export const realisations: Realisation[] = [
  {
    slug: "creation-du-site-e-commerce-abn-factory",
    title: "Création du site e-commerce ABN Factory",
    client: "ABN Factory",
    year: 2026,
    expertises: ["Digitalisation", "E-commerce"],
    intro: "Un seul espace pour découvrir les collections textiles d’ABN Factory, choisir un produit ou imaginer une tenue personnalisée. Une boutique pensée pour les particuliers comme pour les professionnels.",
    context: "Entre vêtements de travail, collections sportives, prêt-à-porter et personnalisation, ABN Factory s’adresse à plusieurs publics. Le point de départ : rendre ces univers faciles à explorer, sans perdre la richesse du catalogue.",
    mission: "Nous avons organisé les contenus, conçu l’interface et développé la boutique autour des parcours de découverte, d’achat et de personnalisation. Le noir, le blanc et le doré mettent les collections et leurs photographies au premier plan.",
    objectives: [
      { title: "Des collections lisibles", text: "Aider chaque visiteur à repérer l’univers textile adapté à ses besoins." },
      { title: "Un choix facilité", text: "Présenter les articles, les prix et les variations disponibles." },
      { title: "Une offre professionnelle visible", text: "Donner leur place aux vêtements métiers et aux prestations de marquage." },
      { title: "Un parcours d’achat cohérent", text: "Relier les catégories, les fiches produits et le panier." },
    ],
    solution: [
      "La navigation distingue les vêtements professionnels, le sport, le prêt-à-porter et les services de personnalisation. Les sélections de produits facilitent les premiers pas dans le catalogue.",
      "La recherche, les favoris, le compte client et le panier accompagnent l’exploration et l’achat. Les fiches détaillent les articles et, lorsque nécessaire, leurs variantes.",
      "La broderie, les étiquettes tissées et la gravure bénéficient de contenus dédiés pour les demandes spécifiques.",
    ],
    results: [
      { title: "Un catalogue en ligne", text: "Les différentes collections disposent d’une présentation commune." },
      { title: "Deux types de besoins", text: "La boutique accueille les achats individuels et la découverte des offres de personnalisation." },
      { title: "Un support évolutif", text: "Le site forme une base pour enrichir l’offre textile et soutenir l’activité commerciale." },
    ],
    cover: image("abn-cover", 1800, 651, "Panorama des interfaces de la boutique ABN Factory"),
    gallery: [image("abn-gallery", 1750, 899, "Présentation de la boutique ABN Factory sur ordinateur et mobile")],
    website: "https://abnfactory.com",
    service: { href: "/solutions-digitales/site-ecommerce", label: "Création de site e-commerce" },
  },
  {
    slug: "creation-de-l-ecosysteme-digital-d-alteractweb",
    title: "Création de l’écosystème digital d’AlteractWeb",
    client: "HG-AlteractWeb",
    year: 2026,
    expertises: ["Digitalisation", "E-commerce", "SaaS", "Site web"],
    intro: "Comment donner une forme claire à une offre qui rassemble plusieurs métiers du digital ? Notre atelier a imaginé une plateforme pour présenter ses expertises, orienter les visiteurs et accueillir de nouveaux projets.",
    context: "AlteractWeb réunit la création digitale et les logiciels métiers au sein de Hopla Groupe. Il fallait rendre cette diversité intelligible, tout en permettant aux entreprises de trouver facilement la prestation ou l’outil dont elles ont besoin.",
    mission: "Concevoir l’architecture des informations, les parcours utilisateurs et l’identité de l’expérience, puis développer la plateforme avec des bases de référencement dès sa création.",
    objectives: [
      { title: "Clarifier les expertises", text: "Rendre distinctes les familles de solutions et les besoins auxquels elles répondent." },
      { title: "Affirmer une identité", text: "Donner une personnalité reconnaissable à l’atelier digital." },
      { title: "Faciliter le premier échange", text: "Accompagner la découverte de chaque prestation jusqu’à la prise de contact." },
      { title: "Préparer la suite", text: "Construire une architecture permettant d’ajouter des offres et des réalisations." },
    ],
    solution: [
      "L’écosystème distingue les prestations digitales des outils de gestion : conception web, e-commerce, applications et design d’une part, logiciels locatifs, scolaires et associatifs de l’autre.",
      "Des pages dédiées expliquent les usages et les besoins de chaque secteur. L’interface responsive et la hiérarchie des contenus facilitent la consultation sur différents écrans.",
      "La structure des pages et leurs métadonnées donnent à chaque expertise son propre espace de visibilité. Le site peut accueillir de nouveaux contenus sans repartir de zéro.",
    ],
    results: [
      { title: "Des univers distincts", text: "Chaque famille d’offres trouve sa place dans une plateforme commune." },
      { title: "Des parcours contextualisés", text: "Les visiteurs peuvent partir de leur besoin ou de leur secteur d’activité." },
      { title: "Une identité cohérente", text: "Les contenus et les interfaces traduisent le positionnement de l’atelier." },
      { title: "Une base durable", text: "La plateforme est conçue pour évoluer avec l’offre et les projets futurs." },
    ],
    cover: image("alteract-cover", 1600, 578, "Maquettes panoramiques de l’écosystème digital AlteractWeb"),
    gallery: [image("alteract-gallery", 1751, 898, "Trois vues de la présentation de l’offre digitale AlteractWeb")],
    website: "https://alteractweb.com",
    service: { href: "/solutions-digitales", label: "Nos solutions digitales" },
  },
  {
    slug: "creation-de-l-application-mobile-elecconso",
    title: "Création de l’application mobile ElecConso",
    client: "ElecConso (projet interne)",
    year: 2026,
    expertises: ["Application mobile", "Digitalisation"],
    intro: "Une application mobile conçue par AlteractWeb pour aider les foyers en Côte d’Ivoire à anticiper leurs recharges d’électricité et comprendre leur consommation.",
    context: "Combien de jours reste-t-il avant la prochaine recharge ? Quels appareils pèsent le plus sur la consommation ? Pour les foyers équipés d’un compteur électrique prépayé, le crédit disponible en kWh ne donne pas toujours une vision claire du temps restant ni du budget à prévoir. ElecConso est né de cette réalité quotidienne : rendre les données électriques compréhensibles et utiles, directement depuis un smartphone.",
    mission: "Notre atelier a imaginé et développé une application mobile qui transforme les relevés de compteur, les recharges enregistrées et les habitudes de consommation en repères concrets. De la conception des parcours UX/UI au développement des fonctionnalités de calcul et de simulation, nous avons privilégié une expérience accessible, adaptée aux usages des foyers ivoiriens. Le vert et le bleu pétrole traduisent cet univers énergétique, avec des indicateurs lisibles et des actions clairement identifiées.",
    objectives: [
      { title: "Anticiper la prochaine recharge", text: "Convertir le crédit restant en une estimation d’autonomie et déterminer le volume de kWh à recharger pour une durée choisie." },
      { title: "Mieux comprendre sa consommation", text: "Comparer les relevés du compteur, identifier les appareils les plus énergivores et explorer l’effet d’un changement d’usage." },
      { title: "Garder une vision de son budget", text: "Regrouper les recharges saisies en francs CFA et comparer les dépenses enregistrées au budget prévisionnel." },
      { title: "Mieux se préparer aux coupures", text: "Suivre les interruptions déclarées et estimer les besoins énergétiques des appareils prioritaires en cas de coupure." },
    ],
    solution: [
      "L’écran d’accueil rassemble les informations essentielles : autonomie estimée, crédit restant, consommation quotidienne et dernier relevé. Le parcours compteur permet de mettre à jour le solde et de calculer la quantité de kWh à recharger pour atteindre une date ou une durée souhaitée.",
      "Les espaces d’analyse réunissent les dépenses en francs CFA, les projections sur trente jours et la consommation théorique des appareils configurés. À partir des relevés saisis, le suivi intelligent compare les consommations observées entre deux dates et affine les repères disponibles selon les données enregistrées.",
      "L’application propose également un historique des coupures déclarées par l’utilisateur, avec leur fréquence et leur durée cumulée. Un simulateur d’énergie de secours permet de choisir les appareils à maintenir en fonctionnement et une durée d’interruption pour estimer les besoins correspondants.",
      "Enfin, des simulations d’usage permettent de visualiser, à titre indicatif, l’effet d’une modification des habitudes. Les estimations et projections sont distinguées des données réellement saisies : elles constituent des outils d’aide à la décision, et non des mesures en temps réel ou des garanties d’économies.",
    ],
    results: [
      { title: "Une expérience mobile centrée sur l’usage", text: "Les fonctions principales sont regroupées dans une navigation cohérente, avec un tableau de bord qui rend les indicateurs essentiels accessibles." },
      { title: "Des données énergétiques rendues lisibles", text: "Le crédit, les kWh, les jours d’autonomie et les montants en FCFA deviennent des repères complémentaires pour organiser ses recharges." },
      { title: "Des outils pour se projeter", text: "Les analyses, estimations et simulations permettent d’explorer différents scénarios de consommation et de préparation aux coupures." },
      { title: "Une identité digitale reconnaissable", text: "La charte verte et bleu pétrole, les cartes d’information et la hiérarchie visuelle unifient les différents écrans de l’application." },
    ],
    cover: image("elecconso-cover", 1800, 651, "Bannière de présentation d’ElecConso avec les interfaces de l’application mobile"),
    gallery: [
      image("elecconso-slider-01", 1750, 899, "Maquettes ElecConso : aperçu des fonctionnalités de suivi électrique et de gestion des recharges"),
      image("elecconso-slider-02", 1751, 898, "Maquettes ElecConso : aperçu des analyses et des outils de simulation de la consommation"),
    ],
    website: "https://monapp.elecconso.app/tableau-de-bord",
    service: { href: "/solutions-digitales/application-mobile", label: "Développement d’applications mobiles" },
  },
  {
    slug: "creation-de-la-plateforme-digitale-de-resolv-consulting",
    title: "Création de la plateforme digitale de Resolv Consulting",
    client: "Resolv Consulting",
    year: 2024,
    expertises: ["E-commerce"],
    intro: "Un site conçu pour rendre les offres de Resolv Consulting plus accessibles et rapprocher les visiteurs des solutions et services proposés.",
    context: "Resolv Consulting fournit du matériel et des solutions notamment à destination des entreprises en Côte d’Ivoire. Le projet répondait au besoin de présenter ces activités en ligne avec une organisation claire.",
    mission: "Structurer les informations, concevoir un parcours accessible et développer un site adapté aux usages des prospects et des clients de Resolv Consulting.",
    objectives: [
      { title: "Structurer les activités", text: "Organiser l’offre pour orienter les visiteurs vers les solutions pertinentes." },
      { title: "Présenter la marque", text: "Créer une présence web professionnelle et cohérente." },
      { title: "Simplifier les échanges", text: "Mettre les moyens de contact à portée du visiteur." },
      { title: "Permettre de nouvelles évolutions", text: "Préparer un support qui puisse suivre le développement de l’entreprise." },
    ],
    solution: [
      "L’architecture du site met en avant les différentes activités et facilite l’accès aux informations utiles.",
      "La conception graphique et l’adaptation mobile privilégient des parcours directs, depuis la découverte des produits et services jusqu’à la prise de contact.",
    ],
    results: [
      { title: "Un point d’entrée digital", text: "L’entreprise dispose d’un espace web pour présenter son activité." },
      { title: "Des informations accessibles", text: "Les visiteurs peuvent repérer les offres qui correspondent à leurs besoins." },
      { title: "Un support pour la relation client", text: "La navigation rapproche l’offre des possibilités de contact." },
    ],
    cover: image("resolv-cover", 1800, 651, "Panorama des pages du site Resolv Consulting"),
    gallery: [image("resolv-gallery", 1751, 898, "Interfaces de Resolv Consulting sur ordinateur et smartphone")],
    website: "https://resolv-consulting.com",
    service: { href: "/solutions-digitales/site-ecommerce", label: "Création de site e-commerce" },
  },
];

export const realisationPath = (slug: string) => `/realisations/${slug}`;
export const getRealisation = (slug: string) => realisations.find((project) => project.slug === slug);
