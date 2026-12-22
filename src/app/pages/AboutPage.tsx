import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import { ConsultationBanner, EditorialHero } from '../components/design-system/LuxuryUI';
import { AnimatedStat, CurtainImage, EditorialReveal } from '../components/motion/LuxuryMotion';
import { businessContact } from '../../config/businessContact';

const PILLARS = [
  {
    index: '01',
    title: 'Curated Product Range',
    text: 'Modular carpet tiles, woven Axminster broadloom, European oak, SPC, vinyl, bamboo, and exterior decking.',
  },
  {
    index: '02',
    title: 'Physical Swatch Review',
    text: 'Assess authentic shade, pile density, and tactile finish directly inside your lighting before placing an order.',
  },
  {
    index: '03',
    title: 'Project-Led Sourcing',
    text: 'Structured supply planning for offices, boutique hotels, auditoriums, retail showrooms, and private residences.',
  },
  {
    index: '04',
    title: 'Transparent Guidance',
    text: 'Honest material comparisons, clear commercial terms, and installation coordination aligned per site scope.',
  },
];

export function AboutPage() {
  const dispatch = useAppDispatch();

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="Established 1 February 2010 · New Delhi"
        title="About Krishna Enterprises"
        description="Flooring choices, thoughtfully sourced. Serving residential, commercial, and hospitality interiors across India with enduring materials and transparent advisory."
        backgroundImage={DEMO_ASSETS.macroOiledParquet.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Story Split */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <CurtainImage
            src={DEMO_ASSETS.naturalOakLiving.src}
            alt={DEMO_ASSETS.naturalOakLiving.alt}
            className="aspect-[16/11] w-full"
          />
        </div>
        <EditorialReveal className="lg:col-span-5 space-y-5">
          <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
            <span className="h-px w-8 bg-[#D6AD62]" /> Our Heritage
          </p>
          <h2
            className="text-4xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.08]"
            style={{ fontFamily: 'var(--serif)' }}
          >
            Sixteen Years of Material Integrity
          </h2>
          <p className="text-xs sm:text-sm text-[#4C3B31] leading-[1.9] font-light">
            Active in the flooring trade since 1 February 2010, Krishna Enterprises operates as a
            dedicated architectural flooring house in South Delhi. We source carpets, engineered
            wood, bamboo, waterproof SPC, luxury vinyl, and outdoor decking through vetted external
            manufacturers.
          </p>
          <p className="text-xs sm:text-sm text-[#4C3B31] leading-[1.9] font-light">
            Our philosophy is unhurried and precise: help homeowners, architects, and project leads
            compare authentic specifications side by side so every floor honors the architecture
            around it.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-5 border-t border-[#D8C5A5]">
            <div>
              <p className="text-3xl text-[#35251C]" style={{ fontFamily: 'var(--serif)' }}>
                <AnimatedStat value={2010} />
              </p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#5E604C] mt-1">Founded</p>
            </div>
            <div>
              <p className="text-3xl text-[#35251C]" style={{ fontFamily: 'var(--serif)' }}>
                <AnimatedStat value={12} suffix="+" />
              </p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#5E604C] mt-1">Collections</p>
            </div>
            <div>
              <p className="text-3xl text-[#D6AD62]" style={{ fontFamily: 'var(--serif)' }}>
                GST
              </p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#5E604C] mt-1">Verified</p>
            </div>
          </div>
          <p className="text-[10px] font-mono text-[#635043] pt-1">
            GSTIN: {businessContact.gstin}
          </p>
        </EditorialReveal>
      </section>

      {/* Four Pillars */}
      <section className="showroom-surface-dark text-[#F7F0E5] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                Design Philosophy
              </p>
              <h2
                className="text-4xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.08]"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Specification-Led Guidance
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8 pt-4 border-t border-[#F7F0E5]/12">
              {PILLARS.map((item) => (
                <div key={item.index} className="space-y-2">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#D6AD62]">
                    {item.index}
                  </span>
                  <h3 className="text-2xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#F7F0E5]/65 leading-[1.8] font-light">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link to="/collections" className="luxury-btn-light">
                Explore Collections <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CurtainImage
              src={DEMO_ASSETS.studioCarpetTiles.src}
              alt={DEMO_ASSETS.studioCarpetTiles.alt}
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      <ConsultationBanner
        onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/about' }))}
      />
    </main>
  );
}
