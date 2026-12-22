import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLocation } from 'react-router';
import brandLogo from '../../assets/krishna-logo.png';
import { LUXURY_EASE } from './motion/LuxuryMotion';

const introStorageKey = 'krishna-enterprises:intro-seen';
const heroImagesByPath: Record<string, string> = {
  '/': '/demoImg/hero-luxury-living.jpg',
  '/collections': '/demoImg/hand-tufted-rug.jpg',
  '/services': '/demoImg/flooring-material-samples.jpg',
  '/about': '/demoImg/hotel-commercial-interior.jpg',
  '/portfolio': '/demoImg/architectural-project-gallery.jpg',
};

let introSeenThisDocument = false;

function hasSeenIntro() {
  if (introSeenThisDocument) return true;
  try {
    introSeenThisDocument = window.localStorage.getItem(introStorageKey) === 'true';
  } catch {
    // Ignore storage restriction
  }
  return introSeenThisDocument;
}

function rememberIntro() {
  introSeenThisDocument = true;
  try {
    window.localStorage.setItem(introStorageKey, 'true');
  } catch {
    // Ignore storage restriction
  }
}

function preloadImage(source: string, registerCleanup: (cleanup: () => void) => void) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    let settled = false;
    const timeoutId = window.setTimeout(finish, 3200);

    function finish() {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      image.onload = null;
      image.onerror = null;
      resolve();
    }

    registerCleanup(finish);
    image.onload = finish;
    image.onerror = finish;
    image.src = source;
    if (image.complete) finish();
  });
}

export function FirstVisitIntro({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const initialPath = useRef(pathname);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isFirstVisit] = useState(() => !hasSeenIntro());
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    let progressTimer = 0;
    let completionTimer = 0;
    let minimumTimer = 0;
    let assetTimeout = 0;
    const cleanups: Array<() => void> = [];
    const minimumDuration = prefersReducedMotion
      ? (isFirstVisit ? 320 : 80)
      : (isFirstVisit ? 1850 : 320);
    const maximumAssetWait = isFirstVisit ? 3600 : 1200;
    const sources = [
      brandLogo,
      ...(heroImagesByPath[initialPath.current] ? [heroImagesByPath[initialPath.current]] : []),
    ];
    const startedAt = performance.now();
    const imageLoads = Promise.all(
      sources.map((source) => preloadImage(source, (cleanup) => cleanups.push(cleanup))),
    );

    const assetsReady = Promise.race([
      imageLoads,
      new Promise<void>((resolve) => {
        assetTimeout = window.setTimeout(resolve, maximumAssetWait);
        cleanups.push(() => window.clearTimeout(assetTimeout));
      }),
    ]);
    imageLoads.then(() => window.clearTimeout(assetTimeout));

    const minimumElapsed = new Promise<void>((resolve) => {
      minimumTimer = window.setTimeout(resolve, minimumDuration);
      cleanups.push(() => window.clearTimeout(minimumTimer));
    });

    progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const ratio = Math.min(1, elapsed / minimumDuration);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const nextProgress = Math.min(94, Math.floor(eased * 94));
      setProgress((current) => Math.max(current, nextProgress));
    }, 50);

    Promise.all([assetsReady, minimumElapsed]).then(() => {
      if (isCancelled) return;
      window.clearInterval(progressTimer);
      setProgress(100);
      rememberIntro();
      completionTimer = window.setTimeout(
        () => setIsVisible(false),
        prefersReducedMotion ? 20 : 280,
      );
    });

    return () => {
      isCancelled = true;
      window.clearInterval(progressTimer);
      window.clearTimeout(completionTimer);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [isFirstVisit, prefersReducedMotion]);

  useEffect(() => {
    if (!isVisible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="luxury-intro"
            className={`brand-intro${isFirstVisit ? ' brand-intro--first-visit' : ' brand-intro--returning'}`}
            role="status"
            aria-label="Opening Krishna Enterprises showroom"
            initial={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.1 } }
                : {
                    clipPath: 'inset(0% 0% 100% 0%)',
                    transition: { duration: 0.85, ease: LUXURY_EASE },
                  }
            }
          >
            <div className="brand-intro__pattern" aria-hidden="true" />
            <div className="brand-intro__frame" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="brand-intro__content">
              <motion.div
                className="brand-intro__monogram"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: LUXURY_EASE }}
              >
                KE
              </motion.div>
              <motion.img
                className="brand-intro__logo"
                src={brandLogo}
                alt="Krishna Enterprises"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : isFirstVisit ? 0.72 : 0.18,
                  delay: prefersReducedMotion || !isFirstVisit ? 0 : 0.14,
                  ease: LUXURY_EASE,
                }}
              />
              <motion.p
                className="brand-intro__tagline"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, letterSpacing: '0.28em' }
                    : { opacity: 0, letterSpacing: '0.42em' }
                }
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : isFirstVisit ? 0.85 : 0.18,
                  delay: prefersReducedMotion || !isFirstVisit ? 0 : 0.28,
                  ease: LUXURY_EASE,
                }}
              >
                Architectural Carpets &amp; Flooring
              </motion.p>
              <motion.p
                className="brand-intro__subtitle"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  delay: prefersReducedMotion || !isFirstVisit ? 0 : 0.45,
                }}
              >
                New Delhi · Est. 2010
              </motion.p>

              <div className="brand-intro__loading">
                <span className="brand-intro__loading-label">
                  Curating Digital Showroom
                </span>
                <span className="brand-intro__progress" aria-hidden="true">
                  <motion.span
                    className="brand-intro__progress-fill"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                  />
                </span>
                <span className="brand-intro__percentage" aria-hidden="true">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div aria-hidden={isVisible}>{children}</div>
    </>
  );
}
