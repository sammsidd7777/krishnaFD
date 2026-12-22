import { ArrowRight } from 'lucide-react';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup, openMeasurementModal } from '../../store/slices/uiSlice';
import { ConsultationBanner, EditorialHero } from '../components/design-system/LuxuryUI';
import { CurtainImage, EditorialReveal } from '../components/motion/LuxuryMotion';

const SERVICE_BLOCKS = [
  {
    index: '01',
    eyebrow: 'Material Curation',
    title: 'Design Consultation & Swatch Selection',
    description:
      'Tailored guidance in evaluating woven carpets, European oak, waterproof SPC, and luxury vinyl against your architectural palette, acoustic profile, daylight, and project budget.',
    image: DEMO_ASSETS.flooringMaterialSamples.src,
    cta: 'Request Swatch Advisory',
    action: 'quote' as const,
  },
  {
    index: '02',
    eyebrow: 'Layout & Quantities',
    title: 'On-Site Measurement & Wastage Planning',
    description:
      'Careful review of floor plans, subfloor conditions, and room geometry to determine accurate material quantities and realistic cutting allowances prior to ordering.',
    image: DEMO_ASSETS.engineeredWoodPlank.src,
    cta: 'Schedule Site Measurement',
    action: 'measure' as const,
  },
  {
    index: '03',
    eyebrow: 'Supply & Logistics',
    title: 'Trade Sourcing & Scheduled Dispatch',
    description:
      'Structured coordination with vetted manufacturing partners for batch consistency, protective packaging, and timely delivery across corporate, hospitality, and residential sites.',
    image: DEMO_ASSETS.oakBayKitchen.src,
    cta: 'Discuss Bulk Supply',
    action: 'quote' as const,
  },
  {
    index: '04',
    eyebrow: 'Execution Scope',
    title: 'Specialist Installation Coordination',
    description:
      'When installation is required, execution scope, underlay specifications, site readiness, and commercial terms are transparently aligned before work begins.',
    image: DEMO_ASSETS.hotelBanquetHall.src,
    cta: 'Plan Your Installation',
    action: 'quote' as const,
  },
];

export function ServicesPage() {
  const dispatch = useAppDispatch();

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="End-to-End Project Support"
        title="Services & Advisory"
        description="From material specification and physical swatches to layout sizing, supply planning, and installation coordination across India."
        backgroundImage={DEMO_ASSETS.architecturalTimberShadows.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <div className="divide-y divide-[#D8C5A5]">
        {SERVICE_BLOCKS.map((srv, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <section
              key={srv.index}
              className={idx % 2 === 0 ? 'bg-[#F7F0E5]' : 'bg-[#FAF5EC]'}
            >
              <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <CurtainImage
                    src={srv.image}
                    alt={srv.title}
                    className="aspect-[16/11] w-full"
                  />
                </div>

                <EditorialReveal
                  className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <p className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                    <span className="font-mono">{srv.index}</span>
                    <span className="h-px w-7 bg-[#D6AD62]" aria-hidden="true" />
                    {srv.eyebrow}
                  </p>
                  <h2
                    className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-[#35251C]"
                    style={{ fontFamily: 'var(--serif)' }}
                  >
                    {srv.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#635043] leading-[1.85] font-light">
                    {srv.description}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        srv.action === 'measure'
                          ? dispatch(openMeasurementModal())
                          : dispatch(openLeadPopup({ sourcePage: '/services' }))
                      }
                      className="luxury-btn-primary"
                    >
                      {srv.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </EditorialReveal>
              </div>
            </section>
          );
        })}
      </div>

      <ConsultationBanner
        onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/services' }))}
      />
    </main>
  );
}
