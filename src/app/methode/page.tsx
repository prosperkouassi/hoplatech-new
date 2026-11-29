// src/app/methode/page.tsx
import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: "Notre Méthode - Alteractweb",
  description: "Découvrez notre approche unique de développement logiciel adaptée aux réalités du marché africain.",
};

export default function MethodePage() {
  return (
    <section className="relative py-20 px-4">
      <div className="absolute inset-x-0 top-5">
        <Breadcrumbs pathname="/methode" />
      </div>
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold font-urbanist mb-8 text-center text-brand-dark dark:text-white">

        Notre <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">Méthode</span>
        </h1>
        
        <p className="text-lg text-gray-700 dark:text-gray-300 font-kanit mb-16 text-center leading-relaxed">
          Nous ne développons pas des logiciels génériques. Chaque solution est conçue en immersion avec nos clients pour répondre précisément à leurs défis opérationnels.
        </p>

        {/* Étapes de la méthode */}
        <div className="space-y-12">
          {[
            { num: '01', title: 'Immersion & Audit', desc: 'Nous passons du temps dans votre environnement pour comprendre vos processus réels, pas seulement ce qui est écrit dans les procédures.', tip: 'Montrez-nous aussi les petits détours du quotidien : ce sont souvent eux qui révèlent le vrai besoin.' },
            { num: '02', title: 'Co-conception', desc: 'Prototypage rapide et itératif avec vos équipes. Vous validez chaque fonctionnalité avant même qu\'une ligne de code ne soit écrite.', tip: 'Parcourez les premiers écrans comme si vous étiez votre client : où hésiteriez-vous ?' },
            { num: '03', title: 'Développement Agile', desc: 'Sprints courts de 2 semaines avec livraisons continues. Vous voyez l\'évolution du produit en temps réel.', tip: 'Essayez chaque version sur une tâche réelle, pas seulement sur une démonstration.' },
            { num: '04', title: 'Déploiement & Formation', desc: 'Installation sur site ou cloud, formation personnalisée de vos utilisateurs et documentation complète.', tip: 'Faites tester l’outil par les personnes qui l’utiliseront chaque jour : leurs questions guideront la prise en main.' },
            { num: '05', title: 'Support Continu', desc: 'Maintenance proactive, mises à jour régulières et support technique réactif sous 24h.', tip: 'Après le lancement, notez ce qui vous fait encore perdre du temps : cela aidera à choisir les prochaines améliorations.' }
          ].map((step) => (
            <div key={step.num} className="flex gap-6 items-start group">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-primary/10 dark:bg-brand-primary/20 flex items-center justify-center text-brand-primary font-bold text-xl font-urbanist group-hover:bg-brand-primary group-hover:text-white transition-colors">
                {step.num}
              </div>
              <div>
                <h3 className="text-2xl font-bold font-urbanist mb-3 text-brand-dark dark:text-white">{step.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 font-kanit leading-relaxed">{step.desc}</p>
                <p className="mt-4 inline-block max-w-2xl -rotate-1 border border-brand-primary/20 bg-[#fff8f2] px-4 py-3 font-kanit text-sm leading-relaxed text-brand-dark shadow-[2px_3px_0_rgba(230,57,70,0.12)] dark:bg-[#2b2525] dark:text-white">
                  <span className="mr-2 font-bold text-brand-primary">Le réflexe atelier ·</span>{step.tip}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/contact" className="inline-block px-8 py-4 bg-brand-dark dark:bg-white text-white dark:text-brand-dark font-bold rounded-lg hover:scale-105 transition-transform shadow-lg font-kanit">
            Démarrer un projet avec nous
          </Link>
        </div>
      </div>
    </section>
  );
}
