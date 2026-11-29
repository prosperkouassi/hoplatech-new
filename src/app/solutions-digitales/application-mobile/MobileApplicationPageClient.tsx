'use client';

import AtelierPageHero from '@/components/AtelierPageHero';

import { useEffect, useRef } from 'react';
import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import Link from 'next/link';
import atelier from './MobileAtelier.module.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Bug,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  CreditCard,
  Gauge,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Plug,
  RefreshCw,
  Rocket,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const whatsappHref =
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20le%20d%C3%A9veloppement%20d%27une%20application%20mobile.';

const expertiseSteps = [
  {
    number: '01',
    icon: Layers,
    title: 'Écouter avant de dessiner',
    description:
      'Tout commence par une situation concrète : un client qui attend un service, une équipe qui répète une tâche. Nous identifions ce qui doit devenir plus simple et définissons un premier produit utile.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Imaginer le premier parcours',
    description:
      'Nous traçons le chemin de l’utilisateur, de sa première ouverture jusqu’à son action essentielle. Un prototype cliquable permet de tester ce parcours avant de le développer.',
  },
  {
    number: '03',
    icon: Settings2,
    title: 'Choisir des fondations durables',
    description:
      'Derrière les écrans, nous préparons les données, les accès et les connexions nécessaires à une application fiable et capable d’évoluer.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Donner vie au produit',
    description:
      'Nous développons par étapes visibles : chaque version permet de vérifier un usage, recueillir vos retours et ajuster la suite.',
  },
  {
    number: '05',
    icon: Plug,
    title: 'Relier les bons services',
    description:
      'Paiement, carte, messagerie ou outil métier trouvent leur place dans le parcours lorsque leur intégration apporte un service utile et compatible.',
  },
  {
    number: '06',
    icon: Bug,
    title: 'Éprouver chaque geste',
    description:
      'Avant le lancement, nous parcourons l’application comme vos utilisateurs : nous vérifions les écrans, les appareils, les erreurs et la protection des données.',
  },
  {
    number: '07',
    icon: Rocket,
    title: 'Accompagner la première ouverture',
    description:
      'Nous préparons les fiches des stores et la mise en ligne, puis accompagnons les premiers utilisateurs dans la découverte du service.',
  },
  {
    number: '08',
    icon: RefreshCw,
    title: 'Écouter après le lancement',
    description:
      'Les usages réels et vos retours indiquent ce qu’il faut corriger, améliorer ou ajouter dans les prochaines versions.',
  },
];

const projectTypes = [
  {
    icon: Store,
    title: 'Application B2C',
    description: 'Services, fidélité et expérience personnalisée pour vos clients.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Application métier',
    description: 'Processus, formulaires, interventions et données pour vos équipes.',
  },
  {
    icon: ShoppingCart,
    title: 'Commerce mobile',
    description: 'Catalogue, paiement, commandes, livraison et suivi client.',
  },
  {
    icon: CalendarDays,
    title: 'Réservation & services',
    description: 'Disponibilités, rendez-vous, réservations et notifications.',
  },
  {
    icon: Users,
    title: 'Communauté & contenu',
    description: 'Profils, messagerie, médias, commentaires et interactions.',
  },
  {
    icon: Navigation,
    title: 'Mobilité & terrain',
    description: 'Carte, géolocalisation, itinéraires et suivi en temps réel.',
  },
];

const featureGroups = [
  {
    icon: Users,
    title: 'Comptes et profils',
    text: 'Inscription, connexion, profils utilisateurs, rôles et paramètres personnalisés.',
  },
  {
    icon: Bell,
    title: 'Notifications',
    text: 'Alertes push, rappels et communications adaptées aux actions des utilisateurs.',
  },
  {
    icon: CreditCard,
    title: 'Paiement et abonnements',
    text: 'Transactions, formules récurrentes et historique avec des prestataires compatibles.',
  },
  {
    icon: MapPin,
    title: 'Carte et temps réel',
    text: 'Géolocalisation, suivi, itinéraires et données actualisées selon les besoins.',
  },
  {
    icon: MessageCircle,
    title: 'Messagerie et médias',
    text: 'Chat, appels, commentaires, photos, vidéos et partage de documents.',
  },
  {
    icon: ShieldCheck,
    title: 'Sécurité et accès',
    text: 'Authentification renforcée, permissions, protection des échanges et données sensibles.',
  },
];

const benefits = [
  {
    number: '01',
    icon: Smartphone,
    title: 'Être présent au quotidien',
    description:
      'Votre service reste accessible depuis le téléphone, au plus près des usages réels de vos clients ou collaborateurs.',
  },
  {
    number: '02',
    icon: Gauge,
    title: 'Fluidifier l’expérience',
    description:
      'Des parcours courts et adaptés au mobile facilitent les actions importantes et améliorent l’adoption.',
  },
  {
    number: '03',
    icon: Bell,
    title: 'Créer de l’engagement',
    description:
      'Les notifications et services personnalisés entretiennent une relation utile sans dépendre uniquement du navigateur.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Faire évoluer le service',
    description:
      'Les données d’usage et les retours permettent de prioriser les améliorations qui ont le plus d’impact.',
  },
];

const processSteps = [
  {
    title: 'Cadrage',
    description: 'Objectifs, utilisateurs, MVP et cahier des charges fonctionnel.',
  },
  {
    title: 'Prototype',
    description: 'Parcours UX, interfaces UI et validation avant développement.',
  },
  {
    title: 'Production',
    description: 'Développement mobile, back-end, API et validations progressives.',
  },
  {
    title: 'Qualité',
    description: 'Tests fonctionnels, compatibilité, sécurité et optimisation.',
  },
  {
    title: 'Lancement',
    description: 'Publication, suivi, maintenance et préparation des évolutions.',
  },
];

const faqItems = [
  {
    question: 'L’application fonctionnera-t-elle sur iOS et Android ?',
    answer:
      'Le projet peut couvrir iOS, Android ou les deux. Nous recommandons une approche multiplateforme, native ou PWA selon vos utilisateurs, les fonctions du téléphone nécessaires, le budget, le calendrier et les performances attendues.',
  },
  {
    question: 'Quelle différence entre une application mobile et une PWA ?',
    answer:
      'Une application mobile est notamment distribuée par les stores et bénéficie d’un accès plus large aux fonctions du téléphone. Une PWA fonctionne depuis le navigateur, peut s’installer sur l’écran d’accueil et se lance souvent plus rapidement, mais certaines capacités restent limitées selon les appareils.',
  },
  {
    question: 'Qui publie l’application sur l’App Store et Google Play ?',
    answer:
      'Nous pouvons préparer les fiches, les versions et accompagner la soumission. Les comptes développeur Apple et Google sont idéalement créés au nom de votre entreprise afin que vous conserviez le contrôle de l’application et de ses publications.',
  },
  {
    question: 'Les comptes développeur et services externes sont-ils inclus ?',
    answer:
      'Les abonnements aux stores, au cloud, à la cartographie, aux SMS, au paiement ou à d’autres services tiers sont identifiés séparément. Ils restent soumis aux conditions et tarifs de leurs fournisseurs, qui peuvent évoluer.',
  },
  {
    question: 'L’application peut-elle se connecter à mes outils existants ?',
    answer:
      'Oui, lorsque votre CRM, ERP, site web ou logiciel métier propose une API ou une interface compatible. Une étude technique vérifie les données accessibles, les règles de sécurité, les coûts éventuels et les limites de chaque connexion.',
  },
  {
    question: 'Combien de temps faut-il pour développer une application ?',
    answer:
      'Le délai varie selon le nombre de parcours, les fonctionnalités, les connexions, le back-end et la disponibilité des validations. Après le cadrage du MVP, nous établissons un planning réaliste découpé en étapes vérifiables.',
  },
  {
    question: 'Que se passe-t-il après la publication ?',
    answer:
      'Nous suivons le lancement et traitons les anomalies relevant du périmètre convenu. La maintenance, les mises à jour liées à iOS ou Android, le support et les évolutions fonctionnelles sont ensuite organisés selon la formule d’accompagnement retenue.',
  },
  {
    question: 'À qui appartiennent le code, les comptes et les données ?',
    answer:
      'Les droits d’utilisation, la propriété des données, les accès aux comptes et les conditions de remise des sources sont précisés dans la proposition et le contrat. Ce cadre est validé avant le développement pour éviter toute ambiguïté.',
  },
];

export default function MobileApplicationPageClient() {
  const expertiseRef = useRef<HTMLElement>(null);
  const expertiseIntroRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const section = expertiseRef.current;
    const intro = expertiseIntroRef.current;
    const cards = cardRefs.current.filter(
      (card): card is HTMLElement => Boolean(card),
    );

    if (!section || !intro || cards.length === 0) return;

    const media = gsap.matchMedia();

    media.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 112px',
        end: 'bottom bottom',
        pin: intro,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });
    });

    media.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { x: index % 2 === 0 ? -52 : 52, opacity: 0.35 },
            {
              x: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 58%',
                scrub: 0.7,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      },
    );

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  return (
    <main className={`${atelier.page} overflow-x-clip bg-white text-brand-dark dark:bg-brand-dark dark:text-white`}>
      {/* HERO */}
      <AtelierPageHero
        pathname="/solutions-digitales/application-mobile"
        titleId="application-mobile-title"
        eyebrow="Sur la table de l’atelier · Application mobile"
        title={
          <>
            Création d’application mobile à Abidjan&nbsp;: <em>un service qui trouve sa place dans le quotidien</em>
          </>
        }
        description={<p>Transformez vos idées en applications mobiles intuitives et performantes, conçues pour répondre aux besoins de vos utilisateurs et soutenir votre croissance.</p>}
        actions={
          <>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Parlons de votre application <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#expertise-mobile">
              Découvrir notre approche <ChevronRight size={18} aria-hidden="true" />
            </a>
          </>
        }
        note={
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-kanit text-sm text-white/75">
            {['iOS & Android', 'UX/UI sur mesure', 'API & back-end', 'Publication stores'].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} aria-hidden="true" className="text-brand-secondary" />
                {item}
              </span>
            ))}
          </div>
        }
        board={
          <Image
            src="/images/Creation-application-mobile.webp"
            alt="De l'idée au prototype et à la création d'une application mobile à Abidjan."
            width={1536}
            height={1024}
            sizes={atelierBoardSizes}
            loading="eager"
          />
        }
        caption={
          <div className="grid gap-1">
            <span>Fiche projet · Application mobile</span>
            <span>L’idée prend forme, écran après écran</span>
          </div>
        }
      />

      {/* INTRODUCTION */}
      <section className={`${atelier.intro} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-4xl text-center">
          <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Avant le premier écran, un besoin réel</span>
          <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">L’application commence là où votre utilisateur en a besoin</h2>
          <div className="mx-auto mt-6 max-w-3xl space-y-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <p>Une personne ouvre son téléphone parce qu’elle veut accomplir quelque chose. Notre premier travail est de comprendre cette attente : qui utilise votre service, dans quel contexte et avec quel résultat attendu ? Nous accompagnons les entreprises et porteurs de projets à Abidjan, Grand-Bassam et partout en Côte d’Ivoire.</p>
            <p>Puis nous dessinons un premier parcours facile à comprendre, avant de construire, tester et faire évoluer l’application avec vous. Une étape après l’autre, l’idée devient un service utilisable.</p>
          </div>
        </div>
      </section>

      {/* EXPERTISE ANIMÉE */}
      <section id="expertise-mobile" ref={expertiseRef} className={`${atelier.expertise} bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28 lg:py-32`}>
        <div className="container mx-auto grid max-w-6xl gap-14 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div ref={expertiseIntroRef} className="h-fit lg:self-start">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Le carnet de fabrication</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Du premier besoin à la première utilisation</h2>
            <p className="mt-6 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">Huit étapes donnent une forme concrète à votre projet. À chaque étape, une question trouve sa réponse avant de passer à la suivante.</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white transition hover:bg-red-600">
              Commençons <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
            {expertiseSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.number} ref={(element) => { if (element) cardRefs.current[index] = element; }} className="border-t border-gray-300 py-7 dark:border-gray-700 lg:min-h-[300px] lg:py-8">
                  <div className="flex items-center justify-between">
                    <span className="font-urbanist text-5xl font-bold text-gray-300 dark:text-gray-700">{step.number}</span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10"><Icon size={22} className="text-brand-primary" /></div>
                  </div>
                  <h3 className="mt-8 font-urbanist text-xl font-bold sm:text-2xl">{step.title}</h3>
                  <p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TYPOLOGIES */}
      <section className={`${atelier.types} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Un parcours, plusieurs usages</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">À qui votre application rendra-t-elle service ?</h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un client qui commande, une équipe en déplacement, une communauté qui échange : l’expérience commence par la personne qui utilise l’application et l’action qu’elle souhaite accomplir.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectTypes.map((type) => {
              const Icon = type.icon;
              return (
                <article key={type.title} className="group rounded-3xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 transition group-hover:bg-brand-primary"><Icon size={24} className="text-brand-primary group-hover:text-white" /></div>
                  <h3 className="mt-6 font-urbanist text-xl font-bold">{type.title}</h3>
                  <p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{type.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FONCTIONNALITÉS */}
      <section className={`${atelier.features} bg-[#111113] px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div>
              <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Ce que l’utilisateur peut faire</span>
              <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Des fonctions au service du parcours</h2>
            </div>
            <p className="font-kanit text-lg leading-relaxed text-white/65">Comptes, paiement, notifications ou cartographie prennent place là où ils facilitent une action précise. Leur choix dépend de vos utilisateurs et de votre organisation.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featureGroups.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 transition hover:border-brand-primary/50 hover:bg-white/[0.08]">
                  <Icon size={27} className="text-brand-secondary" />
                  <h3 className="mt-6 font-urbanist text-xl font-bold">{feature.title}</h3>
                  <p className="mt-4 font-kanit leading-relaxed text-white/60">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PWA */}
      <section className={`${atelier.pwa} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="mx-auto w-full max-w-md">
            <Image
              src="/images/PWA-ou-application-mobile.webp"
              alt="Comparaison entre une Progressive Web App accessible depuis le navigateur et une application mobile iOS et Android."
              width={1254}
              height={1254}
              sizes="(max-width: 480px) calc(100vw - 32px), 448px"
              loading="lazy"
              className={atelier.boardImage}
            />
          </div>
          <div>
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Application mobile ou PWA ?</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Quelle forme donner à votre service mobile ?</h2>
            <p className="mt-6 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Votre utilisateur peut-il accéder au service depuis un navigateur ? A-t-il besoin des fonctions du téléphone ou d’une publication sur les stores ? Ces usages nous aident à choisir entre application iOS et Android et Progressive Web App.</p>
            <ul className="mt-7 space-y-4 font-kanit text-gray-700 dark:text-gray-300">
              {['Lancer rapidement un premier produit digital', 'Toucher une audience principalement mobile web', 'Limiter les contraintes de publication sur les stores', 'Valider un service avant d’investir dans une application plus avancée'].map((item) => (
                <li key={item} className="flex items-start gap-3"><CheckCircle2 size={19} className="mt-0.5 flex-shrink-0 text-brand-primary" /><span>{item}</span></li>
              ))}
            </ul>
            <p className="mt-7 rounded-2xl border border-amber-300/40 bg-amber-50 p-5 font-kanit text-sm leading-relaxed text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">Certaines fonctionnalités restent plus limitées sur une PWA, notamment selon les versions d’iOS. Le choix est donc réalisé après l’analyse précise des usages attendus.</p>
          </div>
        </div>
      </section>

      {/* BÉNÉFICES */}
      <section className={`${atelier.benefits} bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Ce que votre application change au quotidien</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Une action plus simple, une relation plus directe</h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Quand le parcours répond à un besoin précis, les utilisateurs peuvent agir au bon moment, où qu’ils soient.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.number} className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-gray-800 dark:bg-[#1a1a1a]">
                  <div className="flex items-center justify-between"><Icon size={25} className="text-brand-primary" /><span className="font-urbanist text-sm font-bold text-gray-400">{benefit.number}</span></div>
                  <h3 className="mt-6 font-urbanist text-xl font-bold">{benefit.title}</h3>
                  <p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className={`${atelier.method} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Notre méthode</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">De votre idée à une application entre les mains de vos utilisateurs</h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Le cadrage éclaire le besoin ; le prototype montre le parcours ; les tests préparent le lancement et les premiers retours guident la suite.</p>
          </div>
          <div className="relative mt-14 grid gap-8 md:grid-cols-5">
            <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gray-300 dark:bg-gray-700 md:block" />
            {processSteps.map((step, index) => (
              <article key={step.title} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary font-urbanist text-xl font-bold text-white shadow-lg">{index + 1}</div>
                <h3 className="mt-6 font-urbanist text-lg font-bold">{step.title}</h3>
                <p className="mt-3 font-kanit text-sm leading-relaxed text-gray-600 dark:text-gray-400">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${atelier.faq} bg-[#111113] px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Questions fréquentes</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Ce qu’il faut savoir avant de développer votre application</h2>
            <p className="mt-6 font-kanit text-lg leading-relaxed text-white/65">Stores, technologies, services tiers, maintenance ou propriété : clarifions les sujets structurants avant le lancement.</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white transition hover:bg-red-600">Poser une autre question <MessageCircle size={18} /></a>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqItems.map((item, index) => (
              <details key={item.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-urbanist text-lg font-bold outline-none transition hover:text-brand-secondary focus-visible:text-brand-secondary sm:py-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-4"><span className="mt-0.5 font-kanit text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, '0')}</span><span>{item.question}</span></span>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition group-open:rotate-180 group-open:border-brand-primary group-open:bg-brand-primary"><ChevronDown size={18} aria-hidden="true" /></span>
                </summary>
                <div className="pb-7 pl-10 pr-12 sm:pb-8"><p className="max-w-3xl font-kanit leading-relaxed text-white/65">{item.answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={`${atelier.final} bg-brand-primary px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto max-w-4xl text-center">
          <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-white/75">Votre idée mérite un parcours clair</span>
          <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginons le premier geste de vos utilisateurs</h2>
          <p className="mx-auto mt-6 max-w-2xl font-kanit text-lg leading-relaxed text-white/85 sm:text-xl">Racontez-nous ce que vos clients ou vos équipes essaient de faire aujourd’hui. Nous dessinerons avec vous le parcours mobile qui peut leur simplifier la vie.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 font-kanit font-bold text-brand-primary shadow-lg transition hover:bg-gray-100">Parler à un expert <MessageCircle size={19} /></a>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/35 px-8 py-3.5 font-kanit font-bold text-white transition hover:bg-white/10">Nous envoyer votre brief</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
