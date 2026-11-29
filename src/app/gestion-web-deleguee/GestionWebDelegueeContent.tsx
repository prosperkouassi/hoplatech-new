"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import AtelierServiceHero from "@/components/AtelierServiceHero";
import atelierStyles from "@/app/atelier.module.css";
import offerStyles from "@/app/atelier-offers.module.css";
import cardStyles from "@/app/maintenance-site-web/MaintenanceBenefits.module.css";
import faqStyles from "@/app/maintenance-site-web/MaintenanceFaq.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, ClipboardCheck, Code2, FileSearch, Globe2, Headset, Layers3, LockKeyhole, Settings2, ShieldCheck, type LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type FAQ = { question: string; answer: string };

const narrativeImageSizes = "(max-width: 700px) calc(100vw - 36px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1050px) calc(50vw - 56px), (max-width: 1320px) calc(50vw - 72px), 588px";

const services = [
  { icon: ShieldCheck, title: "Maintenance & sécurité", description: "Contrôles, sauvegardes, mises à jour compatibles, prévention des incidents et corrections techniques." },
  { icon: Settings2, title: "Gestion opérationnelle", description: "Gestion des contenus et des demandes, administration et coordination des interventions convenues." },
  { icon: Code2, title: "TMA corrective & évolutive", description: "Correction des anomalies, adaptation technique et évolutions planifiées selon la feuille de route contractuelle." },
  { icon: Headset, title: "Pilotage & conseil", description: "Interlocuteur identifié, suivi des interventions, bilans et recommandations pour faire évoluer votre outil." },
];

const steps = [
  { title: "Échange de cadrage", description: "Nous identifions la solution, ses usages, son historique et vos enjeux prioritaires." },
  { title: "Diagnostic obligatoire", description: "Nous évaluons le code, l’architecture, les accès, la sécurité et la maintenabilité." },
  { title: "Proposition sur mesure", description: "Nous définissons le périmètre, les délais, la feuille de route et le budget annuel." },
  { title: "Reprise & suivi", description: "Après validation, nous organisons la reprise technique et le pilotage régulier." },
];

function DelegatedCareCard({
  icon: Icon, title, step, children,
}: {
  icon?: LucideIcon;
  title: string;
  step?: string;
  children: ReactNode;
}) {
  return (
    <div data-reveal className="grid min-w-0">
      <article className={`${offerStyles.offer} ${cardStyles.card}`}>
        <div className={offerStyles.offerTop}>
          {Icon && <Icon size={26} strokeWidth={1.4} aria-hidden="true" />}
          <h3><span>{step && <b className={cardStyles.step} aria-hidden="true">{step} </b>}{title}</span></h3>
        </div>
        {children}
      </article>
    </div>
  );
}

export default function GestionWebDelegueeContent({ faq }: { faq: FAQ[] }) {
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll("[data-reveal]").forEach((element) => {
        const distance = element.getAttribute("data-reveal") === "narrative" ? 36 : 45;
        gsap.fromTo(element, { y: distance, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });
    });
    return () => media.revert();
  }, []);

  return <main ref={mainRef} className="overflow-x-clip bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
    <AtelierServiceHero
      pathname="/gestion-web-deleguee"
      eyebrow="Gestion web déléguée en Côte d'Ivoire"
      title="Déléguez la gestion de votre site web"
      description="Gagnez du temps en confiant la gestion de votre site web à nos experts. Une équipe dédiée pour actualiser vos contenus et faire évoluer votre présence digitale."
      image={{
        src: "/images/Gestion web déléguée.webp",
        alt: "Gestion web déléguée à Abidjan : centralisation des demandes, planification des interventions et accompagnement digital.",
      }}
      primaryLink={{ href: "#accompagnement", label: "Découvrir la gestion web déléguée" }}
      secondaryLink={{
        href: "/contact?solution=Diagnostic%20Gestion%20Web%20D%C3%A9l%C3%A9gu%C3%A9e%20et%20TMA",
        label: "Échangeons sur vos besoins",
      }}
    />

    <section id="accompagnement" className="scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl"><div data-reveal className="max-w-3xl"><p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Une gestion sans dispersion</p><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Concentrez-vous sur votre activité. Nous suivons vos outils.</h2><p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Un site ou un logiciel métier doit rester fiable, sécurisé et adapté à vos usages. Nous organisons sa prise en charge autour d’un interlocuteur technique et d’un cadre d’intervention défini ensemble.</p></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon, title, description }) => (
            <DelegatedCareCard key={title} icon={icon} title={title}><p>{description}</p></DelegatedCareCard>
          ))}
        </div>
      </div>
    </section>


    {/* Section pédagogique : TMA */}
    <section aria-labelledby="definition-tma" className="bg-white py-24 dark:bg-brand-dark sm:py-28">
      <div className={`${atelierStyles.wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1" data-reveal="narrative">
          <p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Comprendre la maintenance applicative</p>
          <h2 id="definition-tma" className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Qu’est-ce que la TMA et à quoi sert-elle dans une entreprise ?</h2>
          <p className="mt-6 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">La <strong>Tierce Maintenance Applicative (TMA)</strong> consiste à confier à un prestataire spécialisé le suivi technique d’un logiciel métier ou d’un site internet. Elle permet de corriger les anomalies, de prévenir certains incidents et de faire évoluer une solution existante au rythme des besoins de l’entreprise.</p>
          <p className="mt-4 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">À Abidjan comme ailleurs en Côte d’Ivoire, cette démarche concerne notamment les entreprises qui utilisent un logiciel de gestion des stocks, des ventes, des ressources humaines ou des réservations. AlteractWeb peut étudier la reprise d’une solution conçue par un autre prestataire, <strong>après un diagnostic technique obligatoire</strong> et vérification des droits d’intervention.</p>
          <a href="#diagnostic" className="mt-7 inline-flex items-center gap-2 font-kanit font-bold text-brand-primary underline-offset-4 transition hover:underline">Comprendre notre diagnostic préalable <ArrowRight size={18}/></a>
        </div>
        <figure className="min-w-0 lg:col-start-1 lg:row-start-1" data-reveal="narrative">
          <Image
            src="/images/Maintenance-applicative-diagnostiquer.webp"
            alt="Maintenance applicative et TMA à Abidjan : diagnostic, correction et évolution des outils métiers."
            width={1536}
            height={1024}
            sizes={narrativeImageSizes}
            loading="lazy"
            className="block h-auto w-full"
          />
        </figure>
      </div>
    </section>

    <section className="bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28"><div className="mx-auto max-w-7xl"><div data-reveal><p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Deux expertises, un interlocuteur</p><h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Des solutions essentielles à votre entreprise</h2></div><div className="mt-10 grid gap-6 lg:grid-cols-2">
      <DelegatedCareCard icon={Globe2} title="Sites internet professionnels"><p>Sites vitrines, institutionnels, e-commerce, hôteliers et plateformes web d’entreprise : maintenance technique, gestion des contenus et améliorations convenues.</p></DelegatedCareCard>
      <DelegatedCareCard icon={Layers3} title="Logiciels métiers"><p>Logiciels de gestion commerciale, stocks, RH, réservations et outils métier spécifiques : correction d’anomalies, maintenance et évolutions sous réserve de faisabilité.</p></DelegatedCareCard>
    </div><p data-reveal className="mt-6 font-kanit text-sm text-gray-600 dark:text-gray-300"><LockKeyhole className="mr-2 inline text-brand-primary" size={17}/>La reprise d’une solution tierce dépend des accès disponibles, des droits d’intervention et de son état technique.</p></div></section>


    {/* Section conseil : délégation */}
    <section aria-labelledby="pourquoi-deleguer" className="bg-gray-50 py-24 dark:bg-[#121212] sm:py-28">
      <div className={`${atelierStyles.wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div className="min-w-0" data-reveal="narrative">
          <p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Externalisation technique pour les entreprises</p>
          <h2 id="pourquoi-deleguer" className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Pourquoi déléguer la gestion, la TMA et la maintenance de vos outils métiers ?</h2>
          <p className="mt-6 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Lorsqu’un site internet ou un logiciel métier devient essentiel à l’activité, chaque dysfonctionnement peut perturber les équipes, les ventes ou le service client. Externaliser sa gestion permet de disposer d’un interlocuteur technique identifié, sans devoir constituer une équipe de maintenance en interne.</p>
          <p className="mt-4 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Pour les PME, hôtels, commerces et organisations en Côte d’Ivoire, AlteractWeb propose un <strong>accompagnement annuel sur mesure</strong> : suivi des incidents, entretien préventif, gestion des contenus des sites internet et évolutions convenues. Le périmètre, les délais de prise en charge et le budget sont définis contractuellement, après diagnostic.</p>
          <Link href="/contact?solution=Diagnostic%20Gestion%20Web%20D%C3%A9l%C3%A9gu%C3%A9e%20et%20TMA" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 font-kanit font-bold text-white shadow-lg transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-brand-primary">Étudier l’externalisation de ma maintenance <ArrowUpRight size={18}/></Link>
        </div>
        <figure className="min-w-0" data-reveal="narrative">
          <Image
            src="/images/Pilotage-externalisé-des-outils-métiers.webp"
            alt="Externalisation technique et pilotage des outils métiers pour les entreprises à Abidjan en Côte d’Ivoire."
            width={1536}
            height={1024}
            sizes={narrativeImageSizes}
            loading="lazy"
            className="block h-auto w-full"
          />
        </figure>
      </div>
    </section>

    <section id="diagnostic" className="scroll-mt-24 bg-[#111113] px-4 py-24 text-white sm:py-28"><div className="mx-auto max-w-7xl"><div data-reveal className="max-w-3xl"><p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Une reprise encadrée</p><h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Aucune prise en charge sans diagnostic</h2><p className="mt-5 font-kanit text-lg leading-relaxed text-gray-300">Avant de nous engager, nous examinons la solution, son environnement et ses contraintes. Le diagnostic est une prestation distincte, réalisée sur devis. Il peut conduire à une remise à niveau préalable ou à un refus de reprise.</p></div><div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{steps.map(({ title, description }, index) => (
      <DelegatedCareCard key={title} title={title} step={`0${index + 1}`}><p>{description}</p></DelegatedCareCard>
    ))}</div></div></section>

    <section className="px-4 py-24 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center"><div data-reveal><p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Un partenariat dans la durée</p><h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Un engagement annuel, construit autour de vos besoins</h2><p className="mt-5 font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Pas de forfait générique : le contrat est dimensionné selon la complexité de votre solution, les niveaux de service attendus, les interventions et la feuille de route.</p><Link href="/contact?solution=Diagnostic%20Gestion%20Web%20D%C3%A9l%C3%A9gu%C3%A9e%20et%20TMA" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 font-kanit font-bold text-white transition hover:bg-red-600">Étudier mon besoin <ArrowUpRight size={18}/></Link></div><DelegatedCareCard icon={ClipboardCheck} title="Un cadre clair, sans promesse illimitée"><ul className="mt-4 space-y-5 font-kanit">{["Engagement de 12 mois","Facturation mensuelle ou trimestrielle","Périmètre et délais contractuels définis","Enveloppe d’intervention ou budget d’évolution convenu","Suivi des demandes et bilans réguliers","Hébergement, licences et travaux hors périmètre chiffrés séparément"].map((item)=><li key={item} className="flex items-start gap-3"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-primary" aria-hidden="true"/><span>{item}</span></li>)}</ul></DelegatedCareCard></div></section>

    <section className="bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28"><div className="mx-auto max-w-4xl"><div data-reveal><p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Questions fréquentes</p><h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Comprendre notre accompagnement</h2></div><div data-reveal className={`${faqStyles.list} mt-9 divide-y divide-slate-200 border-y border-slate-200`}>
      {faq.map((item, index) => (
        <details key={item.question} className="group py-5">
          <summary className={`${faqStyles.summary} cursor-pointer list-none font-urbanist text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden`}>
            <span className={faqStyles.note} aria-hidden="true">Q{String(index + 1).padStart(2, "0")}</span>
            <span>{item.question}</span>
            <ChevronDown size={20} aria-hidden="true" className="text-brand-primary transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className={`${faqStyles.answer} mt-4 max-w-3xl font-kanit font-light leading-8 text-slate-600 dark:text-slate-300`}>{item.answer}</p>
        </details>
      ))}
    </div></div></section>

    <section className="bg-[#F8F9FA] px-4 py-16"><div data-reveal className="mx-auto max-w-7xl rounded-3xl bg-[#081426] px-7 py-12 text-center text-white sm:px-12 sm:py-16"><p className="font-kanit text-xs font-semibold uppercase tracking-widest text-brand-secondary"><FileSearch size={14} className="mr-2 inline-block" aria-hidden="true"/>Gestion web déléguée &amp; TMA</p><h2 className="mx-auto mt-4 max-w-3xl font-urbanist text-3xl font-bold sm:text-4xl">Parlons de la reprise de votre site ou logiciel métier</h2><p className="mx-auto mt-5 max-w-2xl font-kanit font-light leading-8 text-white/70">Un premier échange pour comprendre votre situation et définir le diagnostic technique nécessaire.</p><Link href="/contact?solution=Diagnostic%20Gestion%20Web%20D%C3%A9l%C3%A9gu%C3%A9e%20et%20TMA" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 font-kanit font-bold text-white transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark">Demander un diagnostic <ArrowUpRight size={18}/></Link></div></section>
  </main>;
}
