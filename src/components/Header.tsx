'use client';

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { hasAtelierHero } from '@/lib/atelier-routes';
import {
  Sun, Moon, Menu, X, ChevronDown, Hotel, Utensils, MapPin,
  Monitor, ShoppingCart, Smartphone, Palette, ShieldCheck, Settings2,
  ArrowUpRight,
} from 'lucide-react';
import styles from './Header.module.css';


const hospitalityServices = [
  { title: 'Sites pour hôtels', description: 'Valorisez vos chambres, vos services et la réservation en ligne.', href: '/solutions-digitales/site-web-hotel', icon: Hotel },
  { title: 'Sites pour restaurants', description: 'Présentez votre carte et facilitez les réservations de tables.', href: '/solutions-digitales/site-web-restaurant', icon: Utensils },
  { title: 'Auberges & City Tours', description: 'Mettez en avant vos séjours, circuits et expériences touristiques.', href: '/solutions-digitales/auberge-citytours', icon: MapPin },
];

const customDigitalServices = [
  { title: 'Site vitrine corporate', description: 'Renforcez votre crédibilité avec une présence professionnelle.', href: '/solutions-digitales/site-vitrine-corporate', icon: Monitor },
  { title: 'Site e-commerce', description: 'Présentez et vendez vos produits depuis une boutique performante.', href: '/solutions-digitales/site-ecommerce', icon: ShoppingCart },
  { title: 'Application mobile', description: 'Créez une expérience mobile adaptée à vos usages et vos clients.', href: '/solutions-digitales/application-mobile', icon: Smartphone },
  { title: 'UI / UX Design', description: 'Concevez des interfaces intuitives, modernes et orientées conversion.', href: '/solutions-digitales/ui-ux-design', icon: Palette },
];

const maintenanceServices = [
  {
    title: 'Maintenance de sites web',
    description: 'Mises à jour, sécurité, sauvegardes et suivi technique de votre site internet.',
    detail: 'Forfaits dès 18 000 FCFA / mois',
    href: '/maintenance-site-web',
    icon: ShieldCheck,
  },
  {
    title: 'Gestion Web Déléguée & TMA',
    description: 'Gestion annuelle de sites internet et logiciels métiers, après diagnostic technique.',
    detail: 'Accompagnement annuel sur devis',
    href: '/gestion-web-deleguee',
    icon: Settings2,
  },
];

type DesktopMenu = 'maintenance' | 'digital' | null;

export default function Header() {
  const pathname = usePathname();
  const hasHeroOverlay = hasAtelierHero(pathname);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const pageTop = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<DesktopMenu>(null);
  const [isMobileMaintenanceOpen, setIsMobileMaintenanceOpen] = useState(false);
  const [isMobileDigitalOpen, setIsMobileDigitalOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileMaintenanceOpen(false);
    setIsMobileDigitalOpen(false);
  };

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setOpenDesktopMenu(null);
    closeMobileMenu();
  }

  useEffect(() => {
    const target = pageTop.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(entry.intersectionRatio < 1);
    }, { threshold: 1 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDarkTheme = savedTheme === 'dark' || (!savedTheme && prefersDark);
    // The server cannot read the browser's saved theme.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(shouldUseDarkTheme);
    document.documentElement.classList.toggle('dark', shouldUseDarkTheme);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 80rem)');
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMobileMenu();
    };
    desktop.addEventListener('change', onBreakpointChange);
    return () => desktop.removeEventListener('change', onBreakpointChange);
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    const nextThemeIsDark = !isDark;
    setIsDark(nextThemeIsDark);
    document.documentElement.classList.toggle('dark', nextThemeIsDark);
    localStorage.setItem('theme', nextThemeIsDark ? 'dark' : 'light');
  };

  const activateDesktopMenu = (event: MouseEvent<HTMLButtonElement>, menu: Exclude<DesktopMenu, null>) => {
    const pointer = event.nativeEvent;
    const openedByHover = pointer instanceof PointerEvent && pointer.pointerType === 'mouse';
    setOpenDesktopMenu((currentMenu) => (currentMenu === menu && !openedByHover ? null : menu));
  };

  return (
    <>
    <div ref={pageTop} className={styles.pageTop} aria-hidden="true" />
    <header
      data-hero-overlay={hasHeroOverlay}
      data-scrolled={isScrolled}
      data-mobile-menu-open={isMobileMenuOpen}
      className={`${styles.header} sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-brand-dark/90`}
    >
      <div className="container relative mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" onClick={closeMobileMenu} className="z-50 flex items-center gap-3" aria-label="Retour à l'accueil">
          <div className="h-10 w-10 flex-shrink-0">
            <img src="/images/logo-hg-animated.svg" alt="Logo HG" className="h-full w-full object-contain" />
          </div>
          <div className="flex h-8 items-center">
            <img src="/images/hopla-groupe.png" alt="Hopla Groupe" className={`${styles.wordmark} h-full w-auto object-contain dark:brightness-90`} />
          </div>
        </Link>

        <nav className={`${styles.desktopNav} hidden items-center gap-5 xl:flex`} aria-label="Navigation principale">
          <Link href="/" className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300">Accueil</Link>

          <div
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setOpenDesktopMenu('maintenance');
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setOpenDesktopMenu(null);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDesktopMenu(null);
            }}
          >
            <button
              type="button"
              onClick={(event) => activateDesktopMenu(event, 'maintenance')}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) setOpenDesktopMenu('maintenance');
              }}
              aria-haspopup="true"
              aria-expanded={openDesktopMenu === 'maintenance'}
              aria-controls="desktop-maintenance-menu"
              className="flex items-center gap-1 py-4 text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300"
            >
              Maintenance &amp; TMA
              <ChevronDown size={16} className={`transition-transform duration-200 ${openDesktopMenu === 'maintenance' ? 'rotate-180' : ''}`} />
            </button>
            <div
              id="desktop-maintenance-menu"
              className={`absolute left-1/2 top-full w-[650px] -translate-x-1/2 pt-4 transition-all duration-200 ${openDesktopMenu === 'maintenance' ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0 pointer-events-none'}`}
            >
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-[#1a1a1a]">
                <p className="mb-4 px-2 font-kanit text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">Maintenance &amp; accompagnement technique</p>
                <div className="grid grid-cols-2 gap-4">
                  {maintenanceServices.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setOpenDesktopMenu(null)}
                        className="group/item flex h-full flex-col rounded-xl border border-gray-200 p-5 transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:bg-gray-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary dark:border-gray-700 dark:hover:bg-[#2a2a2a]"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-brand-primary dark:bg-red-900/20"><Icon size={23} /></div>
                        <h4 className="mt-4 font-urbanist text-base font-bold text-brand-dark transition-colors group-hover/item:text-brand-primary dark:text-white">{service.title}</h4>
                        <p className="mt-2 flex-1 font-kanit text-xs leading-relaxed text-gray-500 dark:text-gray-400">{service.description}</p>
                        <span className="mt-4 font-kanit text-xs font-semibold text-brand-primary">{service.detail}</span>
                        <span className="mt-3 inline-flex items-center gap-1 font-kanit text-xs font-bold text-brand-dark dark:text-white">Découvrir l&apos;offre <ArrowUpRight size={15} /></span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setOpenDesktopMenu('digital');
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setOpenDesktopMenu(null);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDesktopMenu(null);
            }}
          >
            <button
              type="button"
              onClick={(event) => activateDesktopMenu(event, 'digital')}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) setOpenDesktopMenu('digital');
              }}
              aria-haspopup="true"
              aria-expanded={openDesktopMenu === 'digital'}
              className="flex items-center gap-1 py-4 text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300"
            >
              Solutions digitales
              <ChevronDown size={16} className={`transition-transform duration-200 ${openDesktopMenu === 'digital' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`absolute left-1/2 top-full w-[820px] -translate-x-1/2 pt-4 transition-all duration-200 ${openDesktopMenu === 'digital' ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0 pointer-events-none'}`}>
              <div className="grid grid-cols-2 gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-[#1a1a1a]">
                <div>
                  <p className="mb-3 px-3 font-kanit text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">Hôtellerie &amp; Tourisme</p>
                  <div className="space-y-1">
                    {hospitalityServices.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link key={service.href} href={service.href} onClick={() => setOpenDesktopMenu(null)} className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50 dark:hover:bg-[#2a2a2a]">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-primary dark:bg-red-900/20"><Icon size={20} /></div>
                          <div>
                            <h4 className="font-urbanist text-sm font-bold text-brand-dark transition-colors group-hover/item:text-brand-primary dark:text-white">{service.title}</h4>
                            <p className="mt-1 font-kanit text-xs leading-relaxed text-gray-500 dark:text-gray-400">{service.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="mb-3 px-3 font-kanit text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">Création digitale sur mesure</p>
                  <div className="space-y-1">
                    {customDigitalServices.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link key={service.href} href={service.href} onClick={() => setOpenDesktopMenu(null)} className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50 dark:hover:bg-[#2a2a2a]">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-brand-primary dark:bg-red-900/20"><Icon size={20} /></div>
                          <div>
                            <h4 className="font-urbanist text-sm font-bold text-brand-dark transition-colors group-hover/item:text-brand-primary dark:text-white">{service.title}</h4>
                            <p className="mt-1 font-kanit text-xs leading-relaxed text-gray-500 dark:text-gray-400">{service.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <Link href="/solutions-digitales" onClick={() => setOpenDesktopMenu(null)} className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-gray-50 p-3 font-kanit text-sm font-bold text-brand-primary transition-colors hover:bg-red-50 dark:bg-[#2a2a2a] dark:hover:bg-red-900/20">Voir toutes nos solutions digitales →</Link>
              </div>
            </div>
          </div>

          <Link href="/realisations" aria-current={pathname === "/realisations" || pathname.startsWith("/realisations/") ? "page" : undefined} className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300">Réalisations</Link>
          <Link href="/methode" className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300">Méthode</Link>
          <Link href="/a-propos" className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300">À propos</Link>
          <Link href="/contact" className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-primary dark:text-gray-300">Contact</Link>
        </nav>

        <div className="z-50 hidden items-center gap-3 xl:flex">
          <button type="button" onClick={toggleTheme} aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'} className={`${styles.themeToggle} rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800`}>
            {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
          </button>
          <Link href="/contact" className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-red-600">Demander une démo</Link>
        </div>

        <button type="button" onClick={isMobileMenuOpen ? closeMobileMenu : () => setIsMobileMenuOpen(true)} aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={isMobileMenuOpen} className={`${styles.mobileToggle} z-50 p-2 text-brand-dark dark:text-white xl:hidden`}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-gray-200 bg-white p-4 shadow-lg dark:border-gray-800 dark:bg-brand-dark xl:hidden">
          <nav className="container mx-auto flex flex-col gap-2" aria-label="Navigation mobile">
            <Link href="/" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-base font-medium">Accueil</Link>

            <div className="rounded-xl border border-gray-200 dark:border-gray-800">
              <button type="button" onClick={() => setIsMobileMaintenanceOpen((currentState) => !currentState)} aria-expanded={isMobileMaintenanceOpen} className="flex w-full items-center justify-between px-4 py-3 text-left font-urbanist text-base font-bold">
                Maintenance &amp; TMA
                <ChevronDown size={18} className={`transition-transform ${isMobileMaintenanceOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileMaintenanceOpen && (
                <div className="space-y-2 border-t border-gray-200 p-3 dark:border-gray-800">
                  {maintenanceServices.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link key={service.href} href={service.href} onClick={closeMobileMenu} className="flex items-start gap-3 rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-[#2a2a2a]">
                        <Icon size={20} className="mt-0.5 shrink-0 text-brand-primary" />
                        <span>
                          <span className="block font-urbanist text-sm font-bold text-brand-dark dark:text-white">{service.title}</span>
                          <span className="mt-1 block font-kanit text-xs leading-relaxed text-gray-500 dark:text-gray-400">{service.description}</span>
                          <span className="mt-1 block font-kanit text-xs font-semibold text-brand-primary">{service.detail}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-gray-200 dark:border-gray-800">
              <button type="button" onClick={() => setIsMobileDigitalOpen((currentState) => !currentState)} aria-expanded={isMobileDigitalOpen} className="flex w-full items-center justify-between px-4 py-3 text-left font-urbanist text-base font-bold">
                Solutions digitales
                <ChevronDown size={18} className={`transition-transform ${isMobileDigitalOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileDigitalOpen && (
                <div className="space-y-4 border-t border-gray-200 p-3 dark:border-gray-800">
                  <div>
                    <p className="px-3 pb-2 font-kanit text-xs font-bold uppercase tracking-wider text-brand-primary">Hôtellerie &amp; Tourisme</p>
                    {hospitalityServices.map((service) => (
                      <Link key={service.href} href={service.href} onClick={closeMobileMenu} className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand-primary dark:text-gray-300 dark:hover:bg-[#2a2a2a]">{service.title}</Link>
                    ))}
                  </div>
                  <div>
                    <p className="px-3 pb-2 font-kanit text-xs font-bold uppercase tracking-wider text-brand-primary">Création digitale sur mesure</p>
                    {customDigitalServices.map((service) => (
                      <Link key={service.href} href={service.href} onClick={closeMobileMenu} className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand-primary dark:text-gray-300 dark:hover:bg-[#2a2a2a]">{service.title}</Link>
                    ))}
                  </div>
                  <Link href="/solutions-digitales" onClick={closeMobileMenu} className="block rounded-lg px-3 py-2 text-sm font-bold text-brand-primary">Voir toutes nos solutions digitales →</Link>
                </div>
              )}
            </div>

            <Link href="/realisations" onClick={closeMobileMenu} aria-current={pathname === "/realisations" || pathname.startsWith("/realisations/") ? "page" : undefined} className="rounded-lg px-3 py-3 text-base font-medium">Réalisations</Link>
            <Link href="/methode" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-base font-medium">Méthode</Link>
            <Link href="/a-propos" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-base font-medium">À propos</Link>
            <Link href="/contact" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-base font-medium">Contact</Link>
            <button type="button" onClick={toggleTheme} className="mt-2 flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium">
              {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
              Thème
            </button>
          </nav>
        </div>
      )}
    </header>
    </>
  );
}
