'use client';

import HotelServiceHero from '@/components/HotelServiceHero';
import HotelServiceJourney from '@/components/HotelServiceJourney';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import boardStyles from './HotelBoards.module.css';
import offerStyles from './HotelOffers.module.css';
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Camera,
  CheckCircle2,
  ClipboardList,
  Code2,
  Globe2,
  Hotel,
  LayoutDashboard,
  MessageCircle,
  PencilRuler,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const whatsappHref =
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20la%20cr%C3%A9ation%20d%27un%20site%20web%20pour%20mon%20h%C3%B4tel.';

const benefits = [
  {
    number: '01',
    icon: Search,
    title: 'Gagner en visibilité',
    description:
      'Attirez de nouveaux voyageurs grâce à un site rapide et à un référencement naturel structuré.',
  },
  {
    number: '02',
    icon: Camera,
    title: 'Mettre en valeur',
    description:
      'Présentez votre établissement avec des images soignées et des contenus qui donnent envie de séjourner.',
  },
  {
    number: '03',
    icon: CalendarDays,
    title: 'Simplifier les réservations',
    description:
      'Réduisez les frictions avec un parcours de réservation clair, pratique et adapté au mobile.',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Renforcer votre image',
    description:
      'Affirmez le standing et la personnalité de votre hôtel avec une identité digitale cohérente.',
  },
];

const offers = [
  {
    name: 'Essentiel',
    audience: 'Hôtels indépendants, maisons d’hôtes et résidences',
    items: [
      'Site professionnel responsive',
      'Présentation des chambres et services',
      'Galerie photo immersive',
      'Formulaire de contact et localisation',
      'SEO local de base',
      'Connexion aux réseaux sociaux et à WhatsApp',
    ],
  },
  {
    name: 'Confort',
    audience: 'Établissements souhaitant développer leurs réservations directes',
    items: [
      'Toutes les fonctionnalités de l’offre Essentiel',
      'Design sur mesure',
      'Pages chambres, tarifs, activités et services',
      'Synchronisation Google Calendar',
      'Module de réservation en ligne',
      'Accompagnement à la mise en valeur des contenus',
    ],
    featured: true,
  },
  {
    name: 'Premium',
    audience: 'Établissements ambitieux visant une expérience digitale complète',
    items: [
      'Toutes les fonctionnalités de l’offre Confort',
      'Création ou refonte complète',
      'Design premium et identité renforcée',
      'Réservation avancée avec disponibilités',
      'Connexion aux plateformes externes en option',
      'Architecture évolutive et accompagnement renforcé',
    ],
  },
];

const processSteps = [
  {
    title: 'Immersion',
    description:
      'Nous analysons votre établissement, votre clientèle et vos objectifs.',
  },
  {
    title: 'Conception',
    description:
      'Nous structurons les contenus et créons une interface à votre image.',
  },
  {
    title: 'Développement',
    description:
      'Nous intégrons les fonctionnalités, le responsive et les optimisations SEO.',
  },
  {
    title: 'Mise en ligne',
    description:
      'Nous testons, déployons et vous accompagnons dans la prise en main.',
  },
];

export default function HotelWebsitePageClient() {
  return (
    <main className="overflow-x-hidden bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <HotelServiceHero whatsappHref={whatsappHref} />

      <HotelServiceJourney />

      {/* BÉNÉFICES */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Pourquoi créer un site hôtelier ?
            </span>

            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Pourquoi créer un site internet professionnel pour votre hôtel ?
            </h2>

            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Un site hôtelier professionnel vous permet de renforcer votre
              visibilité, présenter votre établissement, développer les
              réservations directes et réduire votre dépendance aux plateformes
              de réservation externes.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridFour}`}>
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.number}
                  className={boardStyles.board}
                >
                  <span
                    className={boardStyles.corner}
                    aria-hidden="true"
                  />

                  <span className={boardStyles.label}>
                    Planche {benefit.number}
                  </span>

                  <h3>{benefit.title}</h3>

                  <span
                    className={boardStyles.rule}
                    aria-hidden="true"
                  />

                  <p className={boardStyles.description}>
                    {benefit.description}
                  </p>

                  <div
                    className={boardStyles.sketch}
                    aria-hidden="true"
                  >
                    <Icon />
                    <span>·····</span>
                    <ArrowUpRight />
                  </div>

                  <p className={boardStyles.annotation}>
                    {benefit.title === 'Gagner en visibilité'
                      ? 'Être trouvé'
                      : benefit.title === 'Mettre en valeur'
                        ? 'Donner envie'
                        : benefit.title === 'Simplifier les réservations'
                          ? 'Passer à l’action'
                          : 'Inspirer confiance'}
                  </p>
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
              Concentrez-vous sur l’accueil de vos clients
            </h2>

            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Nous prenons en charge les éléments essentiels de votre
              performance digitale.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridThree}`}>
            {[
              {
                icon: LayoutDashboard,
                title: 'Réservations directes',
                text: 'Un parcours clair pour consulter les chambres, les tarifs et les disponibilités sans dépendre uniquement des plateformes intermédiaires.',
                note: 'Le bon chemin vers la réservation',
              },
              {
                icon: Globe2,
                title: 'Image de marque',
                text: 'Un design soigné, des visuels immersifs et une identité cohérente pour refléter la qualité réelle de votre établissement.',
                note: 'Votre hôtel, votre signature',
              },
              {
                icon: ShieldCheck,
                title: 'Performance et sécurité',
                text: 'Un site rapide, responsive, maintenable et conçu selon les bonnes pratiques de sécurité et de référencement.',
                note: 'Un ouvrage fait pour durer',
              },
            ].map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <article
                  key={pillar.title}
                  className={boardStyles.board}
                >
                  <span
                    className={boardStyles.corner}
                    aria-hidden="true"
                  />

                  <span className={boardStyles.label}>
                    {pillar.title}
                  </span>

                  <h3>{pillar.title}</h3>

                  <span
                    className={boardStyles.rule}
                    aria-hidden="true"
                  />

                  <p className={boardStyles.description}>
                    {pillar.text}
                  </p>

                  <div
                    className={boardStyles.sketch}
                    aria-hidden="true"
                  >
                    <Icon />
                    <span>·····</span>
                    <ArrowUpRight />
                  </div>

                  <p className={boardStyles.annotation}>
                    {pillar.note}
                  </p>

                  <span className={boardStyles.number}>
                    0{index + 1} / 03
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SITES TÉMOINS */}
      <section className="relative overflow-hidden bg-white px-4 py-24 dark:bg-brand-dark sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-brand-primary/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-52 -left-52 h-[420px] w-[420px] rounded-full border border-brand-primary/10"
        />

        <div className="container relative z-10 mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />

              <span className="font-kanit text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
                Nos sites témoins
              </span>

              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />
            </div>

            <h2 className="mt-5 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Découvrez votre futur{' '}
              <span className="text-brand-primary">
                site hôtelier
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Deux univers, deux identités. Explorez nos sites témoins et
              découvrez comment AlteractWeb peut valoriser votre établissement
              et simplifier l&apos;expérience de réservation de vos clients.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {/* HÔTEL PLAGE */}
            <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-gray-800 dark:bg-[#1a1a1a]">
              <a
                href="https://hotel-plage-cyan.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Découvrir le site témoin Hôtel Plage"
                className="relative block h-[340px] overflow-hidden sm:h-[420px]"
              >
                <img
                  src="/images/hotel/hotel-plage-temoin.webp"
                  alt="Aperçu du site témoin Hôtel Plage conçu par AlteractWeb"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/15 to-transparent" />

                <div className="absolute left-7 top-7">
                  <p className="font-kanit text-xs font-medium uppercase tracking-[0.35em] text-white">
                    Hôtel Plage
                  </p>

                  <div className="mt-3 h-px w-14 bg-white/70" />
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="max-w-xs font-urbanist text-2xl font-medium leading-tight text-white sm:text-3xl">
                    L&apos;élégance
                    <br />
                    les pieds dans l&apos;eau
                  </p>
                </div>
              </a>

              <div className="p-7 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-sm">
                    <h3 className="font-urbanist text-2xl font-bold sm:text-3xl">
                      Hôtel Plage
                    </h3>

                    <p className="mt-2 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">
                      Une expérience élégante pensée pour les établissements
                      balnéaires.
                    </p>
                  </div>

                  <a
                    href="https://hotel-plage-cyan.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-shrink-0 items-center justify-center gap-3 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white shadow-sm transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 dark:focus:ring-offset-brand-dark"
                  >
                    Découvrez le site
                    <ArrowRight size={18} />
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-t border-gray-100 pt-6 font-kanit text-sm text-gray-600 dark:border-gray-800 dark:text-gray-300">
                  <span className="flex items-center gap-2">
                    <BedDouble size={19} className="text-brand-primary" />
                    Hébergement
                  </span>

                  <span className="flex items-center gap-2">
                    <Hotel size={19} className="text-brand-primary" />
                    Expérience premium
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={19} className="text-brand-primary" />
                    Réservation
                  </span>
                </div>
              </div>
            </article>

            {/* NOMADE HÔTEL */}
            <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-gray-800 dark:bg-[#1a1a1a]">
              <a
                href="https://hotel-nomade.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Découvrir le site témoin Nomade Hôtel"
                className="relative block h-[340px] overflow-hidden sm:h-[420px]"
              >
                <img
                  src="/images/hotel/nomade-hotel-temoin.webp"
                  alt="Aperçu du site témoin Nomade Hôtel conçu par AlteractWeb"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/15 to-transparent" />

                <div className="absolute left-7 top-7">
                  <p className="font-kanit text-xs font-medium uppercase tracking-[0.35em] text-white">
                    Nomade Hôtel
                  </p>

                  <div className="mt-3 h-px w-14 bg-white/70" />
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="max-w-xs font-urbanist text-2xl font-medium leading-tight text-white sm:text-3xl">
                    Une nouvelle façon
                    <br />
                    de voyager
                  </p>
                </div>
              </a>

              <div className="p-7 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-sm">
                    <h3 className="font-urbanist text-2xl font-bold sm:text-3xl">
                      Nomade Hôtel
                    </h3>

                    <p className="mt-2 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">
                      Une identité contemporaine pour présenter votre
                      établissement et donner envie de réserver.
                    </p>
                  </div>

                  <a
                    href="https://hotel-nomade.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-shrink-0 items-center justify-center gap-3 rounded-lg border-2 border-brand-primary px-6 py-3 font-kanit font-bold text-brand-primary transition hover:bg-brand-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 dark:focus:ring-offset-brand-dark"
                  >
                    Découvrez le site
                    <ArrowRight size={18} />
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-t border-gray-100 pt-6 font-kanit text-sm text-gray-600 dark:border-gray-800 dark:text-gray-300">
                  <span className="flex items-center gap-2">
                    <BedDouble size={19} className="text-brand-primary" />
                    Hébergement
                  </span>

                  <span className="flex items-center gap-2">
                    <Globe2 size={19} className="text-brand-primary" />
                    Expérience
                  </span>

                  <span className="flex items-center gap-2">
                    <Sparkles size={19} className="text-brand-primary" />
                    Identité premium
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className="mx-auto mt-14 max-w-3xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-brand-primary/40" />
              <Hotel size={22} className="text-brand-primary" />
              <span className="h-px w-10 bg-brand-primary/40" />
            </div>

            <p className="mt-4 font-kanit text-xs font-bold uppercase tracking-[0.25em] text-brand-primary">
              Votre projet, notre savoir-faire
            </p>

            <p className="mx-auto mt-4 max-w-2xl font-kanit leading-relaxed text-gray-600 dark:text-gray-400">
              Ces démonstrations sont des exemples : design, contenus,
              fonctionnalités et parcours de réservation sont adaptés à votre
              établissement.
            </p>
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section
        className={offerStyles.section}
        aria-labelledby="hotel-offers-title"
      >
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>
            Nos formules · Site web hôtelier à Abidjan
          </p>

          <h2 id="hotel-offers-title">
            Une offre adaptée à l’ambition de votre établissement
          </h2>

          <p>
            Le périmètre définitif est ajusté après un échange sur vos besoins,
            vos contenus et vos outils existants. Nous concevons votre site
            d’hôtel à Abidjan autour de votre activité.
          </p>
        </div>

        <div className={offerStyles.grid}>
          {offers.map((offer, index) => {
            const Icon = [Hotel, CalendarDays, Globe2][index];

            return (
              <article
                key={offer.name}
                className={`${offerStyles.board} ${
                  offer.featured ? offerStyles.featured : ''
                }`}
              >
                {offer.featured && (
                  <span className={offerStyles.badge}>RECOMMANDÉE</span>
                )}

                <span className={offerStyles.ticket}>
                  0{index + 1} / {offer.name.toUpperCase()}
                </span>

                <Icon
                  className={offerStyles.icon}
                  size={32}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />

                <h3>{offer.name}</h3>

                <p className={offerStyles.audience}>{offer.audience}</p>

                <span className={offerStyles.rule} aria-hidden="true" />

                <ul>
                  {offer.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={offerStyles.button}
                >
                  Échanger sur cette offre
                  <MessageCircle size={18} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* MÉTHODE */}
      <section
        id="methode"
        className={offerStyles.method}
        aria-labelledby="hotel-method-title"
      >
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Le carnet de fabrication</p>

          <h2 id="hotel-method-title">
            De votre vision à la mise en ligne
          </h2>

          <p>
            Un accompagnement structuré pour construire un site fidèle à votre
            établissement.
          </p>
        </div>

        <div className={offerStyles.methodGrid}>
          {processSteps.map((step, index) => {
            const Icon = [
              ClipboardList,
              PencilRuler,
              Code2,
              Send,
            ][index];

            return (
              <article className={offerStyles.step} key={step.title}>
                <span className={offerStyles.stepNumber}>
                  ÉTAPE 0{index + 1}
                </span>

                <Icon
                  size={38}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <AtelierFinalCTA whatsappHref={whatsappHref} />
    </main>
  );
}
