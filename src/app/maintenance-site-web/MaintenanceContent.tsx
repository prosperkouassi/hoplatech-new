"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import Image from "next/image";
import Link from "next/link";
import AtelierServiceHero from "@/components/AtelierServiceHero";
import MaintenanceOffers from "./MaintenanceOffers";
import AtelierMobileCarousel from "@/components/AtelierMobileCarousel";
import atelierStyles from "@/app/atelier.module.css";
import offerStyles from "@/app/atelier-offers.module.css";
import benefitStyles from "./MaintenanceBenefits.module.css";
import faqStyles from "./MaintenanceFaq.module.css";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  FileCheck2,
  Gauge,
  Layers3,
  LockKeyhole,
  RefreshCcw,
  ShieldCheck,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type FAQ = { question: string; answer: string };

function MaintenanceCard({
  icon: Icon, title, description, step,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  step?: string;
}) {
  return (
    <article className={`${offerStyles.offer} ${benefitStyles.card}`}>
      <div className={offerStyles.offerTop}>
        <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
        <h3><span>{step && <b className={benefitStyles.step} aria-hidden="true">{step} </b>}{title}</span></h3>
      </div>
      <p>{description}</p>
    </article>
  );
}

const narrativeImageSizes = "(max-width: 700px) calc(100vw - 36px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1050px) calc(50vw - 56px), (max-width: 1320px) calc(50vw - 72px), 588px";

export default function MaintenanceContent({ faq }: { faq: FAQ[] }) {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-maintenance-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 36, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <main className="bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      <AtelierServiceHero
        pathname="/maintenance-site-web"
        eyebrow="Maintenance web en Côte d'Ivoire"
        title="Maintenance de site web à Abidjan"
        description="Concentrez-vous sur votre activité, nous prenons soin de votre site web. Sécurité, mises à jour et performances : confiez votre maintenance à nos experts."
        image={{
          src: "/images/maintenance-web-abidjan.webp",
          alt: "Maintenance de site web à Abidjan : diagnostic, sauvegardes, mises à jour et vérifications techniques.",
        }}
        primaryLink={{ href: "#forfaits", label: "Découvrir nos offres de maintenance" }}
        secondaryLink={{ href: "/contact?solution=Diagnostic%20maintenance%20web", label: "Parlons de votre site" }}
      />

      <section
        className={`${atelierStyles.atelier} ${atelierStyles.section} ${atelierStyles.services}`}
        aria-labelledby="pourquoi-entretenir"
      >
        <div className={atelierStyles.wrap}>
          <div className={atelierStyles.sectionHeading}>
            <div>
              <p className={atelierStyles.eyebrow}>Pourquoi entretenir votre site ?</p>
              <h2 id="pourquoi-entretenir">Un site performant aujourd’hui doit le rester demain</h2>
            </div>
            <p>
              Un site web ne s’arrête pas à sa mise en ligne. Les technologies évoluent, des vulnérabilités peuvent apparaître et les contenus vieillissent. Une maintenance régulière aide à prévenir les dysfonctionnements et à préserver la qualité de navigation de vos visiteurs.
            </p>
          </div>
          <div className={`${offerStyles.offerGrid} ${benefitStyles.grid}`}>
            <AtelierMobileCarousel label="Les raisons d’entretenir votre site" desktopClassName={offerStyles.offerTrack}>
              {[
                { icon: ShieldCheck, title: "Sécurité", description: "Surveiller les risques techniques et appliquer les correctifs compatibles avec votre site." },
                { icon: Gauge, title: "Performances", description: "Contrôler la disponibilité, les erreurs et les points d'amélioration de l'expérience utilisateur." },
                { icon: RefreshCcw, title: "Continuité", description: "Assurer un entretien régulier et actualiser les contenus selon le niveau d'accompagnement choisi." },
                { icon: TrendingUp, title: "Optimisation", description: "Améliorer progressivement le référencement naturel, l'ergonomie et l'efficacité de votre site web pour accompagner l'évolution de votre activité." },
              ].map((card) => (
                <MaintenanceCard key={card.title} {...card} />
              ))}
            </AtelierMobileCarousel>
          </div>
        </div>
      </section>


      <section aria-labelledby="comprendre-maintenance" className="bg-white py-24 dark:bg-brand-dark sm:py-28">
        <div className={`${atelierStyles.wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="min-w-0 lg:col-start-2 lg:row-start-1" data-maintenance-reveal>
            <p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-[#b92330] dark:text-[#ffa1a8]">Comprendre la maintenance web</p>
            <h2 id="comprendre-maintenance" className="mt-4 font-urbanist text-3xl font-bold leading-tight text-brand-dark dark:text-white sm:text-4xl">
              À quoi sert la maintenance d’un site internet pour une entreprise en Côte d’Ivoire ?
            </h2>
            <p className="mt-6 font-kanit text-base leading-8 text-gray-700 dark:text-gray-300">
              Un site internet professionnel a besoin d’un suivi après sa mise en ligne. À Abidjan comme partout en Côte d’Ivoire, les mises à jour des CMS, des extensions ou des dépendances techniques peuvent avoir un impact sur son fonctionnement. La maintenance consiste à vérifier régulièrement sa disponibilité, son certificat HTTPS, sa sécurité et ses performances, puis à effectuer les interventions compatibles avec sa technologie.
            </p>
            <p className="mt-4 font-kanit text-base leading-8 text-gray-700 dark:text-gray-300">
              Pour un site WordPress, cela peut inclure les mises à jour et les sauvegardes ; pour un site Next.js ou React, le contrôle des dépendances, du build et du déploiement. L’objectif est de limiter les risques de panne, de protéger les données et de préserver une expérience fiable pour vos clients.
            </p>
            <a href="#forfaits" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#c92b39] px-7 py-3.5 font-kanit font-bold text-white transition-colors hover:bg-[#ae2130] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary">
              Comparer les forfaits <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <figure className="min-w-0 lg:col-start-1 lg:row-start-1" data-maintenance-reveal>
            <Image
              src="/images/maintenance-web-abidjan.webp"
              alt="Tableau Atelier : diagnostiquer le site, effectuer les sauvegardes et mises à jour, puis vérifier le HTTPS, la navigation et les formulaires."
              width={1536}
              height={1024}
              sizes={narrativeImageSizes}
              loading="lazy"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      </section>

      <section aria-labelledby="pourquoi-deleguer" className="bg-gray-50 py-24 dark:bg-[#121212] sm:py-28">
        <div className={`${atelierStyles.wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="min-w-0" data-maintenance-reveal>
            <p className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-[#b92330] dark:text-[#ffa1a8]">Externaliser en toute confiance</p>
            <h2 id="pourquoi-deleguer" className="mt-4 font-urbanist text-3xl font-bold leading-tight text-brand-dark dark:text-white sm:text-4xl">
              Pourquoi déléguer la maintenance et la gestion de votre site web à Abidjan ?
            </h2>
            <p className="mt-6 font-kanit text-base leading-8 text-gray-700 dark:text-gray-300">
              Pour une PME, un hôtel, un restaurant ou une entreprise de services en Côte d’Ivoire, le site internet est souvent un point de contact essentiel avec les prospects. Pourtant, suivre les mises à jour, détecter les erreurs et publier des modifications demande du temps et des compétences techniques.
            </p>
            <p className="mt-4 font-kanit text-base leading-8 text-gray-700 dark:text-gray-300">
              En confiant sa maintenance à AlteractWeb, vous disposez d’un interlocuteur technique pour les contrôles et les interventions prévus dans votre forfait. Vous pouvez ainsi vous concentrer sur votre activité, tout en conservant une visibilité sur les actions réalisées grâce aux comptes rendus. Les modifications de contenus et le niveau d’assistance dépendent de l’offre choisie.
            </p>
            <p className="mt-4 font-kanit text-base leading-8 text-gray-700 dark:text-gray-300">
              Vous recherchez plutôt une prise en charge annuelle globale, incluant la gestion et la TMA de votre site ou de vos logiciels métiers ? Découvrez notre accompagnement sur mesure, proposé après diagnostic technique.
            </p>
            <Link href="/gestion-web-deleguee" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-brand-dark px-7 py-3.5 font-kanit font-bold text-white transition hover:bg-brand-dark/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark">
              Découvrir la gestion déléguée & TMA <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <figure className="min-w-0" data-maintenance-reveal>
            <Image
              src="/images/Gestion web déléguée.webp"
              alt="Tableau Atelier : centraliser les demandes, planifier les interventions et accompagner le suivi du site web."
              width={1536}
              height={1024}
              sizes={narrativeImageSizes}
              loading="lazy"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      </section>

      <MaintenanceOffers />

      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-kanit text-xs font-semibold uppercase tracking-widest text-brand-primary">Notre expertise</p>
          <h2 className="mt-4 max-w-3xl font-urbanist text-3xl font-bold sm:text-4xl">Maintenance CMS et frameworks modernes</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <MaintenanceCard
              icon={Layers3}
              title="Maintenance WordPress et CMS"
              description="Pour les sites administrés via un CMS : vérification des mises à jour, contrôle des extensions, sauvegardes, sécurité et gestion des contenus selon le forfait retenu."
            />
            <MaintenanceCard
              icon={Code2}
              title="Maintenance Next.js et React"
              description="Pour les sites développés avec un framework : suivi des dépendances, correctifs compatibles, vérification des builds et déploiements, surveillance technique et optimisation selon le forfait."
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-dark px-4 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-kanit text-xs font-semibold uppercase tracking-widest text-brand-secondary">Notre méthode</p>
          <h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Comment se déroule votre maintenance web ?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FileCheck2, title: "Diagnostic initial", text: "Nous examinons le site, sa technologie, les accès disponibles et son état technique." },
              { icon: Layers3, title: "Choix du forfait", text: "Nous définissons le périmètre de maintenance adapté à vos besoins et à votre budget." },
              { icon: Wrench, title: "Mise en place", text: "Nous organisons les contrôles, sauvegardes et interventions prévus au contrat." },
              { icon: LockKeyhole, title: "Suivi régulier", text: "Nous assurons les prestations convenues et vous transmettons un compte rendu." },
            ].map(({ icon, title, text }, index) => (
              <MaintenanceCard key={title} icon={icon} title={title} description={text} step={`0${index + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="font-kanit text-xs font-semibold uppercase tracking-widest text-brand-primary">Questions fréquentes</p>
          <h2 className="mt-4 font-urbanist text-3xl font-bold sm:text-4xl">Tout savoir sur la maintenance de votre site internet</h2>
          <div className={`${faqStyles.list} mt-9 divide-y divide-slate-200 border-y border-slate-200`}>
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
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FA] px-4 py-16">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#081426] px-7 py-12 text-center text-white sm:px-12 sm:py-16">
          <p className="font-kanit text-xs font-semibold uppercase tracking-widest text-[#F4A261]">Un partenaire technique à vos côtés</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-urbanist text-3xl font-bold sm:text-4xl">Confiez la maintenance de votre site à AlteractWeb</h2>
          <p className="mx-auto mt-5 max-w-2xl font-kanit font-light leading-8 text-white/70">Vous souhaitez prévenir les incidents, sécuriser votre site internet ou déléguer son suivi technique ? Échangeons sur vos besoins.</p>
          <Link href="/contact?solution=Diagnostic%20maintenance%20web" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 font-kanit font-bold text-white transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark">
            Demander un diagnostic <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="px-4 pb-14 pt-4">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200 p-6">
          <h2 className="font-urbanist text-lg font-bold">Conditions des forfaits</h2>
          <p className="mt-3 font-kanit text-sm font-light leading-7 text-slate-600">
            Engagement initial proposé de trois mois, puis renouvellement mensuel selon le contrat. Les prestations concernent les sites standards techniquement maintenables. Un diagnostic initial est nécessaire pour les sites tiers ; toute remise à niveau est facturée séparément. Les interventions sont réalisées les jours ouvrés. Les demandes Premium sont limitées à cinq modifications simples et deux heures d’intervention au total par mois ; les heures non utilisées ne sont pas reportables. Les nouvelles fonctionnalités, refontes, créations de pages complexes, migrations majeures et incidents nécessitant une intervention importante font l’objet d’un devis. Les délais prioritaires concernent la prise en charge, sans garantie de résolution dans ce délai.
          </p>
        </div>
      </section>
    </main>
  );
}
