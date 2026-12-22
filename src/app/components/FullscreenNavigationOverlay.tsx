import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Phone, Search, X } from 'lucide-react';
import brandLogo from '../../assets/krishna-logo.png';
import { useGetPublicCategoriesQuery, useGetPublicProjectsQuery } from '../../store/api/baseApi';
import { FALLBACK_CATEGORIES, FALLBACK_PROJECTS } from '../../data/fallbackCatalog';
import { DEMO_ASSETS } from '../../data/demoAssets';
import { useAppDispatch } from '../../store';
import { openLeadPopup, openMeasurementModal } from '../../store/slices/uiSlice';
import { businessContact, createPhoneHref } from '../../config/businessContact';
import { LUXURY_EASE } from './motion/LuxuryMotion';

interface NavMenuItem {
  id: string;
  index: string;
  label: string;
  to: string;
  image: string;
  caption: string;
}

export function FullscreenNavigationOverlay({
  open,
  onClose,
  onOpenSearch,
}: {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}) {
  const location = useLocation();
  const dispatch = useAppDispatch();

  const { data: catRes } = useGetPublicCategoriesQuery();
  const { data: projRes } = useGetPublicProjectsQuery();

  const categories: any[] = useMemo(() => {
    const api = Array.isArray(catRes?.data) ? catRes.data : [];
    return api.length > 0 ? api : FALLBACK_CATEGORIES;
  }, [catRes]);

  const projects: any[] = useMemo(() => {
    const api = Array.isArray(projRes?.data) ? projRes.data : [];
    return api.length > 0 ? api : FALLBACK_PROJECTS;
  }, [projRes]);

  const findCatImg = (slug: string, fallback: string) => {
    const found = categories.find((c) => c.slug === slug);
    return found?.coverImage || found?.image || fallback;
  };

  const menuItems: NavMenuItem[] = useMemo(
    () => [
      {
        id: 'home',
        index: '01',
        label: 'Showroom',
        to: '/',
        image: DEMO_ASSETS.heroLuxuryLiving.src,
        caption: 'Curated Carpets & Architectural Flooring',
      },
      {
        id: 'collections',
        index: '02',
        label: 'Collections',
        to: '/collections',
        image: findCatImg('wall-to-wall-carpets', DEMO_ASSETS.luxuryCarpetCollection.src),
        caption: 'Carpets, Timber, Vinyl, SPC & Turf',
      },
      {
        id: 'services',
        index: '03',
        label: 'Services',
        to: '/services',
        image: DEMO_ASSETS.flooringMaterialSamples.src,
        caption: 'Material Advisory, Sizing & Installation Coordination',
      },
      {
        id: 'projects',
        index: '04',
        label: 'Projects',
        to: '/portfolio',
        image: projects[0]?.afterImages?.[0] || DEMO_ASSETS.architecturalProjectGallery.src,
        caption: 'Architectural Studies & Portfolio',
      },
      {
        id: 'visualizer',
        index: '05',
        label: 'Room Visualizer',
        to: '/visualize',
        image: DEMO_ASSETS.spcChevronLounge.src,
        caption: 'Preview Flooring Directly in Your Room',
      },
      {
        id: 'calculator',
        index: '06',
        label: 'Carpet Calculator',
        to: '/carpet-calculator',
        image: DEMO_ASSETS.studioCarpetTiles.src,
        caption: 'Multi-Room Area, Wastage & Quotation Estimator',
      },
      {
        id: 'about',
        index: '07',
        label: 'About Us',
        to: '/about',
        image: DEMO_ASSETS.handTuftedRug.src,
        caption: 'Krishna Enterprises · Est. 1 February 2010',
      },
      {
        id: 'contact',
        index: '08',
        label: 'Contact',
        to: '/contact',
        image: DEMO_ASSETS.bedroomFlooring.src,
        caption: `${businessContact.shortAddress} · ${businessContact.phoneDisplay}`,
      },
    ],
    [categories, projects]
  );

  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (!open) return;
    const match = menuItems.find((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    );
    setActiveId(match?.id || 'home');
  }, [open, location.pathname, menuItems]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const activeItem = menuItems.find((m) => m.id === activeId) || menuItems[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Showroom Navigation Menu"
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] flex flex-col showroom-surface-dark text-[#F7F0E5] overflow-hidden"
        >
          {/* Top Bar */}
          <div className="shrink-0 w-full max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between border-b border-[#F7F0E5]/10">
            <Link to="/" onClick={onClose} className="inline-flex items-center gap-3">
              <img
                src={brandLogo}
                alt="Krishna Enterprises"
                className="h-8 w-auto object-contain brightness-0 invert"
              />
              <span
                className="text-lg tracking-[0.06em] hidden sm:inline"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Krishna Enterprises
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                aria-label="Search showroom"
                className="p-2 text-[#F7F0E5]/75 hover:text-[#D6AD62] transition cursor-pointer"
              >
                <Search className="w-4 h-4 stroke-[1.6]" />
              </button>
              <a
                href={createPhoneHref()}
                aria-label="Call showroom"
                className="hidden sm:inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#F7F0E5]/75 hover:text-[#D6AD62] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6AD62]" />
                {businessContact.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex items-center gap-2 border border-[#F7F0E5]/25 px-3.5 py-2 text-[9px] uppercase tracking-[0.24em] hover:border-[#D6AD62] hover:text-[#D6AD62] transition cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 min-h-0 max-w-[1480px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch overflow-y-auto">
            {/* Navigation List */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <nav aria-label="Full-screen menu" className="divide-y divide-[#F7F0E5]/10">
                {menuItems.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 + idx * 0.035,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        to={item.to}
                        onMouseEnter={() => setActiveId(item.id)}
                        onFocus={() => setActiveId(item.id)}
                        onClick={onClose}
                        className="group flex items-baseline justify-between py-3.5 sm:py-4 transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span
                            className={`text-[10px] tracking-[0.24em] font-mono transition-colors ${
                              isActive ? 'text-[#D6AD62]' : 'text-[#F7F0E5]/35'
                            }`}
                          >
                            {item.index}
                          </span>
                          <span
                            className={`text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.02em] transition-all duration-300 ${
                              isActive
                                ? 'text-[#F7F0E5] translate-x-2 italic'
                                : 'text-[#F7F0E5]/58 group-hover:text-[#F7F0E5]'
                            }`}
                            style={{ fontFamily: 'var(--serif)' }}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-all duration-300 ${
                            isActive
                              ? 'text-[#D6AD62] opacity-100 translate-x-0'
                              : 'text-[#F7F0E5]/30 opacity-0 -translate-x-2 group-hover:opacity-80 group-hover:translate-x-0'
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-4 border-t border-[#F7F0E5]/10 text-[10px] uppercase tracking-[0.22em] text-[#F7F0E5]/65">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    dispatch(openLeadPopup({ sourcePage: location.pathname }));
                  }}
                  className="hover:text-[#D6AD62] transition cursor-pointer"
                >
                  Request Quotation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    dispatch(openMeasurementModal());
                  }}
                  className="hover:text-[#D6AD62] transition cursor-pointer"
                >
                  Site Measurement
                </button>
                <Link to="/admin/login" onClick={onClose} className="hover:text-[#D6AD62] transition">
                  Admin Studio
                </Link>
              </div>
            </div>

            {/* Editorial Preview Image */}
            <div className="hidden lg:flex lg:col-span-6 flex-col justify-between gap-4 min-h-0">
              <div className="relative flex-1 min-h-0 overflow-hidden bg-[#35251C] border border-[#D6AD62]/20">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.label}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: LUXURY_EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-transparent" />
                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
                    {activeItem.index} · {activeItem.label}
                  </p>
                  <p
                    className="mt-1.5 text-2xl text-[#F7F0E5] font-normal"
                    style={{ fontFamily: 'var(--serif)' }}
                  >
                    {activeItem.caption}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#F7F0E5]/50">
                <span>{businessContact.shortAddress}</span>
                <span>{businessContact.workingHoursShort}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
