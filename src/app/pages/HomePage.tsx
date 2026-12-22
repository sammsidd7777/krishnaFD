import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Compass,
  Layers,
  MapPin,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  useGetPublicCategoriesQuery,
  useGetPublicProductsQuery,
  useGetPublicProjectsQuery,
} from '../../store/api/baseApi';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_PRODUCTS,
  FALLBACK_PROJECTS,
} from '../../data/fallbackCatalog';
import { DEMO_ASSETS, getOptimizedImageSources } from '../../data/demoAssets';
import { ShowroomImage } from '../components/common/ShowroomImage';
import { useAppDispatch } from '../../store';
import { openLeadPopup, openMeasurementModal } from '../../store/slices/uiSlice';
import {
  CategoryCard,
  ConsultationBanner,
  ProductCard,
  SectionHeading,
} from '../components/design-system/LuxuryUI';
import {
  AnimatedStat,
  CurtainImage,
  EditorialReveal,
  LUXURY_EASE,
  MagneticWrap,
  ParallaxImage,
  RevealLine,
} from '../components/motion/LuxuryMotion';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { businessContact } from '../../config/businessContact';

const HERO_SLIDES = [
  {
    id: 'parisian-luxury',
    eyebrow: 'Krishna Enterprises · New Delhi · Est. 2010',
    line1: 'Surfaces of Quiet',
    emphasis: 'Architectural Distinction',
    subtitle:
      'Curated woven carpets, European engineered oak, stone-core SPC, and bespoke flooring crafted for enduring residential and commercial interiors.',
    image: DEMO_ASSETS.heroParisianLiving.src,
    fallback: DEMO_ASSETS.heroParisianLiving.fallbackSrc,
    alt: DEMO_ASSETS.heroParisianLiving.alt,
    caption: 'Illustrative Architectural Living Room Concept',
    swatch: DEMO_ASSETS.architecturalTimberShadows.src,
    swatchName: 'Architectural Surfaces',
    swatchSub: 'Curated Material Library',
    swatchLink: '/collections',
  },
  {
    id: 'quiet-luxury',
    eyebrow: 'Signature Carpets & Hospitality',
    line1: 'Acoustic Precision',
    emphasis: 'Under Every Step',
    subtitle:
      'Heavy-duty modular carpet tiles, hand-tufted wool rugs, and woven Axminster textiles engineered for grand residences, banquets, and executive spaces.',
    image: DEMO_ASSETS.heroLuxuryLiving.src,
    fallback: DEMO_ASSETS.heroLuxuryLiving.fallbackSrc,
    alt: DEMO_ASSETS.heroLuxuryLiving.alt,
    caption: 'Illustrative Living Room Rug Concept',
    swatch: DEMO_ASSETS.spcWarmLiving.src,
    swatchName: 'Hand-Tufted Wool',
    swatchSub: 'Luxury Carpet Collection',
    swatchLink: '/collections/product/hand-tufted-carpet',
  },
  {
    id: 'private-residences',
    eyebrow: 'Bespoke European Timber',
    line1: 'Warmth, Texture &',
    emphasis: 'Timeless Proportion',
    subtitle:
      'From hand-tufted wool rugs to warm solid hardwoods, every finish is selected through physical swatches and tailored guidance.',
    image: DEMO_ASSETS.naturalOakLiving.src,
    fallback: DEMO_ASSETS.naturalOakLiving.fallbackSrc,
    alt: DEMO_ASSETS.naturalOakLiving.alt,
    caption: 'Illustrative European Oak Living Concept',
    swatch: DEMO_ASSETS.engineeredWoodPlank.src,
    swatchName: 'Natural Oak Plank',
    swatchSub: 'Engineered Wood Collection',
    swatchLink: '/collections/product/engineered-wood-flooring',
  },
];

const EXPERTISE_PILLARS = [
  {
    index: '01',
    title: 'Hospitality & Banquets',
    text: 'Woven wool-nylon Axminster broadloom and corridor textiles engineered for acoustic calm under heavy footfall.',
  },
  {
    index: '02',
    title: 'Corporate Workplaces',
    text: 'Modular 50×50cm carpet tiles designed for raised-floor access, sound dampening, and understated architectural order.',
  },
  {
    index: '03',
    title: 'Private Residences',
    text: 'Hand-tufted rugs, European oak engineered planks, and velvet bedroom broadloom curated around natural daylight.',
  },
];

const SERVICE_STEPS = [
  {
    number: '01',
    title: 'Material Consultation',
    description:
      'We study your architectural drawings, footfall demands, acoustic profile, and lighting to shortlist suitable surfaces.',
  },
  {
    number: '02',
    title: 'Physical Swatch Review',
    description:
      'Evaluate authentic pile weights, timber grain, sheen, and undertones inside your actual room before committing.',
  },
  {
    number: '03',
    title: 'Precision Measurement & Planning',
    description:
      'Accurate area calculations, seam mapping, and realistic wastage allowances keep ordering transparent and efficient.',
  },
  {
    number: '04',
    title: 'Supply & Installation Coordination',
    description:
      'Structured dispatch across India with specialist installation coordination agreed clearly per project scope.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Layers,
    title: 'Curated Specification Range',
    text: 'Hand-picked carpets, engineered timber, SPC, vinyl, bamboo, and exterior decking across distinct architectural budgets.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Trade Heritage',
    text: 'Active GST-registered proprietorship since 1 February 2010, serving homeowners, architects, and hospitality teams.',
  },
  {
    icon: Ruler,
    title: 'Honest Technical Guidance',
    text: 'Clear material comparisons covering wear layers, backing types, Indian climate stability, and realistic wastage.',
  },
  {
    icon: Compass,
    title: 'End-to-End Project Support',
    text: 'From digital room preview and multi-room estimates to physical samples and timely site dispatch.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Working with Krishna Enterprises for our 14,500 sq ft corporate floor in Cyber City was seamless. Their modular acoustic carpet tiles dramatically softened workspace noise while preserving effortless underfloor access.',
    author: 'Rohan Mehra',
    role: 'Workplace Projects Lead',
    location: 'Gurugram',
  },
  {
    quote:
      'They coordinated physical swatches for European oak engineered flooring and velvet broadloom within 48 hours. Clear specification sheets, zero guesswork, and dependable delivery right on our handover schedule.',
    author: 'Ananya Kapoor',
    role: 'Interior Architect',
    location: 'New Delhi',
  },
  {
    quote:
      'For our banquet refurbishment we required high-density wool-nylon Axminster carpets. Krishna Enterprises guided us through pile height, underlay selection, and bulk supply with complete transparency.',
    author: 'Vikramaditya Singh',
    role: 'Hospitality Director',
    location: 'Jaipur',
  },
];

export function HomePage() {
  const dispatch = useAppDispatch();
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const collectionRailRef = useRef<HTMLDivElement>(null);
  const heroTouchX = useRef<number | null>(null);

  const [heroIdx, setHeroIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { data: catRes } = useGetPublicCategoriesQuery();
  const { data: prodRes } = useGetPublicProductsQuery({ limit: 40 });
  const { data: projRes } = useGetPublicProjectsQuery();

  const categories: any[] = useMemo(() => {
    const api = Array.isArray(catRes?.data) ? catRes.data : [];
    return api.length > 0 ? api : FALLBACK_CATEGORIES;
  }, [catRes]);

  const products: any[] = useMemo(() => {
    const api = Array.isArray(prodRes?.data) ? prodRes.data : [];
    return api.length > 0 ? api : FALLBACK_PRODUCTS;
  }, [prodRes]);

  const projects: any[] = useMemo(() => {
    const api = Array.isArray(projRes?.data) ? projRes.data : [];
    return api.length > 0 ? api : FALLBACK_PROJECTS;
  }, [projRes]);

  const featuredProducts = useMemo(() => {
    const featured = products.filter((p) => p.isFeatured);
    return (featured.length >= 3 ? featured : products).slice(0, 6);
  }, [products]);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroContentY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.78], [1, 0.15]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const scrollRail = (direction: -1 | 1) => {
    const rail = collectionRailRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * Math.max(320, rail.clientWidth * 0.72), behavior: 'smooth' });
  };

  const activeSlide = HERO_SLIDES[heroIdx];
  const activeQuote = TESTIMONIALS[testimonialIdx];

  return (
    <main className="bg-[#F7F0E5] text-[#35251C] overflow-x-clip">
      {/* ===================================================================
          1. CINEMATIC FULL-SCREEN HERO
         =================================================================== */}
      <section
        ref={heroRef}
        aria-label="Krishna Enterprises Digital Showroom Hero"
        onTouchStart={(e) => {
          heroTouchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (heroTouchX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? heroTouchX.current) - heroTouchX.current;
          heroTouchX.current = null;
          if (Math.abs(delta) > 48) {
            setHeroIdx((i) =>
              delta < 0
                ? (i + 1) % HERO_SLIDES.length
                : (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
            );
          }
        }}
        className="relative w-full min-h-[100svh] bg-[#17130F] text-[#F7F0E5] flex flex-col justify-end overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.05, ease: LUXURY_EASE }}
            style={reduceMotion || isMobileView ? undefined : { y: heroImgY }}
            className="absolute inset-0 will-change-transform"
          >
            {(() => {
              const opt = getOptimizedImageSources(activeSlide.image);
              const heroImg = (
                <motion.img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  loading="eager"
                  fetchPriority="high"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied && activeSlide.fallback) {
                      img.dataset.fallbackApplied = '1';
                      img.src = activeSlide.fallback;
                    }
                  }}
                  initial={reduceMotion ? { scale: 1 } : { scale: 1.07 }}
                  animate={{ scale: 1.01 }}
                  transition={{ duration: reduceMotion ? 0 : 7.5, ease: 'linear' }}
                  className="h-full w-full object-cover object-[center_58%] brightness-[1.0] contrast-[1.06] saturate-[1.08]"
                />
              );
              return opt ? (
                <picture className="contents">
                  {opt.avifSrc && <source srcSet={opt.avifSrc} type="image/avif" />}
                  <source srcSet={opt.webpSrcSet} type="image/webp" sizes="100vw" />
                  {heroImg}
                </picture>
              ) : (
                heroImg
              );
            })()}
            {/* Subtle dark overlay positioned only behind text for crisp readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/68 via-transparent to-[#17130F]/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#17130F]/72 via-[#17130F]/24 to-transparent" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 62% 55% at 72% 48%, rgba(214, 173, 98, 0.14), transparent 70%)',
              }}
            />
          </motion.div>
        </AnimatePresence>

        <motion.div
          style={reduceMotion || isMobileView ? undefined : { y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-10 lg:px-14 pt-28 sm:pt-36 pb-16 sm:pb-24"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${activeSlide.id}`}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduceMotion ? 0 : 0.72, ease: LUXURY_EASE }}
              className="max-w-4xl space-y-6"
            >
              <p className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6AD62]">
                <span className="h-px w-10 bg-[#D6AD62]" aria-hidden="true" />
                {activeSlide.eyebrow}
              </p>

              <h1
                className="text-[clamp(2.45rem,8.4vw,6.8rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#F7F0E5] drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)]"
                style={{ fontFamily: 'var(--serif)' }}
              >
                <span className="block">{activeSlide.line1}</span>
                <span className="block italic text-[#D8C5A5]">{activeSlide.emphasis}</span>
              </h1>

              <p className="max-w-xl text-xs sm:text-sm md:text-[15px] text-[#F7F0E5]/78 leading-[1.85] font-light">
                {activeSlide.subtitle}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <MagneticWrap>
                  <Link to="/collections" className="luxury-btn-light">
                    Explore Collections
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </MagneticWrap>
                <MagneticWrap>
                  <a href="#our-craft" className="luxury-btn-outline-light">
                    Discover Our Craft
                  </a>
                </MagneticWrap>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Subtle Floating Material Preview Card (Desktop) */}
          <Link
            to={activeSlide.swatchLink}
            className="hidden lg:flex items-center gap-4 border border-[#D6AD62]/38 bg-[#17130F]/56 backdrop-blur-lg p-3.5 max-w-[290px] ml-auto -mt-28 hover:border-[#D6AD62] transition-all duration-300 group"
          >
            <ShowroomImage
              src={activeSlide.swatch}
              alt={activeSlide.swatchName}
              className="h-16 w-16 object-cover shrink-0 border border-[#F7F0E5]/15"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[8.5px] uppercase tracking-[0.24em] text-[#D6AD62]">
                Featured Surface
              </p>
              <p
                className="text-lg text-[#F7F0E5] leading-tight truncate"
                style={{ fontFamily: 'var(--serif)' }}
              >
                {activeSlide.swatchName}
              </p>
              <p className="text-[10px] text-[#F7F0E5]/65 truncate">
                {activeSlide.swatchSub}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#D6AD62] shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Bottom Chrome: Scroll Indicator + Slide Controls */}
        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-14 pb-8 flex items-center justify-between gap-6 border-t border-[#F7F0E5]/12 pt-5">
          <a
            href="#collections"
            className="inline-flex items-center gap-3 text-[9.5px] uppercase tracking-[0.26em] text-[#F7F0E5]/75 hover:text-[#D6AD62] transition"
          >
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#D6AD62]" />
            </motion.span>
            <span>Scroll to Explore</span>
          </a>

          <div className="hidden md:block text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/60">
            {activeSlide.caption}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono tracking-[0.2em] text-[#F7F0E5]/85">
              {String(heroIdx + 1).padStart(2, '0')}
              <span className="mx-1 text-[#D6AD62]">/</span>
              {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show hero slide ${idx + 1}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`h-[2px] transition-all duration-500 cursor-pointer ${
                    heroIdx === idx
                      ? 'w-9 bg-[#D6AD62]'
                      : 'w-4 bg-[#F7F0E5]/35 hover:bg-[#F7F0E5]/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. ANIMATED HERITAGE STATISTICS BAND
         =================================================================== */}
      <section
        aria-label="Krishna Enterprises Key Figures"
        className="showroom-surface-dark text-[#F7F0E5] border-b border-[#D6AD62]/20"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-14 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#F7F0E5]/12">
          <div className="lg:pr-8 space-y-1.5">
            <p
              className="text-4xl sm:text-5xl text-[#D6AD62] font-normal"
              style={{ fontFamily: 'var(--serif)' }}
            >
              <AnimatedStat value={16} suffix="+" />
            </p>
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/65">
              Years in Flooring · Since 2010
            </p>
          </div>
          <div className="lg:px-8 space-y-1.5">
            <p
              className="text-4xl sm:text-5xl text-[#F7F0E5] font-normal"
              style={{ fontFamily: 'var(--serif)' }}
            >
              <AnimatedStat value={categories.length || 12} suffix="+" />
            </p>
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/65">
              Curated Material Collections
            </p>
          </div>
          <div className="lg:px-8 space-y-1.5">
            <p
              className="text-4xl sm:text-5xl text-[#F7F0E5] font-normal"
              style={{ fontFamily: 'var(--serif)' }}
            >
              <AnimatedStat value={48} suffix="h" />
            </p>
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/65">
              Typical Swatch Dispatch Target
            </p>
          </div>
          <div className="lg:pl-8 space-y-1.5">
            <p
              className="text-4xl sm:text-5xl text-[#F7F0E5] font-normal"
              style={{ fontFamily: 'var(--serif)' }}
            >
              <AnimatedStat value={100} suffix="%" />
            </p>
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#F7F0E5]/65">
              GST-Registered Trade Supply
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. HORIZONTAL EDITORIAL COLLECTIONS GALLERY
         =================================================================== */}
      <section
        id="collections"
        className="py-24 sm:py-32 bg-[#F7F0E5] border-b border-[#D8C5A5]/60"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
            <SectionHeading
              eyebrow="Architectural Material Gallery"
              title="Curated Collections"
              description="Explore wool-nylon carpets, engineered timber, rigid-core SPC, luxury vinyl, bamboo, and exterior surfaces tailored for refined spaces."
            />
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll collections left"
                className="flex h-11 w-11 items-center justify-center border border-[#35251C]/25 text-[#35251C] hover:border-[#D6AD62] hover:bg-[#35251C] hover:text-[#F7F0E5] transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll collections right"
                className="flex h-11 w-11 items-center justify-center border border-[#35251C]/25 text-[#35251C] hover:border-[#D6AD62] hover:bg-[#35251C] hover:text-[#F7F0E5] transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </button>
              <Link to="/collections" className="luxury-btn-outline-dark ml-2">
                All Collections
              </Link>
            </div>
          </div>

          <div
            ref={collectionRailRef}
            className="luxury-swipe-rail gap-4 sm:gap-5 pb-4 -mx-6 px-6 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0"
          >
            {categories.map((cat, idx) => (
              <div
                key={cat._id || cat.slug}
                className="w-[78vw] sm:w-[44vw] lg:w-[29vw] xl:w-[340px] shrink-0"
              >
                <CategoryCard category={cat} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. FEATURED PRODUCTS SHOWCASE
         =================================================================== */}
      <section className="py-24 sm:py-32 bg-[#FAF5EC] border-b border-[#D8C5A5]/60">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Signature Specifications"
              title="Featured Products"
              description="Each surface is documented with material composition, finish, available tones, and multi-angle texture imagery."
            />
            <Link
              to="/collections"
              className="group inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#35251C] border-b border-[#D6AD62] pb-1.5 self-start md:self-auto"
            >
              Browse Full Catalogue
              <ArrowRight className="w-3.5 h-3.5 text-[#D6AD62] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="md:hidden mb-4 text-[9.5px] uppercase tracking-[0.24em] text-[#5E604C]">
            Swipe to explore finishes →
          </p>
          <div className="luxury-swipe-rail gap-5 -mx-6 px-6 pb-3 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7 lg:gap-9 md:overflow-visible">
            {featuredProducts.map((product, idx) => (
              <div key={product._id} className="w-[82vw] sm:w-[68vw] md:w-auto">
                <EditorialReveal delay={Math.min(idx * 0.05, 0.2)}>
                  <ProductCard
                    product={product}
                    onEnquire={() =>
                      dispatch(
                        openLeadPopup({
                          interestedProduct: product._id,
                          interestedProductName: product.name,
                          interestedCategory: product.category?.name,
                          sourcePage: '/',
                        })
                      )
                    }
                  />
                </EditorialReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. OUR EXPERTISE — EDITORIAL STORYTELLING
         =================================================================== */}
      <section id="our-craft" className="py-24 sm:py-32 showroom-surface-beige border-b border-[#D8C5A5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5E604C]">
              <span className="h-px w-8 bg-[#D6AD62]" aria-hidden="true" />
              Our Expertise
            </p>
            <h2
              className="text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.025em] leading-[1.06] text-[#35251C]"
              style={{ fontFamily: 'var(--serif)' }}
            >
              <RevealLine>Every remarkable room</RevealLine>
              <RevealLine delay={0.1} className="italic text-[#5E604C]">
                begins at the floor plane.
              </RevealLine>
            </h2>
            <p className="text-sm text-[#4C3B31] leading-[1.9] font-light max-w-xl">
              Since 2010, Krishna Enterprises has guided homeowners, interior architects, and
              commercial project leads through material sourcing — prioritizing natural tone,
              acoustic performance, dimensional stability, and long-term durability over fleeting
              trends.
            </p>

            <div className="divide-y divide-[#35251C]/12 pt-4 border-t border-[#35251C]/12">
              {EXPERTISE_PILLARS.map((item) => (
                <div key={item.index} className="py-5 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 text-[10px] font-mono tracking-[0.2em] text-[#5E604C]">
                    {item.index}
                  </span>
                  <div className="col-span-10 space-y-1.5">
                    <h3
                      className="text-2xl font-normal text-[#35251C]"
                      style={{ fontFamily: 'var(--serif)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#635043] leading-[1.75] font-light">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <CurtainImage
              src={DEMO_ASSETS.carpetTextureCloseup.src}
              alt={DEMO_ASSETS.carpetTextureCloseup.alt}
              className="col-span-7 aspect-[3/4]"
            />
            <CurtainImage
              src={DEMO_ASSETS.flooringMaterialSamples.src}
              alt={DEMO_ASSETS.flooringMaterialSamples.alt}
              className="col-span-5 aspect-[3/4] mb-12"
              delay={0.14}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          6. SERVICES & PROCESS
         =================================================================== */}
      <section className="py-24 sm:py-32 bg-[#F7F0E5] border-b border-[#D8C5A5]/60">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <SectionHeading
              eyebrow="Services"
              title="Thoughtful Guidance, First Measure to Final Fit"
              description="From swatch shortlisting and wastage planning to dispatch and installation coordination, our advisory process removes uncertainty."
            />
            <div className="flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => dispatch(openMeasurementModal())}
                className="luxury-btn-primary"
              >
                Book Site Measurement
              </button>
              <Link to="/services" className="luxury-btn-outline-dark">
                View All Services
              </Link>
            </div>
            <CurtainImage
              src={DEMO_ASSETS.bedroomFlooring.src}
              alt={DEMO_ASSETS.bedroomFlooring.alt}
              className="aspect-[16/10] w-full mt-4"
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-[#35251C]/14 border-y border-[#35251C]/14">
            {SERVICE_STEPS.map((step, idx) => (
              <EditorialReveal
                key={step.number}
                delay={idx * 0.06}
                className="py-8 sm:py-10 grid grid-cols-12 gap-4 items-start group"
              >
                <span className="col-span-2 text-xs font-mono tracking-[0.2em] text-[#D6AD62] pt-1.5">
                  {step.number}
                </span>
                <div className="col-span-9 space-y-2.5">
                  <h3
                    className="text-3xl font-normal tracking-[-0.015em] text-[#35251C] group-hover:text-[#5E604C] transition-colors"
                    style={{ fontFamily: 'var(--serif)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#635043] leading-[1.8] font-light max-w-lg">
                    {step.description}
                  </p>
                </div>
                <span className="col-span-1 flex justify-end pt-2">
                  <Check className="w-4 h-4 text-[#D6AD62] stroke-[1.5]" />
                </span>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          7. WHY CHOOSE US
         =================================================================== */}
      <section className="py-24 sm:py-28 bg-[#FAF5EC] border-b border-[#D8C5A5]/60">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeading
            eyebrow="Why Krishna Enterprises"
            title="Built on Material Integrity"
            align="center"
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, text }, idx) => (
              <EditorialReveal
                key={title}
                delay={idx * 0.07}
                className="border-t border-[#D6AD62] pt-7 space-y-4"
              >
                <Icon className="w-5 h-5 text-[#5E604C] stroke-[1.4]" />
                <h3
                  className="text-2xl font-normal text-[#35251C] leading-[1.2]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  {title}
                </h3>
                <p className="text-xs text-[#635043] leading-[1.8] font-light">{text}</p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          8. FEATURED PROJECTS PORTFOLIO (Dark Architectural Gallery)
         =================================================================== */}
      <section className="py-24 sm:py-32 showroom-surface-dark text-[#F7F0E5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <SectionHeading
              eyebrow="Architectural Portfolio"
              title="Showcase Concepts"
              description="Illustrative residential, hospitality, corporate, and outdoor flooring studies. Verified Krishna Enterprises client installations will be added here as photography is uploaded."
              dark
            />
            <Link to="/portfolio" className="luxury-btn-outline-light self-start md:self-auto">
              View All Projects <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="md:hidden mb-4 text-[9.5px] uppercase tracking-[0.24em] text-[#D6AD62]">
            Swipe to explore concepts →
          </p>
          <div className="luxury-swipe-rail gap-5 -mx-6 px-6 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7 md:overflow-visible">
            {projects.slice(0, 3).map((project, idx) => {
              const cover =
                project.afterImages?.[0] ||
                project.images?.[0] ||
                DEMO_ASSETS.architecturalProjectGallery.src;
              return (
                <div key={project._id} className="w-[80vw] sm:w-[64vw] md:w-auto">
                <EditorialReveal delay={idx * 0.06}>
                  <Link
                    to="/portfolio"
                    data-cursor="PROJECT"
                    className="group block space-y-5"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#35251C]">
                      <ShowroomImage
                        src={cover}
                        fallbackSrc={DEMO_ASSETS.architecturalProjectGallery.fallbackSrc}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 text-[10px] font-mono tracking-[0.22em] text-[#F7F0E5]/90 bg-[#17130F]/65 px-2.5 py-1">
                        0{idx + 1}
                      </span>
                      {project.isDemo && (
                        <span className="absolute bottom-4 left-4 bg-[#17130F]/82 border border-[#D6AD62]/45 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.22em] text-[#D8C5A5]">
                          Illustrative Demo Concept
                        </span>
                      )}
                    </div>
                    <div className="space-y-2 border-b border-[#F7F0E5]/12 pb-5">
                      <div className="flex items-center justify-between text-[9.5px] uppercase tracking-[0.24em] text-[#D6AD62]">
                        <span>{project.category}</span>
                        <span className="inline-flex items-center gap-1 text-[#92947A]">
                          <MapPin className="w-3 h-3 text-[#D6AD62]" /> {project.location}
                        </span>
                      </div>
                      <h3
                        className="text-2xl sm:text-3xl font-normal text-[#F7F0E5] group-hover:text-[#D6AD62] transition-colors"
                        style={{ fontFamily: 'var(--serif)' }}
                      >
                        {project.title}
                      </h3>
                      {project.carpetOrFlooringType && (
                        <p className="text-xs text-[#F7F0E5]/58 font-light">
                          {project.carpetOrFlooringType}
                        </p>
                      )}
                    </div>
                  </Link>
                </EditorialReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          9. INTERACTIVE ROOM VISUALIZER SPOTLIGHT
         =================================================================== */}
      <section className="py-24 sm:py-32 bg-[#FAF5EC] border-b border-[#D8C5A5]/60">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 relative">
            <ParallaxImage
              src={DEMO_ASSETS.spcChevronLounge.src}
              alt={DEMO_ASSETS.spcChevronLounge.alt}
              className="aspect-[16/11] w-full"
              strength={34}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.22em] text-[#635043]">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D6AD62]" />
                On-Device Segmentation &amp; Perspective Mapping
              </span>
              <span>Photos Stay Private on Your Device</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Digital Room Studio"
              title="Preview Flooring in Your Own Space"
              description="Upload a room photograph, select a carpet finish, refine the floor plane with perspective controls, compare before and after, and download your preview — processed privately inside your browser."
            />

            <ol className="space-y-3 pt-2 text-xs text-[#4C3B31] border-t border-[#D8C5A5]/70">
              {[
                'Upload your room photo or test a curated sample interior',
                'Select any carpet style and adjust realistic texture scale',
                'Review automatic or manual floor boundaries with brush protection',
                'Compare before/after, download PNG, and request a quotation',
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-3 pt-2">
                  <span className="font-mono text-[10px] text-[#D6AD62] pt-0.5">0{i + 1}</span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <MagneticWrap>
                <Link to="/visualize" className="luxury-btn-primary">
                  Launch Room Visualizer
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </Link>
              </MagneticWrap>
              <Link to="/carpet-calculator" className="luxury-btn-outline-dark">
                Carpet Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          10. BEFORE & AFTER TRANSFORMATION GALLERY (Restored!)
         =================================================================== */}
      <BeforeAfterGallery />

      {/* ===================================================================
          11. CUSTOMER TESTIMONIALS (Minimal Editorial Quote Stage)
         =================================================================== */}
      <section className="py-24 sm:py-32 showroom-surface-beige border-y border-[#D8C5A5]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-10 text-center space-y-10">
          <p className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5E604C]">
            <span className="h-px w-8 bg-[#D6AD62]" aria-hidden="true" />
            Client Voices
            <span className="h-px w-8 bg-[#D6AD62]" aria-hidden="true" />
          </p>

          <div className="min-h-[200px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeQuote.author}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease: LUXURY_EASE }}
                className="space-y-8"
              >
                <p
                  className="text-2xl sm:text-3xl md:text-4xl font-normal italic leading-[1.35] text-[#35251C] tracking-[-0.01em]"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  &ldquo;{activeQuote.quote}&rdquo;
                </p>
                <footer className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#35251C]">
                    {activeQuote.author}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#635043]">
                    {activeQuote.role} · {activeQuote.location}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() =>
                setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              className="flex h-10 w-10 items-center justify-center border border-[#35251C]/22 text-[#35251C] hover:border-[#D6AD62] hover:bg-[#35251C] hover:text-[#F7F0E5] transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author}
                  type="button"
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => setTestimonialIdx(idx)}
                  className={`h-[2px] transition-all cursor-pointer ${
                    testimonialIdx === idx ? 'w-8 bg-[#35251C]' : 'w-4 bg-[#35251C]/25'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
              className="flex h-10 w-10 items-center justify-center border border-[#35251C]/22 text-[#35251C] hover:border-[#D6AD62] hover:bg-[#35251C] hover:text-[#F7F0E5] transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================
          12. ABOUT US / SHOWROOM HERITAGE
         =================================================================== */}
      <section className="py-24 sm:py-32 bg-[#F7F0E5]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <SectionHeading
              eyebrow="About Krishna Enterprises"
              title="A New Delhi Flooring House Since 2010"
              description="Rooted in South Delhi, we source architectural carpets and hard surfaces from trusted manufacturers and help discerning clients select with clarity and confidence."
            />
            <div className="grid grid-cols-2 gap-6 py-5 border-y border-[#D8C5A5] text-xs">
              <div>
                <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#5E604C]">Showroom</p>
                <p className="mt-1.5 text-[#35251C] leading-relaxed">
                  {businessContact.shortAddress}
                </p>
              </div>
              <div>
                <p className="text-[9.5px] uppercase tracking-[0.22em] text-[#5E604C]">Hours</p>
                <p className="mt-1.5 text-[#35251C] leading-relaxed">
                  {businessContact.workingHoursShort}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3.5 items-center">
              <Link to="/about" className="luxury-btn-primary">
                Our Story <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/contact" className="luxury-btn-outline-dark">
                Visit Showroom
              </Link>
            </div>
            <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#635043]">
              <Award className="w-3.5 h-3.5 text-[#D6AD62]" />
              GSTIN Verified · {businessContact.gstin}
            </p>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <ParallaxImage
              src={DEMO_ASSETS.heroModernApartment.src}
              alt={DEMO_ASSETS.heroModernApartment.alt}
              className="aspect-[16/11] w-full"
              strength={30}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================
          13. PRIVATE CONSULTATION & CONTACT CTA
         =================================================================== */}
      <ConsultationBanner onOpenQuote={() => dispatch(openLeadPopup({ sourcePage: '/' }))} />
    </main>
  );
}
