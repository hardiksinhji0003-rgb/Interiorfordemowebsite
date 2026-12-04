import {motion} from 'motion/react';
import {STUDIO_IMAGES, STUDIO_INFO} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

const STUDIO_PILLARS = [
  {
    label: 'Spatial Story',
    detail: 'Balanced circulation, natural daylight orientation, and human-scale proportion.',
  },
  {
    label: 'Material Honesty',
    detail: 'Travertine, smoked timber, brushed brass, and breathable mineral plasters.',
  },
  {
    label: 'Bespoke Atmosphere',
    detail: 'Interiors calibrated around daily rituals rather than transient visual trends.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial copy */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
                About The Studio
              </p>

              <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
                Quiet Luxury Shaped Around How You Live
              </h2>

              <p className="mt-7 text-lg leading-relaxed text-[#26221E] sm:text-xl sm:leading-relaxed">
                At Paryavas Design Studio, we believe every space deserves a thoughtful design
                story. We bring together aesthetics, functionality, creativity, and attention to
                detail to create interiors that inspire and elevate everyday living.
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#615B53]">
                Based in {STUDIO_INFO.shortAddress}, our studio approaches residential and
                commercial environments with architectural restraint—pairing tactile natural
                surfaces, warm illumination, and purposeful spatial planning so each room feels
                both composed and deeply personal.
              </p>
            </div>

            <div className="mt-12 border-t border-[#171513]/10 pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {STUDIO_PILLARS.map((pillar) => (
                  <div key={pillar.label}>
                    <h3 className="font-editorial text-xl font-medium text-[#171513]">
                      {pillar.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#615B53]">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Full-height editorial interior photograph */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[380px] overflow-hidden rounded-sm border border-[#171513]/10 bg-[#F1ECE3] lg:min-h-[560px]">
              <ImageWithFallback
                src={STUDIO_IMAGES.atelierDining}
                alt="Architectural dining room with travertine table and warm limewash plaster niche"
                loading="lazy"
                fallbackTitle="Atelier Dining Concept"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171513]/70 to-transparent"
              />
              <div className="absolute right-6 bottom-5 left-6 flex items-center justify-between gap-4 text-xs tracking-wide text-[#F9F6F1]">
                <span>Paryavas Design Studio · Gandhinagar</span>
                <span className="text-[#E5DDD0]">Conceptual Interior Visual</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
