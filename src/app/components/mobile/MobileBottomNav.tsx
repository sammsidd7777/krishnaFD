import { Link, useLocation } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { Calculator, Compass, FolderKanban, Home, Phone } from 'lucide-react';
import { useAppSelector } from '../../../store';
import { LUXURY_EASE } from '../motion/LuxuryMotion';

const MOBILE_TABS = [
  { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
  {
    label: 'Visualizer',
    to: '/visualize',
    icon: Compass,
    match: (p: string) => p === '/visualize' || p === '/visualizer',
  },
  {
    label: 'Calculator',
    to: '/carpet-calculator',
    icon: Calculator,
    match: (p: string) => p.startsWith('/carpet-calculator'),
  },
  {
    label: 'Projects',
    to: '/portfolio',
    icon: FolderKanban,
    match: (p: string) => p.startsWith('/portfolio'),
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: Phone,
    match: (p: string) => p.startsWith('/contact'),
  },
] as const;

/**
 * Native app-style bottom tab bar rendered strictly on mobile viewports (< 768px).
 * Includes safe-area bottom inset, animated gold active indicator, and tactile tap feedback.
 */
export function MobileBottomNav() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const { leadPopupOpen, measurementModalOpen } = useAppSelector((s) => s.ui);

  if (pathname.startsWith('/admin') || leadPopupOpen || measurementModalOpen) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile app navigation"
      className="ke-bottom-nav md:hidden"
    >
      <ul className="grid grid-cols-5 h-[64px] max-w-[520px] mx-auto px-1">
        {MOBILE_TABS.map(({ label, to, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={to} className="relative flex items-stretch justify-center">
              {active && (
                <motion.span
                  layoutId="mobile-tab-indicator"
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: LUXURY_EASE }}
                  aria-hidden="true"
                  className="absolute top-0 left-3 right-3 h-[2px] bg-[#D6AD62]"
                />
              )}
              <Link
                to={to}
                aria-current={active ? 'page' : undefined}
                className="flex flex-1 flex-col items-center justify-center gap-1 text-[9.5px] tracking-[0.06em] select-none transition-colors"
              >
                <motion.span
                  whileTap={reduceMotion ? undefined : { scale: 0.86 }}
                  className={`flex flex-col items-center justify-center gap-1 ${
                    active ? 'text-[#D6AD62]' : 'text-[#92947A]'
                  }`}
                >
                  <Icon
                    className={`w-[20px] h-[20px] ${
                      active ? 'stroke-[2]' : 'stroke-[1.5]'
                    }`}
                  />
                  <span
                    className={`leading-none ${
                      active ? 'font-semibold text-[#F7F0E5]' : 'font-normal'
                    }`}
                  >
                    {label}
                  </span>
                </motion.span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
