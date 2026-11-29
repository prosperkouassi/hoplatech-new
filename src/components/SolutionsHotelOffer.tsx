import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import styles from "./SolutionsHotelOffer.module.css";

export default function SolutionsHotelOffer() {
  return <article className={`offer-card ${styles.card}`} aria-labelledby="hotel-offer-title">
    <div className={styles.copy}>
      <p className={styles.eyebrow}>Hébergement & expérience · Le plan de votre futur site</p>
      <h3 id="hotel-offer-title">Création de site web pour hôtel à Abidjan</h3>
      <p className={styles.signature}>De la première visite au prochain séjour</p>
      <p className={styles.description}>Avant de pousser votre porte, vos voyageurs découvrent votre hôtel en ligne. Dans notre atelier, nous concevons un site internet qui fait ressentir l’identité de votre établissement, présente vos chambres et vos services, puis guide chaque visiteur vers une demande de réservation directe. À Abidjan, à Grand-Bassam ou ailleurs en Côte d’Ivoire, le parcours se dessine autour de votre hôtel et de ses clients.</p>
      <ul className={styles.features}>
        {[
          "Chambres, services et destination mis en valeur",
          "Réservation ou demande de disponibilité",
          "Galerie, localisation et référencement hôtelier",
          "Parcours adapté aux voyageurs sur mobile",
        ].map(text => <li key={text}><CheckCircle2 size={17} aria-hidden="true"/><span>{text}</span></li>)}
      </ul>
      <Link href="/solutions-digitales/site-web-hotel" className={styles.button}>Découvrir la création de site hôtelier</Link>
    </div>
    <div className={styles.visual}>
      <Image src="/images/site-hotel-abidjan-atelier.webp" alt="Planche de conception d’un site hôtelier : chambres, services, demande de réservation directe et parcours mobile" width={1536} height={1024} sizes="(max-width: 1023px) calc(100vw - 32px), 600px" className={styles.image}/>
      <p className={styles.caption}>Votre hôtel, votre identité. Un parcours pensé pour vos voyageurs.</p>
    </div>
  </article>;
}
