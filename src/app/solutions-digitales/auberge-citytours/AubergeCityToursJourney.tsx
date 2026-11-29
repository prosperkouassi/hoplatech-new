'use client';

import { HotelJourneyCarousel } from '@/components/HotelServiceJourney';
import styles from './AubergeCityToursJourney.module.css';

const steps = [
  { label: 'Découvrir', title: 'Une destination qui donne envie de partir', text: 'Vos voyageurs découvrent votre auberge, vos circuits et les lieux qui font la richesse de votre région.', features: ['Présentation des chambres et expériences', 'Galerie de votre auberge et des excursions', 'Contenus pour les recherches locales à Abidjan et Grand-Bassam'] },
  { label: 'Se projeter', title: 'Imaginer son séjour et ses découvertes', text: 'Chambres, itinéraires, durées, tarifs et points de départ aident chacun à préparer son voyage.', features: ['Fiches claires pour les chambres et circuits', 'Tarifs, horaires et informations pratiques', 'Parcours mobile et langues selon votre clientèle'] },
  { label: 'Réserver', title: 'Du projet de voyage à la demande', text: 'La prochaine étape est simple : demander une chambre, une place pour un circuit ou un programme combiné.', features: ['Demandes pour séjours et excursions', 'Réservation selon vos disponibilités et votre offre', 'Contact WhatsApp et modalités de paiement adaptées'] },
] as const;

export default function AubergeCityToursJourney() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="auberge-story-title">
        <div className={styles.tips} aria-hidden="true"><span>Une destination</span><span>Un séjour</span><span>Un premier clic</span></div>
        <p className={styles.eyebrow}>Avant le départ, la première rencontre</p>
        <h2 id="auberge-story-title">Votre destination se découvre avant le départ</h2>
        <p className={styles.lead}>Une chambre donne envie de rester. Une excursion invite à explorer. Des horaires, des tarifs et un point de départ clairs rassurent. Pour une auberge ou un City Tour à Abidjan et Grand-Bassam, nous construisons un site qui accompagne le voyageur de la découverte à la demande de réservation.</p>
        <p className={styles.annotation}>Inspirer. Rassurer. Faciliter le prochain départ.</p>
      </section>
      <HotelJourneyCarousel
        steps={steps}
        title="Trois étapes, un voyage qui se prépare"
        titleId="auberge-journey-title"
        hint="Découvrir → Se projeter → Réserver · Faites défiler les planches"
        regionLabel="Les trois étapes du parcours des voyageurs"
        alignLastBoard
      />
    </>
  );
}
