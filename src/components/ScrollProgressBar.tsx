import {memo} from 'react';
import {motion, useReducedMotion, useScroll, useSpring} from 'motion/react';

export const ScrollProgressBar = memo(function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const prefersReducedMotion = useReducedMotion();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.0005,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2.5px] overflow-hidden bg-transparent sm:h-[3px]"
    >
      <motion.div
        style={{scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress}}
        className="h-full w-full origin-left bg-gradient-to-r from-[#9E7B42] via-[#C7A66B] to-[#E5C88E] shadow-[0_0_8px_rgba(199,166,107,0.45)] will-change-transform"
      />
    </div>
  );
});
