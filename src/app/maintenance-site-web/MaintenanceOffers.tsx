"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldCheck, Wrench } from "lucide-react";
import atelierStyles from "@/app/atelier.module.css";
import offerStyles from "@/app/solutions-digitales/site-web-hotel/HotelOffers.module.css";
import styles from "./MaintenanceOffers.module.css";

type Technology = "cms" | "framework";
type Plan = {
  name: string;
  price: number;
  tagline: string;
  features: string[];
};

const plans: Record<Technology, Plan[]> = {
  cms: [
    {
      name: "Essentiel",
      price: 18000,
      tagline: "L’entretien indispensable de votre site",
      features: [
        "Mises à jour mensuelles compatibles du CMS, thème et extensions",
        "Vérification du fonctionnement après intervention",
        "Contrôle mensuel de disponibilité et HTTPS",
        "Compte rendu simplifié",
      ],
    },
    {
      name: "Sérénité",
      price: 25000,
      tagline: "Un suivi technique régulier et préventif",
      features: [
        "Toutes les prestations Essentiel",
        "Sauvegarde mensuelle des fichiers et de la base de données",
        "Audit technique et sécurité mensuel",
        "Contrôle des performances et des erreurs",
        "30 minutes de corrections mineures par mois",
        "Rapport mensuel avec recommandations",
      ],
    },
    {
      name: "Premium",
      price: 55000,
      tagline: "Maintenance et actualisation de vos contenus",
      features: [
        "Toutes les prestations Sérénité",
        "Sauvegardes hebdomadaires",
        "Jusqu’à 5 demandes simples de contenu par mois",
        "Remplacement de textes, photos et visuels fournis",
        "Optimisation des images ajoutées",
        "2 heures d’intervention au total par mois",
        "Prise en charge prioritaire sous 2 jours ouvrés",
      ],
    },
  ],
  framework: [
    {
      name: "Essentiel",
      price: 23000,
      tagline: "La stabilité technique de votre site",
      features: [
        "Contrôle mensuel des dépendances et vulnérabilités connues",
        "Correctifs de sécurité critiques compatibles",
        "Vérification du build et du déploiement",
        "Contrôle mensuel de disponibilité et HTTPS",
        "Compte rendu technique simplifié",
      ],
    },
    {
      name: "Sérénité",
      price: 33000,
      tagline: "Une maintenance préventive renforcée",
      features: [
        "Toutes les prestations Essentiel",
        "Mises à jour mensuelles des dépendances compatibles",
        "Audit mensuel de sécurité et performances",
        "Vérification des erreurs applicatives",
        "Contrôle des sauvegardes existantes, si applicables",
        "30 minutes de corrections mineures par mois",
        "Rapport technique avec recommandations",
      ],
    },
    {
      name: "Premium",
      price: 63000,
      tagline: "Maintenance technique et gestion des contenus",
      features: [
        "Toutes les prestations Sérénité",
        "Jusqu’à 5 demandes simples de contenu par mois",
        "Remplacement de textes, images et visuels fournis",
        "Optimisation des médias intégrés",
        "2 heures d’intervention au total par mois",
        "Contrôle après chaque mise en production réalisée",
        "Prise en charge prioritaire sous 2 jours ouvrés",
      ],
    },
  ],
};

const money = (amount: number) => new Intl.NumberFormat("fr-FR").format(amount);

function contactHref(technology: Technology, plan: Plan) {
  const label = technology === "cms" ? "CMS" : "Framework";
  const subject = `Maintenance ${label} - ${plan.name} - ${money(plan.price)} FCFA/mois`;
  return `/contact?solution=${encodeURIComponent(subject)}`;
}

const technologies = [
  { id: "cms", label: "CMS", examples: "(WordPress…)", description: "Maintenance WordPress et autres CMS compatibles" },
  { id: "framework", label: "Framework", examples: "(Next.js, React…)", description: "Maintenance Next.js, React et frameworks compatibles" },
] as const;

const planIcons = [Wrench, ShieldCheck, FileCheck2];

export default function MaintenanceOffers() {
  const [technology, setTechnology] = useState<Technology>("cms");

  return (
    <section id="forfaits" className={`${offerStyles.section} ${styles.section} scroll-mt-20`} aria-labelledby="maintenance-offers-title">
      <div className={atelierStyles.wrap}>
        <div className={offerStyles.heading}>
          <p className={offerStyles.eyebrow}>Nos offres de maintenance web</p>
          <h2 id="maintenance-offers-title">Choisissez une maintenance adaptée à votre technologie</h2>
          <p>Des prestations claires, des tarifs mensuels et un suivi adapté à votre site. Sélectionnez sa technologie pour comparer nos trois forfaits.</p>
        </div>

        <div className={styles.switch} role="group" aria-label="Choisir la technologie du site">
          {technologies.map(({ id, label, examples }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTechnology(id)}
              aria-pressed={technology === id}
              aria-controls="maintenance-plans"
            >
              {label} <span>{examples}</span>
            </button>
          ))}
        </div>
        <p className={styles.technology} aria-live="polite">
          {technologies.find(({ id }) => id === technology)?.description}
        </p>

        <div id="maintenance-plans" className={offerStyles.grid}>
          {plans[technology].map((plan, index) => {
            const recommended = index === 1;
            const Icon = planIcons[index];
            return (
              <article key={plan.name} className={`${offerStyles.board} ${recommended ? offerStyles.featured : ""}`}>
                {recommended && <span className={`${offerStyles.badge} ${styles.badge}`}>Offre recommandée</span>}
                <span className={offerStyles.ticket} aria-hidden="true">0{index + 1} / {plan.name.toUpperCase()}</span>
                <Icon className={offerStyles.icon} size={32} strokeWidth={1.25} aria-hidden="true" />
                <h3>{plan.name}</h3>
                <p className={offerStyles.audience}>{plan.tagline}</p>
                <p className={styles.price}><strong>{money(plan.price)}</strong> <span>FCFA / mois</span></p>
                <span className={offerStyles.rule} aria-hidden="true" />
                <ul>{plan.features.map((feature) => (
                  <li key={feature}><CheckCircle2 size={18} aria-hidden="true" /><span>{feature}</span></li>
                ))}</ul>
                <Link href={contactHref(technology, plan)} className={`${offerStyles.button} ${styles.button}`}>
                  Choisir cette offre <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        <p className={styles.conditions}>Tarifs mensuels en FCFA, hors hébergement, domaine, licences et abonnements tiers. Offres destinées aux sites standards, sous réserve d’un diagnostic technique.</p>
      </div>
    </section>
  );
}
