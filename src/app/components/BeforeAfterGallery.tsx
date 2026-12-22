import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  beforeAfterCategories,
  beforeAfterProjects,
  type BeforeAfterCategory,
  type BeforeAfterProject,
} from '../../data/beforeAfterProjects';
import { useGetPublicBeforeAfterQuery } from '../../store/api/baseApi';
import { createWhatsAppLink } from '../../config/businessContact';
import { SectionHeading } from './design-system/LuxuryUI';
import { LUXURY_EASE } from './motion/LuxuryMotion';

const categories: Array<'All projects' | BeforeAfterCategory> = [
  'All projects',
  ...beforeAfterCategories,
];

function getWhatsAppHref(project: BeforeAfterProject) {
  const message = [
    project.isDemo
      ? 'Hello Krishna Enterprises, I saw a sample gallery visual and would like to enquire about carpet installation.'
      : `Hello Krishna Enterprises, I am interested in an installation similar to "${project.title}".`,
    `Category: ${project.categories.join(', ')}.`,
    project.location ? `Location: ${project.location}.` : '',
    project.carpetType ? `Material: ${project.carpetType}.` : '',
    'Please contact me to discuss a consultation.',
  ]
    .filter(Boolean)
    .join(' ');

  return createWhatsAppLink(message);
}

export function BeforeAfterGallery() {
  const reduceMotion = useReducedMotion();
  const { data: apiBeforeAfterRes } = useGetPublicBeforeAfterQuery();
  const sourceProjects: BeforeAfterProject[] = useMemo(() => {
    const apiList = apiBeforeAfterRes?.data;
    if (Array.isArray(apiList) && apiList.length > 0) {
      return apiList.map((item: any) => ({
        id: item._id,
        title: item.title,
        categories: (item.categories?.length
          ? item.categories
          : ['Residential']) as BeforeAfterCategory[],
        description: item.description,
        location: item.location || undefined,
        carpetType: item.carpetType || undefined,
        beforeImage: item.beforeImage || null,
        afterImage: item.afterImage,
      }));
    }
    return beforeAfterProjects;
  }, [apiBeforeAfterRes]);

  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All projects');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    sourceProjects[0]?.id ?? null
  );
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All projects'
        ? sourceProjects
        : sourceProjects.filter((project) => project.categories.includes(activeCategory)),
    [activeCategory, sourceProjects]
  );

  const activeProject =
    filteredProjects.find((project) => project.id === activeProjectId) ?? filteredProjects[0] ?? null;

  const positionFromPointer = (clientX: number) => {
    const bounds = sliderRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  };

  const chooseCategory = (category: (typeof categories)[number]) => {
    const projects =
      category === 'All projects'
        ? sourceProjects
        : sourceProjects.filter((project) => project.categories.includes(category));
    setActiveCategory(category);
    setActiveProjectId(projects[0]?.id ?? null);
    setPosition(50);
  };

  const chooseProject = (project: BeforeAfterProject) => {
    setActiveProjectId(project.id);
    setPosition(50);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((current) => Math.max(0, current - 2));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((current) => Math.min(100, current + 2));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  const allDemo =
    sourceProjects.length > 0 && sourceProjects.every((project) => Boolean(project.isDemo));

  return (
    <section
      className="py-24 sm:py-32 bg-[#F7F0E5]"
      id="transformations"
      aria-labelledby="gallery-title"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow={allDemo ? 'Illustrative Surface Preview' : 'Before & After Transformations'}
            title={allDemo ? 'Flooring Concepts & Studies' : 'Real Spaces, Reimagined'}
            description={
              allDemo
                ? 'Illustrative demonstration visuals previewing flooring categories. Actual client before-and-after photography will appear here once uploaded.'
                : 'Inspect how considered flooring transforms interiors. Where pre-installation photographs are unavailable, we note it transparently.'
            }
          />

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter transformations by category"
          >
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => chooseCategory(category)}
                aria-pressed={activeCategory === category}
                className={`px-3.5 py-2 border text-[9.5px] font-semibold uppercase tracking-[0.2em] transition cursor-pointer ${
                  activeCategory === category
                    ? 'border-[#35251C] bg-[#35251C] text-[#F7F0E5]'
                    : 'border-[#35251C]/18 bg-transparent text-[#635043] hover:border-[#D6AD62] hover:text-[#35251C]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {activeProject ? (
          <div className="space-y-6">
            {/* Comparison Stage */}
            <div className="relative border border-[#D8C5A5] bg-[#17130F] overflow-hidden">
              <div
                ref={sliderRef}
                data-cursor="DRAG"
                className="relative aspect-[16/9] min-h-[300px] max-h-[620px] w-full select-none touch-none cursor-ew-resize"
                onPointerDown={(event) => {
                  dragging.current = true;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  positionFromPointer(event.clientX);
                }}
                onPointerMove={(event) => {
                  if (dragging.current) positionFromPointer(event.clientX);
                }}
                onPointerUp={(event) => {
                  dragging.current = false;
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                    event.currentTarget.releasePointerCapture(event.pointerId);
                  }
                }}
                onPointerCancel={() => {
                  dragging.current = false;
                }}
                onKeyDown={handleKeyDown}
                role="slider"
                tabIndex={0}
                aria-label={`Before and after comparison for ${activeProject.title}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
              >
                <motion.img
                  key={`${activeProject.id}-after`}
                  src={activeProject.afterImage}
                  alt={`Completed installation: ${activeProject.title}`}
                  draggable={false}
                  loading="lazy"
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0.72, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  aria-hidden="true"
                >
                  {activeProject.beforeImage ? (
                    <img
                      src={activeProject.beforeImage}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#35251C] flex items-center px-8 sm:px-14">
                      <div className="max-w-xs space-y-2 border-l border-[#D6AD62] pl-5 text-[#F7F0E5]">
                        <p className="text-[9px] uppercase tracking-[0.26em] text-[#D6AD62]">
                          Archive Note
                        </p>
                        <p
                          className="text-2xl font-normal"
                          style={{ fontFamily: 'var(--serif)' }}
                        >
                          {activeProject.beforeNote ?? 'Before photo unavailable'}
                        </p>
                        <p className="text-[11px] text-[#F7F0E5]/65 font-light leading-relaxed">
                          Only verified project photography is presented. Drag right to inspect the
                          finished surface.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Labels */}
                <span className="pointer-events-none absolute top-4 left-4 bg-[#17130F]/78 border border-[#F7F0E5]/20 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#F7F0E5]">
                  Before
                </span>
                <span className="pointer-events-none absolute top-4 right-4 bg-[#17130F]/78 border border-[#D6AD62]/55 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D6AD62]">
                  After
                </span>
                {activeProject.isDemo && (
                  <span className="pointer-events-none absolute bottom-4 left-4 bg-[#17130F]/82 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-[#D8C5A5]">
                    Illustrative demo visual · no before photo
                  </span>
                )}

                {/* Vertical Divider & Gold Handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#D6AD62]"
                  style={{ left: `${position}%` }}
                >
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AD62] bg-[#17130F]/92 text-[#D6AD62] shadow-lg text-xs">
                    ‹›
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-[#635043]">
              <span>Drag handle or use arrow keys to compare</span>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className="inline-flex items-center gap-2 hover:text-[#35251C] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D6AD62]" /> Reset Slider
              </button>
            </div>

            {/* Selector Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {filteredProjects.slice(0, 8).map((project, idx) => {
                const selected = activeProject.id === project.id;
                return (
                  <button
                    type="button"
                    key={project.id}
                    onClick={() => chooseProject(project)}
                    aria-pressed={selected}
                    className={`text-left p-4 border transition cursor-pointer ${
                      selected
                        ? 'border-[#D6AD62] bg-[#FAF5EC]'
                        : 'border-[#D8C5A5]/75 bg-transparent hover:border-[#35251C]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] mb-1.5">
                      <span className="font-mono text-[#D6AD62]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[#635043]">{project.categories[0]}</span>
                    </div>
                    <p
                      className="text-lg leading-snug text-[#35251C] line-clamp-1"
                      style={{ fontFamily: 'var(--serif)' }}
                    >
                      {project.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Project Details */}
            <div className="bg-[#FAF5EC] border border-[#D8C5A5] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#D6AD62]">
                  {activeProject.isDemo ? 'Illustrative Showcase' : 'Installation Details'}
                </p>
                <h3
                  className="text-3xl font-normal text-[#35251C]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#635043] leading-[1.8] font-light">
                  {activeProject.description}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 pt-2 text-[10px] uppercase tracking-[0.2em] text-[#5E604C]">
                  <span>{activeProject.categories.join(' · ')}</span>
                  {activeProject.location && <span>{activeProject.location}</span>}
                  {activeProject.carpetType && <span>{activeProject.carpetType}</span>}
                </div>
              </div>
              <a
                className="luxury-btn-primary shrink-0"
                href={getWhatsAppHref(activeProject)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire About Similar Space <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="border border-[#D8C5A5] bg-[#FAF5EC] p-14 text-center space-y-3">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#D6AD62]">
              {activeCategory}
            </p>
            <h3 className="text-2xl font-normal" style={{ fontFamily: 'var(--serif)' }}>
              Verified project photography is being curated.
            </h3>
            <p className="text-xs text-[#635043] max-w-md mx-auto">
              No transformation sets exist in this category yet. Select another filter to explore
              completed spaces.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
