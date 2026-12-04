import {useState} from 'react';
import {motion} from 'motion/react';
import {
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [spaceType, setSpaceType] = useState('Residential Interior');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedLink, setPreparedLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (!message.trim()) {
      setError('Please share a brief note about your space or inquiry.');
      return;
    }

    const body = [
      'Hello Paryavas Design Studio,',
      '',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Project Type: ${spaceType}`,
      `Inquiry: ${message.trim()}`,
    ].join('\n');

    const url = `${STUDIO_INFO.whatsappUrl}?text=${encodeURIComponent(body)}`;
    setPreparedLink(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <section id="contact" className="bg-[#171513] py-20 text-[#F9F6F1] sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Verified Contact Details & Direct Channels */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#C7A66B] uppercase">
              Contact &amp; Studio Location
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-normal leading-[1.12] tracking-tight text-[#F9F6F1]">
              Visit Our Studio in Gandhinagar or Connect Directly
            </h2>

            <div className="mt-10 space-y-6 border-t border-[#F9F6F1]/12 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C7A66B]" />
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#B8B0A4] uppercase">
                    Studio Address
                  </p>
                  <p className="mt-1.5 text-base leading-relaxed text-[#F9F6F1]">
                    {STUDIO_INFO.name}
                    <br />
                    {STUDIO_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#C7A66B]" />
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#B8B0A4] uppercase">
                    Telephone &amp; WhatsApp
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="tabular-nums mt-1.5 inline-block text-lg font-medium text-[#F9F6F1] transition-colors hover:text-[#C7A66B]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#C7A66B] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#171513] uppercase whitespace-nowrap transition-colors hover:bg-[#F9F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Studio</span>
              </a>

              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F9F6F1]/25 bg-[#26221E] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#F9F6F1] uppercase whitespace-nowrap transition-colors hover:border-[#C7A66B] hover:text-[#C7A66B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Chat</span>
              </a>

              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F9F6F1]/25 bg-transparent px-5 py-3 text-xs font-medium tracking-[0.12em] text-[#F9F6F1] uppercase whitespace-nowrap transition-colors hover:border-[#C7A66B] hover:text-[#C7A66B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <Navigation className="h-4 w-4" />
                <span>Google Maps Directions</span>
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F9F6F1]/25 bg-transparent px-5 py-3 text-xs font-medium tracking-[0.12em] text-[#F9F6F1] uppercase whitespace-nowrap transition-colors hover:border-[#C7A66B] hover:text-[#C7A66B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Direct WhatsApp Inquiry Form */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#F9F6F1]/12 bg-[#26221E]/75 p-6 sm:p-9"
            >
              <h3 className="font-editorial text-3xl font-normal text-[#F9F6F1]">
                Send a Project Inquiry
              </h3>
              <p className="mt-2 text-sm text-[#B8B0A4]">
                Inquiries are sent directly via WhatsApp so our studio can respond promptly.
              </p>

              <div className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-[0.14em] text-[#E7E0D5] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setPreparedLink('');
                      }}
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F9F6F1]/15 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F9F6F1] placeholder:text-[#B8B0A4]/50 focus:border-[#C7A66B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium tracking-[0.14em] text-[#E7E0D5] uppercase"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setPreparedLink('');
                      }}
                      className="tabular-nums mt-2 min-h-[44px] w-full rounded-sm border border-[#F9F6F1]/15 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F9F6F1] placeholder:text-[#B8B0A4]/50 focus:border-[#C7A66B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-space"
                    className="block text-xs font-medium tracking-[0.14em] text-[#E7E0D5] uppercase"
                  >
                    Space Category
                  </label>
                  <select
                    id="contact-space"
                    value={spaceType}
                    onChange={(e) => {
                      setSpaceType(e.target.value);
                      setPreparedLink('');
                    }}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-[#F9F6F1]/15 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F9F6F1] focus:border-[#C7A66B] focus:outline-none"
                  >
                    <option value="Residential Interior">Residential Interior</option>
                    <option value="Luxury Home / Villa">Luxury Home / Villa</option>
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Living Room / Bedroom">Living Room / Bedroom</option>
                    <option value="Commercial / Office Space">Commercial / Office Space</option>
                    <option value="3D Visualization & Space Planning">
                      3D Visualization &amp; Space Planning
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-[0.14em] text-[#E7E0D5] uppercase"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about your location, property size, and design goals..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setPreparedLink('');
                    }}
                    className="mt-2 w-full rounded-sm border border-[#F9F6F1]/15 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F9F6F1] placeholder:text-[#B8B0A4]/50 focus:border-[#C7A66B] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#FDBA74]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#C7A66B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#171513] uppercase transition-colors hover:bg-[#F9F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A66B]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>

                {preparedLink && (
                  <div className="rounded-sm border border-[#C7A66B]/40 bg-[#171513] p-4 text-sm text-[#E7E0D5]">
                    <p className="font-medium text-[#F9F6F1]">
                      Your message is ready to send in WhatsApp.
                    </p>
                    <a
                      href={preparedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#C7A66B] uppercase underline-offset-4 hover:underline"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
