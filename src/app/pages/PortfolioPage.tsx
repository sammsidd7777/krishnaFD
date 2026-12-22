import { useMemo, useState } from 'react';
import { MapPin, Maximize2 } from 'lucide-react';
import { useGetPublicProjectsQuery } from '../../store/api/baseApi';
import { FALLBACK_PROJECTS } from '../../data/fallbackCatalog';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { ShowroomImage } from '../components/common/ShowroomImage';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import { ConsultationBanner, EditorialHero } from '../components/design-system/LuxuryUI';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { BeforeAfterSlider } from './admin/components/BeforeAfterSlider';
import {
  CinematicFlooringShowcase,
  type ShowcaseScene,
} from '../components/showcase/CinematicFlooringShowcase';
import { EditorialReveal } from '../components/motion/LuxuryMotion';

export function PortfolioPage() {
  const dispatch = useAppDispatch();
  const { data: projRes, isLoading } = useGetPublicProjectsQuery();
  const projects: any[] = useMemo(() => {
    const api = Array.isArray(projRes?.data) ? projRes.data : [];
    return api.length > 0 ? api : FALLBACK_PROJECTS;
  }, [projRes]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhotoMap, setActivePhotoMap] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{
    title: string;
    category: string;
    material?: string;
    description?: string;
    scenes: ShowcaseScene[];
    index: number;
  } | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    projects.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  );

  const hasOnlyDemo = projects.length > 0 && projects.every((p) => Boolean(p.isDemo));

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] min-h-screen">
      <EditorialHero
        eyebrow="Architectural Portfolio"
        title={hasOnlyDemo ? 'Showcase Concepts' : 'Projects & Installations'}
        description={
          hasOnlyDemo
            ? 'Illustrative residential, hospitality, commercial, and outdoor flooring concepts. Verified Krishna Enterprises client installations will replace these demo studies once photography is uploaded.'
            : 'Selected corporate workplaces, hospitality environments, and private residences completed across Delhi NCR and India.'
        }
        backgroundImage={DEMO_ASSETS.architecturalProjectGallery.src}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20 space-y-10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8C5A5] pb-5">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 border text-[9.5px] font-semibold uppercase tracking-[0.22em] transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                    : 'border-[#D8C5A5] bg-transparent text-[#635043] hover:border-[#D6AD62] hover:text-[#35251C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#635043]">
            {filtered.length}{' '}
            {hasOnlyDemo
              ? filtered.length === 1
                ? 'Demo Concept'
                : 'Demo Concepts'
              : filtered.length === 1
                ? 'Project'
                : 'Projects'}
          </span>
        </div>

        {/* Portfolio Grid */}
        {isLoading && projects.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-[#D8C5A5] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            {filtered.map((proj, idx) => {
              const afterImgs: string[] = proj.afterImages?.length
                ? proj.afterImages
                : proj.images || [];
              const beforeImg: string | undefined = proj.beforeImages?.[0];
              const activeIdx = activePhotoMap[proj._id] || 0;

              const openGallery = (startIdx: number) => {
                const scenes: ShowcaseScene[] = afterImgs.map((src, i) => ({
                  src,
                  label: `Scene ${i + 1}`,
                  category: `${proj.category} · ${proj.location}`,
                  description: proj.description,
                }));
                setLightbox({
                  title: proj.title,
                  category: `${proj.category} · ${proj.location}`,
                  material: proj.carpetOrFlooringType,
                  description: proj.description,
                  scenes,
                  index: startIdx,
                });
              };

              return (
                <EditorialReveal key={proj._id} delay={Math.min(idx * 0.06, 0.24)}>
                  <article className="border border-[#D8C5A5] bg-[#FAF5EC] flex flex-col justify-between h-full overflow-hidden">
                    <div>
                      <div className="relative">
                        {beforeImg && afterImgs[0] ? (
                          <BeforeAfterSlider
                            beforeImage={beforeImg}
                            afterImage={afterImgs[activeIdx] || afterImgs[0]}
                            title={proj.title}
                            heightClass="h-80 sm:h-96"
                          />
                        ) : (
                          <div className="relative h-80 sm:h-96 bg-[#35251C] overflow-hidden group">
                            {afterImgs[activeIdx] && (
                              <ShowroomImage
                                src={afterImgs[activeIdx]}
                                fallbackSrc={DEMO_ASSETS.architecturalProjectGallery.fallbackSrc}
                                alt={proj.title}
                                onClick={() => openGallery(activeIdx)}
                                className="h-full w-full object-cover cursor-zoom-in transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                              />
                            )}
                            {proj.isDemo && (
                              <span className="pointer-events-none absolute bottom-4 left-4 bg-[#17130F]/82 border border-[#D6AD62]/45 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.22em] text-[#D8C5A5]">
                                Illustrative Demo Concept
                              </span>
                            )}
                            <button
                              type="button"
                              aria-label="Open project gallery fullscreen"
                              onClick={() => openGallery(activeIdx)}
                              className="absolute top-4 right-4 border border-[#F7F0E5]/40 bg-[#17130F]/75 p-2 text-[#F7F0E5] hover:border-[#D6AD62] hover:text-[#D6AD62] transition cursor-pointer"
                            >
                              <Maximize2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {afterImgs.length > 1 && (
                        <div className="grid grid-cols-4 gap-1.5 p-2 bg-[#F7F0E5] border-b border-[#D8C5A5]">
                          {afterImgs.slice(0, 4).map((src, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() =>
                                setActivePhotoMap((prev) => ({ ...prev, [proj._id]: i }))
                              }
                              className={`h-16 overflow-hidden border transition cursor-pointer ${
                                activeIdx === i
                                  ? 'border-[#D6AD62]'
                                  : 'border-transparent opacity-70 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={src}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="p-7 sm:p-8 space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] font-semibold uppercase tracking-[0.24em]">
                          <span className="text-[#D6AD62]">{proj.category}</span>
                          <span className="inline-flex items-center gap-1.5 text-[#635043]">
                            <MapPin className="w-3 h-3 text-[#D6AD62]" /> {proj.location}
                          </span>
                        </div>
                        <h2
                          className="text-3xl font-normal tracking-[-0.015em] text-[#35251C]"
                          style={{ fontFamily: 'var(--serif)' }}
                        >
                          {proj.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#635043] leading-[1.8] font-light">
                          {proj.description}
                        </p>
                        {proj.carpetOrFlooringType && (
                          <p className="text-[11px] text-[#635043] border-t border-[#D8C5A5]/70 pt-3">
                            <span className="uppercase tracking-[0.2em] text-[#5E604C] mr-2">
                              Material
                            </span>
                            {proj.carpetOrFlooringType}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-7 sm:px-8 pb-7 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            openLeadPopup({
                              interestedCategory: proj.category,
                              interestedProductName: `Similar to: ${proj.title}`,
                              sourcePage: '/portfolio',
                            })
                          )
                        }
                        className="luxury-btn-primary"
                      >
                        Request Similar Specification
                      </button>
                      {afterImgs.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openGallery(activeIdx)}
                          className="luxury-btn-outline-dark"
                        >
                          Fullscreen Gallery
                        </button>
                      )}
                    </div>
                  </article>
                </EditorialReveal>
              );
            })}
          </div>
        )}
      </section>

      <BeforeAfterGallery />

      <ConsultationBanner
        onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/portfolio' }))}
      />

      {lightbox && (
        <CinematicFlooringShowcase
          mode="portal"
          title={lightbox.title}
          category={lightbox.category}
          material={lightbox.material}
          subtitle={lightbox.description}
          scenes={lightbox.scenes}
          initialSceneIndex={lightbox.index}
          isDemo={projects.some((p) => p.title === lightbox.title && Boolean(p.isDemo))}
          onClose={() => setLightbox(null)}
          onRequestQuote={() => {
            setLightbox(null);
            dispatch(
              openLeadPopup({
                interestedProductName: `Similar to: ${lightbox.title}`,
                sourcePage: '/portfolio',
              })
            );
          }}
        />
      )}
    </main>
  );
}
