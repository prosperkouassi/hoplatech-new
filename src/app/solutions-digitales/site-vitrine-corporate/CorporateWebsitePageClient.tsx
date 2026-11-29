// Page service site vitrine corporate
'use client';

import CorporateHero from './CorporateHero';
import CorporateJourney from './CorporateJourney';
import boardStyles from './CorporateBoards.module.css';
import offerStyles from './CorporateOffers.module.css';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import placeholder from './CorporateImagePlaceholder.module.css';
import {
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Globe2,
  Building2,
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
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20la%20cr%C3%A9ation%20d%E2%80%99un%20site%20vitrine%20pour%20mon%20entreprise';

const benefits = [
  { number: '01', icon: Search, title: 'Être visible', description: 'Présentez vos services aux entreprises qui les recherchent à Abidjan et en Côte d’Ivoire.' },
  { number: '02', icon: Camera, title: 'Montrer votre expertise', description: 'Valorisez vos réalisations, votre équipe et vos références avec des contenus convaincants.' },
  { number: '03', icon: CalendarDays, title: 'Générer des contacts', description: 'Facilitez les demandes de devis et de rendez-vous depuis tous les écrans.' },
  { number: '04', icon: Sparkles, title: 'Inspirer confiance', description: 'Donnez une image professionnelle et cohérente à chaque point de contact.' },
];

const offers = [
  { name: 'Essentiel', audience: 'Entreprises qui souhaitent une présence professionnelle', items: ['Site vitrine responsive', 'Présentation de l’entreprise et des services', 'Coordonnées, localisation et formulaire', 'Optimisation SEO locale de base', 'Lien WhatsApp et réseaux sociaux'] },
  { name: 'Signature', audience: 'Entreprises qui veulent affirmer leur positionnement', items: ['Toutes les fonctionnalités Essentiel', 'Design et contenus sur mesure', 'Pages services et réalisations', 'Témoignages et références', 'Accompagnement éditorial et SEO local'], featured: true },
  { name: 'Évolution', audience: 'Entreprises aux contenus et besoins évolutifs', items: ['Toutes les fonctionnalités Signature', 'Gestion autonome des contenus', 'Pages métiers et zones desservies', 'Formulaires avancés selon les besoins', 'Architecture évolutive et accompagnement'] },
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

export default function CorporateWebsitePageClient() {
  return (
    <main className="overflow-x-hidden bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <CorporateHero whatsappHref={whatsappHref} />

      <CorporateJourney />

      {/* BÉNÉFICES */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">
              Pourquoi un site vitrine corporate ?
            </span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">
              Pourquoi créer un site vitrine corporate à Abidjan ?
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Un site vitrine professionnel aide vos futurs clients à trouver vos services à Abidjan, comprendre votre expertise et vous contacter directement.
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
              Concentrez-vous sur vos clients et vos projets
            </h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Nous prenons en charge les éléments essentiels de votre performance digitale.
            </p>
          </div>

          <div className={`mt-12 ${boardStyles.gridThree}`}>
            {[
              { icon: LayoutDashboard, title: 'Demandes qualifiées', text: 'Une offre lisible et un parcours clair aident le bon prospect à vous contacter.', note: 'Un parcours clair' },
              { icon: Globe2, title: 'Votre identité', text: 'Un design cohérent reflète votre expertise et votre manière de travailler.', note: 'Votre signature' },
              { icon: ShieldCheck, title: 'Performance et sécurité', text: 'Un site rapide, mobile et maintenable soutient votre visibilité durablement.', note: 'Un ouvrage fait pour durer' },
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
                Votre futur site vitrine corporate
              </span>

              <span className="hidden h-px w-14 bg-brand-primary/50 sm:block" />
            </div>

            <h2 className="mt-5 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginez votre futur <span className="text-brand-primary">site vitrine corporate</span></h2>
            <p className="mx-auto mt-6 max-w-3xl font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un prospect découvre votre nom, cherche vos réalisations et se demande si vous êtes le bon partenaire. En quelques instants, votre site doit lui donner des repères clairs. Ces espaces accueilleront les visuels de votre futur site.</p>
          </div>
          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            {[
              { title: 'Une entreprise que l’on comprend', text: 'Un espace pour vos métiers, votre équipe et vos références.', details: 'Expertise · Équipe · Réalisations' },
              { title: 'Une relation qui démarre', text: 'Un espace pour vos services, vos preuves et la prise de contact.', details: 'Services · Confiance · Contact' },
            ].map((concept, index) => <article key={concept.title} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
              <div className={placeholder.showcase} role="img" aria-label={`Emplacement réservé au futur visuel ${index + 1} du site vitrine corporate`} />
              <div className="p-7 sm:p-8"><h3 className="font-urbanist text-2xl font-bold sm:text-3xl">{concept.title}</h3><p className="mt-3 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{concept.text}</p><p className="mt-7 border-t border-gray-100 pt-6 font-kanit text-sm text-brand-primary dark:border-gray-800">{concept.details}</p></div>
            </article>)}
          </div>
        </div>
      </section>


      {/* OFFRES */}
      <section className={offerStyles.section} aria-labelledby="site-vitrine-corporate-offers-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Nos formules · Site vitrine corporate à Abidjan</p>
          <h2 id="site-vitrine-corporate-offers-title">Une formule adaptée à votre activité et à vos objectifs</h2>
          <p>Le périmètre définitif est ajusté après un échange sur vos besoins, vos contenus et vos outils existants. Nous concevons votre site vitrine corporate à Abidjan autour de votre activité et de vos clients.</p>
        </div>
        <div className={offerStyles.grid}>
          {offers.map((offer, index) => {
            const Icon = [Building2, LayoutDashboard, Globe2][index];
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
      <section id="methode" className={offerStyles.method} aria-labelledby="site-vitrine-corporate-method-title">
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Le carnet de fabrication</p>
          <h2 id="site-vitrine-corporate-method-title">De votre vision à la mise en ligne</h2>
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

      <AtelierFinalCTA whatsappHref={whatsappHref} />
    </main>
  );
}