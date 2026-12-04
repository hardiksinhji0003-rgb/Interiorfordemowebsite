import {memo} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {STUDIO_SERVICES} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection = memo(function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const {t} = useLanguage();
  const featuredServices = STUDIO_SERVICES.filter((s) => s.image);
  const editorialServices = STUDIO_SERVICES.filter((s) => !s.image);

  return (
    <section
      id="services"
      className="section-cv border-b border-[#171513]/10 bg-[#F1ECE3]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#171513]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
              {t.services.kicker}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
              {t.services.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#615B53]">
            {t.services.subtitle}
          </p>
        </div>

        {/* Visual Featured Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => {
            const loc = t.services.items[service.id] || service;
            return (
              <motion.article
                key={service.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#171513]/10 bg-[#F9F6F1] transition-transform duration-300 hover:-translate-y-1"
              >
                {service.image && (
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${
                      service.containImage ? 'bg-[#FCFBF9] p-4' : 'bg-[#E5DDD0]'
                    }`}
                  >
                    <ImageWithFallback
                      src={service.image}
                      alt={loc.title}
                      loading="lazy"
                      fallbackTitle={loc.title}
                      className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        service.containImage ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>
                )}

                <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-7">
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center justify-between gap-4 text-xs text-[#615B53]">
                      <span className="tabular-nums shrink-0 font-medium tracking-[0.14em] text-[#9E7B42]">
                        {service.number}
                      </span>
                      <span className="min-w-0 truncate">{loc.scope}</span>
                    </div>

                    <h3 className="font-editorial mt-3 text-2xl font-medium text-[#171513]">
                      {loc.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#615B53]">
                      {loc.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171513]/10 pt-4">
                    <span className="text-xs tracking-wide text-[#615B53]">
                      {loc.deliverables}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(loc.title)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                    >
                      <span>{t.services.discussBtn}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Structured Architectural Index for Remaining Specialized Disciplines */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {editorialServices.map((service, index) => {
            const loc = t.services.items[service.id] || service;
            return (
              <motion.article
                key={service.id}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-sm border border-[#171513]/10 bg-[#F9F6F1] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9E7B42]/50 sm:p-7"
              >
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center justify-between gap-3 text-xs text-[#615B53]">
                    <span className="tabular-nums shrink-0 font-medium tracking-[0.14em] text-[#9E7B42]">
                      {service.number}
                    </span>
                    <span className="min-w-0 truncate">{loc.scope}</span>
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-medium text-[#171513]">
                    {loc.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#615B53]">
                    {loc.description}
                  </p>
                </div>

                <div className="mt-6 flex min-w-0 items-center justify-between gap-3 border-t border-[#171513]/8 pt-4">
                  <span className="min-w-0 truncate text-xs text-[#615B53]">{loc.deliverables}</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(loc.title)}
                    className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold tracking-[0.08em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                  >
                    <span>{t.services.inquireBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
