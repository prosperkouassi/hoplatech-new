import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import AtelierPageHero from "@/components/AtelierPageHero";
import { getRealisation, realisations, realisationPath, type Realisation } from "@/data/realisations";
import ProjectGallery from "../ProjectGallery";
import styles from "../portfolio.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return realisations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getRealisation(slug);
  if (!project) return {};
  const title = `${project.title} | AlteractWeb`;
  const url = `https://alteractweb.com${realisationPath(slug)}`;
  const image = { url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt };
  return {
    title, description: project.intro,
    alternates: { canonical: url },
    openGraph: { title, description: project.intro, url, type: "article", locale: "fr_CI", siteName: "AlteractWeb", images: [image] },
    twitter: { card: "summary_large_image", title, description: project.intro, images: [project.cover.src] },
  };
}

function ProjectFacts({ project }: { project: Realisation }) {
  return <dl className={styles.facts}>
    <div><dt>Client</dt><dd>{project.client}</dd></div>
    <div><dt>Année</dt><dd>{project.year}</dd></div>
    <div><dt>Domaine</dt><dd>Solutions digitales</dd></div>
    <div><dt>Expertise</dt><dd>{project.expertises.join(" · ")}</dd></div>
  </dl>;
}

export default async function RealisationPage({ params }: Props) {
  const { slug } = await params;
  const project = getRealisation(slug);
  if (!project) notFound();
  const index = realisations.indexOf(project);
  const previous = realisations[index - 1];
  const next = realisations[index + 1];
  const url = `https://alteractweb.com${realisationPath(slug)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.intro,
    url,
    mainEntityOfPage: url,
    image: `https://alteractweb.com${project.cover.src}`,
    author: { "@type": "Organization", name: "AlteractWeb", url: "https://alteractweb.com" },
    publisher: { "@id": "https://alteractweb.com/#organization" },
    inLanguage: "fr-CI",
  };

  return (
    <main className={styles.portfolio}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article>
        <AtelierPageHero
          pathname={realisationPath(slug)}
          titleId="project-title"
          eyebrow={`Réalisation · ${project.expertises.join(" · ")}`}
          title={project.title}
          description={<p>{project.intro}</p>}
          actions={<><a href={project.website} target="_blank" rel="noopener noreferrer">Visiter le site <ArrowUpRight size={18} aria-hidden="true" /></a><a href="#contexte">Découvrir le projet <ArrowRight size={18} aria-hidden="true" /></a></>}
          board={<Image {...project.gallery[0]} alt={project.gallery[0].alt} sizes="(max-width: 700px) 100vw, 600px" />}
        />
        <div className={styles.projectIntro}>
          <div className={styles.wrap}>
            <ProjectFacts project={project} />
            <figure className={styles.cover}><Image {...project.cover} alt={project.cover.alt} sizes="(max-width: 1300px) 95vw, 1240px" /></figure>
            <div className={styles.storyLayout}>
              <aside className={styles.toc}>
                <nav aria-label="Dans cette étude de cas">
                  <p className={styles.eyebrow}>Le fil du projet</p>
                  {["Contexte", "Mission", "Objectifs", "Solution", "Résultats"].map((label, i) => (
                    <a key={label} href={`#${["contexte", "mission", "objectifs", "solution", "resultats"][i]}`}>{label}</a>
                  ))}
                  <a href="#galerie">Le projet en images</a>
                </nav>
              </aside>
              <div className={styles.story}>
                <section id="contexte"><p className={styles.eyebrow}>Contexte</p><h2>Le besoin de départ</h2><p>{project.context}</p></section>
                <section id="mission"><p className={styles.eyebrow}>Mission</p><h2>Ce que nous avons imaginé</h2><p>{project.mission}</p></section>
                <section id="objectifs"><p className={styles.eyebrow}>Objectifs</p><h2>Les lignes directrices</h2><div className={styles.points}>
                  {project.objectives.map((point) => <div key={point.title} className={styles.point}><h3>{point.title}</h3><p>{point.text}</p></div>)}
                </div></section>
                <section id="solution"><p className={styles.eyebrow}>Solution</p><h2>Du plan à la fabrication</h2>{project.solution.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
                <section id="resultats"><p className={styles.eyebrow}>Résultats</p><h2>Ce qui a pris forme</h2><ul className={styles.results}>{project.results.map((point) => <li key={point.title}><Check size={20} aria-hidden="true" /><div><h3>{point.title}</h3><p>{point.text}</p></div></li>)}</ul></section>
              </div>
            </div>
          </div>
        </div>
        <section className={styles.gallerySection} id="galerie" aria-labelledby="gallery-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Le projet en images</p>
            <h2 id="gallery-title">Une vision concrète <em>du projet.</em></h2>
            <ProjectGallery images={[...project.gallery, project.cover]} />
          </div>
        </section>
        <section className={styles.projectCta} aria-labelledby="next-idea">
          <div className={styles.wrap}>
            <div><p className={styles.eyebrow}>Et si on dessinait la suite ?</p><h2 id="next-idea">Un projet en tête ?</h2><Link className={styles.serviceLink} href={project.service.href}>{project.service.label} <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
            <div className={styles.ctaActions}><Link className={styles.primary} href="/contact">Parlons de votre projet <ArrowRight size={19} aria-hidden="true" /></Link><a href={project.website} target="_blank" rel="noopener noreferrer" className={styles.secondary}>Visiter le site <ArrowUpRight size={19} aria-hidden="true" /></a></div>
          </div>
        </section>
      </article>
      <nav className={styles.projectNav} aria-label="Navigation entre les réalisations">
        <div className={styles.wrap}>
          <div>{previous && <Link href={realisationPath(previous.slug)}><ArrowLeft size={20} aria-hidden="true" /><span><small>Projet précédent</small>{previous.client}</span></Link>}</div>
          <Link href="/realisations">Toutes les réalisations</Link>
          <div>{next && <Link href={realisationPath(next.slug)}><span><small>Projet suivant</small>{next.client}</span><ArrowRight size={20} aria-hidden="true" /></Link>}</div>
        </div>
      </nav>
    </main>
  );
}
