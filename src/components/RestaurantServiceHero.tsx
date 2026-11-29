import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import AtelierPageHero from '@/components/AtelierPageHero';
import boardStyles from './AtelierWorkbench.module.css';
import styles from './RestaurantServiceHero.module.css';

export default function RestaurantServiceHero({ whatsappHref }: { whatsappHref: string }) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales/site-web-restaurant"
      titleId="restaurant-title"
      eyebrow="Sur la table de l’atelier · Restauration"
      title={<>Création de site web pour restaurant <em>à Abidjan</em></>}
      description={
        <p>Donnez envie de découvrir votre cuisine, séduisez de nouveaux clients
          et facilitez les réservations grâce à un site web qui reflète votre univers.</p>
      }
      actions={
        <>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Parlons de votre restaurant <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#fonctionnalites">
            Découvrir les fonctionnalités
          </a>
        </>
      }
      note="Votre cuisine donne le ton. Nous en dessinons la découverte."
      board={
        <Image
          src="/images/Tableau-de-projet-restaurant-encadré.webp"
          alt="Conception de site internet pour restaurant à Abidjan avec présentation de la carte et réservation en ligne."
          width={1448}
          height={1086}
          sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 650px"
          fetchPriority="high"
          loading="eager"
          className={`${boardStyles.image} ${styles.frame}`}
        />
      }
      caption="Fiche projet n° 02 · Votre restaurant, votre signature"
    />
  );
}
