import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../../store';
import { openLeadPopup } from '../../../store/slices/uiSlice';
import { createWhatsAppLink } from '../../../config/businessContact';
import { LUXURY_EASE } from '../motion/LuxuryMotion';

/**
 * Sticky mobile enquiry pill docked cleanly above MobileBottomNav (< 768px).
 * Hidden on Admin, Contact, Visualizer (canvas priority), and top of HomePage hero.
 */
export function MobileStickyEnquiry() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const reduceMotion = useReducedMotion();
  const { leadPopupOpen, measurementModalOpen } = useAppSelector((s) => s.ui);
  const [scrolledPast, setScrolledPast] = useState(false);

  const isSuppressedRoute =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/contact') ||
    pathname === '/visualize' ||
    pathname === '/visualizer';

  const isAlwaysVisibleRoute =
    pathname.startsWith('/collections/product/') ||
    pathname.startsWith('/carpet-calculator');

  useEffect(() => {
    const onScroll = () => setScrolledPast(window.scrollY > 260);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const show =
    !isSuppressedRoute &&
    !leadPopupOpen &&
    !measurementModalOpen &&
    (isAlwaysVisibleRoute || scrolledPast);

  const whatsappHref = createWhatsAppLink(
    `Hello Krishna Enterprises, I would like a quotation or swatch consultation (viewed: ${pathname}).`
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: LUXURY_EASE }}
          className="ke-sticky-enquiry md:hidden flex items-center gap-2"
          role="region"
          aria-label="Quick enquiry actions"
        >
          <button
            type="button"
            onClick={() => dispatch(openLeadPopup({ sourcePage: pathname }))}
            className="flex-1 min-h-[42px] bg-[#35251C] text-[#F7F0E5] px-4 text-[10px] font-semibold uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D6AD62]" />
            <span>Request Quote</span>
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Krishna Enterprises"
            className="h-[42px] w-[42px] shrink-0 border border-[#D6AD62] bg-[#F7F0E5] text-[#35251C] inline-flex items-center justify-center active:scale-[0.95] transition"
          >
            <MessageCircle className="w-4 h-4 text-[#5E604C]" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
