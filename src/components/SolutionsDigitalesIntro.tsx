import styles from "./SolutionsDigitalesIntro.module.css";

export default function SolutionsDigitalesIntro() {
  return (
    <section id="nos-offres" className={styles.section} aria-labelledby="solutions-intro-title">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Sur la table de l’atelier</p>
          <h2 id="solutions-intro-title">Création de sites web et d’applications à Abidjan :<br /><em>à chaque activité, son plan de travail</em></h2>
          <p className={styles.description}>Un hôtel veut recevoir des réservations directes, un commerçant vendre en ligne, une entreprise simplifier son quotidien. Chez AlteractWeb, chaque projet commence par un besoin concret. Nous concevons des sites internet, des applications mobiles et des logiciels sur mesure pour les professionnels en Côte d’Ivoire, en dessinant avec vous les parcours et les fonctionnalités utiles à votre activité.</p>
        </div>
        <div className={styles.notes} aria-hidden="true">
          {["Votre activité", "Vos utilisateurs", "Vos objectifs", "Les bonnes fonctionnalités", "Le premier trait"].map((label, index) => <span key={label} className={`${styles.note} ${styles[`note${index + 1}`]}`}>{label}</span>)}
        </div>
      </div>
    </section>
  );
}
