import type { Metadata } from 'next';
import RestaurantWebsitePageClient from './RestaurantWebsitePageClient';

const pageUrl =
  'https://alteractweb.com/solutions-digitales/site-web-restaurant';

export const metadata: Metadata = {
  title: "Création site web pour restaurant à Abidjan | AlteractWeb",
  description:
    "Création de sites web pour restaurants à Abidjan : carte en ligne, réservation de table, parcours mobile et référencement local avec AlteractWeb.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Création de site web pour restaurant à Abidjan | AlteractWeb",
    description:
      "Valorisez votre restaurant, facilitez les réservations et commandes et améliorez votre visibilité avec un site conçu par AlteractWeb.",
    url: pageUrl,
    type: 'website',
    locale: 'fr_CI',
    siteName: 'AlteractWeb',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      "Création de site web pour restaurant à Abidjan | AlteractWeb",
    description:
      "Menu digital, réservation, commande en ligne, expérience mobile et SEO local pour votre restaurant.",
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${pageUrl}#service`,
  name: "Création de site web pour restaurant à Abidjan",
  alternateName: [
    'Création de site internet pour restaurant',
    'Conception de site web pour restaurant',
  ],
  serviceType: 'Création et développement de site web pour restaurant',
  url: pageUrl,
  description:
    "AlteractWeb conçoit des sites web pour restaurants à Abidjan et en Côte d’Ivoire avec carte en ligne, réservation de table, parcours mobile et référencement local.",
  areaServed: [
    { '@type': 'City', name: 'Abidjan' },
    { '@type': 'City', name: 'Grand-Bassam' },
    { '@type': 'Country', name: "Côte d’Ivoire" },
  ],
  provider: {
    '@type': 'Organization',
    '@id': 'https://alteractweb.com/#organization',
    name: 'AlteractWeb',
    url: 'https://alteractweb.com',
  },
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    url: pageUrl,
  },
};

export default function SiteWebRestaurantPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <RestaurantWebsitePageClient />
    </>
  );
}
