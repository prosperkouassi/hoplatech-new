'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './RestaurantServiceJourney.module.css';

const steps = [
  {
    label: 'Découvrir',
    title: 'Une adresse qui ouvre l’appétit',
    text: 'Avant de pousser votre porte, vos clients découvrent votre cuisine, votre équipe et l’ambiance qui vous distingue.',
    features: ['Photos de vos plats et de votre salle', 'Présentation de votre concept et de vos spécialités', 'Contenus pour les recherches locales à Abidjan'],
    src: '/images/Votre-restaurant-une-première-rencontre.webp',
    alt: 'Création de site web pour restaurant à Abidjan, valorisation de la cuisine, des spécialités et de l’ambiance.',
    narration: 'Donner envie de s’asseoir à votre table.',
  },
  {
    label: 'Choisir',
    title: 'La bonne table, au bon moment',
    text: 'Une carte claire, des prix à jour et des informations pratiques permettent de choisir votre adresse en toute confiance.',
    features: ['Carte et menus lisibles sur mobile', 'Horaires, adresse et itinéraire', 'Options végétariennes et informations utiles selon votre offre'],
    src: '/images/Une-carte-claire-pour-choisir.webp',
    alt: 'Carte digitale de restaurant avec présentation des plats, photos et tarifs en FCFA.',
    narration: 'Aider chacun à trouver ce qui lui fait envie.',
  },
  {
    label: 'Réserver',
    title: 'De l’envie à la prochaine visite',
    text: 'La décision est prise : un bouton visible permet de demander une table, de vous écrire ou de commander selon vos services.',
    features: ['Réservation ou demande de table selon votre offre', 'Contact direct par téléphone ou WhatsApp', 'Commande à emporter si votre activité le propose'],
    src: '/images/Réserver-sa-table-en-quelques-clics.webp',
    alt: 'Demande de réservation en ligne pour un restaurant en Côte d’Ivoire depuis un téléphone mobile.',
    narration: 'Faire du prochain clic une table à préparer.',
  },
];

export default function RestaurantServiceJourney() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const go = (index: number) => {
    const element = track.current;
    const card = element?.children[index] as HTMLElement | undefined;
    if (element && card) element.scrollTo({ left: card.offsetLeft - (element.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return (
    <>
      <section className={styles.intro} aria-labelledby="restaurant-story-title">
        <div className={styles.tips} aria-hidden="true"><span>Une saveur</span><span>Une adresse</span><span>Un premier clic</span></div>
        <p className={styles.eyebrow}>Avant la table, la première rencontre</p>
        <h2 id="restaurant-story-title">Votre restaurant se découvre avant la première bouchée</h2>
        <p className={styles.lead}>Une photo attire le regard. Une carte donne envie. Une adresse et des horaires clairs rassurent. Pour votre restaurant à Abidjan ou à Grand-Bassam, nous construisons un site qui accompagne ces premiers instants et facilite la réservation ou la commande.</p>
        <p className={styles.annotation}>Attirer. Donner envie. Faciliter le prochain pas.</p>
      </section>
      <section id="fonctionnalites" className={styles.journey} aria-labelledby="restaurant-journey-title">
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>Le plan prend forme</p><h2 id="restaurant-journey-title">Trois étapes, une envie qui se concrétise</h2></div>
          <div className={styles.controls}><button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Planche précédente"><ArrowLeft size={20} /></button><span aria-live="polite">0{active + 1} / 03</span><button type="button" onClick={() => go(active + 1)} disabled={active === 2} aria-label="Planche suivante"><ArrowRight size={20} /></button></div>
        </div>
        <p className={styles.hint}>Découvrir → Choisir → Réserver · Faites défiler les planches</p>
        <div ref={track} className={styles.track} tabIndex={0} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); go(Math.max(0, Math.min(2, active + (event.key === 'ArrowRight' ? 1 : -1)))); } }} role="region" aria-label="Les trois étapes du parcours de découverte du restaurant" onScroll={() => { const element = track.current; if (element) { const first = element.children[0] as HTMLElement; const distance = (element.children[1] as HTMLElement).offsetLeft - first.offsetLeft; setActive(Math.max(0, Math.min(2, Math.round(element.scrollLeft / distance)))); } }}>
          {steps.map((step, index) => (
            <article className={styles.card} key={step.label} aria-label={`Étape ${index + 1} : ${step.label}`}>
              <Image
                src={step.src}
                alt={step.alt}
                width={1448}
                height={1086}
                sizes="(max-width: 1023px) calc(100vw - 48px), 680px"
                loading="lazy"
                className={styles.boardImage}
              />
              <details className={styles.transcript}>
                <summary>Lire la planche · {step.label}</summary>
                <p>{step.narration}</p>
                <h3>{step.title}</h3><p>{step.text}</p>
                <ul>{step.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              </details>
            </article>
          ))}
        </div>
        <div className={styles.markers} aria-label="Choisir une étape">
          {steps.map((step, index) => <button key={step.label} type="button" aria-current={active === index ? 'step' : undefined} onClick={() => go(index)}><span>0{index + 1}</span>{step.label}</button>)}
        </div>
      </section>
    </>
  );
}
