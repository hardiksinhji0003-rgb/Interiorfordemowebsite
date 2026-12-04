import {memo} from 'react';
import {ArrowUpRight, Instagram} from 'lucide-react';
import {INSTAGRAM_GALLERY, STUDIO_INFO} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';
import {ScrollReveal} from './ScrollReveal';

export const InstagramSection = memo(function InstagramSection() {
  const {t} = useLanguage();

  return (
    <section className="section-cv border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <ScrollReveal variant="fade-right" duration={0.7}>
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
              {t.instagram.kickerPrefix} · {STUDIO_INFO.instagramHandle}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.9rem,3.1vw,2.85rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
              {t.instagram.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#615B53]">{t.instagram.subtitle}</p>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={0.08} duration={0.7} className="w-full sm:w-auto sm:shrink-0">
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#171513] bg-transparent px-5 py-3 text-center text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase transition-colors duration-200 hover:bg-[#171513] hover:text-[#F9F6F1] sm:w-auto sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
            >
              <Instagram className="h-4 w-4 shrink-0" />
              <span>{t.instagram.followBtn}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_GALLERY.map((item, idx) => {
            const loc = t.instagram.items[item.id] || item;
            return (
              <ScrollReveal
                key={item.id}
                variant="zoom-in"
                duration={0.65}
                delay={idx * 0.08}
                className="aspect-[4/5]"
              >
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block h-full w-full overflow-hidden rounded-sm border border-[#171513]/10 bg-[#E5DDD0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={`${loc.caption} — ${STUDIO_INFO.instagramHandle}`}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    fallbackTitle={loc.category}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-[#171513]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <div className="absolute right-4 bottom-4 left-4 text-[#F9F6F1]">
                    <p className="text-[11px] tracking-[0.12em] text-[#C7A66B] uppercase">
                      {loc.category}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#F9F6F1]">{loc.caption}</p>
                  </div>
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
});
