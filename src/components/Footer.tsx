import {STUDIO_INFO} from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-[#F9F6F1]/10 bg-[#12100E] py-12 text-[#B8B0A4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F9F6F1]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-md">
            <a
              href="#top"
              className="font-editorial text-2xl font-medium tracking-[0.04em] text-[#F9F6F1]"
            >
              {STUDIO_INFO.name}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#B8B0A4]">
              {STUDIO_INFO.address}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-xs">
            <a href="#about" className="transition-colors hover:text-[#F9F6F1]">
              About
            </a>
            <a href="#services" className="transition-colors hover:text-[#F9F6F1]">
              Services
            </a>
            <a href="#portfolio" className="transition-colors hover:text-[#F9F6F1]">
              Portfolio
            </a>
            <a href="#transformations" className="transition-colors hover:text-[#F9F6F1]">
              Before &amp; After
            </a>
            <a href="#consultation" className="transition-colors hover:text-[#F9F6F1]">
              Consultation
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F9F6F1]">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.</p>
          <p className="tabular-nums">
            Mon – Sat: 10:00 AM – 8:00 PM · Sunday: Closed · {STUDIO_INFO.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
