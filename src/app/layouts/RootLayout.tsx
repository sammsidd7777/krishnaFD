import { Outlet, useLocation } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CarpetAssistant } from '../components/CarpetAssistant';
import { FloatingContact } from '../components/FloatingContact';
import { FloatingLocation } from '../components/FloatingLocation';
import { HeroSliderProvider } from '../components/HeroSliderContext';
import { FirstVisitIntro } from '../components/FirstVisitIntro';
import { VisitorTracker } from '../components/VisitorTracker';
import { LeadPopupModal } from '../components/LeadPopupModal';
import { MeasurementRequestModal } from '../components/MeasurementRequestModal';
import { MobileBottomNav } from '../components/mobile/MobileBottomNav';
import { MobileStickyEnquiry } from '../components/mobile/MobileStickyEnquiry';
import {
  ArchitecturalScrollProgress,
  LUXURY_EASE,
  ShowroomCursor,
} from '../components/motion/LuxuryMotion';
import { useEffect } from 'react';

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, reduceMotion]);

  return (
    <HeroSliderProvider>
      <FirstVisitIntro>
        <div className="app-shell editorial-site min-h-screen bg-[#F7F0E5] text-[#35251C]">
          <ArchitecturalScrollProgress />
          <ShowroomCursor />
          <VisitorTracker />
          <Navbar />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: LUXURY_EASE }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
          <Footer />
          <CarpetAssistant />
          <FloatingContact />
          <FloatingLocation />
          <MobileStickyEnquiry />
          <MobileBottomNav />
          <LeadPopupModal />
          <MeasurementRequestModal />
        </div>
      </FirstVisitIntro>
    </HeroSliderProvider>
  );
}
