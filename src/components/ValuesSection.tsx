import {memo} from 'react';
import {motion} from 'motion/react';
import {useLanguage} from '../i18n/LanguageContext';

export const ValuesSection = memo(function ValuesSection() {
  const {t} = useLanguage();

  return (
    <section className="section-cv border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
              {t.values.kicker}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
              {t.values.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#615B53]">
              {t.values.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {t.values.items.map((value, index) => (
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
});
