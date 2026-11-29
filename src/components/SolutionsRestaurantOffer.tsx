import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import styles from "./SolutionsHotelOffer.module.css";

export default function SolutionsRestaurantOffer() {
  return (
    <article className={`offer-card ${styles.card}`} aria-labelledby="restaurant-offer-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Restauration & expérience · Le plan de votre futur site</p>
        <h3 id="restaurant-offer-title">Création de site web pour restaurant à Abidjan</h3>
        <p className={styles.signature}>De l’envie de découvrir au plaisir de réserver</p>
        <p className={styles.description}>Avant de s’installer à votre table, vos futurs clients découvrent votre cuisine en ligne. Dans notre atelier, nous concevons un site internet qui met votre carte, vos plats et votre ambiance en valeur, puis facilite la réservation ou la prise de commande selon vos besoins. Pour votre restaurant à Abidjan, à Grand-Bassam ou ailleurs en Côte d’Ivoire, chaque page prolonge votre identité et prépare la prochaine visite.</p>
        <ul className={styles.features}>
          {[
            "Carte et plats présentés sur ordinateur et mobile",
            "Demande de réservation de table et contact rapide",
            "Commande ou click & collect selon le projet",
            "Localisation et référencement local du restaurant",
          ].map(text => <li key={text}><CheckCircle2 size={17} aria-hidden="true"/><span>{text}</span></li>)}
        </ul>
        <Link href="/solutions-digitales/site-web-restaurant" className={styles.button}>Découvrir la création de site restaurant</Link>
      </div>
      <div className={styles.visual}>
        <Image src="/images/site-restaurant-abidjan-atelier.webp" alt="Planche de conception d’un site de restaurant : carte, plats, ambiance, réservation de table et consultation sur mobile" width={1536} height={1024} sizes="(max-width: 1023px) calc(100vw - 32px), 600px" className={styles.image}/>
        <p className={styles.caption}>Votre cuisine, votre signature. Un site qui donne envie de passer à table.</p>
      </div>
    </article>
  );
}
