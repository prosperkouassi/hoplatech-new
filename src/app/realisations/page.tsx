import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AtelierPageHero from "@/components/AtelierPageHero";
import AtelierFinalCTA from "@/components/AtelierFinalCTA";
import { realisations, realisationPath } from "@/data/realisations";
import PortfolioGrid from "./PortfolioGrid";
import styles from "./portfolio.module.css";

const url = "https://alteractweb.com/realisations";
const title = "Nos réalisations web et digitales en Côte d’Ivoire | AlteractWeb";
const description = "Explorez les réalisations d’AlteractWeb : sites e-commerce, plateformes web et applications mobiles conçus en Côte d’Ivoire.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "fr_CI", siteName: "AlteractWeb" },
  twitter: { card: "summary_large_image", title, description },
};

export default function PortfolioPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Réalisations AlteractWeb",
    url,
    description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: realisations.map((project, i) => ({
        "@type": "ListItem", position: i + 1, name: project.title,
        url: `https://alteractweb.com${realisationPath(project.slug)}`,
      })),
    },
  };
  return (
    <main className={styles.portfolio}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <AtelierPageHero
        pathname="/realisations"
        titleId="portfolio-title"
        eyebrow="Nos réalisations"
        title={<>Des idées devenues <em>des expériences.</em></>}
        description={<p>Du premier échange à la mise en ligne, explorez les projets digitaux que nous avons conçus pour répondre à des besoins concrets.</p>}
        actions={<><a href="#projets">Explorer nos réalisations <ArrowDown size={18} aria-hidden="true" /></a><Link href="/contact">Parlons de votre projet <ArrowUpRight size={18} aria-hidden="true" /></Link></>}
      />
      <PortfolioGrid projects={realisations} />
      <AtelierFinalCTA whatsappHref="https://wa.me/2250714074124" />
    </main>
  );
}
