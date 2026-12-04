import {MessageCircle} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';

export function FloatingWhatsApp() {
  return (
    <a
      href={STUDIO_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paryavas Design Studio on WhatsApp"
      className="group fixed bottom-4 left-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-[#F9F6F1]/25 bg-[#171513] px-4 text-xs font-medium tracking-wide text-[#F9F6F1] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#9E7B42] hover:text-[#171513] sm:bottom-6 sm:left-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#C7A66B] transition-colors group-hover:text-[#171513]" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
