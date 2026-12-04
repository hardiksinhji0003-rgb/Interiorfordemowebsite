import {memo, useCallback, useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {HERO_SLIDES, STUDIO_INFO} from '../data/studioData';
import {useLanguage} from '../i18n/LanguageContext';
import {ImageWithFallback} from './ImageWithFallback';

export const Hero = memo(function Hero() {
  const {t} = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const isFinePointerRef = useRef(false);
  const isVisibleRef = useRef(true);
  const [activeSlide, setActiveSlide] = useState(0);

  const slideCaptions = [
    t.hero.slides.doubleHeight,
    t.hero.slides.livingStaircase,
    t.hero.slides.courtyardEntry,
  ];

  useEffect(() => {
    isFinePointerRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;

    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      {threshold: 0.05},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefetchSlides = () => {
      const secondaryWebPs = [
        '/assets/aistudio/opt/image_db8f1dd2.webp',
        '/assets/aistudio/opt/image_3799734c.webp',
      ];
      for (const url of secondaryWebPs) {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
    };

    const idleTimer = globalThis.setTimeout(prefetchSlides, 900);
    const timer = window.setInterval(() => {
      if (!document.hidden && isVisibleRef.current) {
        setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, 5500);
    return () => {
      globalThis.clearTimeout(idleTimer);
      window.clearInterval(timer);
    };
  }, []);

  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.78], ['0%', '10%']);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, {stiffness: 90, damping: 24});
  const smoothY = useSpring(mouseY, {stiffness: 90, damping: 24});
  const imageTiltX = useTransform(smoothY, [-0.5, 0.5], ['1deg', '-1deg']);
  const imageTiltY = useTransform(smoothX, [-0.5, 0.5], ['-1deg', '1deg']);

  const handleMouseEnter = useCallback(() => {
    if (!isFinePointerRef.current || !heroRef.current) return;
    rectRef.current = heroRef.current.getBoundingClientRect();
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!isFinePointerRef.current) return;
      const rect = rectRef.current || heroRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      rectRef.current = rect;
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY],
  );

  const handleMouseLeave = useCallback(() => {
    rectRef.current = null;
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const currentSlide = HERO_SLIDES[activeSlide];
  const currentCaption = slideCaptions[activeSlide] || currentSlide.caption;

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#171513] pt-24 pb-14 text-[#F9F6F1] sm:min-h-screen sm:pb-20 lg:pb-24"
    >
      {/* Cinematic crossfading architectural backdrop with GPU-only 3D parallax & gentle float */}
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          rotateX: imageTiltX,
          rotateY: imageTiltY,
          transformPerspective: 1200,
        }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <div className="animate-float-hero absolute -inset-y-4 inset-x-0">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentSlide.src}
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 1.0, ease: 'easeInOut'}}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={currentSlide.src}
                alt={currentSlide.alt}
                loading="eager"
                decoding={activeSlide === 0 ? 'sync' : 'async'}
                fetchPriority={activeSlide === 0 ? 'high' : 'low'}
                sizes="100vw"
                fallbackTitle={STUDIO_INFO.name}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Measured scrim for crisp WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12100E]/92 via-[#12100E]/50 to-[#12100E]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/75 via-[#12100E]/25 to-transparent"
        />
      </motion.div>

      <motion.div
        style={{opacity: contentOpacity, y: contentY}}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="mb-5 text-xs font-medium tracking-[0.18em] text-[#C7A66B] uppercase"
            >
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.75, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="font-editorial text-balance text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1.08] tracking-[0.03em] text-[#F9F6F1]"
            >
              {t.hero.headlineLine1}
              <br />
              {t.hero.headlineLine2}
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#E7E0D5] sm:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href="#consultation"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#C7A66B] px-6 py-3.5 text-center text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase transition-colors duration-200 hover:bg-[#F9F6F1] sm:w-auto sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#F9F6F1]/35 bg-[#171513]/35 px-6 py-3.5 text-center text-xs font-medium tracking-[0.12em] text-[#F9F6F1] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#C7A66B] hover:text-[#C7A66B] sm:w-auto sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" />
              </a>
            </motion.div>
          </div>

          {/* Interactive Slide Switcher */}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="text-xs tracking-wide text-[#E7E0D5]">{currentCaption}</p>
            <div className="flex items-center gap-2" role="group" aria-label="Hero showcase slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                const label = slideCaptions[idx] || slide.caption;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={label}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive ? 'w-10 bg-[#C7A66B]' : 'w-4 bg-[#F9F6F1]/40 hover:bg-[#F9F6F1]/75'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
});
