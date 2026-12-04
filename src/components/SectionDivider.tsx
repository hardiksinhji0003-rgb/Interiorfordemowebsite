import {memo} from 'react';

type DividerVariant = 'arch' | 'datum' | 'horizon';

interface SectionDividerProps {
  variant: DividerVariant;
  topColor?: string;
  bottomColor?: string;
  badgeBg?: string;
  flip?: boolean;
}

export const SectionDivider = memo(function SectionDivider({
  variant,
  topColor = '#171513',
  bottomColor = '#F9F6F1',
  badgeBg = '#F9F6F1',
  flip = false,
}: SectionDividerProps) {
  if (variant === 'arch') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mt-px w-full overflow-hidden select-none"
        style={{backgroundColor: bottomColor}}
      >
        <div className="relative h-6 w-full sm:h-8 lg:h-10">
          <svg
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            className={`block h-full w-full ${flip ? 'scale-y-[-1]' : ''}`}
          >
            <path
              d="M0,0 L1440,0 L1440,6 Q720,38 0,6 Z"
              fill={topColor}
            />
            <path
              d="M0,6 Q720,38 1440,6"
              fill="none"
              stroke="#C7A66B"
              strokeOpacity="0.48"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Centered minimalist architectural keystone accent */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1 flex items-center justify-center sm:bottom-1.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C7A66B]/60 sm:w-12" />
            <span
              className="mx-2 flex h-2.5 w-2.5 rotate-45 items-center justify-center border border-[#C7A66B]/70"
              style={{backgroundColor: flip ? topColor : bottomColor}}
            >
              <span className="h-0.5 w-0.5 bg-[#C7A66B]" />
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C7A66B]/60 sm:w-12" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'horizon') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 -mt-px flex h-0 w-full items-center justify-center overflow-visible select-none"
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-center px-6 sm:px-12">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C7A66B]/30 to-[#C7A66B]/60" />
          <span className="mx-2 h-1.5 w-px bg-[#C7A66B]/50" />
          <span className="mx-1.5 flex h-2.5 w-2.5 rotate-45 items-center justify-center border border-[#C7A66B]/75 bg-[#12100E]">
            <span className="h-1 w-1 bg-[#C7A66B]" />
          </span>
          <span className="mx-2 h-1.5 w-px bg-[#C7A66B]/50" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C7A66B]/30 to-[#C7A66B]/60" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 -mt-px flex h-0 w-full items-center justify-center overflow-visible select-none"
    >
      <div className="mx-auto flex w-full max-w-4xl items-center justify-center px-6 sm:px-12">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#9E7B42]/25 to-[#9E7B42]/55" />
        <span className="mx-2.5 h-2 w-px bg-[#9E7B42]/45" />
        <span
          className="mx-1 flex h-2.5 w-2.5 rotate-45 items-center justify-center border border-[#9E7B42]/65"
          style={{backgroundColor: badgeBg}}
        >
          <span className="h-0.5 w-0.5 bg-[#9E7B42]" />
        </span>
        <span className="mx-2.5 h-2 w-px bg-[#9E7B42]/45" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#9E7B42]/25 to-[#9E7B42]/55" />
      </div>
    </div>
  );
});
