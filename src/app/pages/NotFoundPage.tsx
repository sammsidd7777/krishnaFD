import { motion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';
import { Link } from 'react-router';
import { LUXURY_EASE } from '../components/motion/LuxuryMotion';

export function NotFoundPage() {
  return (
    <main className="min-h-[82vh] flex items-center justify-center bg-[#F7F0E5] text-[#35251C] px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className="max-w-xl w-full text-center space-y-6 border border-[#D8C5A5] bg-[#FAF5EC] px-8 py-16 sm:p-20"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6AD62]">
          Error 404
        </p>
        <h1
          className="text-7xl sm:text-8xl font-normal text-[#D8C5A5] leading-none"
          style={{ fontFamily: 'var(--serif)' }}
        >
          404
        </h1>
        <h2
          className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#35251C]"
          style={{ fontFamily: 'var(--serif)' }}
        >
          Room Not Found
        </h2>
        <p className="text-xs sm:text-sm text-[#635043] leading-[1.8] font-light max-w-md mx-auto">
          The page you requested may have moved or is no longer part of our digital showroom.
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link to="/" className="luxury-btn-primary">
            <Home className="w-3.5 h-3.5" /> Return Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="luxury-btn-outline-dark"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Go Back
          </button>
        </div>
      </motion.div>
    </main>
  );
}
