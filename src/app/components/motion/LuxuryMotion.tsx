import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { getOptimizedImageSources } from '../../../data/demoAssets';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Thin Champagne Gold scroll progress hairline fixed to viewport top */
export function ArchitecturalScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1.5px] bg-[#D6AD62] origin-left z-[90] pointer-events-none"
      style={{ scaleX: smoothScale }}
    />
  );
}

/** Cinematic vertical fade + lift for editorial content blocks */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.78, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Masked editorial headline line reveal */
export function RevealLine({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reduceMotion ? { y: 0 } : { y: '108%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.9, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Image curtain masking reveal with gentle scale settle */
export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const opt = getOptimizedImageSources(src);
  const imgEl = (
    <motion.img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`h-full w-full object-cover ${imgClassName}`}
      initial={reduceMotion ? { scale: 1 } : { scale: 1.09 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 1.15, delay, ease: LUXURY_EASE }}
    />
  );

  return (
    <motion.div
      className={`relative overflow-hidden bg-[#EFE6D7] ${className}`}
      initial={
        reduceMotion
          ? { opacity: 1 }
          : { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.85 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.95, delay, ease: LUXURY_EASE }}
    >
      {opt ? (
        <picture className="contents">
          {opt.avifSrc && <source srcSet={opt.avifSrc} type="image/avif" />}
          <source srcSet={opt.webpSrcSet} type="image/webp" sizes="(max-width: 768px) 95vw, 50vw" />
          {imgEl}
        </picture>
      ) : (
        imgEl
      )}
    </motion.div>
  );
}

/** Smooth scroll-linked vertical parallax photography frame */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 44,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [disableParallax, setDisableParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setDisableParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const opt = getOptimizedImageSources(src);
  const imgEl = (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={reduceMotion || disableParallax ? undefined : { y, scale: 1.14 }}
      className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
    />
  );

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#35251C] ${className}`}>
      {opt ? (
        <picture className="contents">
          {opt.avifSrc && <source srcSet={opt.avifSrc} type="image/avif" />}
          <source srcSet={opt.webpSrcSet} type="image/webp" sizes="(max-width: 768px) 95vw, 60vw" />
          {imgEl}
        </picture>
      ) : (
        imgEl
      )}
    </div>
  );
}

/** Subtle magnetic pull wrapper for primary CTAs on fine-pointer desktops */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}

/** Animated numerical statistic counter triggered on viewport entry */
export function AnimatedStat({
  value,
  suffix = '',
  prefix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/** Restrained editorial cursor ring shown on fine-pointer desktops over [data-cursor] areas */
export function ShowroomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 34, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 34, mass: 0.45 });

  useEffect(() => {
    if (reduceMotion || typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      const nextLabel = target?.getAttribute('data-cursor') || '';
      setLabel(nextLabel);
      setVisible(Boolean(nextLabel));
    };

    const onLeave = () => {
      setVisible(false);
      setLabel('');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[95] pointer-events-none hidden lg:flex items-center justify-center rounded-full border border-[#D6AD62] bg-[#17130F]/88 backdrop-blur-xs text-[#F7F0E5] text-[9px] font-semibold uppercase tracking-[0.22em]"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: visible ? 78 : 0,
        height: visible ? 78 : 0,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.22, ease: LUXURY_EASE }}
    >
      {visible && <span className="px-2 text-center leading-none">{label}</span>}
    </motion.div>
  );
}
