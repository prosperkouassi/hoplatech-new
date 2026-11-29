// Page service site e-commerce
'use client';

import EcommerceHero from './EcommerceHero';
import EcommerceJourney from './EcommerceJourney';
import boardStyles from './EcommerceBoards.module.css';
import offerStyles from './EcommerceOffers.module.css';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import placeholder from './EcommerceImagePlaceholder.module.css';
import {
  ChevronDown,
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Globe2,
  ShoppingBag,
  LayoutDashboard,
  MessageCircle,
  ClipboardList,
  PencilRuler,
  Code2,
  Send,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';



const whatsappHref =
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20la%20cr%C3%A9ation%20d%E2%80%99une%20boutique%20en%20ligne';

const faqItems = [
  {
    question: 'Quels moyens de paiement peuvent être intégrés ?',
    answer:
      'Nous pouvons intégrer des solutions compatibles avec les cartes bancaires, le Mobile Money, le paiement à la livraison ou le virement. Le choix dépend de votre marché, de votre structure juridique, des devises utilisées et des prestataires disponibles.',
  },
  {
    question: 'Y a-t-il des commissions sur les ventes ?',
    answer:
      'AlteractWeb ne prélève pas automatiquement de commission sur chaque vente. En revanche, les prestataires de paiement, de livraison ou certains services externes peuvent appliquer leurs propres frais. Ces coûts sont identifiés avant leur intégration.',
  },
  {
    question: 'Pourrai-je gérer les produits et les commandes moi-même ?',
    answer:
      'Oui. L’interface d’administration peut vous permettre de créer les produits, modifier les prix, suivre les stocks, traiter les commandes, gérer les promotions et consulter les informations clients selon le périmètre retenu.',
  },
  {
    question: 'Comment sont gérées la livraison et les zones desservies ?',
    answer:
      'Nous configurons les zones, tarifs, seuils de gratuité, délais et options de retrait selon votre organisation. Une connexion à un partenaire logistique peut être étudiée lorsque celui-ci dispose d’une API ou d’un module compatible.',
  },
  {
    question: 'Puis-je utiliser mon nom de domaine et mon hébergement actuels ?',
    answer:
      'Oui, après vérification technique. Une boutique en ligne demande un environnement adapté à son trafic, à son stockage, à sa sécurité et aux technologies choisies. Une migration peut être recommandée si l’installation actuelle est insuffisante.',
  },
  {
    question: 'La boutique et les paiements sont-ils sécurisés ?',
    answer:
      'La boutique intègre le HTTPS et les bonnes pratiques de sécurité adaptées au projet. Les données de paiement sensibles sont traitées par les prestataires agréés retenus et ne sont pas directement stockées sur votre site.',
  },
  {
    question: 'Qui ajoute les produits et les contenus au lancement ?',
    answer:
      'Le nombre de produits intégrés, la préparation des fiches, les photos et les textes sont définis dans la proposition. Vous pouvez fournir un catalogue structuré ou nous confier une partie de l’intégration et de l’optimisation des contenus.',
  },
  {
    question: 'La maintenance est-elle prévue après la mise en ligne ?',
    answer:
      'Les tests, la mise en ligne et la prise en main sont compris dans la livraison. La maintenance continue, les sauvegardes, la surveillance, les mises à jour et les futures évolutions peuvent faire l’objet d’un accompagnement distinct.',
  },
];

const benefits = [
  { number: '01', icon: Search, title: 'Être trouvé', description: 'Rendez vos produits visibles sur les recherches pertinentes à Abidjan et en Côte d’Ivoire.' },
  { number: '02', icon: Camera, title: 'Donner envie', description: 'Présentez vos produits avec des visuels et descriptions qui aident à choisir.' },
  { number: '03', icon: CalendarDays, title: 'Faciliter l’achat', description: 'Réduisez les obstacles entre la fiche produit et la commande.' },
  { number: '04', icon: Sparkles, title: 'Fidéliser', description: 'Offrez une expérience claire qui donne envie de revenir.' },
];

const offers = [
  { name: 'Lancement', audience: 'Commerçants qui ouvrent leur première boutique', items: ['Boutique responsive et catalogue', 'Fiches produits et catégories', 'Panier et tunnel de commande', 'Paiement selon les solutions compatibles', 'SEO des produits et pages principales'] },
  { name: 'Croissance', audience: 'Boutiques qui souhaitent développer leurs ventes', items: ['Toutes les fonctionnalités Lancement', 'Design personnalisé et contenus optimisés', 'Variantes, promotions et codes de réduction', 'Gestion des stocks et commandes', 'Zones et tarifs de livraison'], featured: true },
  { name: 'Sur mesure', audience: 'Catalogues et parcours de vente plus complexes', items: ['Toutes les fonctionnalités Croissance', 'Parcours et intégrations sur mesure', 'Gestion avancée selon les besoins', 'Automatisations possibles après cadrage', 'Architecture évolutive et accompagnement'] },
];

const processSteps = [
  {
    title: 'Immersion',
    description: 'Nous découvrons votre activité, votre clientèle et vos objectifs.',
  },
  {
    title: 'Conception',
    description: 'Nous structurons vos contenus dans un parcours clair.',
  },
  {
    title: 'Développement',
    description: 'Nous intégrons les fonctionnalités, le responsive et les optimisations SEO.',
  },
  {
    title: 'Mise en ligne',
    description: 'Nous testons, déployons et vous accompagnons dans la prise en main.',
  },
];

export default function EcommerceWebsitePageClient() {
  return (
    <main className="overflow-x-hidden bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <EcommerceHero whatsappHref={whatsappHref} />

      <EcommerceJourney />

      {/* BÉNÉFICES */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Pourquoi un site e-commerce ?
            </span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Pourquoi créer un site e-commerce à Abidjan ?
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
Un site e-commerce professionnel rend vos produits visibles à Abidjan et en Côte d’Ivoire, facilite le choix et accompagne chaque client jusqu’à sa commande.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridFour}`}>
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.number} className={boardStyles.board}>
                  <span className={boardStyles.corner} aria-hidden="true" />
                  <span className={boardStyles.label}>Planche {benefit.number}</span>
                  <h3>{benefit.title}</h3>
                  <span className={boardStyles.rule} aria-hidden="true" />
                  <p className={boardStyles.description}>{benefit.description}</p>
                  <div className={boardStyles.sketch} aria-hidden="true"><Icon /><span>·····</span><ArrowUpRight /></div>
                  <p className={boardStyles.annotation}>{["Être trouvé", "Donner envie", "Passer à l’action", "Inspirer confiance"][Number(benefit.number) - 1]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PILIERS */}
      <section className="bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Une solution clé en main
            </span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Concentrez-vous sur vos produits et vos clients
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Nous prenons en charge les éléments essentiels de votre performance digitale.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridThree}`}>
            {[
              { icon: LayoutDashboard, title: 'Parcours d’achat', text: 'Du catalogue à la commande, chaque étape répond à une question du client.', note: 'Un parcours clair' },
              { icon: Globe2, title: 'Votre marque', text: 'La boutique reflète votre univers et met les produits au premier plan.', note: 'Votre signature' },
              { icon: ShieldCheck, title: 'Performance et sécurité', text: 'Une expérience mobile rapide et un paiement traité par un prestataire adapté.', note: 'Un ouvrage fait pour durer' },
            ].map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className={boardStyles.board}>
                  <span className={boardStyles.corner} aria-hidden="true" />
                  <span className={boardStyles.label}>{pillar.title}</span>
                  <h3>{pillar.title}</h3>
                  <span className={boardStyles.rule} aria-hidden="true" />
                  <p className={boardStyles.description}>{pillar.text}</p>
                  <div className={boardStyles.sketch} aria-hidden="true"><Icon /><span>·····</span><ArrowUpRight /></div>
                  <p className={boardStyles.annotation}>{pillar.note}</p>
                  <span className={boardStyles.number}>0{index + 1} / 03</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>
            {/* VISUELS À VENIR */}
      <section className="relative overflow-hidden bg-white px-4 py-24 dark:bg-brand-dark sm:py-28">
        {/* Décoration de fond */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-brand-primary/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-52 -left-52 h-[420px] w-[420px] rounded-full border border-brand-primary/10"
        />

        <div className="container relative z-10 mx-auto max-w-6xl">
          {/* En-tête centré */}
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />

              <span className="font-kanit text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
                Votre futur site e-commerce
              </span>

              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />
            </div>

            <h2 className="mt-5 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginez votre futur <span className="text-brand-primary">site e-commerce</span></h2>
            <p className="mx-auto mt-6 max-w-3xl font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un produit attire le regard. Une fiche répond aux questions. Un paiement clair aide à franchir le pas. Chaque détail compte avant la première commande. Ces espaces accueilleront les visuels de votre futur site.</p>
          </div>
          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {[
              { title: 'Une collection qui attire', text: 'Un espace pour vos produits, vos nouveautés et votre univers.', details: 'Catalogue · Collections · Produits' },
              { title: 'Une commande qui rassure', text: 'Un espace pour le panier, les options de livraison et la confirmation.', details: 'Panier · Paiement · Livraison' },
            ].map((concept, index) => <article key={concept.title} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
              <div className={placeholder.showcase} role="img" aria-label={`Emplacement réservé au futur visuel ${index + 1} du site e-commerce`} />
              <div className="p-7 sm:p-8"><h3 className="font-urbanist text-2xl font-bold sm:text-3xl">{concept.title}</h3><p className="mt-3 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{concept.text}</p><p className="mt-7 border-t border-gray-100 pt-6 font-kanit text-sm text-brand-primary dark:border-gray-800">{concept.details}</p></div>
            </article>)}
          </div>
        </div>
      </section>


      {/* OFFRES */}
      <section className={offerStyles.section} aria-labelledby="site-ecommerce-offers-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Nos formules · Site e-commerce à Abidjan</p>
          <h2 id="site-ecommerce-offers-title">Une formule adaptée à votre activité et à vos objectifs</h2>
          <p>Le périmètre définitif est ajusté après un échange sur vos besoins, vos contenus et vos outils existants. Nous concevons votre site e-commerce à Abidjan autour de votre activité et de vos clients.</p>
        </div>
        <div className={offerStyles.grid}>
          {offers.map((offer, index) => {
            const Icon = [ShoppingBag, LayoutDashboard, Globe2][index];
            return (
              <article key={offer.name} className={`${offerStyles.board} ${offer.featured ? offerStyles.featured : ''}`}>
                {offer.featured && <span className={offerStyles.badge}>RECOMMANDÉE</span>}
                <span className={offerStyles.ticket}>0{index + 1} / {offer.name.toUpperCase()}</span>
                <Icon className={offerStyles.icon} size={32} strokeWidth={1.25} aria-hidden="true" />
                <h3>{offer.name}</h3>
                <p className={offerStyles.audience}>{offer.audience}</p>
                <span className={offerStyles.rule} aria-hidden="true" />
                <ul>{offer.items.map(item => <li key={item}><CheckCircle2 size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={offerStyles.button}>Échanger sur cette offre <MessageCircle size={18} aria-hidden="true" /></a>
              </article>
            );
          })}
        </div>
      </section>

      {/* MÉTHODE */}
      <section id="methode" className={offerStyles.method} aria-labelledby="site-ecommerce-method-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Le carnet de fabrication</p>
          <h2 id="site-ecommerce-method-title">De votre vision à la mise en ligne</h2>
          <p>Un accompagnement structuré pour construire un site fidèle à votre activité.</p>
        </div>
        <div className={offerStyles.methodGrid}>
          {processSteps.map((step, index) => {
            const Icon = [ClipboardList, PencilRuler, Code2, Send][index];
            return <article className={offerStyles.step} key={step.title}>
              <span className={offerStyles.stepNumber}>ÉTAPE 0{index + 1}</span>
              <Icon size={38} strokeWidth={1.25} aria-hidden="true" />
              <h3>{step.title}</h3><p>{step.description}</p>
            </article>;
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#111113] px-4 py-24 text-white sm:py-28">
        <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Questions fréquentes</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Ce qu’il faut savoir avant de lancer votre boutique</h2>
            <p className="mt-6 font-kanit text-lg leading-relaxed text-white/65">
              Paiements, commissions, catalogue, livraison ou maintenance : clarifions les sujets essentiels de votre projet e-commerce.
            </p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white transition hover:bg-red-600">
              Poser une autre question <MessageCircle size={18} />
            </a>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqItems.map((item, index) => (
              <details key={item.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-urbanist text-lg font-bold outline-none transition hover:text-brand-secondary focus-visible:text-brand-secondary sm:py-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 font-kanit text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.question}</span>
                  </span>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition group-open:rotate-180 group-open:border-brand-primary group-open:bg-brand-primary">
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </summary>
                <div className="pb-7 pl-10 pr-12 sm:pb-8">
                  <p className="max-w-3xl font-kanit leading-relaxed text-white/65">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AtelierFinalCTA whatsappHref={whatsappHref} />
    </main>
  );
}