import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {STUDIO_SERVICES} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const featuredServices = STUDIO_SERVICES.filter((s) => s.image);
  const editorialServices = STUDIO_SERVICES.filter((s) => !s.image);

  return (
    <section
      id="services"
      className="border-b border-[#171513]/10 bg-[#F1ECE3]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#171513]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
              Our Interior Design Services
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
              Disciplines Crafted for Residences &amp; Commercial Spaces
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#615B53]">
            Proposed studio service categories encompassing architectural space planning, custom
            millwork, 3D visualization, and full material curation.
          </p>
        </div>

        {/* Visual Featured Service Cards (4 image-led bento services) */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.65,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#171513]/10 bg-[#F9F6F1] transition-transform duration-300 hover:-translate-y-1"
            >
              {service.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DDD0]">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#615B53]">
                    <span className="tabular-nums font-medium tracking-[0.14em] text-[#9E7B42]">
                      {service.number}
                    </span>
                    <span>{service.scope}</span>
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-medium text-[#171513] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#615B53] sm:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#171513]/10 pt-5">
                  <span className="text-xs tracking-wide text-[#615B53]">
                    {service.deliverables}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                  >
                    <span>Discuss Service</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Structured Architectural Index for Remaining Specialized Disciplines */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {editorialServices.map((service, index) => (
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
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#615B53]">
                  <span className="tabular-nums font-medium tracking-[0.14em] text-[#9E7B42]">
                    {service.number}
                  </span>
                  <span className="truncate">{service.scope}</span>
                </div>

                <h3 className="font-editorial mt-3 text-2xl font-medium text-[#171513]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#615B53]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#171513]/8 pt-4">
                <span className="truncate text-xs text-[#615B53]">{service.deliverables}</span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold tracking-[0.1em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7B42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
