import {memo} from 'react';
import {STUDIO_INFO} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ScrollReveal} from './ScrollReveal';

export const Footer = memo(function Footer() {
  const {t} = useLanguage();

  return (
    <footer className="border-t border-[#F9F6F1]/10 bg-[#0B0A09] pt-12 pb-22 text-[#B8B0A4] sm:py-12">
      <ScrollReveal variant="fade-up" duration={0.65} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F9F6F1]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <a
              href="#top"
              aria-label={STUDIO_INFO.name}
              className="inline-block transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A66B]"
            >
              <picture>
                <source srcSet="/assets/aistudio/opt/logo-full.webp" type="image/webp" />
                <img
                  src="/assets/aistudio/image_bb060b6b.png"
                  alt="Paryavas Design Studio — Architecture, Landscape, Interior"
                  width={560}
                  height={592}
                  loading="lazy"
                  decoding="async"
                  className="h-32 w-auto mix-blend-lighten sm:h-36"
                />
              </picture>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-[#B8B0A4]">
              {STUDIO_INFO.address}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            <a href="#about" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.about}
            </a>
            <a href="#services" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.services}
            </a>
            <a href="#portfolio" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.portfolio}
            </a>
            <a href="#transformations" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.transformations}
            </a>
            <a href="#consultation" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.consultation}
            </a>
            <a href="#contact" className="py-1 transition-colors hover:text-[#F9F6F1]">
              {t.footer.contact}
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs sm:flex-row sm:items-center sm:gap-4">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. {t.footer.rightsReserved}
          </p>
          <p className="tabular-nums">
            {t.footer.hoursSummary} · {STUDIO_INFO.phoneDisplay}
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
});
