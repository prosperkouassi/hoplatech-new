import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AtelierPageHero from '@/components/AtelierPageHero';

export default function CorporateHero({ whatsappHref }: { whatsappHref: string }) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales/site-vitrine-corporate"
      titleId="site-vitrine-corporate-title"
      eyebrow="Sur la table de l’atelier · Présence professionnelle"
      title={<>Création de site vitrine pour entreprise <em>à Abidjan</em></>}
      description={
        <p>Affirmez votre identité, valorisez votre savoir-faire et gagnez la
          confiance de vos prospects grâce à un site web à la hauteur de vos ambitions.</p>
      }
      actions={
        <>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Parlons de votre projet <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#fonctionnalites">
            Découvrir les fonctionnalités
          </a>
        </>
      }
      note="Votre projet donne le ton. Nous en dessinons le parcours."
      board={
        <Image
          src="/images/Site-corporate-sur-tableau-artisanal.webp"
          alt="Fiche projet Atelier pour un site vitrine corporate"
          width={1536}
          height={1024}
          sizes={atelierBoardSizes}
          loading="eager"
        />
      }
      caption="Fiche projet · Site vitrine corporate"
    />
  );
}
