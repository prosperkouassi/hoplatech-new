'use client';

import { HotelJourneyCarousel } from '@/components/HotelServiceJourney';
import styles from './EcommerceJourney.module.css';

const boardImages = [
  {
    src: "/images/Poser-les-fondations-de-votre-boutique.webp",
    alt: "Organisation des produits, catégories et variantes d’une boutique en ligne en Côte d’Ivoire.",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/Du-catalogue-au-panier.webp",
    alt: "Conception du parcours d’achat e-commerce, du catalogue au panier.",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/Préparer-la-boutique-aux-premières-commandes.webp",
    alt: "Vérification du parcours de commande et préparation du lancement d’une boutique en ligne.",
    width: 1536,
    height: 1024,
  },
] as const;

const steps = [
  { label: 'Organiser', title: 'Des produits que l’on a envie d’explorer', text: 'Votre catalogue met vos collections et vos nouveautés en valeur dès le premier regard.', features: ['Catégories et fiches produits structurées', 'Images et descriptions utiles', 'Contenus ciblant vos produits et votre zone de vente'] },
  { label: 'Concevoir', title: 'Toutes les informations pour décider', text: 'Prix, variantes, disponibilité et livraison permettent de choisir sans hésitation.', features: ['Recherche, filtres et variantes selon le catalogue', 'Prix, stock et informations de livraison', 'Navigation fluide sur téléphone'] },
  { label: 'Lancer', title: 'Une commande simple et rassurante', text: 'Panier, livraison et paiement conduisent jusqu’à la validation en quelques étapes claires.', features: ['Panier et confirmation de commande', 'Moyens de paiement selon le prestataire choisi', 'Suivi des commandes selon votre organisation'] },
] as const;

export default function EcommerceJourney() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="site-ecommerce-story-title">
        <div className={styles.tips} aria-hidden="true"><span>Un produit</span><span>Un choix</span><span>Une commande</span></div>
        <p className={styles.eyebrow}>Avant la décision, la première rencontre</p>
        <h2 id="site-ecommerce-story-title">Votre boutique se découvre avant la première commande</h2>
        <p className={styles.lead}>Une photo donne envie. Une fiche rassure. Des conditions de livraison et de paiement lisibles facilitent la décision. Nous construisons un parcours de la découverte du produit jusqu’à la commande.</p>
        <p className={styles.annotation}>Attirer. Rassurer. Faciliter le prochain pas.</p>
      </section>
      <HotelJourneyCarousel
        steps={steps}
        images={boardImages}
        title="Trois étapes, une commande qui se prépare"
        titleId="site-ecommerce-journey-title"
        hint="Organiser → Concevoir → Lancer · Faites défiler les planches"
        regionLabel="Les trois étapes du parcours d’achat de la boutique"
        alignLastBoard
      />
    </>
  );
}
