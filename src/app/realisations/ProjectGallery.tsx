"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Realisation } from "@/data/realisations";
import styles from "./portfolio.module.css";

export default function ProjectGallery({ images }: { images: Realisation["gallery"] }) {
  const [index, setIndex] = useState(0);
  const active = images[index];
  if (!active) return null;

  return (
    <div className={styles.gallery}>
      <figure className={styles.galleryFigure}>
        <Image {...active} alt={active.alt} sizes="(max-width: 700px) 100vw, 1000px" />
        <figcaption aria-live="polite">{active.alt}</figcaption>
      </figure>
      {images.length > 1 && <div className={styles.galleryControls}>
        <button type="button" onClick={() => setIndex((i) => (i + images.length - 1) % images.length)} aria-label="Image précédente"><ArrowLeft aria-hidden="true" size={22} /></button>
        <span aria-live="polite">{index + 1} / {images.length}</span>
        <button type="button" onClick={() => setIndex((i) => (i + 1) % images.length)} aria-label="Image suivante"><ArrowRight aria-hidden="true" size={22} /></button>
      </div>}
    </div>
  );
}
