// Page service restaurant
'use client';

import RestaurantServiceHero from '@/components/RestaurantServiceHero';
import RestaurantServiceJourney from '@/components/RestaurantServiceJourney';
import boardStyles from '../site-web-hotel/HotelBoards.module.css';
import offerStyles from '../site-web-hotel/HotelOffers.module.css';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import placeholder from '@/components/RestaurantImagePlaceholder.module.css';
import {
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Globe2,
  Utensils,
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
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20la%20cr%C3%A9ation%20d%27un%20site%20web%20pour%20mon%20restaurant.';

const benefits = [
  {
    number: '01',
    icon: Search,
    title: 'Gagner en visibilité',
    description:
      'Attirez les personnes qui cherchent un restaurant dans votre quartier grâce à un site rapide et bien structuré.',
  },
  {
    number: '02',
    icon: Camera,
    title: 'Donner envie',
    description:
      'Présentez votre cuisine, votre salle et votre terrasse avec des images qui donnent envie de venir.',
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Faciliter le passage à table',
    description:
      'Facilitez la prise de contact et la réservation de table depuis un téléphone.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Renforcer votre image',
    description:
      'Faites ressentir la personnalité de votre restaurant avec une identité digitale cohérente.',
  },
];

const offers = [
  { name: 'Essentiel', audience: 'Restaurants indépendants et nouvelles adresses', items: ['Site professionnel adapté au mobile', 'Carte et spécialités mises en valeur', 'Photos, horaires, adresse et itinéraire', 'Référencement local de base', 'Contact direct et lien WhatsApp', 'Liens vers vos réseaux sociaux'] },
  { name: 'Confort', audience: 'Restaurants souhaitant développer leurs réservations directes', items: ['Toutes les fonctionnalités de l’offre Essentiel', 'Design personnalisé à votre image', 'Pages pour la carte, les événements et votre histoire', 'Demande de réservation de table', 'Mise à jour simple de la carte et des horaires', 'Accompagnement à la présentation des contenus'], featured: true },
  { name: 'Premium', audience: 'Restaurants avec plusieurs services ou établissements', items: ['Toutes les fonctionnalités de l’offre Confort', 'Identité visuelle et expérience sur mesure', 'Commande à emporter selon votre organisation', 'Parcours de réservation avancé selon vos besoins', 'Pages dédiées à vos adresses et prestations', 'Architecture évolutive et accompagnement renforcé'] },
];

const processSteps = [
  {
    title: 'Immersion',
    description: 'Nous découvrons votre cuisine, votre clientèle et vos objectifs.',
  },
  {
    title: 'Conception',
    description: 'Nous structurons votre carte et créons une interface à votre image.',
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

export default function RestaurantWebsitePageClient() {
  return (
    <main className="overflow-x-hidden bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <RestaurantServiceHero whatsappHref={whatsappHref} />

      <RestaurantServiceJourney />

      {/* BÉNÉFICES */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Pourquoi un site pour votre restaurant ?
            </span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Pourquoi créer un site internet pour votre restaurant ?
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Un site de restaurant professionnel vous permet de présenter votre carte, vos horaires et votre adresse, de gagner en visibilité sur les recherches locales à Abidjan et de recevoir des demandes directes.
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
                  <p className={boardStyles.annotation}>{benefit.title === 'Gagner en visibilité' ? 'Être trouvé' : benefit.title === 'Donner envie' ? 'Donner envie' : benefit.title === 'Faciliter le passage à table' ? 'Passer à l’action' : 'Inspirer confiance'}</p>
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
              Concentrez-vous sur votre cuisine et vos clients
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Nous prenons en charge les éléments essentiels de votre performance digitale.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridThree}`}>
            {[
              { icon: LayoutDashboard, title: 'Demandes directes', text: 'Votre carte, vos horaires et un accès simple à la réservation ou au contact accompagnent chaque visiteur jusqu’à sa décision.', note: 'Le bon chemin vers votre table' },
              { icon: Globe2, title: 'Votre univers', text: 'Des photos de vos plats et de votre salle racontent votre cuisine et l’expérience que l’on vivra chez vous.', note: 'Votre cuisine, votre signature' },
              { icon: ShieldCheck, title: 'Performance et sécurité', text: 'Un site rapide, responsive, maintenable et conçu selon les bonnes pratiques de sécurité et de référencement.', note: 'Un ouvrage fait pour durer' },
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
            {/* SITES TÉMOINS */}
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
                Votre futur site de restaurant
              </span>

              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />
            </div>

            <h2 className="mt-5 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginez votre futur <span className="text-brand-primary">site de restaurant</span></h2>
            <p className="mx-auto mt-6 max-w-3xl font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un parcours à votre image : donner envie de découvrir votre carte, aider à vous trouver et simplifier la prise de contact. Chaque site est conçu autour de votre établissement et de vos services réels.</p>
          </div>
          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {[
              { title: 'Une première impression qui ouvre l’appétit', text: 'Un espace pour imaginer la présentation de votre salle, de votre cuisine et des plats qui vous distinguent.', details: 'Ambiance · Cuisine · Identité' },
              { title: 'Un parcours jusqu’à votre table', text: 'Un espace pour imaginer votre carte, vos horaires et le chemin vers une réservation ou une prise de contact.', details: 'Carte · Localisation · Réservation' },
            ].map((concept, index) => <article key={concept.title} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
              <div className={placeholder.showcase} role="img" aria-label={`Emplacement réservé au futur visuel ${index + 1} du site de restaurant`} />
              <div className="p-7 sm:p-8"><h3 className="font-urbanist text-2xl font-bold sm:text-3xl">{concept.title}</h3><p className="mt-3 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{concept.text}</p><p className="mt-7 border-t border-gray-100 pt-6 font-kanit text-sm text-brand-primary dark:border-gray-800">{concept.details}</p></div>
            </article>)}
          </div>
        </div>
      </section>


      {/* OFFRES */}
      <section className={offerStyles.section} aria-labelledby="restaurant-offers-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Nos formules · Site web restaurant à Abidjan</p>
          <h2 id="restaurant-offers-title">Une offre adaptée à l’ambition de votre établissement</h2>
          <p>Le périmètre définitif est ajusté après un échange sur vos besoins, vos contenus et vos outils existants. Nous concevons votre site de restaurant à Abidjan autour de votre activité.</p>
        </div>
        <div className={offerStyles.grid}>
          {offers.map((offer, index) => {
            const Icon = [Utensils, CalendarDays, Globe2][index];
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
      <section id="methode" className={offerStyles.method} aria-labelledby="restaurant-method-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Le carnet de fabrication</p>
          <h2 id="restaurant-method-title">De votre cuisine à la mise en ligne</h2>
          <p>Un accompagnement structuré pour construire un site fidèle à votre restaurant.</p>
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

      <AtelierFinalCTA whatsappHref={whatsappHref} />
    </main>
  );
}