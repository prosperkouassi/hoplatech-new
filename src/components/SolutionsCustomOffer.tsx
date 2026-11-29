import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import styles from "./SolutionsHotelOffer.module.css";

type Offer = {
  id: string;
  title: string;
  eyebrow: string;
  signature: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  caption: string;
  button: string;
};

const offers: Record<string, Offer> = {
  "/solutions-digitales/site-vitrine-corporate": {
    id: "corporate-offer-title",
    title: "Création de site vitrine professionnel à Abidjan",
    eyebrow: "Image & crédibilité · Le plan de votre futur site",
    signature: "De la première impression à la confiance",
    description: "Votre entreprise a une histoire, des expertises et une manière de travailler qui lui sont propres. Dans notre atelier, nous dessinons un site vitrine qui les rend visibles : une présentation claire, des références concrètes et un parcours qui facilite la prise de contact. Pour les entreprises à Abidjan et en Côte d’Ivoire, nous concevons une présence en ligne fidèle à leur identité, lisible sur mobile et pensée pour leurs futurs clients.",
    features: ["Présentation de votre entreprise et de vos expertises", "Mise en valeur de vos références et réalisations", "Parcours de contact et demandes de renseignements", "Site responsive et structure pensée pour le SEO"],
    image: "/images/site-vitrine-abidjan-atelier.webp",
    alt: "Planche de conception d’un site vitrine corporate : entreprise, expertises, références et contact sur mobile",
    caption: "Votre entreprise, votre identité. Une vitrine pour inspirer confiance.",
    button: "Découvrir la création de site vitrine",
  },
  "/solutions-digitales/site-ecommerce": {
    id: "ecommerce-offer-title",
    title: "Création de site e-commerce à Abidjan",
    eyebrow: "Commerce en ligne · Le plan de votre future boutique",
    signature: "Du coup de cœur à la commande",
    description: "Un produit attire le regard. Une fiche claire rassure. Un panier simple permet de passer à l’action. Dans notre atelier, nous assemblons chaque étape de votre boutique en ligne autour de vos produits et de vos clients. À Abidjan et en Côte d’Ivoire, nous créons des sites e-commerce pour présenter votre catalogue, recevoir des commandes et organiser leur suivi, avec des modalités de paiement et de livraison définies selon votre activité.",
    features: ["Catalogue, catégories et fiches produits", "Panier et parcours de commande sur mobile", "Paiement et livraison selon le projet", "Administration et suivi des commandes"],
    image: "/images/site-ecommerce-abidjan-atelier.webp",
    alt: "Planche de conception d’une boutique e-commerce : catalogue, fiches produits, panier et commandes sur mobile",
    caption: "Vos produits, votre boutique. Un parcours clair jusqu’à la commande.",
    button: "Découvrir la création de site e-commerce",
  },
  "/solutions-digitales/application-mobile": {
    id: "mobile-offer-title",
    title: "Développement d’application mobile à Abidjan",
    eyebrow: "Produit mobile · Le plan de votre future application",
    signature: "De votre idée à une application utile",
    description: "Retrouver un service, suivre une démarche, agir en quelques gestes : une application commence par les usages qu’elle doit faciliter. Dans notre atelier, nous transformons votre idée en écrans et en fonctionnalités adaptés à vos utilisateurs. Pour les entreprises et organisations à Abidjan et en Côte d’Ivoire, nous développons des applications mobiles iOS et Android, en préparant avec vous les parcours, les tests et la mise à disposition du produit.",
    features: ["Cadrage des besoins et des fonctionnalités", "Interfaces et parcours adaptés au mobile", "Développement iOS et Android selon le projet", "Tests, préparation au lancement et évolutions"],
    image: "/images/application-mobile-abidjan-atelier.webp",
    alt: "Planche de conception d’une application mobile : accueil, espace personnel, services et navigation iOS et Android",
    caption: "Votre idée, dans la poche. Des écrans pensés pour les usages du quotidien.",
    button: "Découvrir le développement mobile",
  },
  "/solutions-digitales/ui-ux-design": {
    id: "design-offer-title",
    title: "Conception UI/UX Design à Abidjan",
    eyebrow: "Design d’expérience · Le plan de vos futures interfaces",
    signature: "Du premier croquis à une expérience fluide",
    description: "Avant de dessiner un écran, nous cherchons à comprendre la personne qui va l’utiliser. Dans notre atelier, les besoins deviennent des parcours, puis des croquis, des maquettes et des prototypes à tester. Notre accompagnement UI/UX Design à Abidjan aide les entreprises en Côte d’Ivoire à concevoir des sites et applications plus clairs, cohérents et faciles à prendre en main, tout en respectant leur identité visuelle.",
    features: ["Compréhension des utilisateurs et de leurs besoins", "Parcours et wireframes pour structurer les écrans", "Maquettes UI et prototypes interactifs", "Tests d’usage et prise en compte de l’accessibilité"],
    image: "/images/ui-ux-design-abidjan-atelier.webp",
    alt: "Planche UI/UX Design : besoins utilisateurs, parcours, wireframes, maquettes et tests de prototype",
    caption: "Pensé pour vos utilisateurs. Comprendre, concevoir, tester.",
    button: "Découvrir notre accompagnement UI/UX",
  },
};

export default function SolutionsCustomOffer({ href }: { href: string }) {
  const offer = offers[href];
  if (!offer) return null;
  return (
    <article className={`offer-card ${styles.card}`} aria-labelledby={offer.id}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{offer.eyebrow}</p>
        <h3 id={offer.id}>{offer.title}</h3>
        <p className={styles.signature}>{offer.signature}</p>
        <p className={styles.description}>{offer.description}</p>
        <ul className={styles.features}>{offer.features.map(text => <li key={text}><CheckCircle2 size={17} aria-hidden="true"/><span>{text}</span></li>)}</ul>
        <Link href={href} className={styles.button}>{offer.button}</Link>
      </div>
      <div className={styles.visual}>
        <Image src={offer.image} alt={offer.alt} width={1536} height={1024} sizes="(max-width: 1023px) calc(100vw - 32px), 600px" className={styles.image}/>
        <p className={styles.caption}>{offer.caption}</p>
      </div>
    </article>
  );
}
