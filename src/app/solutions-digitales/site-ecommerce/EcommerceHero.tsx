import { atelierBoardSizes } from "@/components/AtelierWorkbench";
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AtelierPageHero from '@/components/AtelierPageHero';

export default function EcommerceHero({ whatsappHref }: { whatsappHref: string }) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales/site-ecommerce"
      titleId="site-ecommerce-title"
      eyebrow="Sur la table de l’atelier · Commerce en ligne"
      title={<>Création de site e-commerce <em>à Abidjan</em></>}
      description={
        <p>Développez vos ventes avec une boutique en ligne attractive, intuitive
          et performante, pensée pour transformer vos visiteurs en clients.</p>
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
          src="/images/Votre-boutique-en-ligne en-cote-d-ivoire.webp"
          alt="Planche Atelier présentant une boutique en ligne en Côte d’Ivoire sur ordinateur et mobile"
          width={1536}
          height={1024}
          sizes={atelierBoardSizes}
          loading="eager"
        />
      }
      caption="Fiche projet · Site e-commerce"
    />
  );
}
