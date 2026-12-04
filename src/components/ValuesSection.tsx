import {motion} from 'motion/react';
import {STUDIO_VALUES} from '../data/studioData';

export function ValuesSection() {
  return (
    <section className="border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
              Why Choose Paryavas Design Studio
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
              Design Values Anchored in Craft &amp; Clarity
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#615B53]">
              Every interior decision is guided by proportion, honesty of material, and open
              communication—ensuring your space feels effortlessly tailored from first sketch
              onward.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {STUDIO_VALUES.map((value, index) => (
              <motion.div
                key={value.number}
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-sm border border-[#171513]/10 bg-[#F1ECE3]/45 p-6 transition-colors duration-200 hover:border-[#9E7B42]/50"
              >
                <span className="tabular-nums text-xs font-semibold tracking-[0.16em] text-[#9E7B42]">
                  {value.number}
                </span>
                <h3 className="font-editorial mt-3 text-2xl font-medium text-[#171513]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#615B53]">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
