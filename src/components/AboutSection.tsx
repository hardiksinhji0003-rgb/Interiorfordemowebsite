import {memo, type CSSProperties} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Instagram, MessageCircle, Phone} from 'lucide-react';
import {FOUNDER_INFO, STUDIO_ATELIER_GALLERY} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';

export const AboutSection = memo(function AboutSection() {
  const {t} = useLanguage();

  return (
    <section
      id="about"
      className="relative border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Storytelling */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
                {t.about.kicker}
              </p>

              <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
                {t.about.heading}
              </h2>

              <p className="mt-7 text-lg leading-relaxed text-[#26221E] sm:text-xl sm:leading-relaxed">
                {t.about.leadParagraph}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#615B53]">
                {t.about.bodyParagraph}
              </p>
            </div>

            <div className="mt-12 border-t border-[#171513]/10 pt-8">
              <div className="grid grid-cols-1 gap-6">
                {t.about.pillars.map((pillar) => (
                  <div key={pillar.title} className="flex flex-col gap-1">
                    <h3 className="font-editorial text-xl font-medium text-[#171513]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#615B53]">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Real Studio Photographs Bento Grid with staggered gentle float */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="grid auto-rows-[210px] grid-cols-1 gap-5 sm:grid-cols-3 sm:auto-rows-[230px]">
              {STUDIO_ATELIER_GALLERY.map((photo, index) => {
                const localized = t.about.atelierGallery[photo.id] || {
                  title: photo.title,
                  caption: photo.caption,
                };
                return (
                  <figure
                    key={photo.id}
                    style={
                      {
                        '--float-delay': `${index * 0.65}s`,
                        '--float-duration': `${3.8 + (index % 3) * 0.4}s`,
                      } as CSSProperties
                    }
                    className={`animate-float-card group relative overflow-hidden rounded-sm border border-[#171513]/10 bg-[#26221E] shadow-[0_12px_28px_rgba(23,21,19,0.08)] ${photo.spanClass}`}
                  >
                    <ImageWithFallback
                      src={photo.src}
                      alt={`${localized.title} — ${localized.caption}`}
                      loading="lazy"
                      fallbackTitle={localized.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#12100E]/85 via-[#12100E]/35 to-transparent"
                    />
                    <figcaption className="absolute right-4 bottom-3.5 left-4 text-[#F9F6F1]">
                      <p className="font-editorial text-lg font-medium leading-tight">
                        {localized.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#E5DDD0]">
                        {localized.caption}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Founder & Studio Leadership */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          className="mt-16 border-t border-[#171513]/12 pt-14 lg:mt-24 lg:pt-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Founder Portrait with Architectural Matte Frame */}
            <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
              <div className="overflow-hidden rounded-sm border border-[#171513]/12 bg-[#F1ECE3] p-2.5 shadow-[0_14px_34px_rgba(23,21,19,0.08)] sm:p-3">
                <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#E5DDD0]">
                  <ImageWithFallback
                    src={FOUNDER_INFO.portrait}
                    alt={`${FOUNDER_INFO.name} — ${t.founder.role}`}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 420px"
                    fallbackTitle={FOUNDER_INFO.name}
                    className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            {/* Founder Narrative & Direct Channels */}
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
                {t.founder.kicker}
              </p>

              <h3 className="font-editorial mt-3 text-[clamp(1.85rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
                {FOUNDER_INFO.name}
              </h3>

              <p className="mt-2 text-xs font-medium tracking-[0.12em] text-[#615B53] uppercase sm:text-sm">
                {t.founder.role}
              </p>

              <blockquote className="font-editorial mt-6 border-l-2 border-[#C7A66B] pl-5 text-xl leading-relaxed italic text-[#171513] sm:text-2xl">
                {t.founder.quote}
              </blockquote>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#26221E]">
                {t.founder.bio}
              </p>

              {/* Verified Direct Founder Details & Buttons */}
              <div className="mt-8 border-t border-[#171513]/10 pt-6">
                <p className="text-xs font-medium tracking-[0.14em] text-[#615B53] uppercase">
                  {t.founder.directContactLabel} ·{' '}
                  <span className="tabular-nums text-[#171513]">
                    {FOUNDER_INFO.phoneDisplay}
                  </span>
                </p>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={FOUNDER_INFO.phoneHref}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#171513] px-5 py-3 text-center text-xs font-semibold tracking-[0.1em] text-[#F9F6F1] uppercase transition-colors hover:bg-[#9E7B42] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{t.founder.callBtn}</span>
                  </a>

                  <a
                    href={FOUNDER_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[#171513]/20 bg-[#F1ECE3] px-5 py-3 text-center text-xs font-semibold tracking-[0.1em] text-[#171513] uppercase transition-colors hover:border-[#9E7B42] hover:text-[#9E7B42] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{t.founder.whatsappBtn}</span>
                  </a>

                  <a
                    href={FOUNDER_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[#171513]/20 bg-transparent px-5 py-3 text-center text-xs font-medium tracking-[0.1em] text-[#171513] uppercase transition-colors hover:border-[#171513] hover:bg-[#171513] hover:text-[#F9F6F1] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                  >
                    <Instagram className="h-4 w-4 shrink-0" />
                    <span>
                      {t.founder.instagramBtn} ({FOUNDER_INFO.instagramHandle})
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
