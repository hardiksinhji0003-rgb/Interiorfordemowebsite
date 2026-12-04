import {memo} from 'react';
import {
  Box,
  Compass,
  FileCheck,
  Layers,
  LayoutGrid,
  MessageSquare,
} from 'lucide-react';
import {USER_STUDIO_MEDIA} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';
import {ScrollReveal} from './ScrollReveal';

const PROCESS_ICONS = [
  MessageSquare,
  Compass,
  LayoutGrid,
  Layers,
  Box,
  FileCheck,
] as const;

export const ProcessSection = memo(function ProcessSection() {
  const {t} = useLanguage();

  return (
    <section
      id="process"
      className="section-cv border-b border-[#171513]/10 bg-[#F1ECE3]/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171513]/12 pb-10 lg:flex-row lg:items-end">
          <ScrollReveal variant="fade-right" duration={0.7} className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E7B42] uppercase">
              {t.process.kicker}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.95rem,3.3vw,3.1rem)] font-normal leading-[1.14] tracking-tight text-[#171513]">
              {t.process.heading}
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={0.08} duration={0.7} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#615B53]">
              {t.process.subtitle}
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left: 6 Process Stages */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {t.process.steps.map((step, index) => {
              const Icon = PROCESS_ICONS[index] || Compass;
              return (
                <ScrollReveal
                  key={step.number}
                  as="article"
                  variant="fade-up"
                  duration={0.6}
                  delay={(index % 2) * 0.08 + Math.floor(index / 2) * 0.04}
                  className="flex flex-col justify-between border-t border-[#171513]/15 pt-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-editorial tabular-nums text-3xl font-normal text-[#9E7B42]">
                        {step.number}
                      </span>
                      <Icon className="h-5 w-5 text-[#615B53]" strokeWidth={1.35} />
                    </div>

                    <h3 className="font-editorial mt-4 text-2xl font-medium text-[#171513]">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#615B53]">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right: Exploded Multi-Level Architectural Planning Study */}
          <ScrollReveal
            variant="fade-left"
            delay={0.12}
            duration={0.75}
            className="flex flex-col justify-between rounded-sm border border-[#171513]/12 bg-[#FCFBF9] p-6 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#9E7B42] uppercase">
                {t.process.axonometricKicker}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-medium text-[#171513]">
                {t.process.axonometricTitle}
              </h3>
            </div>

            <div className="my-6 flex flex-1 items-center justify-center py-2">
              <div className="animate-float-diagram w-full">
                <ImageWithFallback
                  src={USER_STUDIO_MEDIA.explodedFloorPlan}
                  alt={t.process.axonometricTitle}
                  loading="lazy"
                  fallbackTitle={t.process.axonometricTitle}
                  className="max-h-[420px] w-full object-contain"
                />
              </div>
            </div>

            <p className="border-t border-[#171513]/10 pt-4 text-xs leading-relaxed text-[#615B53]">
              {t.process.axonometricCaption}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
});
