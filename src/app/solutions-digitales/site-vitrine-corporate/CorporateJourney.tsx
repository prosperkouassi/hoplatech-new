'use client';

import { HotelJourneyCarousel } from '@/components/HotelServiceJourney';
import styles from './CorporateJourney.module.css';

const boardImages = [
  {
    src: "/images/Les fondations d’un site vitrine-2.webp",
    alt: "Poser les fondations d’un site vitrine professionnel en Côte d’Ivoire.",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/De l’esquisse à la maquette-1.webp",
    alt: "Conception graphique et structuration d’un site corporate à Abidjan.",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/Du contrôle à la mise en ligne-3.webp",
    alt: "Vérification responsive et mise en ligne d’un site vitrine professionnel.",
    width: 1536,
    height: 1024,
  },
] as const;

const steps = [
  { label: 'Comprendre', title: 'Une première impression qui vous ressemble', text: 'Vos visiteurs comprennent qui vous êtes, ce que vous faites et à qui vous vous adressez.', features: ['Présentation de votre entreprise et de vos métiers', 'Identité visuelle et réalisations', 'Contenus ciblant vos services à Abidjan'] },
  { label: 'Concevoir', title: 'Les bonnes réponses au bon endroit', text: 'Vos services, votre méthode et vos preuves donnent à chaque visiteur les éléments pour se décider.', features: ['Pages services et secteurs d’activité', 'Références et témoignages vérifiables', 'Informations pratiques et navigation mobile'] },
  { label: 'Lancer', title: 'Du premier intérêt à une rencontre', text: 'Un appel, un formulaire ou un message WhatsApp permet de lancer la conversation facilement.', features: ['Demande de devis et contact direct', 'Appels à l’action placés au bon moment', 'Suivi des demandes selon votre organisation'] },
] as const;

export default function CorporateJourney() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="site-vitrine-corporate-story-title">
        <div className={styles.tips} aria-hidden="true"><span>Une expertise</span><span>Un projet</span><span>Un contact</span></div>
        <p className={styles.eyebrow}>Avant la décision, la première rencontre</p>
        <h2 id="site-vitrine-corporate-story-title">Votre entreprise se découvre avant le premier rendez-vous</h2>
        <p className={styles.lead}>Une offre claire attire l’attention. Des références rassurent. Un contact accessible permet d’avancer. Nous construisons un site qui accompagne vos prospects du premier regard à la demande de devis.</p>
        <p className={styles.annotation}>Attirer. Rassurer. Faciliter le prochain pas.</p>
      </section>
      <HotelJourneyCarousel
        steps={steps}
        images={boardImages}
        title="Trois étapes, une relation qui se construit"
        titleId="site-vitrine-corporate-journey-title"
        hint="Comprendre → Concevoir → Lancer · Faites défiler les planches"
        regionLabel="Les trois étapes du parcours de découverte de l’entreprise"
        alignLastBoard
      />
    </>
  );
}
