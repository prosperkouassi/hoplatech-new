import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./AtelierWorkbench.module.css";

export const atelierBoardSizes = "(max-width: 596px) calc(100vw - 36px), (max-width: 700px) 560px, (max-width: 1050px) calc(49vw - 40px), (max-width: 1320px) calc(47vw - 68px), 574px";

export function AtelierBoard({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <figure className={styles.scene} aria-label={label} data-atelier-board>
      <div className={styles.board}>{children}</div>
    </figure>
  );
}

export default function AtelierWorkbench() {
  return (
    <AtelierBoard label="Planche de conception de l’atelier">
        <Image
          src="/images/atelier-planche-vintage.webp"
          alt="Tableau vintage de conception web : identité, parcours utilisateur, clarté et adaptation mobile autour d’une maquette de site"
          width={1448}
          height={1086}
          priority
          sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 650px"
          className={styles.image}
        />
    </AtelierBoard>
  );
}
