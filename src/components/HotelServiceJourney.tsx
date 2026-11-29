'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BedDouble, CalendarDays, Camera, MapPin, Smartphone, Search } from 'lucide-react';
import Image from 'next/image';
import styles from './HotelServiceJourney.module.css';

const boardImages = ['/images/hotel-parcours-decouvrir.webp', '/images/hotel-parcours-projeter.webp', '/images/hotel-parcours-reserver.webp'];

const steps = [
  { label: 'Découvrir', title: 'Donner envie de pousser votre porte', text: 'Votre ambiance, vos chambres et votre destination racontent une première histoire. Nous leur donnons une place sur votre site, pour que chaque voyageur découvre ce qui vous distingue.', icon: Camera, note: 'La première impression se dessine ici', features: ['Galerie de votre établissement et de ses espaces', 'Chambres, suites et services mis en valeur', 'Contenus structurés pour le référencement local'], sketch: 'Votre hôtel, une première rencontre', secondIcon: Search },
  { label: 'Se projeter', title: 'Aider chacun à imaginer son séjour', text: 'Le voyageur se projette, puis pose ses questions. Équipements, localisation et informations pratiques lui permettent de choisir un séjour qui lui ressemble, depuis son téléphone ou son ordinateur.', icon: BedDouble, note: 'Des réponses avant de faire ses valises', features: ['Présentation des chambres, équipements et tarifs', 'Localisation, activités et informations pratiques', 'Parcours mobile et contenus multilingues selon votre offre'], sketch: 'Une chambre · Un lieu · Votre séjour', secondIcon: MapPin },
  { label: 'Réserver', title: 'Faire du prochain clic une demande concrète', text: 'L’envie est là : rendons la prochaine étape simple. Nous préparons un parcours vers une demande de disponibilité ou une réservation directe, avec les fonctionnalités adaptées à votre organisation.', icon: CalendarDays, note: 'Du premier clic au prochain séjour', features: ['Formulaire de demande et prise de contact', 'Réservation et disponibilités selon votre offre', 'Informations et avis clients pour rassurer'], sketch: 'Choisir ses dates → Préparer son arrivée', secondIcon: Smartphone },
] as const;

type JourneyStep = {
  label: string;
  title: string;
  text: string;
  features: readonly string[];
  note?: string;
};

type JourneyBoard = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type JourneyCarouselProps = {
  steps: readonly [JourneyStep, JourneyStep, JourneyStep];
  images?: readonly [JourneyBoard, JourneyBoard, JourneyBoard];
  title: string;
  titleId: string;
  hint: string;
  regionLabel: string;
  alignLastBoard?: boolean;
};

export function HotelJourneyCarousel({ steps, images, title, titleId, hint, regionLabel, alignLastBoard }: JourneyCarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ pointer: -1, x: 0, left: 0, moved: false });
  const finishDrag = (element: HTMLDivElement, pointerId: number) => {
    if (drag.current.pointer !== pointerId) return;
    const moved = drag.current.moved;
    drag.current.pointer = -1;
    setDragging(false);
    if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
    if (!moved) return;
    requestAnimationFrame(() => {
      const first = element.children[0] as HTMLElement;
      const second = element.children[1] as HTMLElement;
      const distance = second.offsetLeft - first.offsetLeft;
      go(Math.max(0, Math.min(steps.length - 1, Math.round(element.scrollLeft / distance))));
    });
  };
  const go = (index: number) => {
    const element = track.current;
    const card = element?.children[index] as HTMLElement | undefined;
    if (element && card) element.scrollTo({ left: card.offsetLeft - (element.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return (
      <section id="fonctionnalites" className={styles.journey} aria-labelledby={titleId}>
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>Le plan prend forme</p><h2 id={titleId}>{title}</h2></div>
          <div className={styles.controls}><button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Planche précédente"><ArrowLeft size={20} /></button><span aria-live="polite">0{active + 1} / 03</span><button type="button" onClick={() => go(active + 1)} disabled={active === 2} aria-label="Planche suivante"><ArrowRight size={20} /></button></div>
        </div>
        <p className={styles.hint}>{hint}</p>
        <div ref={track} className={`${styles.track} ${alignLastBoard ? styles.alignLastBoard : ''} ${dragging ? styles.dragging : ''}`} tabIndex={0}
          onPointerDown={event => {
            if (event.pointerType !== 'mouse' || event.button !== 0) return;
            if ((event.target as HTMLElement).closest('summary, button, a, input')) return;
            drag.current = { pointer: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={event => {
            if (drag.current.pointer !== event.pointerId) return;
            const delta = event.clientX - drag.current.x;
            if (!drag.current.moved && Math.abs(delta) < 5) return;
            if (!drag.current.moved) {
              drag.current.moved = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
            }
            event.currentTarget.scrollLeft = drag.current.left - delta;
          }}
          onPointerUp={event => finishDrag(event.currentTarget, event.pointerId)}
          onPointerCancel={event => finishDrag(event.currentTarget, event.pointerId)}
          onPointerLeave={() => { if (!drag.current.moved) drag.current.pointer = -1; }}
          onLostPointerCapture={event => finishDrag(event.currentTarget, event.pointerId)}
          onDragStart={event => event.preventDefault()}
          onClickCapture={event => { if (drag.current.moved) { event.preventDefault(); event.stopPropagation(); drag.current.moved = false; } }} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); go(Math.max(0, Math.min(2, active + (event.key === 'ArrowRight' ? 1 : -1)))); } }} role="region" aria-label={regionLabel} onScroll={() => { const element = track.current; if (element) { const first = element.children[0] as HTMLElement; const distance = (element.children[1] as HTMLElement).offsetLeft - first.offsetLeft; setActive(Math.max(0, Math.min(2, Math.round(element.scrollLeft / distance)))); } }}>
          {steps.map((step, index) => (
            <article className={`${styles.card} ${active === index ? styles.activeCard : ''}`} key={step.label} aria-label={`Étape ${index + 1} : ${step.label}`}>
              <Image
                src={images?.[index]?.src ?? boardImages[index]}
                alt={images?.[index]?.alt ?? `Planche d’atelier ${index + 1} : ${step.title}`}
                width={images?.[index]?.width ?? 1448}
                height={images?.[index]?.height ?? 1086}
                sizes="(max-width: 700px) 84vw, 680px"
                className={styles.boardImage}
              />
              <details className={styles.transcript}>
                <summary>Lire la planche · {step.label}</summary>
                <h3>{step.title}</h3><p>{step.text}</p>
                <ul>{step.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                {step.note && <p>{step.note}</p>}
              </details>
            </article>
          ))}
        </div>
        <div className={styles.markers} aria-label="Choisir une étape">
          {steps.map((step, index) => <button key={step.label} type="button" aria-current={active === index ? 'step' : undefined} onClick={() => go(index)}><span>0{index + 1}</span>{step.label}</button>)}
        </div>
      </section>
  );
}

export default function HotelServiceJourney() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="hotel-story-title">
        <div className={styles.tips} aria-hidden="true"><span>Une ambiance</span><span>Un séjour</span><span>Un premier clic</span></div>
        <p className={styles.eyebrow}>Avant le séjour, la première rencontre</p>
        <h2 id="hotel-story-title">Votre hôtel se découvre bien avant l’arrivée</h2>
        <p className={styles.lead}>Une photo retient l’attention. Une chambre invite à se projeter. Des informations claires donnent confiance. Pour votre hôtel à Abidjan, nous construisons un site internet qui accompagne ces premiers instants et facilite le passage de la découverte à la demande de réservation.</p>
        <p className={styles.annotation}>Donner envie. Rassurer. Faciliter le prochain pas.</p>
      </section>
      <HotelJourneyCarousel
        steps={steps}
        title="Trois étapes, un séjour qui se prépare"
        titleId="hotel-journey-title"
        hint="Découvrir → Se projeter → Réserver · Glissez les planches ou utilisez les flèches"
        regionLabel="Les trois étapes du parcours hôtelier"
      />
    </>
  );
}
