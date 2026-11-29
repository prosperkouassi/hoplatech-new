import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { getBreadcrumbs } from "@/lib/atelier-routes";
import layout from "@/app/atelier.module.css";
import styles from "./Breadcrumbs.module.css";

type Props = {
  pathname: string;
  tone?: "light" | "dark";
  contained?: boolean;
};

const siteUrl = "https://alteractweb.com";

export default function Breadcrumbs({ pathname, tone, contained = false }: Props) {
  const items = getBreadcrumbs(pathname);
  if (!items.length) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ href, name }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(href, siteUrl).href,
    })),
  };

  return (
    <nav
      aria-label="Fil d’Ariane"
      className={`${styles.nav} ${contained ? layout.heroBreadcrumb : layout.wrap}`}
      data-tone={tone}
    >
      <ol className={styles.list} role="list">
        {items.map(({ href, name }, index) => (
          <li key={href}>
            {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
            {index === items.length - 1 ? (
              <span aria-current="page">{name}</span>
            ) : (
              <Link href={href}>
                {index === 0 && <House size={15} aria-hidden="true" />}
                {name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }} />
    </nav>
  );
}
