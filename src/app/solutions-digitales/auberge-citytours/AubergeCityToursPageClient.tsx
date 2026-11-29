// Page service auberge et City Tours
'use client';

import AubergeCityToursHero from './AubergeCityToursHero';
import AubergeCityToursJourney from './AubergeCityToursJourney';
import boardStyles from './AubergeBoards.module.css';
import offerStyles from './AubergeOffers.module.css';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import placeholder from './AubergeImagePlaceholder.module.css';
import {
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Globe2,
  BedDouble,
  Compass,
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
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20la%20cr%C3%A9ation%20d%27un%20site%20web%20pour%20mon%20auberge%20ou%20mes%20City%20Tours.';

const benefits = [
  { number: '01', icon: Search, title: 'Gagner en visibilité', description: 'Faites découvrir vos hébergements et circuits aux personnes qui préparent un voyage à Abidjan, Grand-Bassam ou ailleurs en Côte d’Ivoire.' },
  { number: '02', icon: Camera, title: 'Donner envie de partir', description: 'Montrez votre auberge, vos itinéraires et les expériences locales avec des contenus qui inspirent.' },
  { number: '03', icon: CalendarDays, title: 'Faciliter les demandes', description: 'Simplifiez la demande de chambre, de visite guidée ou d’excursion depuis un téléphone.' },
  { number: '04', icon: Sparkles, title: 'Inspirer confiance', description: 'Présentez clairement le déroulement, les tarifs et les informations utiles avant le départ.' },
];

const offers = [
  { name: 'Auberge', audience: 'Auberges, maisons d’hôtes et hébergements indépendants', items: ['Site responsive à l’image de votre adresse', 'Présentation des chambres et équipements', 'Galerie, tarifs et informations pratiques', 'Demande de réservation ou de disponibilité', 'Localisation, SEO local et contact WhatsApp', 'Liens vers vos réseaux sociaux'] },
  { name: 'City Tours', audience: 'Guides, organisateurs de visites et excursions locales', items: ['Pages pour chaque circuit ou expérience', 'Programme, durée, tarifs et points de départ', 'Galerie des destinations et activités', 'Demande de réservation de visite', 'Contenus optimisés pour vos destinations', 'Contact direct depuis le mobile'], featured: true },
  { name: 'Séjours & expériences', audience: 'Opérateurs réunissant hébergement et excursions', items: ['Présentation intégrée des chambres et circuits', 'Parcours de réservation selon votre organisation', 'Programmes combinés et itinéraires', 'Paiement en ligne en option selon vos outils', 'Expérience multilingue en option', 'Architecture évolutive et accompagnement renforcé'] },
];

const processSteps = [
  {
    title: 'Immersion',
    description: 'Nous découvrons vos hébergements, vos circuits et votre clientèle.',
  },
  {
    title: 'Conception',
    description: 'Nous structurons vos séjours et expériences dans un parcours clair.',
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

export default function AubergeCityToursPageClient() {
  return (
    <main className="overflow-x-hidden bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <AubergeCityToursHero whatsappHref={whatsappHref} />

      <AubergeCityToursJourney />

      {/* BÉNÉFICES */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Pourquoi un site pour votre activité touristique ?
            </span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Pourquoi créer un site pour votre auberge et vos City Tours ?
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Un site touristique professionnel rend vos chambres et circuits visibles dans les recherches locales, aide les voyageurs à préparer leur séjour et facilite les demandes directes de réservation.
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
                  <p className={boardStyles.annotation}>{benefit.title === 'Gagner en visibilité' ? 'Être trouvé' : benefit.title === 'Donner envie de partir' ? 'Donner envie' : benefit.title === 'Faciliter les demandes' ? 'Passer à l’action' : 'Inspirer confiance'}</p>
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
              Concentrez-vous sur l’accueil et les découvertes
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Nous prenons en charge les éléments essentiels de votre performance digitale.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridThree}`}>
            {[
              { icon: LayoutDashboard, title: 'Demandes directes', text: 'Un chemin clair pour demander une chambre, un circuit ou un programme combiné sans multiplier les échanges.', note: 'Le bon chemin vers le départ' },
              { icon: Globe2, title: 'Votre destination', text: 'Photos et récits permettent de découvrir vos lieux de séjour et vos excursions avant même d’arriver.', note: 'Votre territoire, votre signature' },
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
                Votre futur site touristique
              </span>

              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />
            </div>

            <h2 className="mt-5 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginez votre futur <span className="text-brand-primary">site touristique</span></h2>
            <p className="mx-auto mt-6 max-w-3xl font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un parcours à votre image : inspirer un séjour, présenter les circuits et faciliter la demande. Chaque site est conçu autour de vos hébergements, de vos activités et de vos destinations réelles.</p>
          </div>
          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {[
              { title: 'Une adresse où poser ses valises', text: 'Un espace pour imaginer la présentation de vos chambres, de votre accueil et des atouts de votre auberge.', details: 'Hébergement · Services · Localisation' },
              { title: 'Une expérience à explorer', text: 'Un espace pour imaginer vos circuits, leurs étapes et le chemin vers une demande de réservation.', details: 'Circuits · Départs · Réservation' },
            ].map((concept, index) => <article key={concept.title} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
              <div className={placeholder.showcase} role="img" aria-label={`Emplacement réservé au futur visuel ${index + 1} du site touristique`} />
              <div className="p-7 sm:p-8"><h3 className="font-urbanist text-2xl font-bold sm:text-3xl">{concept.title}</h3><p className="mt-3 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{concept.text}</p><p className="mt-7 border-t border-gray-100 pt-6 font-kanit text-sm text-brand-primary dark:border-gray-800">{concept.details}</p></div>
            </article>)}
          </div>
        </div>
      </section>


      {/* OFFRES */}
      <section className={offerStyles.section} aria-labelledby="auberge-offers-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Nos formules · Site web auberge et City Tours à Abidjan</p>
          <h2 id="auberge-offers-title">Une formule adaptée à votre façon de faire voyager</h2>
          <p>Le périmètre définitif est ajusté après un échange sur vos besoins, vos contenus et vos outils existants. Nous concevons votre site touristique à Abidjan autour de vos destinations et de vos services.</p>
        </div>
        <div className={offerStyles.grid}>
          {offers.map((offer, index) => {
            const Icon = [BedDouble, Compass, Globe2][index];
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
      <section id="methode" className={offerStyles.method} aria-labelledby="auberge-method-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Le carnet de fabrication</p>
          <h2 id="auberge-method-title">De votre destination à la mise en ligne</h2>
          <p>Un accompagnement structuré pour construire un site fidèle à vos hébergements et expériences.</p>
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