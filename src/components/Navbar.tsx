import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Transformations', href: '#transformations'},
  {label: 'Contact', href: '#contact'},
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#171513]/10 bg-[#F9F6F1]/95 text-[#171513] backdrop-blur-md'
          : 'border-b border-white/10 bg-gradient-to-b from-[#171513]/65 to-transparent text-[#F9F6F1]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:h-20 sm:px-8 lg:px-12">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B42]"
        >
          {STUDIO_INFO.name}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B42]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#9E7B42] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consultation"
            className={`hidden px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 sm:inline-flex items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42] ${
              scrolled
                ? 'bg-[#171513] text-[#F9F6F1] hover:bg-[#9E7B42]'
                : 'bg-[#F9F6F1] text-[#171513] hover:bg-[#C7A66B] hover:text-[#171513]'
            }`}
          >
            Book Consultation
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors hover:bg-black/5 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#171513]/10 bg-[#F9F6F1] px-6 py-6 text-[#171513] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#171513]/8 text-base font-medium tracking-wide transition-colors hover:text-[#9E7B42]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#171513] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F9F6F1] uppercase transition-colors hover:bg-[#9E7B42]"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
