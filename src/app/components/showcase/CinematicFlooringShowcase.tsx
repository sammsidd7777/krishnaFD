import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface ShowcaseScene {
  src: string;
  label: string;
  category?: string;
  description?: string;
}

export interface ShowcaseColorTone {
  name: string;
  swatchHex: string;
  filterCss: string;
}

export interface CinematicFlooringShowcaseProps {
  mode?: 'inline' | 'portal';
  title: string;
  category?: string;
  sku?: string;
  subtitle?: string;
  material?: string;
  finish?: string;
  thickness?: string;
  dimensions?: string;
  priceRange?: string;
  highlights?: string[];
  colorNames?: string[];
  scenes: ShowcaseScene[];
  initialSceneIndex?: number;
  backTo?: string;
  backLabel?: string;
  model3dUrl?: string;
  isDemo?: boolean;
  onClose?: () => void;
  onRequestQuote?: () => void;
  onRequestSwatch?: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const COLOR_HEX_MAP: Record<string, { hex: string; filter: string }> = {
  oak: { hex: '#B99262', filter: 'saturate(1.03) brightness(1.03)' },
  natural: { hex: '#C8A97E', filter: 'saturate(0.96) brightness(1.04)' },
  amber: { hex: '#A9733C', filter: 'sepia(0.18) saturate(1.12) brightness(0.98)' },
  caramel: { hex: '#9E6837', filter: 'sepia(0.16) saturate(1.1) brightness(0.97)' },
  walnut: { hex: '#5D402D', filter: 'brightness(0.86) contrast(1.06) sepia(0.12)' },
  teak: { hex: '#8A5B32', filter: 'sepia(0.2) saturate(1.14) brightness(0.96)' },
  coffee: { hex: '#4B3629', filter: 'brightness(0.82) contrast(1.08) sepia(0.14)' },
  brown: { hex: '#6E4C34', filter: 'brightness(0.9) saturate(1.06) sepia(0.1)' },
  beige: { hex: '#D8CBB8', filter: 'saturate(0.75) brightness(1.07)' },
  ivory: { hex: '#ECE5D5', filter: 'saturate(0.65) brightness(1.1)' },
  cream: { hex: '#F0E8D8', filter: 'saturate(0.68) brightness(1.09)' },
  grey: { hex: '#7D7B75', filter: 'saturate(0.32) brightness(0.98) contrast(1.04)' },
  gray: { hex: '#7D7B75', filter: 'saturate(0.32) brightness(0.98) contrast(1.04)' },
  charcoal: { hex: '#34322E', filter: 'saturate(0.24) brightness(0.82) contrast(1.1)' },
  black: { hex: '#1E1D1A', filter: 'saturate(0.18) brightness(0.75) contrast(1.14)' },
  blue: { hex: '#3E5469', filter: 'hue-rotate(165deg) saturate(0.7) brightness(0.95)' },
  red: { hex: '#7B302C', filter: 'sepia(0.25) hue-rotate(-25deg) saturate(1.15)' },
  maple: { hex: '#D3AE7C', filter: 'brightness(1.06) saturate(0.98)' },
  stone: { hex: '#9C968B', filter: 'saturate(0.28) brightness(1.02)' },
};

function resolveTone(label: string, idx: number): ShowcaseColorTone {
  const lower = label.toLowerCase();
  for (const [key, val] of Object.entries(COLOR_HEX_MAP)) {
    if (lower.includes(key)) {
      return { name: label, swatchHex: val.hex, filterCss: val.filter };
    }
  }
  const fallbacks: ShowcaseColorTone[] = [
    { name: label, swatchHex: '#D6AD62', filterCss: 'none' },
    { name: label, swatchHex: '#D8C5A5', filterCss: 'saturate(0.82) brightness(1.06)' },
    { name: label, swatchHex: '#6E563B', filterCss: 'brightness(0.9) sepia(0.12)' },
    { name: label, swatchHex: '#35251C', filterCss: 'saturate(0.3) brightness(0.84) contrast(1.08)' },
  ];
  return fallbacks[idx % fallbacks.length];
}

const LIGHTING_MOODS = [
  {
    id: 'golden',
    label: 'Golden Hour',
    tint: 'radial-gradient(circle at var(--sx) var(--sy), rgba(214, 173, 98, 0.42), rgba(214, 173, 98, 0.14) 38%, transparent 72%)',
    filter: 'brightness(1.02) saturate(1.05)',
  },
  {
    id: 'ivory',
    label: 'Morning Ivory',
    tint: 'radial-gradient(circle at var(--sx) var(--sy), rgba(250, 245, 236, 0.46), rgba(247, 240, 229, 0.12) 40%, transparent 72%)',
    filter: 'brightness(1.07) saturate(0.92)',
  },
  {
    id: 'spot',
    label: 'Gallery Spot',
    tint: 'radial-gradient(circle at var(--sx) var(--sy), rgba(250, 245, 236, 0.36), rgba(23, 19, 15, 0.15) 42%, transparent 76%)',
    filter: 'contrast(1.08) brightness(0.94)',
  },
] as const;

export function CinematicFlooringShowcase({
  mode = 'inline',
  title,
  category = 'Architectural Collection',
  sku,
  subtitle,
  material,
  finish,
  thickness,
  dimensions,
  priceRange,
  highlights = [],
  colorNames = [],
  scenes,
  initialSceneIndex = 0,
  backTo,
  backLabel = 'Back to Collection',
  model3dUrl,
  isDemo = false,
  onClose,
  onRequestQuote,
  onRequestSwatch,
}: CinematicFlooringShowcaseProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const safeScenes = scenes.length > 0 ? scenes : [];
  const [activeIdx, setActiveIdx] = useState(
    Math.min(Math.max(0, initialSceneIndex), Math.max(0, safeScenes.length - 1))
  );
  const [panelExpanded, setPanelExpanded] = useState(() =>
    mode === 'portal' || typeof window === 'undefined' ? true : window.innerWidth >= 640
  );
  const [orbitOpen, setOrbitOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [selectedToneIdx, setSelectedToneIdx] = useState(0);

  // Refs for GSAP cinematic choreography & parallax
  const stageRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const floorGlowRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const touchStartRef = useRef<number | null>(null);

  const colorTones = useMemo<ShowcaseColorTone[]>(() => {
    const clean = colorNames.map((c) => String(c || '').trim()).filter(Boolean);
    const list = clean.length > 0 ? clean.slice(0, 6) : ['Original Finish', 'Warm Honey', 'Smoked Walnut', 'Nordic Sand'];
    return list.map((label, idx) =>
      idx === 0 && clean.length === 0
        ? { name: label, swatchHex: '#D6AD62', filterCss: 'none' }
        : resolveTone(label, idx)
    );
  }, [colorNames]);

  const activeScene = safeScenes[activeIdx] ?? safeScenes[0];
  const activeTone = colorTones[selectedToneIdx] ?? colorTones[0];

  const goScene = (step: -1 | 1) => {
    if (safeScenes.length <= 1) return;
    setActiveIdx((curr) => (curr + step + safeScenes.length) % safeScenes.length);
  };

  // GSAP golden light reflection loop & scroll-triggered parallax
  useEffect(() => {
    if (!stageRef.current || reduceMotion) return;

    const ctx = gsap.context(() => {
      // Sweeping golden sunlight reflection across the lower flooring plane
      if (beamRef.current) {
        gsap.fromTo(
          beamRef.current,
          { xPercent: -28, opacity: 0.28 },
          {
            xPercent: 46,
            opacity: 0.72,
            duration: 9.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      if (floorGlowRef.current) {
        gsap.to(floorGlowRef.current, {
          opacity: 0.92,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Scroll-triggered cinematic zoom & parallax when rendered inline on product pages
      if (mode === 'inline' && backdropRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 14,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, [mode, reduceMotion]);

  // GSAP Ken Burns zoom pulse + golden light flash whenever the active scene changes
  useEffect(() => {
    if (reduceMotion) return;
    if (heroImgRef.current) {
      gsap.fromTo(
        heroImgRef.current,
        { scale: 1.1 },
        { scale: 1.02, duration: 7.2, ease: 'power1.out' }
      );
    }
    if (beamRef.current) {
      gsap.fromTo(
        beamRef.current,
        { opacity: 0.85 },
        { opacity: 0.45, duration: 1.6, ease: 'power2.out' }
      );
    }
  }, [activeIdx, reduceMotion]);

  // Lock page scroll & keyboard shortcuts in portal mode
  useEffect(() => {
    if (mode !== 'portal') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !orbitOpen) onClose?.();
      if (e.key === 'ArrowLeft') goScene(-1);
      if (e.key === 'ArrowRight') goScene(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose, orbitOpen, safeScenes.length]);

  // Subtle pointer parallax on desktop fine pointers
  const handleStageMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || !stageRef.current || e.pointerType !== 'mouse') return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (backdropRef.current) {
      gsap.to(backdropRef.current, {
        x: (nx - 0.5) * -22,
        y: (ny - 0.5) * -14,
        duration: 1.1,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    if (floorGlowRef.current) {
      floorGlowRef.current.style.setProperty('--light-x', `${(nx * 100).toFixed(1)}%`);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartRef.current === null || safeScenes.length <= 1) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartRef.current) - touchStartRef.current;
    touchStartRef.current = null;
    if (Math.abs(delta) > 48) goScene(delta < 0 ? 1 : -1);
  };

  const specItems = [
    ...(material ? [{ label: 'Material', value: material }] : []),
    ...(finish ? [{ label: 'Finish', value: finish }] : []),
    ...(thickness ? [{ label: 'Thickness', value: thickness }] : []),
    ...(dimensions ? [{ label: 'Format', value: dimensions }] : []),
    ...(priceRange ? [{ label: 'Indicative', value: priceRange }] : []),
    ...(sku ? [{ label: 'Reference', value: sku }] : []),
  ].slice(0, 5);

  if (!activeScene) return null;

  const content = (
    <>
      <section
        ref={stageRef}
        className={`cine-stage${mode === 'portal' ? ' cine-stage--portal' : ''}`}
        role={mode === 'portal' ? 'dialog' : 'region'}
        aria-modal={mode === 'portal' ? true : undefined}
        aria-label={`${title} Cinematic Flooring Showcase`}
        onPointerMove={handleStageMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Full-screen architectural interior background */}
        <div ref={backdropRef} className="cine-backdrop">
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={activeScene.src + activeIdx}
              ref={heroImgRef}
              src={activeScene.src}
              alt={`${title} — ${activeScene.label}`}
              className="cine-backdrop__img"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.09 }}
              animate={{ opacity: 1, scale: 1.02 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.95, ease: EASE }}
              style={{
                filter:
                  selectedToneIdx === 0 && !colorNames.length
                    ? 'none'
                    : activeTone.filterCss,
              }}
            />
          </AnimatePresence>
        </div>

        {/* Seamless atmospheric gradients & golden light reflections */}
        <div className="cine-scrim" aria-hidden="true" />
        <div className="cine-light-field" aria-hidden="true">
          <div ref={beamRef} className="cine-light-beam" />
          <div ref={floorGlowRef} className="cine-light-floor" />
        </div>
        <div className="cine-grain" aria-hidden="true" />

        {/* Foreground floating editorial UI */}
        <div className="cine-content">
          {/* Top floating bar */}
          <div className="cine-topbar">
            <div>
              {backTo ? (
                <Link to={backTo} className="cine-breadcrumb">
                  <ArrowLeft className="w-3.5 h-3.5 text-[#D6AD62]" />
                  <span>{backLabel}</span>
                </Link>
              ) : (
                <span className="cine-breadcrumb">
                  <Sparkles className="w-3.5 h-3.5 text-[#D6AD62]" />
                  <span>{activeScene.category || category}</span>
                </span>
              )}
            </div>

            <div className="cine-topbar__actions">
              {mode === 'inline' && (
                <button
                  type="button"
                  onClick={() => setPortalOpen(true)}
                  className="cine-pill-btn"
                  aria-label="Open full-screen cinematic view"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#D6AD62]" />
                  <span className="hidden sm:inline">Full Screen</span>
                </button>
              )}
              {mode === 'portal' && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close showcase"
                  className="cine-close-btn"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              )}
            </div>
          </div>

          {/* Middle focal stage: editorial headline + floating glass details panel */}
          <div className="cine-main">
            <motion.div
              key={`meta-${activeIdx}`}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.72, ease: EASE }}
              className="cine-headline"
            >
              <p className="cine-eyebrow">
                {activeScene.category || category} · {activeScene.label}
                {isDemo && (
                  <span
                    className="ml-2.5 inline-block border border-[#D6AD62]/55 bg-[#17130F]/70 px-2 py-0.5 text-[8px] tracking-[0.22em] text-[#D8C5A5] align-middle"
                    title="Illustrative demo visual — not a completed Krishna Enterprises project"
                  >
                    Demo Visual
                  </span>
                )}
              </p>
              <h1 className="cine-title">{title}</h1>
              {(activeScene.description || subtitle) && (
                <p className="cine-subtitle">{activeScene.description || subtitle}</p>
              )}

              {(material || finish || highlights[0]) && (
                <div className="cine-meta-strip">
                  {material && <span>{material}</span>}
                  {material && (finish || highlights[0]) && (
                    <span className="cine-meta-dot" aria-hidden="true" />
                  )}
                  {finish && <span>{finish}</span>}
                  {!finish && highlights[0] && <span>{highlights[0]}</span>}
                </div>
              )}

              <div className="cine-cta-row">
                <button
                  type="button"
                  onClick={() => setOrbitOpen(true)}
                  className="cine-glow-btn"
                >
                  <Box className="w-4 h-4 stroke-[1.7]" />
                  <span>Explore in 3D</span>
                </button>
                {onRequestQuote && (
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="luxury-btn-outline-light"
                  >
                    Request Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Floating premium frosted glass product details panel */}
            <motion.aside
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.08, ease: EASE }}
              className="cine-glass-panel"
              aria-label="Product details panel"
            >
              <div className="cine-glass-panel__header">
                <p className="cine-glass-panel__kicker">Material Specification</p>
                <button
                  type="button"
                  className="cine-glass-toggle"
                  onClick={() => setPanelExpanded((v) => !v)}
                >
                  {panelExpanded ? 'Hide' : 'Details'}
                </button>
              </div>

              <AnimatePresence initial={false}>
                {panelExpanded && (
                  <motion.div
                    key="panel-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    style={{ overflow: 'hidden' }}
                  >
                    {specItems.length > 0 && (
                      <dl className="cine-specs-list">
                        {specItems.map((item) => (
                          <div key={item.label} className="cine-spec-row">
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {/* Animated texture / finish tone selector */}
                    <div className="cine-swatch-block">
                      <div className="cine-swatch-label">
                        <span>Tone &amp; Finish Preview</span>
                        <strong>{activeTone?.name}</strong>
                      </div>
                      <div className="cine-swatches" role="radiogroup" aria-label="Select finish tone">
                        {colorTones.map((tone, idx) => {
                          const selected = idx === selectedToneIdx;
                          return (
                            <button
                              key={tone.name + idx}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              aria-label={`Preview ${tone.name}`}
                              title={tone.name}
                              onClick={() => {
                                setSelectedToneIdx(idx);
                                if (safeScenes.length > 1 && idx < safeScenes.length) {
                                  setActiveIdx(idx);
                                }
                              }}
                              className="cine-swatch"
                            >
                              <span
                                className="cine-swatch__fill"
                                style={{ backgroundColor: tone.swatchHex }}
                              />
                              {selected && (
                                <motion.span
                                  layoutId={`cine-swatch-ring-${mode}`}
                                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                  className="cine-swatch__ring"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <p className="cine-swatch-note">
                        Interactive lighting preview — confirm true shade with physical swatches.
                      </p>
                    </div>

                    {(onRequestQuote || onRequestSwatch) && (
                      <div className="cine-panel-actions">
                        {onRequestSwatch && (
                          <button
                            type="button"
                            onClick={onRequestSwatch}
                            className="luxury-btn-outline-light"
                            style={{ minHeight: 40, padding: '0 12px', fontSize: 9 }}
                          >
                            Order Swatch
                          </button>
                        )}
                        {onRequestQuote && (
                          <button
                            type="button"
                            onClick={onRequestQuote}
                            className="luxury-btn-light"
                            style={{ minHeight: 40, padding: '0 12px', fontSize: 9 }}
                          >
                            Private Quote
                          </button>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.aside>
          </div>

          {/* Bottom floating thumbnail filmstrip */}
          <div className="cine-bottombar">
            <div className="cine-thumbs" role="tablist" aria-label="Interior scene thumbnails">
              {safeScenes.map((scene, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={scene.src + idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`cine-thumb${isActive ? ' is-active' : ''}`}
                  >
                    <div className="cine-thumb__frame">
                      <img src={scene.src} alt={scene.label} loading="lazy" />
                      {isActive && (
                        <motion.span
                          layoutId={`cine-thumb-bar-${mode}`}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="cine-thumb__indicator"
                        />
                      )}
                    </div>
                    <div className="cine-thumb__meta">
                      <span className="cine-thumb__index">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="cine-thumb__label">{scene.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="cine-nav-cluster">
              {mode === 'inline' && (
                <a href="#product-details-body" className="cine-scroll-cue hidden xl:inline-flex">
                  <ArrowDown className="w-3.5 h-3.5 text-[#D6AD62]" />
                  <span>Specifications</span>
                </a>
              )}
              <span className="cine-counter">
                {String(activeIdx + 1).padStart(2, '0')}
                <span>/</span>
                {String(safeScenes.length).padStart(2, '0')}
              </span>
              {safeScenes.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous interior scene"
                    onClick={() => goScene(-1)}
                    className="cine-arrow"
                  >
                    <ChevronLeft className="w-4 h-4 stroke-[1.6]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next interior scene"
                    onClick={() => goScene(1)}
                    className="cine-arrow"
                  >
                    <ChevronRight className="w-4 h-4 stroke-[1.6]" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Optional fullscreen portal launched from inline hero */}
      <AnimatePresence>
        {mode === 'inline' && portalOpen && (
          <CinematicFlooringShowcase
            mode="portal"
            title={title}
            category={category}
            sku={sku}
            subtitle={subtitle}
            material={material}
            finish={finish}
            thickness={thickness}
            dimensions={dimensions}
            priceRange={priceRange}
            highlights={highlights}
            colorNames={colorNames}
            scenes={safeScenes}
            initialSceneIndex={activeIdx}
            model3dUrl={model3dUrl}
            isDemo={isDemo}
            onClose={() => setPortalOpen(false)}
            onRequestQuote={onRequestQuote}
            onRequestSwatch={onRequestSwatch}
          />
        )}
      </AnimatePresence>

      {/* Interactive 360° Orbital & Surface Lighting Explorer */}
      <AnimatePresence>
        {orbitOpen && (
          <Orbital3DExplorer
            title={title}
            scenes={safeScenes}
            initialIdx={activeIdx}
            toneFilter={selectedToneIdx === 0 && !colorNames.length ? 'none' : activeTone.filterCss}
            model3dUrl={model3dUrl}
            onClose={() => setOrbitOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );

  if (mode === 'portal' && typeof document !== 'undefined') {
    return createPortal(
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        {content}
      </motion.div>,
      document.body
    );
  }

  return content;
}

/* ==========================================================================
   INTERACTIVE 360° MULTI-ANGLE ORBITAL & PERSPECTIVE SURFACE VIEWER
   Honest interactive perspective turntable & specular lighting inspector.
   ========================================================================== */

function Orbital3DExplorer({
  title,
  scenes,
  initialIdx,
  toneFilter,
  model3dUrl,
  isDemo = false,
  onClose,
}: {
  title: string;
  scenes: ShowcaseScene[];
  initialIdx: number;
  toneFilter: string;
  model3dUrl?: string;
  onClose: () => void;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const [angleDeg, setAngleDeg] = useState(0);
  const [tiltX, setTiltX] = useState(14);
  const [zoom, setZoom] = useState(1);
  const [autoOrbit, setAutoOrbit] = useState(!reduceMotion);
  const [moodIdx, setMoodIdx] = useState(0);
  const [specPos, setSpecPos] = useState({ x: 52, y: 42 });
  const dragRef = useRef<{ x: number; y: number; startAngle: number; startTilt: number } | null>(
    null
  );

  const mood = LIGHTING_MOODS[moodIdx];
  const sceneIdx =
    scenes.length > 0
      ? ((Math.floor(((angleDeg % 360) + 360) % 360 / (360 / scenes.length)) + initialIdx) %
          scenes.length)
      : 0;
  const activeScene = scenes[sceneIdx] ?? scenes[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!autoOrbit || reduceMotion) return;
    const id = window.setInterval(() => {
      setAngleDeg((prev) => (prev + 0.65) % 360);
    }, 32);
    return () => window.clearInterval(id);
  }, [autoOrbit, reduceMotion]);

  const handleDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    setAutoOrbit(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, startAngle: angleDeg, startTilt: tiltX };
  };

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpecPos({
      x: Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100)),
      y: Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100)),
    });
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setAngleDeg(dragRef.current.startAngle + dx * 0.45);
    setTiltX(Math.min(34, Math.max(-12, dragRef.current.startTilt - dy * 0.16)));
  };

  const handleUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const normalizedDeg = Math.round(((angleDeg % 360) + 360) % 360);
  const rotateY = Math.sin((angleDeg * Math.PI) / 180) * 16;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive 360° viewer for ${title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="cine-orbit-overlay"
    >
      {/* Top minimal chrome */}
      <div className="cine-topbar">
        <div>
          <p className="cine-eyebrow" style={{ marginBottom: 4 }}>
            {model3dUrl ? '3D Surface Asset Available' : 'Interactive 360° Perspective Explorer'}
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(1.25rem, 2.2vw, 1.85rem)',
              color: '#F7F0E5',
            }}
          >
            {title} — {activeScene?.label}
          </p>
        </div>

        <button type="button" onClick={onClose} aria-label="Exit 3D viewer" className="cine-close-btn">
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Perspective turntable slab */}
      <div
        className="cine-orbit-stage"
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
      >
        <div
          className="cine-orbit-slab-wrap"
          style={{
            transform: `rotateX(${tiltX}deg) rotateY(${rotateY}deg) scale(${zoom})`,
            transition: dragRef.current ? 'none' : 'transform 220ms ease-out',
          }}
        >
          <div className="cine-orbit-slab">
            <img
              src={activeScene?.src}
              alt={`${title} orbital angle ${normalizedDeg} degrees`}
              style={{ filter: `${toneFilter === 'none' ? '' : toneFilter} ${mood.filter}`.trim() }}
            />
            <div
              className="cine-orbit-specular"
              style={{
                background: mood.tint,
                ['--sx' as string]: `${specPos.x}%`,
                ['--sy' as string]: `${specPos.y}%`,
              }}
            />
            <div className="cine-orbit-edge-glow" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Bottom lighting & orbital controls */}
      <div className="cine-orbit-controls">
        <div className="cine-orbit-group">
          {LIGHTING_MOODS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMoodIdx(idx)}
              className={`cine-orbit-chip${idx === moodIdx ? ' is-active' : ''}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <span className="cine-orbit-note">
          Drag horizontally to cycle angles · Tilt vertically ·{' '}
          {model3dUrl
            ? `GLB ready`
            : 'Multi-angle photographic preview'}
        </span>

        <div className="cine-orbit-group">
          <button
            type="button"
            onClick={() => setAutoOrbit((v) => !v)}
            className="cine-orbit-chip"
            aria-pressed={autoOrbit}
          >
            {autoOrbit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <span className="cine-orbit-degree">{String(normalizedDeg).padStart(3, '0')}°</span>
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
            className="cine-orbit-chip"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.25).toFixed(2))))}
            className="cine-orbit-chip"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Reset perspective"
            onClick={() => {
              setAngleDeg(0);
              setTiltX(14);
              setZoom(1);
            }}
            className="cine-orbit-chip"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
