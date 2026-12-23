import { realisations, realisationPath } from "@/data/realisations";

const digitalServices = {
  "/solutions-digitales/site-web-hotel": "Site web Hôtel",
  "/solutions-digitales/site-web-restaurant": "Site web Restaurant",
  "/solutions-digitales/auberge-citytours": "Auberges et City Tours",
  "/solutions-digitales/site-vitrine-corporate": "Site vitrine corporate",
  "/solutions-digitales/site-ecommerce": "Site E-commerce",
  "/solutions-digitales/application-mobile": "Application mobile",
  "/solutions-digitales/ui-ux-design": "UI/UX Design",
};

const heroPages = {
  "/solutions-digitales": "Solutions digitales",
  ...digitalServices,
  "/maintenance-site-web": "Maintenance de site web",
  "/gestion-web-deleguee": "Gestion web déléguée",
  "/a-propos": "À propos",
  "/realisations": "Réalisations",
  ...Object.fromEntries(realisations.map((project) => [realisationPath(project.slug), project.client])),
};

const pages: Record<string, string> = {
  "/": "Accueil",
  ...heroPages,
  "/contact": "Contact",
  "/methode": "Méthode",
  "/merci": "Merci",
  "/admin": "Administration",
  "/politique-confidentialite": "Politique de confidentialité",
  "/gestion-asso": "Gestion associative",
  "/solutions": "Solutions",
  "/solutions/gestion-asso": "Gestion associative",
  "/solutions/gestion-locative": "Gestion locative",
  "/solutions/gestion-scolaire": "Gestion scolaire",
};

export function hasAtelierHero(pathname: string) {
  return pathname === "/" || Object.hasOwn(heroPages, pathname);
}

export function getBreadcrumbs(pathname: string) {
  const parent = pathname.slice(0, pathname.lastIndexOf("/"));
  const paths = parent ? ["/", parent, pathname] : ["/", pathname];
  if (pathname === "/" || !paths.every((path) => Object.hasOwn(pages, path))) return [];
  return paths.map((href) => ({ href, name: pages[href] }));
}
