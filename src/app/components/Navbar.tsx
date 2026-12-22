import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, X } from 'lucide-react';
import brandLogo from '../../assets/krishna-logo.png';
import { useGetPublicProductsQuery } from '../../store/api/baseApi';
import { FALLBACK_PRODUCTS } from '../../data/fallbackCatalog';
import { useAppDispatch } from '../../store';
import { openLeadPopup } from '../../store/slices/uiSlice';
import { FullscreenNavigationOverlay } from './FullscreenNavigationOverlay';
import { LUXURY_EASE } from './motion/LuxuryMotion';

const PRIMARY_NAV = [
  { label: 'Collections', to: '/collections' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/portfolio' },
  { label: 'Visualizer', to: '/visualize' },
  { label: 'Carpet Calculator', to: '/carpet-calculator' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const HERO_TRANSPARENT_ROUTES = new Set([
  '/',
  '/collections',
  '/services',
  '/portfolio',
  '/about',
  '/contact',
  '/visualize',
  '/visualizer',
  '/carpet-calculator',
  '/search',
]);

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { data: prodRes } = useGetPublicProductsQuery({ limit: 100 });

  const allProducts: any[] = useMemo(() => {
    const apiList = Array.isArray(prodRes?.data) ? prodRes.data : [];
    return apiList.length > 0 ? apiList : FALLBACK_PRODUCTS;
  }, [prodRes]);

  const hasDarkHero =
    HERO_TRANSPARENT_ROUTES.has(location.pathname) ||
    location.pathname.startsWith('/collections/');

  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allProducts
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q) ||
          p.category?.name?.toLowerCase().includes(q) ||
          p.material?.toLowerCase().includes(q) ||
          p.color?.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [allProducts, searchQuery]);

  const isActivePath = (to: string) => {
    if (to === '/visualize') {
      return location.pathname === '/visualize' || location.pathname === '/visualizer';
    }
    if (to === '/collections') {
      return location.pathname.startsWith('/collections');
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const transparentMode = hasDarkHero && !isScrolled && !searchOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          transparentMode
            ? 'bg-gradient-to-b from-[#17130F]/65 via-[#17130F]/25 to-transparent text-[#F7F0E5] border-b border-transparent'
            : 'bg-[#F7F0E5]/94 backdrop-blur-lg text-[#35251C] border-b border-[#35251C]/10 shadow-[0_8px_32px_-20px_rgba(23, 19, 15,0.18)]'
        }`}
      >
        <div className="relative max-w-[1480px] mx-auto px-3 sm:px-8 lg:px-12 h-16 md:h-[70px] lg:h-[78px] flex items-center justify-between gap-3 md:gap-4">
          {/* MOBILE LEFT: Search Trigger (44x44 tap target) */}
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Search showroom"
            className={`md:hidden inline-flex h-11 w-11 items-center justify-center shrink-0 transition-colors cursor-pointer ${
              transparentMode
                ? 'text-[#F7F0E5]/90 active:text-[#D6AD62]'
                : 'text-[#35251C]/85 active:text-[#5E604C]'
            }`}
          >
            {searchOpen ? <X className="w-[19px] h-[19px] stroke-[1.6]" /> : <Search className="w-[19px] h-[19px] stroke-[1.6]" />}
          </button>

          {/* MOBILE CENTER: Animated Brand Logo */}
          <Link
            to="/"
            aria-label="Krishna Enterprises Home"
            className="md:hidden absolute left-1/2 -translate-x-1/2 inline-flex flex-col items-center justify-center pointer-events-auto"
          >
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2"
            >
              <img
                src={brandLogo}
                alt="Krishna Enterprises"
                className={`h-6 w-auto object-contain transition-all duration-300 ${
                  transparentMode ? 'brightness-0 invert' : ''
                }`}
              />
              <span
                className="text-[14.5px] tracking-[0.06em] font-normal whitespace-nowrap"
                style={{ fontFamily: 'var(--serif)' }}
              >
                Krishna
              </span>
            </motion.span>
            <span
              className={`mt-0.5 text-[6.5px] uppercase tracking-[0.3em] leading-none transition-colors ${
                transparentMode ? 'text-[#D6AD62]' : 'text-[#5E604C]'
              }`}
            >
              Flooring Showroom
            </span>
          </Link>

          {/* TABLET & DESKTOP LEFT: Brand Mark */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              to="/"
              aria-label="Krishna Enterprises Home"
              className="inline-flex items-center gap-3 group"
            >
              <img
                src={brandLogo}
                alt="Krishna Enterprises"
                className={`h-8 w-auto object-contain transition-all duration-300 ${
                  transparentMode ? 'brightness-0 invert' : ''
                }`}
              />
              <span className="flex flex-col leading-none">
                <span
                  className="text-[15px] tracking-[0.06em] font-normal"
                  style={{ fontFamily: 'var(--serif)' }}
                >
                  Krishna Enterprises
                </span>
                <span
                  className={`mt-1 text-[7.5px] uppercase tracking-[0.28em] transition-colors ${
                    transparentMode ? 'text-[#D6AD62]' : 'text-[#5E604C]'
                  }`}
                >
                  Digital Showroom
                </span>
              </span>
            </Link>
          </div>

          {/* TABLET ADAPTIVE LINKS (md..lg) */}
          <nav
            aria-label="Tablet navigation"
            className="hidden md:flex lg:hidden items-center gap-5"
          >
            {[PRIMARY_NAV[0], PRIMARY_NAV[3], PRIMARY_NAV[2]].map((item) => {
              const active = isActivePath(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-2 text-[9px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    transparentMode
                      ? active
                        ? 'text-[#F7F0E5]'
                        : 'text-[#F7F0E5]/78 hover:text-[#F7F0E5]'
                      : active
                        ? 'text-[#35251C]'
                        : 'text-[#635043] hover:text-[#35251C]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D6AD62]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CENTER: Luxury Navigation Links (Desktop xl+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {PRIMARY_NAV.map((item) => {
              const active = isActivePath(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-2 text-[9.5px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    transparentMode
                      ? active
                        ? 'text-[#F7F0E5]'
                        : 'text-[#F7F0E5]/76 hover:text-[#F7F0E5]'
                      : active
                        ? 'text-[#35251C]'
                        : 'text-[#635043] hover:text-[#35251C]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D6AD62]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Compact Desktop Links (lg..xl) */}
          <nav
            aria-label="Primary compact navigation"
            className="hidden lg:flex xl:hidden items-center gap-5"
          >
            {PRIMARY_NAV.slice(0, 5).map((item) => {
              const active = isActivePath(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-2 text-[9px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    transparentMode
                      ? active
                        ? 'text-[#F7F0E5]'
                        : 'text-[#F7F0E5]/76 hover:text-[#F7F0E5]'
                      : active
                        ? 'text-[#35251C]'
                        : 'text-[#635043] hover:text-[#35251C]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D6AD62]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Search (md+), Quote CTA (md+), Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search showroom"
              className={`hidden md:inline-flex h-10 w-10 items-center justify-center transition-colors cursor-pointer ${
                transparentMode
                  ? 'text-[#F7F0E5]/85 hover:text-[#D6AD62]'
                  : 'text-[#35251C]/80 hover:text-[#5E604C]'
              }`}
            >
              {searchOpen ? <X className="w-4 h-4 stroke-[1.6]" /> : <Search className="w-4 h-4 stroke-[1.6]" />}
            </button>

            <button
              type="button"
              onClick={() => dispatch(openLeadPopup({ sourcePage: location.pathname }))}
              className={`hidden md:inline-flex items-center justify-center h-9 px-4 border text-[9px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer ${
                transparentMode
                  ? 'border-[#D6AD62]/80 text-[#F7F0E5] bg-[#17130F]/25 hover:bg-[#D6AD62] hover:text-[#17130F]'
                  : 'border-[#35251C] text-[#F7F0E5] bg-[#35251C] hover:bg-[#D6AD62] hover:border-[#D6AD62] hover:text-[#17130F]'
              }`}
            >
              Request Quote
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className={`inline-flex h-11 w-11 md:h-10 md:w-10 items-center justify-center transition-colors cursor-pointer ${
                transparentMode
                  ? 'text-[#F7F0E5] hover:text-[#D6AD62]'
                  : 'text-[#35251C] hover:text-[#5E604C]'
              }`}
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Search Dropdown Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="bg-[#FAF5EC] border-t border-[#D8C5A5] shadow-[0_24px_60px_-24px_rgba(23, 19, 15,0.22)] text-[#35251C]"
            >
              <div className="max-w-[960px] mx-auto px-6 py-7 space-y-5">
                <div className="relative">
                  <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5E604C]" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchQuery.trim()) {
                        setSearchOpen(false);
                        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                      }
                    }}
                    placeholder="Search Axminster, carpet tiles, engineered oak, SPC, bamboo..."
                    className="w-full border-b border-[#35251C]/25 bg-transparent pl-8 pr-8 py-3 text-base text-[#35251C] placeholder:text-[#635043]/70 focus:border-[#D6AD62] focus:outline-none"
                    style={{ fontFamily: 'var(--serif)' }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-[#635043] hover:text-[#35251C]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {searchQuery.trim() && (
                  <div>
                    {searchResults.length === 0 ? (
                      <p className="text-xs text-[#635043]">
                        No specifications found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                    ) : (
                      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {searchResults.map((p) => (
                          <button
                            key={p._id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                              navigate(`/collections/product/${encodeURIComponent(p.slug || p._id)}`);
                            }}
                            className="flex items-center gap-3.5 border border-[#D8C5A5]/70 bg-[#F7F0E5]/50 p-2.5 text-left hover:border-[#D6AD62] hover:bg-[#F7F0E5] transition cursor-pointer"
                          >
                            {p.images?.[0] && (
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="h-14 w-14 object-cover shrink-0 bg-[#D8C5A5]/40"
                              />
                            )}
                            <div className="min-w-0">
                              <p
                                className="text-base leading-tight text-[#35251C] truncate"
                                style={{ fontFamily: 'var(--serif)' }}
                              >
                                {p.name}
                              </p>
                              <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-[#5E604C] truncate">
                                {p.category?.name}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {!hasDarkHero && <div className="h-16 lg:h-[78px]" />}

      <FullscreenNavigationOverlay
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </>
  );
}
