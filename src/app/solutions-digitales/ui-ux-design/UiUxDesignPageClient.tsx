'use client';

import AtelierPageHero from '@/components/AtelierPageHero';

import { useEffect, useRef } from 'react';
import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import Link from 'next/link';
import atelier from './UiUxAtelier.module.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Component,
  Gauge,
  Grid3X3,
  Layers,
  Layout,
  MessageCircle,
  MonitorSmartphone,
  MousePointer2,
  Palette,
  Pencil,
  RefreshCw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const whatsappHref =
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20un%20projet%20UI%2FUX%20Design.';

const designSteps = [
  {
    number: '01',
    icon: Layers,
    title: 'Écouter les premiers besoins',
    description:
      'Un utilisateur arrive avec une question ou une tâche. Nous cherchons à comprendre son contexte, ses attentes et les obstacles qu’il rencontre avant de dessiner le premier écran.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Observer les usages',
    description:
      'Nous étudions les habitudes, les produits comparables et les retours disponibles pour distinguer ce qui aide réellement les utilisateurs.',
  },
  {
    number: '03',
    icon: Pencil,
    title: 'Dessiner les premières pistes',
    description:
      'Des croquis rapides permettent d’explorer plusieurs chemins et de discuter des priorités avant de figer une solution.',
  },
  {
    number: '04',
    icon: Layout,
    title: 'Organiser le parcours',
    description:
      'Les wireframes donnent une place à chaque information et rendent visibles les étapes à franchir pour accomplir l’action attendue.',
  },
  {
    number: '05',
    icon: Palette,
    title: 'Donner une forme à votre identité',
    description:
      'Couleurs, typographies, images et composants composent des maquettes cohérentes sur mobile et ordinateur, fidèles à votre marque.',
  },
  {
    number: '06',
    icon: MessageCircle,
    title: 'Tester et décider ensemble',
    description:
      'Nous parcourons les écrans avec vous, recueillons les commentaires et validons les décisions importantes avant la suite.',
  },
  {
    number: '07',
    icon: RefreshCw,
    title: 'Lever les hésitations',
    description:
      'Un bouton trop discret ou une étape confuse peut interrompre le parcours. Nous affinons ces détails à partir des retours et des tests.',
  },
  {
    number: '08',
    icon: Code2,
    title: 'Transmettre un plan prêt à construire',
    description:
      'Les maquettes Figma, composants et indications d’interaction deviennent un repère clair pour l’équipe qui développera le produit.',
  },
];

const projectTypes = [
  {
    icon: MonitorSmartphone,
    title: 'Sites web',
    description: 'Sites vitrines, institutionnels, éditoriaux et expériences immersives.',
  },
  {
    icon: Smartphone,
    title: 'Applications mobiles',
    description: 'Parcours iOS et Android pensés autour des usages mobiles.',
  },
  {
    icon: BarChart3,
    title: 'SaaS & dashboards',
    description: 'Interfaces métier, données, workflows et outils de pilotage.',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    description: 'Catalogues, fiches produits et tunnels d’achat optimisés.',
  },
  {
    icon: MousePointer2,
    title: 'Landing pages',
    description: 'Pages de campagne structurées pour informer et convertir.',
  },
  {
    icon: Component,
    title: 'Design systems',
    description: 'Composants, styles et règles pour un produit cohérent et évolutif.',
  },
];

const deliverables = [
  {
    icon: Layout,
    title: 'Wireframes',
    text: 'Structures fonctionnelles pour valider les contenus et les parcours avant le design visuel.',
  },
  {
    icon: Palette,
    title: 'Maquettes haute fidélité',
    text: 'Écrans finalisés avec couleurs, typographies, iconographie et comportements d’interface.',
  },
  {
    icon: MousePointer2,
    title: 'Prototype interactif',
    text: 'Navigation cliquable pour présenter, tester et valider l’expérience avant le développement.',
  },
  {
    icon: Component,
    title: 'Composants UI',
    text: 'Boutons, formulaires, cartes, menus et états réutilisables dans l’ensemble du produit.',
  },
  {
    icon: Grid3X3,
    title: 'Design system',
    text: 'Fondations, styles et règles partagées pour préserver la cohérence au fil des évolutions.',
  },
  {
    icon: Code2,
    title: 'Handoff technique',
    text: 'Assets, mesures, comportements et spécifications organisés pour faciliter l’intégration.',
  },
];

const benefits = [
  {
    number: '01',
    icon: Users,
    title: 'Répondre aux vrais usages',
    description:
      'Les décisions reposent sur les besoins des utilisateurs plutôt que sur des préférences uniquement esthétiques.',
  },
  {
    number: '02',
    icon: Gauge,
    title: 'Réduire les frictions',
    description:
      'Des parcours clairs facilitent la compréhension, les actions importantes et l’adoption du produit.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Renforcer votre image',
    description:
      'Une interface cohérente et soignée traduit la qualité de votre marque et inspire davantage confiance.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Sécuriser le développement',
    description:
      'Valider les parcours et les écrans avant le code limite les incompréhensions et les reprises coûteuses.',
  },
];

const collaborationSteps = [
  {
    title: 'Périmètre clair',
    description: 'Écrans, parcours, livrables et responsabilités définis avant le démarrage.',
  },
  {
    title: 'Points de validation',
    description: 'Décisions prises progressivement pour éviter les retours tardifs et contradictoires.',
  },
  {
    title: 'Révisions cadrées',
    description: 'Cycles d’ajustement prévus et concentrés sur les objectifs validés ensemble.',
  },
  {
    title: 'Transmission complète',
    description: 'Fichiers organisés et accompagnement de l’équipe chargée du développement.',
  },
];

const faqItems = [
  {
    question: 'Quelle différence entre UX Design et UI Design ?',
    answer:
      'L’UX Design s’intéresse aux utilisateurs, aux parcours, à l’organisation de l’information et à la facilité d’utilisation. L’UI Design définit l’apparence visuelle, les composants et les interactions. Une belle interface ne suffit pas si le parcours est difficile : les deux disciplines doivent donc avancer ensemble.',
  },
  {
    question: 'Quels types de projets pouvez-vous concevoir ?',
    answer:
      'Nous pouvons concevoir des sites web, applications mobiles, plateformes SaaS, tableaux de bord, boutiques e-commerce, landing pages, prototypes et design systems. Le niveau de recherche et de documentation est adapté à la complexité du produit.',
  },
  {
    question: 'Que contient le livrable Figma ?',
    answer:
      'Selon le périmètre, vous recevez les wireframes, les maquettes haute fidélité, les composants, les styles, le prototype interactif, les assets et les spécifications utiles aux développeurs. Le contenu exact est défini avant le démarrage.',
  },
  {
    question: 'Le développement est-il inclus dans la prestation UI/UX ?',
    answer:
      'La conception et le développement sont deux prestations distinctes. AlteractWeb peut toutefois assurer l’intégration du produit ou collaborer avec votre équipe technique. Cette organisation est précisée dans la proposition afin d’éviter toute confusion.',
  },
  {
    question: 'Puis-je demander des modifications pendant la conception ?',
    answer:
      'Oui. Des points de validation et des cycles de révision sont prévus pour recueillir vos retours et affiner les maquettes. Leur nombre, leur calendrier et les éléments concernés sont précisés dans le périmètre de la mission.',
  },
  {
    question: 'Combien de temps dure généralement un projet UI/UX ?',
    answer:
      'La durée dépend du nombre d’écrans, de la complexité des parcours, du niveau de recherche, du design system et de la disponibilité des validations. Un calendrier réaliste est établi après le cadrage du projet.',
  },
  {
    question: 'Pouvez-vous travailler avec notre identité visuelle existante ?',
    answer:
      'Oui. Nous pouvons décliner votre charte dans l’environnement digital. Si elle ne contient pas de règles adaptées aux interfaces, nous définissons avec vous les compléments nécessaires : couleurs fonctionnelles, typographies, iconographie, composants et états.',
  },
  {
    question: 'Qui possède les fichiers de conception après la livraison ?',
    answer:
      'Les droits d’utilisation ou de cession, l’accès au fichier Figma et les éventuelles licences d’assets sont définis dans la proposition et le contrat. Le cadre de propriété est ainsi validé avant le début de la création.',
  },
];

export default function UiUxDesignPageClient() {
  const processRef = useRef<HTMLElement>(null);
  const processIntroRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const section = processRef.current;
    const intro = processIntroRef.current;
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
        pathname="/solutions-digitales/ui-ux-design"
        titleId="ui-ux-design-title"
        eyebrow="Sur la table de l’atelier · UI/UX Design"
        title={
          <>
            Agence UI/UX Design à Abidjan&nbsp;: <em>un parcours clair avant le premier clic</em>
          </>
        }
        description={<p>Offrez à vos utilisateurs une expérience digitale intuitive et engageante grâce à des interfaces qui allient esthétique, ergonomie et performance.</p>}
        actions={
          <>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Parlons de votre interface <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#processus-design">
              Découvrir notre processus <ChevronRight size={18} aria-hidden="true" />
            </a>
          </>
        }
        note={
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-kanit text-sm text-white/75">
            {['Recherche UX', 'Maquettes Figma', 'Prototype interactif', 'Design system'].map((item) => (
              <span key={item} className="flex items-center gap-2"><CheckCircle2 size={16} aria-hidden="true" className="text-brand-secondary" />{item}</span>
            ))}
          </div>
        }
        board={
          <Image
            src="/images/Atelier UI_UX_ du besoin_a_l_interface.webp"
            alt="Atelier de conception UI/UX Design à Abidjan, de la compréhension des besoins utilisateurs au prototypage des interfaces web et mobiles."
            width={1536}
            height={1024}
            sizes={atelierBoardSizes}
            loading="eager"
          />
        }
        caption={
          <div className="grid gap-1">
            <span>Fiche projet · UI / UX Design</span>
            <span>Du premier croquis au prototype</span>
          </div>
        }
      />

      {/* INTRODUCTION */}
      <section className={`${atelier.intro} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-4xl text-center">
          <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Avant la maquette, la première rencontre</span>
          <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Votre interface commence par une personne et une intention</h2>
          <div className="mx-auto mt-6 max-w-3xl space-y-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <p>Un visiteur découvre votre service. Comprend-il immédiatement où aller, quoi choisir et comment avancer ? Ces premières questions guident la conception bien avant le choix des couleurs.</p>
            <p>Nous traçons le parcours, vérifions les informations utiles puis donnons une forme à votre identité. De la première esquisse au prototype Figma, chaque écran prépare la prochaine action de l’utilisateur.</p>
          </div>
        </div>
      </section>

      {/* PROCESSUS ANIMÉ */}
      <section id="processus-design" ref={processRef} className={`${atelier.expertise} bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28 lg:py-32`}>
        <div className="container mx-auto grid max-w-6xl gap-14 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div ref={processIntroRef} className="h-fit lg:self-start">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Le carnet de conception</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Du besoin réel à l’interface prête à développer</h2>
            <p className="mt-6 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">Huit étapes racontent la fabrication du produit : observer, dessiner, tester et transmettre. Chacune répond à une question du parcours.</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white transition hover:bg-red-600">Commençons <ArrowRight size={18} /></a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
            {designSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.number} ref={(element) => { if (element) cardRefs.current[index] = element; }} className="border-t border-gray-300 py-7 dark:border-gray-700 lg:min-h-[300px] lg:py-8">
                  <div className="flex items-center justify-between"><span className="font-urbanist text-5xl font-bold text-gray-300 dark:text-gray-700">{step.number}</span><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10"><Icon size={22} className="text-brand-primary" /></div></div>
                  <h3 className="mt-8 font-urbanist text-xl font-bold sm:text-2xl">{step.title}</h3>
                  <p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJETS */}
      <section className={`${atelier.types} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Un parcours, plusieurs formats</span>
            <h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Quel chemin vos utilisateurs emprunteront-ils ?</h2>
            <p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un site vitrine, une boutique ou une application métier ne répondent pas aux mêmes attentes. Nous adaptons le travail de conception aux gestes que vos utilisateurs doivent accomplir.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectTypes.map((type) => {
              const Icon = type.icon;
              return (
                <article key={type.title} className="group rounded-3xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg dark:border-gray-800 dark:bg-[#1a1a1a]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 transition group-hover:bg-brand-primary"><Icon size={24} className="text-brand-primary group-hover:text-white" /></div>
                  <h3 className="mt-6 font-urbanist text-xl font-bold">{type.title}</h3><p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{type.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVRABLES */}
      <section className={`${atelier.features} bg-[#111113] px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <div><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Des planches prêtes à partager</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Du croquis au prototype, chaque décision prend forme</h2></div>
            <p className="font-kanit text-lg leading-relaxed text-white/65">Wireframes, maquettes, composants et prototype permettent de voir, discuter et valider le produit avant son développement.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {deliverables.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 transition hover:border-brand-primary/50 hover:bg-white/[0.08]"><Icon size={27} className="text-brand-secondary" /><h3 className="mt-6 font-urbanist text-xl font-bold">{item.title}</h3><p className="mt-4 font-kanit leading-relaxed text-white/60">{item.text}</p></article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BÉNÉFICES */}
      <section className={`${atelier.benefits} px-4 py-24 sm:py-28`}>
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center"><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Ce que change un parcours bien dessiné</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Comprendre, choisir et agir plus facilement</h2><p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">La clarté d’un écran et la cohérence des gestes renforcent la confiance tout au long de l’expérience.</p></div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.number} className="rounded-2xl border border-gray-200 bg-gray-50 p-7 dark:border-gray-800 dark:bg-[#1a1a1a]"><div className="flex items-center justify-between"><Icon size={25} className="text-brand-primary" /><span className="font-urbanist text-sm font-bold text-gray-400">{benefit.number}</span></div><h3 className="mt-6 font-urbanist text-xl font-bold">{benefit.title}</h3><p className="mt-4 font-kanit leading-relaxed text-gray-600 dark:text-gray-400">{benefit.description}</p></article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COLLABORATION */}
      <section className={`${atelier.method} bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28`}>
        <div className="container mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center"><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Les validations du carnet de conception</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Vos retours accompagnent chaque étape</h2><p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Nous vous montrons les pistes, vous expliquons les choix et intégrons vos retours avant la livraison des maquettes.</p></div>
          <div className="relative mt-14 grid gap-8 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gray-300 dark:bg-gray-700 md:block" />
            {collaborationSteps.map((step, index) => (
              <article key={step.title} className="relative text-center"><div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary font-urbanist text-xl font-bold text-white shadow-lg">{index + 1}</div><h3 className="mt-6 font-urbanist text-lg font-bold">{step.title}</h3><p className="mt-3 font-kanit text-sm leading-relaxed text-gray-600 dark:text-gray-400">{step.description}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${atelier.faq} bg-[#111113] px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28"><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Questions fréquentes</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Ce qu’il faut savoir avant de lancer votre design</h2><p className="mt-6 font-kanit text-lg leading-relaxed text-white/65">Figma, livrables, révisions, délais ou développement : clarifions le cadre de votre projet UI/UX.</p><a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-kanit font-bold text-white transition hover:bg-red-600">Poser une autre question <MessageCircle size={18} /></a></div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqItems.map((item, index) => (
              <details key={item.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-urbanist text-lg font-bold outline-none transition hover:text-brand-secondary focus-visible:text-brand-secondary sm:py-7 sm:text-xl [&::-webkit-details-marker]:hidden"><span className="flex items-start gap-4"><span className="mt-0.5 font-kanit text-xs font-bold text-brand-secondary">{String(index + 1).padStart(2, '0')}</span><span>{item.question}</span></span><span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] transition group-open:rotate-180 group-open:border-brand-primary group-open:bg-brand-primary"><ChevronDown size={18} aria-hidden="true" /></span></summary>
                <div className="pb-7 pl-10 pr-12 sm:pb-8"><p className="max-w-3xl font-kanit leading-relaxed text-white/65">{item.answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={`${atelier.final} bg-brand-primary px-4 py-24 text-white sm:py-28`}>
        <div className="container mx-auto max-w-4xl text-center"><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-white/75">Votre idée mérite un parcours que l’on comprend</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Imaginons le premier geste de vos utilisateurs</h2><p className="mx-auto mt-6 max-w-2xl font-kanit text-lg leading-relaxed text-white/85 sm:text-xl">Racontez-nous ce que vos clients ou vos équipes essaient de faire. Nous dessinerons ensemble un parcours clair, du premier croquis au prototype.</p><div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 font-kanit font-bold text-brand-primary shadow-lg transition hover:bg-gray-100">Parler à un designer <MessageCircle size={19} /></a><Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/35 px-8 py-3.5 font-kanit font-bold text-white transition hover:bg-white/10">Nous envoyer votre brief</Link></div></div>
      </section>
    </main>
  );
}
