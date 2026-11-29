import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AtelierPageHero from '@/components/AtelierPageHero';

export default function HotelServiceHero({ whatsappHref }: { whatsappHref: string }) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales/site-web-hotel"
      titleId="hotel-title"
      eyebrow="Sur la table de l’atelier · Hôtellerie"
      title={<>Création de site web pour hôtel <em>à Abidjan</em></>}
      description={
        <p>Suscitez l’envie de séjourner chez vous, valorisez votre établissement
          et développez vos réservations directes grâce à un site web à votre image.</p>
      }
      actions={
        <>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Parlons de votre hôtel <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#fonctionnalites">
            Découvrir les fonctionnalités
          </a>
        </>
      }
      note="Votre établissement donne le ton. Nous en traçons le parcours."
      board={
        <Image
          src="/images/site-hotel-abidjan-atelier.webp"
          alt="Planche de conception d’un site hôtelier : chambres, services, parcours mobile et réservation directe"
          width={1536}
          height={1024}
          sizes={atelierBoardSizes}
          loading="eager"
        />
      }
      caption="Fiche projet n° 01 · Votre hôtel, votre identité"
    />
  );
}
