import {memo, useCallback, useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {LanguageSelector} from './LanguageSelector';

export const Navbar = memo(function Navbar() {
  const {t} = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolledRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const navLinks = [
    {label: t.nav.about, href: '#about'},
    {label: t.nav.services, href: '#services'},
    {label: t.nav.portfolio, href: '#portfolio'},
    {label: t.nav.transformations, href: '#transformations'},
    {label: t.nav.contact, href: '#contact'},
  ];

  useEffect(() => {
    const syncScroll = () => {
      rafRef.current = null;
      const next = window.scrollY > 40;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isSolid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,color,box-shadow] duration-200 ${
        isSolid
          ? 'border-b border-[#171513]/10 bg-[#F9F6F1]/96 text-[#171513] shadow-[0_8px_24px_rgba(23,21,19,0.06)] backdrop-blur-sm'
          : 'border-b border-[#C7A66B]/20 bg-gradient-to-b from-[#12100E]/82 via-[#12100E]/45 to-transparent text-[#F9F6F1]'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-20 sm:gap-4 sm:px-6 lg:gap-5 lg:px-8 xl:gap-8 xl:px-12">
        {/* Zone 1: Official studio architectural cube mark + luxury wordmark */}
        <a
          href="#top"
          className="group inline-flex min-w-0 items-center gap-2 whitespace-nowrap shrink transition-opacity hover:opacity-95 sm:shrink-0 sm:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66B]"
        >
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-black p-1 ring-1 transition-all duration-300 min-[390px]:h-9 min-[390px]:w-9 sm:h-10 sm:w-10 ${
              isSolid
                ? 'ring-[#171513]/20 shadow-xs group-hover:ring-[#9E7B42]'
                : 'ring-[#C7A66B]/45 group-hover:ring-[#C7A66B]'
            }`}
          >
            <picture className="h-full w-full">
              <source srcSet="/assets/aistudio/opt/logo-mark.webp" type="image/webp" />
              <img
                src="/assets/aistudio/opt/logo-mark.png"
                alt=""
                width={256}
                height={256}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-contain"
              />
            </picture>
          </span>
          <span className="flex min-w-0 flex-col justify-center leading-none">
            <span className="font-brand truncate text-[13.5px] font-semibold tracking-[0.18em] uppercase min-[390px]:text-[15px] sm:text-[17px] xl:text-[19px]">
              Paryavas
            </span>
            <span
              className={`mt-1 truncate font-sans text-[7.5px] font-medium tracking-[0.32em] uppercase transition-colors duration-300 min-[390px]:text-[8px] sm:text-[9px] xl:text-[9.5px] ${
                isSolid ? 'text-[#9E7B42]' : 'text-[#C7A66B]'
              }`}
            >
              Design Studio
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line editorial navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative py-1.5 text-[11px] font-medium tracking-[0.07em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 xl:text-[12px] xl:tracking-[0.11em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66B] ${
                isSolid
                  ? 'text-[#26221E] hover:text-[#9E7B42]'
                  : 'text-[#F9F6F1]/90 hover:text-[#C7A66B]'
              }`}
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className={`absolute right-0 bottom-0 left-0 h-px origin-center scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  isSolid ? 'bg-[#9E7B42]' : 'bg-[#C7A66B]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language dropdown + Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-1.5 shrink-0 min-[390px]:gap-2 sm:gap-2.5">
          <LanguageSelector isSolid={isSolid} compact />

          <a
            href="#consultation"
            className={`hidden items-center justify-center gap-1.5 rounded-sm px-3 py-2.5 text-[10.5px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] md:inline-flex xl:px-4.5 xl:text-[11px] xl:tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B] ${
              isSolid
                ? 'border border-[#171513] bg-[#171513] text-[#F9F6F1] hover:border-[#9E7B42] hover:bg-[#9E7B42]'
                : 'border border-[#C7A66B]/75 bg-[#171513]/45 text-[#F9F6F1] backdrop-blur-md hover:border-[#C7A66B] hover:bg-[#C7A66B] hover:text-[#171513]'
            }`}
          >
            <span>{t.nav.bookConsultation}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B] ${
              isSolid
                ? 'border-[#171513]/15 text-[#171513] hover:bg-[#171513]/5'
                : 'border-[#F9F6F1]/25 bg-[#171513]/35 text-[#F9F6F1] hover:border-[#C7A66B]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Luxury Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#171513]/10 bg-[#F9F6F1] px-5 py-6 text-[#171513] shadow-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="flex min-h-[48px] items-center justify-between border-b border-[#171513]/8 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:text-[#9E7B42]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
              </a>
            ))}
            <a
              href="#consultation"
              onClick={closeMobile}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#171513] px-5 py-3 text-center text-xs font-semibold tracking-[0.14em] text-[#F9F6F1] uppercase transition-colors hover:bg-[#9E7B42]"
            >
              <span>{t.nav.bookConsultation}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
});
