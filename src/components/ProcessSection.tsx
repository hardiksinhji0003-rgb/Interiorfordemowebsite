import {motion} from 'motion/react';
import {
  Box,
  Compass,
  FileCheck,
  Layers,
  LayoutGrid,
  MessageSquare,
} from 'lucide-react';
import {DESIGN_PROCESS_STEPS} from '../data/studioData';

const PROCESS_ICONS = [
  MessageSquare,
  Compass,
  LayoutGrid,
  Layers,
  Box,
  FileCheck,
] as const;

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#171513]/10 bg-[#F1ECE3]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171513]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
              The Design Journey
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
              A Considered Six-Stage Process From Concept to Presentation
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#615B53]">
            Our proposed studio workflow brings clarity, structure, and collaboration to every
            design milestone.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {DESIGN_PROCESS_STEPS.map((step, index) => {
            const Icon = PROCESS_ICONS[index] || Compass;
            return (
              <motion.article
                key={step.number}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between border-t border-[#171513]/15 pt-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-editorial tabular-nums text-3xl font-normal text-[#9E7B42]">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#615B53]" strokeWidth={1.35} />
                  </div>

                  <h3 className="font-editorial mt-5 text-2xl font-medium text-[#171513]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#615B53]">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
