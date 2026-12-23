"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { realisationPath, type Realisation, type Expertise } from "@/data/realisations";
import styles from "./portfolio.module.css";

export default function PortfolioGrid({ projects }: { projects: Realisation[] }) {
  const [filter, setFilter] = useState<"Tous" | Expertise>("Tous");
  const filters: ("Tous" | Expertise)[] = ["Tous", ...Array.from(new Set(projects.flatMap((project) => project.expertises)))];
  const visible = filter === "Tous" ? projects : projects.filter((project) => project.expertises.includes(filter));

  return (
    <section className={styles.listSection} id="projets" aria-labelledby="projects-title">
      <div className={styles.wrap}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>Les projets de l’atelier</p>
            <h2 id="projects-title">Chaque projet raconte <em>une histoire.</em></h2>
          </div>
          <p>Découvrez le besoin de départ, les choix de conception et les solutions livrées.</p>
        </div>
        <div className={styles.filterBar}>
          <div className={styles.filters} role="group" aria-label="Filtrer les réalisations">
            {filters.map((item) => (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          <p className={styles.count} aria-live="polite">{visible.length} {visible.length > 1 ? "projets" : "projet"}</p>
        </div>
        <div className={styles.grid}>
          {visible.map((project) => (
            <article key={project.slug} className={styles.card}>
              <Link href={realisationPath(project.slug)} className={styles.cardLink}>
                <div className={styles.cardImage}>
                  <Image {...project.gallery[0]} alt={project.gallery[0].alt} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 410px" />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}><span>{project.expertises.join(" · ")}</span><span>{project.year}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.intro}</p>
                  <span className={styles.cardAction}>Découvrir le projet <ArrowUpRight size={19} aria-hidden="true" /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
