import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AtelierPageHero from '@/components/AtelierPageHero';

export default function AubergeCityToursHero({ whatsappHref }: { whatsappHref: string }) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales/auberge-citytours"
      titleId="auberge-title"
      eyebrow="Sur la table de l’atelier · Hébergement & tourisme"
      title={<>Création de site web pour auberge et City Tours <em>à Abidjan</em></>}
      description={
        <p>Faites voyager vos clients avant même leur arrivée. Valorisez vos
          hébergements, vos circuits et vos expériences pour développer vos réservations.</p>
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
      note="Votre destination donne le ton. Nous en dessinons le parcours."
      board={
        <Image
          src="/images/auberge-city-tours-banner.webp"
          alt="Fiche projet Atelier illustrant une auberge et ses circuits"
          width={1536}
          height={1024}
          sizes={atelierBoardSizes}
          loading="eager"
        />
      }
      caption="Fiche projet n° 03 · Votre adresse, votre destination"
    />
  );
}
