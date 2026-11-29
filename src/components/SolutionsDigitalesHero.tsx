import { CheckCircle2, Globe2, Palette, Smartphone } from "lucide-react";
import AtelierPageHero from "./AtelierPageHero";
import styles from "./SolutionsDigitalesHero.module.css";

const notes = [
  {
    title: "Comprendre",
    text: "Votre activité, vos utilisateurs, vos objectifs.",
    signature: "Votre besoin d’abord",
    icon: Globe2,
  },
  {
    title: "Dessiner",
    text: "Des parcours clairs et une interface à votre image.",
    signature: "Les idées prennent forme",
    icon: Palette,
  },
  {
    title: "Construire",
    text: "Développer, tester et ajuster les bons outils.",
    signature: "Du plan à l’usage",
    icon: Smartphone,
  },
  {
    title: "Accompagner",
    text: "Préparer la mise en ligne et faire évoluer le projet.",
    signature: "La suite, ensemble",
    icon: CheckCircle2,
  },
];

export default function SolutionsDigitalesHero({
  whatsappHref,
}: {
  whatsappHref: string;
}) {
  return (
    <AtelierPageHero
      pathname="/solutions-digitales"
      titleId="solutions-title"
      backgroundSrc="/images/solutions-atelier-banner.webp"
      eyebrow="Bienvenue dans l’atelier digital"
      title={
        <>
          Sites web et applications&nbsp;:<br />
          <em>vos idées prennent forme</em>
        </>
      }
      description={
        <p>
          Donnez vie à vos ambitions digitales avec des solutions sur mesure,
          conçues pour développer votre activité, renforcer votre visibilité
          et attirer vos clients.
        </p>
      }
      actions={
        <>
          <a href="#nos-offres">Découvrir nos offres</a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            Parlons de votre projet
          </a>
        </>
      }
      board={
        <ol
          className={styles.notes}
          aria-label="Les étapes de notre accompagnement"
        >
          {notes.map((note, index) => {
            const Icon = note.icon;
            return (
              <li key={note.title} className={styles.note}>
                <span className={styles.tape} aria-hidden="true" />
                <div className={styles.noteTop}>
                  <span>ÉTAPE {index + 1}</span>
                  <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <h2>{note.title}</h2>
                <p>{note.text}</p>
                <span className={styles.signature}>{note.signature}</span>
              </li>
            );
          })}
        </ol>
      }
      note={
        <>
          <p>Sur mesure · Responsive · SEO intégré · Accompagnement</p>
          <ul className={styles.facts} aria-label="L’offre en bref">
            <li><strong>7 offres</strong> pour vos besoins digitaux</li>
            <li><strong>2 univers</strong> sectoriel et sur mesure</li>
            <li><strong>1 équipe</strong> du cadrage à la mise en ligne</li>
          </ul>
        </>
      }
    />
  );
}
