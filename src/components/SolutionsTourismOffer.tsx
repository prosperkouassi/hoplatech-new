import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import styles from "./SolutionsHotelOffer.module.css";

export default function SolutionsTourismOffer() {
  return (
    <article className={`offer-card ${styles.card}`} aria-labelledby="tourism-offer-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Tourisme & expériences · Le plan de votre futur site</p>
        <h3 id="tourism-offer-title">Création de site web pour auberge et City Tours à Abidjan</h3>
        <p className={styles.signature}>Du premier clic aux souvenirs du voyage</p>
        <p className={styles.description}>Un séjour commence bien avant l’arrivée : par une chambre qui donne envie, un circuit qui intrigue, une expérience à partager. Dans notre atelier, nous réunissons vos hébergements, vos visites et vos activités sur un site internet qui aide chaque voyageur à préparer son départ et à vous contacter. Pour votre auberge ou votre activité de City Tours à Abidjan, à Grand-Bassam ou ailleurs en Côte d’Ivoire, nous dessinons un parcours clair, de la découverte à la demande de réservation.</p>
        <ul className={styles.features}>
          {[
            "Présentation des hébergements, circuits et expériences",
            "Demandes de séjour, de visite et de réservation",
            "Galerie, itinéraires et informations pratiques",
            "Parcours mobile et référencement touristique",
          ].map(text => <li key={text}><CheckCircle2 size={17} aria-hidden="true"/><span>{text}</span></li>)}
        </ul>
        <Link href="/solutions-digitales/auberge-citytours" className={styles.button}>Découvrir l’offre Auberge & City Tours</Link>
      </div>
      <div className={styles.visual}>
        <Image src="/images/site-auberge-city-tours-abidjan-atelier.webp" alt="Planche de conception d’un site pour auberge et City Tours : hébergements, circuits, expériences et demande de réservation sur mobile" width={1536} height={1024} sizes="(max-width: 1023px) calc(100vw - 32px), 600px" className={styles.image}/>
        <p className={styles.caption}>Un séjour, des découvertes. Un site pour donner envie de partir.</p>
      </div>
    </article>
  );
}
