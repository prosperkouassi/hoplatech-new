import Link from 'next/link';
import type { Metadata } from 'next';
import AtelierPageHero from '@/components/AtelierPageHero';

const pageUrl = 'https://alteractweb.com/a-propos';

export const metadata: Metadata = {
  title: 'À propos d’AlteractWeb | Agence web à Abidjan',
  description: 'Découvrez AlteractWeb, agence web à Abidjan : notre approche de la création de sites internet, applications et logiciels métiers en Côte d’Ivoire.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'À propos d’AlteractWeb | Agence web à Abidjan',
    description: 'Une équipe qui part de vos usages pour concevoir des sites web, applications et outils métiers adaptés à votre activité en Côte d’Ivoire.',
    url: pageUrl, type: 'website', locale: 'fr_CI', siteName: 'AlteractWeb',
  },
};

const values = [
  { title: 'Proximité', description: 'Nous prenons le temps de comprendre votre activité, vos équipes et les personnes que vous souhaitez servir.', note: 'Écouter avant de dessiner' },
  { title: 'Pragmatisme', description: 'Nous retenons les fonctionnalités qui simplifient réellement un usage, avec des choix adaptés à votre contexte.', note: 'Choisir ce qui est utile' },
  { title: 'Exigence', description: 'Nous soignons la clarté des parcours, la qualité des interfaces et la fiabilité de ce que nous livrons.', note: 'Soigner chaque étape' },
  { title: 'Impact', description: 'Nous cherchons un résultat concret : un contact facilité, une tâche plus simple ou un service mieux accessible.', note: 'Voir ce qui change' },
];

export default function AproposPage() {
  return (
    <>
    <AtelierPageHero
      pathname="/a-propos"
      titleId="a-propos-title"
      title={<>À propos d’<em>AlteractWeb</em></>}
      description={
        <>
          <p>Un entrepreneur veut que ses clients trouvent facilement son adresse. Une équipe aimerait cesser de recopier les mêmes informations. Une idée d’application cherche son premier parcours. C’est dans ces situations concrètes que commence notre travail.</p>
          <p>Installée en Côte d’Ivoire, AlteractWeb conçoit des sites internet, des applications mobiles et des logiciels métiers pour les entreprises et les organisations à Abidjan, Grand-Bassam et ailleurs dans le pays. Nous partons de vos usages pour créer un outil clair, adapté à votre activité et que vos équipes pourront faire vivre.</p>
        </>
      }
    />
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="prose prose-lg dark:prose-invert max-w-none font-kanit text-gray-700 dark:text-gray-300 space-y-6">
          <h2 className="text-2xl font-bold font-urbanist mt-12 mb-6 text-brand-dark dark:text-white">Nos valeurs</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            {values.map((value) => (
              <li key={value.title} className="p-6 bg-gray-50 dark:bg-[#1a1a1a] rounded-xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-bold text-brand-primary mb-2">{value.title}</h3>
                <p className="text-sm">{value.description}</p>
                <p className="mt-4 border-t border-gray-200 pt-3 text-sm font-kanit font-medium text-gray-600 dark:border-gray-700 dark:text-gray-300">{value.note}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 p-8 bg-brand-primary/5 dark:bg-brand-primary/10 rounded-2xl border border-brand-primary/20 text-center">
            <h2 className="text-2xl font-bold font-urbanist mb-4 text-brand-dark dark:text-white">Parlons de votre projet</h2>
            <p className="mb-6">Un site à créer, un service à rendre plus simple ou un outil à repenser ? Racontez-nous votre projet et les personnes auxquelles il doit servir.</p>
            <Link href="/contact" className="inline-block px-8 py-4 bg-brand-primary text-white font-bold rounded-lg hover:bg-red-600 transition-colors shadow-lg">Contactez-nous</Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
