'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import SolutionsDigitalesHero from '@/components/SolutionsDigitalesHero';
import SolutionsDigitalesIntro from '@/components/SolutionsDigitalesIntro';
import SolutionsHotelOffer from '@/components/SolutionsHotelOffer';
import SolutionsRestaurantOffer from '@/components/SolutionsRestaurantOffer';
import SolutionsTourismOffer from '@/components/SolutionsTourismOffer';
import SolutionsCustomOffer from '@/components/SolutionsCustomOffer';
import AtelierFinalCTA from '@/components/AtelierFinalCTA';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Building2,
  Globe2,
  Hotel,
  Map,
  Palette,
  ShoppingBag,
  Smartphone,
  Utensils,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const whatsappHref =
  'https://wa.me/2250714074124?text=Bonjour%2C%20je%20souhaite%20%C3%A9changer%20sur%20une%20solution%20digitale.';

type DigitalOffer = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  href: string;
  icon: typeof Globe2;
  accent: string;
  outcomes: string[];
  previewTitle: string;
  previewItems: Array<{ label: string; value: string }>;
};

const hospitalityOffers: DigitalOffer[] = [
  {
    number: '01',
    title: 'Site web pour hôtel',
    eyebrow: 'Hébergement & expérience',
    description:
      'Valorisez vos chambres, vos services et votre destination avec une expérience immersive conçue pour faciliter la réservation directe.',
    href: '/solutions-digitales/site-web-hotel',
    icon: Hotel,
    accent: 'from-amber-400 to-orange-500',
    outcomes: [
      'Présentation des chambres et services',
      'Réservation ou demande de disponibilité',
      'Galerie, localisation et SEO hôtelier',
      'Expérience mobile pour les voyageurs',
    ],
    previewTitle: 'Séjours & réservations',
    previewItems: [
      { label: 'Chambres', value: '12' },
      { label: 'Demandes', value: '+28%' },
      { label: 'Mobile', value: '100%' },
    ],
  },
  {
    number: '02',
    title: 'Site web pour restaurant',
    eyebrow: 'Restauration & commandes',
    description:
      'Présentez votre cuisine, votre ambiance et vos offres avec un site qui transforme l’envie en réservation ou en commande.',
    href: '/solutions-digitales/site-web-restaurant',
    icon: Utensils,
    accent: 'from-rose-500 to-red-600',
    outcomes: [
      'Menu digital clair et actualisable',
      'Réservation de table et contact rapide',
      'Click & collect selon vos besoins',
      'Visibilité locale et avis clients',
    ],
    previewTitle: 'Menu & réservations',
    previewItems: [
      { label: 'Carte', value: 'En ligne' },
      { label: 'Tables', value: '+19%' },
      { label: 'Avis', value: '4,8/5' },
    ],
  },
  {
    number: '03',
    title: 'Site pour auberge & City Tours',
    eyebrow: 'Tourisme & expériences',
    description:
      'Réunissez hébergements, circuits et expériences locales dans une plateforme claire pour informer, rassurer et recevoir des réservations.',
    href: '/solutions-digitales/auberge-citytours',
    icon: Map,
    accent: 'from-emerald-400 to-teal-600',
    outcomes: [
      'Hébergements, excursions et circuits',
      'Calendrier et demandes de réservation',
      'Paiement en ligne selon le projet',
      'Galerie et référencement touristique',
    ],
    previewTitle: 'Circuits & hébergements',
    previewItems: [
      { label: 'Expériences', value: '08' },
      { label: 'Départs', value: '6/sem.' },
      { label: 'Réservations', value: '+24%' },
    ],
  },
];

const customOffers: DigitalOffer[] = [
  {
    number: '04',
    title: 'Site vitrine corporate',
    eyebrow: 'Image & crédibilité',
    description:
      'Présentez votre entreprise, vos expertises et vos références avec un site professionnel qui renforce votre image et génère des contacts.',
    href: '/solutions-digitales/site-vitrine-corporate',
    icon: Building2,
    accent: 'from-blue-500 to-indigo-600',
    outcomes: [
      'Design fidèle à votre identité',
      'Présentation claire de vos activités',
      'SEO, performance et responsive',
      'Administration et évolutivité',
    ],
    previewTitle: 'Présence corporate',
    previewItems: [
      { label: 'Pages', value: 'Sur mesure' },
      { label: 'SEO', value: 'Intégré' },
      { label: 'Support', value: 'Adapté' },
    ],
  },
  {
    number: '05',
    title: 'Site e-commerce',
    eyebrow: 'Vente & conversion',
    description:
      'Transformez votre catalogue en boutique performante avec une expérience d’achat fluide et une gestion structurée des ventes.',
    href: '/solutions-digitales/site-ecommerce',
    icon: ShoppingBag,
    accent: 'from-fuchsia-500 to-pink-600',
    outcomes: [
      'Catalogue, variantes et stocks',
      'Commandes, promotions et clients',
      'Cartes, Mobile Money et livraison',
      'Suivi des ventes et conversion',
    ],
    previewTitle: 'Boutique & commandes',
    previewItems: [
      { label: 'Produits', value: 'Centralisés' },
      { label: 'Paiement', value: 'Sécurisé' },
      { label: 'Ventes', value: '+31%' },
    ],
  },
  {
    number: '06',
    title: 'Application mobile',
    eyebrow: 'Produit & services mobiles',
    description:
      'Transformez votre idée ou votre processus métier en application intuitive, connectée et capable d’évoluer avec vos utilisateurs.',
    href: '/solutions-digitales/application-mobile',
    icon: Smartphone,
    accent: 'from-cyan-400 to-blue-600',
    outcomes: [
      'Cadrage MVP et prototype',
      'Développement iOS et Android',
      'API, notifications et services connectés',
      'Tests, publication et maintenance',
    ],
    previewTitle: 'Application & usages',
    previewItems: [
      { label: 'Plateformes', value: 'iOS/Android' },
      { label: 'Prototype', value: 'Interactif' },
      { label: 'Évolution', value: 'Continue' },
    ],
  },
  {
    number: '07',
    title: 'UI/UX Design',
    eyebrow: 'Expérience & interfaces',
    description:
      'Donnez une forme concrète à votre produit avec des parcours clairs, des maquettes Figma soignées et un système prêt à être développé.',
    href: '/solutions-digitales/ui-ux-design',
    icon: Palette,
    accent: 'from-violet-500 to-purple-700',
    outcomes: [
      'Recherche UX et architecture',
      'Wireframes et maquettes Figma',
      'Prototype et design system',
      'Livraison aux développeurs',
    ],
    previewTitle: 'Design & prototype',
    previewItems: [
      { label: 'Parcours', value: 'Validés' },
      { label: 'Composants', value: 'Cohérents' },
      { label: 'Handoff', value: 'Préparé' },
    ],
  },
];

const principles = [
  {
    number: '01',
    title: 'Comprendre',
    text: 'Nous clarifions votre activité, vos publics et le résultat attendu.',
  },
  {
    number: '02',
    title: 'Structurer',
    text: 'Nous organisons les contenus, les parcours et les fonctionnalités utiles.',
  },
  {
    number: '03',
    title: 'Concevoir',
    text: 'Nous créons une expérience cohérente avec votre identité et vos objectifs.',
  },
  {
    number: '04',
    title: 'Accompagner',
    text: 'Nous préparons le lancement, la prise en main et les futures évolutions.',
  },
];

function OfferCard({ offer }: { offer: DigitalOffer; index: number }) {
  if (offer.href === '/solutions-digitales/site-web-hotel') return <SolutionsHotelOffer />;
  if (offer.href === '/solutions-digitales/site-web-restaurant') return <SolutionsRestaurantOffer />;
  if (offer.href === '/solutions-digitales/auberge-citytours') return <SolutionsTourismOffer />;
  return <SolutionsCustomOffer href={offer.href} />;
}

export default function SolutionsDigitalesPageClient() {
  const offerRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      offerRefs.current.filter(Boolean).forEach((container) => {
        const cards = container.querySelectorAll('.offer-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 55, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });
      });
    });

    ScrollTrigger.refresh();
    return () => media.revert();
  }, []);

  return (
    <main className="overflow-x-clip bg-white text-brand-dark dark:bg-brand-dark dark:text-white">
      {/* HERO */}
      <SolutionsDigitalesHero whatsappHref={whatsappHref} />

      {/* INTRODUCTION */}
      <SolutionsDigitalesIntro />

      {/* HÔTELLERIE & TOURISME */}
      <section className="bg-gray-50 px-4 py-24 dark:bg-[#121212] sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Hôtellerie & Tourisme</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">De la découverte de votre établissement à la réservation</h2></div>
            <p className="font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">Hôtels, restaurants, auberges et acteurs du tourisme à Abidjan et en Côte d’Ivoire : nous dessinons des sites web autour de votre établissement et de l’expérience que vous proposez. Montrer les lieux, donner envie de venir et faciliter le contact : chaque détail prépare la prochaine visite.</p>
          </div>
          <div ref={(element) => { if (element) offerRefs.current[0] = element; }} className="mt-14 space-y-8">
            {hospitalityOffers.map((offer, index) => <OfferCard key={offer.href} offer={offer} index={index} />)}
          </div>
        </div>
      </section>

      {/* CRÉATION SUR MESURE */}
      <section className="px-4 py-24 sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
            <div><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-primary">Création digitale sur mesure</span><h2 className="mt-4 font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Donnez une forme solide à votre projet</h2></div>
            <p className="font-kanit text-lg leading-relaxed text-gray-700 dark:text-gray-300">De votre présence corporate à un produit mobile complet, nous relions stratégie, expérience utilisateur, design et développement dans un parcours cohérent.</p>
          </div>
          <div ref={(element) => { if (element) offerRefs.current[1] = element; }} className="mt-14 space-y-8">
            {customOffers.map((offer, index) => <OfferCard key={offer.href} offer={offer} index={index} />)}
          </div>
        </div>
      </section>

      {/* APPROCHE */}
      <section className="bg-[#111113] px-4 py-24 text-white sm:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div><span className="font-kanit text-xs font-bold uppercase tracking-[0.18em] text-brand-secondary">Une technologie utile</span><h2 className="mt-4 max-w-3xl font-urbanist text-3xl font-bold leading-tight sm:text-4xl">Moins de complexité. Plus de valeur pour votre activité.</h2></div>
            <p className="font-kanit text-lg leading-relaxed text-white/65">Chaque choix de contenu, d’interface ou de technologie répond à un besoin concret de vos utilisateurs et de votre organisation.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <article key={principle.number} className="border-t border-white/15 pt-6"><span className="font-urbanist text-sm font-bold text-brand-secondary">{principle.number}</span><h3 className="mt-6 font-urbanist text-2xl font-bold">{principle.title}</h3><p className="mt-4 font-kanit leading-relaxed text-white/60">{principle.text}</p></article>
            ))}
          </div>
          <Link href="/methode" className="mt-10 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-6 py-3 font-kanit font-bold text-white transition hover:bg-white/10">Découvrir notre méthode <ArrowRight size={18} /></Link>
        </div>
      </section>

      {/* CTA FINAL */}
      <AtelierFinalCTA whatsappHref={whatsappHref} />
    </main>
  );
}
