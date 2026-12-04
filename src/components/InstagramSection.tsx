import {motion} from 'motion/react';
import {ArrowUpRight, Instagram} from 'lucide-react';
import {INSTAGRAM_GALLERY, STUDIO_INFO} from '../data/studioData';
import {ImageWithFallback} from './ImageWithFallback';

export function InstagramSection() {
  return (
    <section className="border-b border-[#171513]/10 bg-[#F9F6F1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#9E7B42] uppercase">
              Studio Journal · {STUDIO_INFO.instagramHandle}
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(1.9rem,3.1vw,2.85rem)] font-normal leading-[1.12] tracking-tight text-[#171513]">
              Follow Our Design Aesthetic on Instagram
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#615B53]">
              Illustrative studio mood visuals. Visit our official Instagram profile for ongoing
              updates and studio highlights.
            </p>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2.5 self-start rounded-sm border border-[#171513] bg-transparent px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#171513] hover:text-[#F9F6F1] sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <motion.a
              key={item.id}
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-[#171513]/10 bg-[#E5DDD0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7B42]"
            >
              <ImageWithFallback
                src={item.image}
                alt={`${item.caption} — illustrative preview for ${STUDIO_INFO.instagramHandle}`}
                loading="lazy"
                fallbackTitle={item.category}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-[#171513]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute right-4 bottom-4 left-4 text-[#F9F6F1]">
                <p className="text-[11px] tracking-[0.14em] text-[#C7A66B] uppercase">
                  {item.category}
                </p>
                <p className="mt-1 text-sm leading-snug text-[#F9F6F1]">{item.caption}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
