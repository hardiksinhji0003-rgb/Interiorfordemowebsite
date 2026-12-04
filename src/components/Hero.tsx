import {useRef} from 'react';
import {motion, useMotionValue, useSpring, useTransform, useScroll} from 'motion/react';
import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {STUDIO_IMAGES, STUDIO_INFO} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.75], ['0%', '12%']);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, {stiffness: 90, damping: 24});
  const smoothY = useSpring(mouseY, {stiffness: 90, damping: 24});
  const imageTiltX = useTransform(smoothY, [-0.5, 0.5], ['1.2deg', '-1.2deg']);
  const imageTiltY = useTransform(smoothX, [-0.5, 0.5], ['-1.2deg', '1.2deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#171513] pt-24 pb-14 text-[#F9F6F1] sm:min-h-screen sm:pb-20 lg:pb-24"
    >
      {/* Subtle 3D perspective architectural backdrop */}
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
        <ImageWithFallback
          src={STUDIO_IMAGES.heroLiving}
          alt="Sunlit luxury travertine and fluted walnut living room interior"
          loading="eager"
          fallbackTitle="Paryavas Design Studio"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim for crisp WCAG AA contrast across all screen sizes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/45 to-[#12100E]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/65 via-[#12100E]/20 to-transparent"
        />
      </motion.div>

      <motion.div
        style={{opacity: contentOpacity, y: contentY}}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="mb-5 text-xs font-medium tracking-[0.22em] text-[#C7A66B] uppercase"
          >
            {STUDIO_INFO.shortAddress} · Interior Architecture &amp; Styling
          </motion.p>

          <motion.h1
            initial={{opacity: 0, y: 22}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="font-editorial text-balance text-[clamp(2.35rem,5.2vw,4.6rem)] font-normal leading-[1.06] tracking-[0.03em] text-[#F9F6F1]"
          >
            DESIGNING SPACES.
            <br />
            CREATING EXPERIENCES.
          </motion.h1>

          <motion.p
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E7E0D5] sm:text-lg"
          >
            Thoughtfully designed interiors that reflect your personality, elevate everyday
            living, and transform spaces into timeless experiences.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#consultation"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#C7A66B] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F9F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-[#F9F6F1]/35 bg-[#171513]/35 px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F9F6F1] uppercase backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#C7A66B] hover:text-[#C7A66B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
            >
              <span>Explore Our Designs</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
