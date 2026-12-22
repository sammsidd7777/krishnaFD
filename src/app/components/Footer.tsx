import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router';
import {
  businessContact,
  createMailtoHref,
  createPhoneHref,
  createWhatsAppLink,
} from '../../config/businessContact';

const NAV_LINKS = [
  { label: 'Showroom Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Services', to: '/services' },
  { label: 'Projects Portfolio', to: '/portfolio' },
  { label: 'Room Visualizer', to: '/visualize' },
  { label: 'Carpet Calculator', to: '/carpet-calculator' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const COLLECTION_LINKS = [
  { label: 'Luxury Carpets', to: '/collections/category/wall-to-wall-carpets' },
  { label: 'Carpet Tiles', to: '/collections/category/carpet-tiles' },
  { label: 'Wooden Flooring', to: '/collections/category/wooden-flooring' },
  { label: 'Vinyl & SPC Flooring', to: '/collections/category/vinyl-flooring' },
  { label: 'Bamboo Flooring', to: '/collections/category/bamboo-flooring' },
  { label: 'Artificial Grass', to: '/collections/category/artificial-grass' },
  { label: 'Outdoor Decking', to: '/collections/category/outdoor-decking' },
];

export function Footer() {
  const whatsappUrl = createWhatsAppLink(
    'Hello Krishna Enterprises, I would like to request flooring swatches and a consultation.'
  );

  return (
    <footer
      className="showroom-surface-dark text-[#F7F0E5] border-t border-[#D6AD62]/25"
      id="footer"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-10">
        {/* Top Row: Brand Identity + Newsletter/Showroom Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F7F0E5]/12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 items-center justify-center border border-[#D6AD62]/65 text-xl text-[#D6AD62]"
                style={{ fontFamily: 'var(--serif)' }}
              >
                KE
              </span>
              <div>
                <p
                  className="text-2xl tracking-[0.02em] leading-none text-[#F7F0E5]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Krishna Enterprises
                </p>
                <p className="mt-1.5 text-[9px] uppercase tracking-[0.28em] text-[#D6AD62]">
                  Architectural Carpets &amp; Flooring · Est. 2010
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F7F0E5]/65 leading-[1.85] font-light max-w-md">
              A curated New Delhi flooring house supplying architectural carpets, European
              engineered oak, waterproof SPC, luxury vinyl, and bespoke interior surfaces across
              India.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D6AD62]/70 px-5 py-2.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#D6AD62] hover:bg-[#D6AD62] hover:text-[#17130F] transition"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Advisory
              </a>
              <a
                href={businessContact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F7F0E5]/22 px-5 py-2.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#F7F0E5]/85 hover:border-[#F7F0E5] hover:text-[#F7F0E5] transition"
              >
                Directions <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10 text-xs">
            {/* Navigation */}
            <div className="space-y-4">
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62] pb-2 border-b border-[#F7F0E5]/10">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[#F7F0E5]/72 font-light">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-[#D6AD62] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin/login"
                    className="text-[#92947A] hover:text-[#D6AD62] transition-colors"
                  >
                    Admin Studio
                  </Link>
                </li>
              </ul>
            </div>

            {/* Collections */}
            <div className="space-y-4">
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62] pb-2 border-b border-[#F7F0E5]/10">
                Collections
              </h3>
              <ul className="space-y-2.5 text-[#F7F0E5]/72 font-light">
                {COLLECTION_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-[#D6AD62] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Showroom */}
            <div className="space-y-4">
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62] pb-2 border-b border-[#F7F0E5]/10">
                New Delhi Showroom
              </h3>
              <ul className="space-y-3 text-[#F7F0E5]/78 font-light leading-relaxed">
                <li>
                  <a
                    href={businessContact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-[#D6AD62] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-1 text-[#D6AD62]" />
                    <span>{businessContact.address}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={createPhoneHref()}
                    className="flex items-center gap-2.5 hover:text-[#D6AD62] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#D6AD62]" />
                    <span>{businessContact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={createMailtoHref()}
                    className="flex items-center gap-2.5 hover:text-[#D6AD62] break-all transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0 text-[#D6AD62]" />
                    <span>{businessContact.email}</span>
                  </a>
                </li>
                <li className="text-[11px] text-[#92947A] pt-1">
                  {businessContact.workingHours}
                </li>
                <li className="pt-2 border-t border-[#F7F0E5]/10 flex flex-wrap gap-4 text-[10px] uppercase tracking-[0.2em]">
                  <a
                    href={businessContact.indiamartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F7F0E5]/72 hover:text-[#D6AD62] transition"
                  >
                    IndiaMART <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F7F0E5]/72 hover:text-[#D6AD62] transition"
                  >
                    WhatsApp <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="py-10 sm:py-14 text-center select-none overflow-hidden border-b border-[#F7F0E5]/10">
          <p
            className="text-[clamp(2.6rem,9.8vw,8.4rem)] leading-[0.9] tracking-[0.06em] text-[#F7F0E5]/10 uppercase"
            style={{ fontFamily: 'var(--serif)' }}
          >
            Krishna <span className="italic font-light text-[#D6AD62]/22">Enterprises</span>
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-[#92947A]">
          <p>© {new Date().getFullYear()} Krishna Enterprises. All Rights Reserved.</p>
          <p>GSTIN: {businessContact.gstin} · South Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
