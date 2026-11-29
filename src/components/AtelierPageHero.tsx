import type { ReactNode } from "react";
import layout from "@/app/atelier.module.css";
import AtelierHeroBackground from "./AtelierHeroBackground";
import background from "./AtelierHeroBackground.module.css";
import AtelierWorkbench, { AtelierBoard } from "./AtelierWorkbench";
import Breadcrumbs from "./Breadcrumbs";

type Props = {
  pathname: string;
  titleId: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  board?: ReactNode;
  caption?: ReactNode;
  backgroundSrc?: string;
};

export default function AtelierPageHero({
  pathname, titleId, eyebrow, title, description, actions, note, board, caption, backgroundSrc,
}: Props) {
  return (
    <section className={`${background.hero} ${layout.hero} ${layout.serviceHero}`} aria-labelledby={titleId} data-atelier-hero>
      <AtelierHeroBackground src={backgroundSrc} />
      <div className={layout.wrap}>
        <Breadcrumbs pathname={pathname} tone="dark" contained />
        <div className={layout.heroGrid} data-atelier-grid>
          <div className={layout.heroCopy}>
            {eyebrow && <p className={layout.eyebrow}>{eyebrow}</p>}
            <h1 id={titleId}>{title}</h1>
            {description && <div className={layout.intro}>{description}</div>}
            {actions && <div className={`${layout.actions} ${layout.serviceActions}`}>{actions}</div>}
            {note && <div className={layout.heroNote}>{note}</div>}
          </div>
          <div className={layout.heroVisual}>
            {board ? <AtelierBoard>{board}</AtelierBoard> : <AtelierWorkbench />}
            {caption && <div className={layout.heroCaption}>{caption}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
