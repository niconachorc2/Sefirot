/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView, useMotionValue, useReducedMotion, animate } from 'motion/react';
import { Menu, X, ChevronRight, Building2, HardHat, Ruler, Phone, Mail, MapPin, ArrowUpRight, ArrowLeft, ChevronLeft } from 'lucide-react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

const SectionWrapper = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => { const hero = document.querySelector('main section'); const isHome = window.location.pathname === '/'; setScrolled(window.scrollY > (isHome && hero ? (hero as HTMLElement).offsetHeight - 90 : 50)); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Proyectos', href: '/proyectos' },
    { name: 'Departamentos', href: '/departamentos' },
    { name: 'Ubicaciones', href: '/ubicaciones' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled || !isHomePage ? 'py-4 glass shadow-sm' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Link to="/" className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled || !isHomePage ? 'text-primary' : 'text-white'}`}>
            sefirot.desarrollos
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          {navLinks.map((link, i) => {
            const isActive = location.pathname === link.href;
            const isScrolledOrNotHome = scrolled || !isHomePage;
            
            let glassClass = "";
            if (isScrolledOrNotHome) {
              glassClass = isActive
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/10"
                : "bg-stone-900/5 hover:bg-stone-900/10 text-stone-900 border-stone-950/10 hover:border-stone-950/20";
            } else {
              glassClass = isActive
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                : "bg-white/10 hover:bg-white/20 text-white border-white/10 hover:border-white/20 backdrop-blur-md";
            }

            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <MagneticButton>
                  <Link
                    to={link.href}
                    className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] block transition-all duration-300 border ${glassClass}`}
                  >
                    {link.name}
                  </Link>
                </MagneticButton>
              </motion.div>
            );
          })}
          <MagneticButton>
            <motion.a
              href="https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20comunico%20desde%20la%20web!"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white hover:bg-stone-50 text-primary px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-xl shadow-primary/10 flex items-center gap-2 group border border-white hover:border-stone-100 transition-all duration-300"
            >
              <span>Contáctanos</span>
              <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform duration-300" />
            </motion.a>
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          className={`md:hidden transition-colors ${scrolled || !isHomePage ? 'text-stone-900' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white md:hidden flex flex-col items-center justify-center gap-12"
          >
            <button 
              aria-label="Cerrar menú de navegación"
              className="absolute top-8 right-6 text-stone-900" 
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
              >
                <Link
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl sm:text-4xl font-bold hover:text-primary transition-colors uppercase tracking-[0.12em] sm:tracking-[0.2em]"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20comunico%20desde%20la%20web!"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsOpen(false)}
              className="bg-white hover:bg-stone-50 text-primary px-12 py-5 rounded-full text-sm font-black uppercase tracking-[0.3em] shadow-2xl shadow-primary/20 flex items-center justify-center gap-2 group border border-white transition-all duration-300"
            >
              <span>Contáctanos</span>
              <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-300" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const RevealText = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={`relative overflow-hidden pb-[0.1em] -mb-[0.1em] ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const SplitText = ({ text, className = "", delay = 0 }: { text: string, className?: string, delay?: number }) => {
  const words = text.split(" ");
  
  return (
    <span className={className}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.3em] pb-[0.1em] -mb-[0.1em]">
          {word.split("").map((char, charIndex) => (
            <span key={charIndex} className="inline-block pb-[0.6em] -mb-[0.6em] px-[0.15em] -mx-[0.15em]">
              <motion.span
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: delay + (wordIndex * 0.05) + (charIndex * 0.015)
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

const MagneticButton = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const HERO_BG_URL = 'https://sefirot.com.ar/images/DyntvrTp.webp';
const HERO_LOGO_URL = 'https://sefirot.com.ar/images/tThLGpfn.webp';
const HERO_PRELOADER_SESSION_KEY = 'sefirot_hero_preloader_seen';

const Hero = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  const [preloaderPhase, setPreloaderPhase] = useState<'loading' | 'curtain' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
      return sessionStorage.getItem(HERO_PRELOADER_SESSION_KEY) === '1' ? 'done' : 'loading';
    } catch {
      return 'done';
    }
  });
  const [loadPercent, setLoadPercent] = useState(0);
  const [preloaderContentFading, setPreloaderContentFading] = useState(false);
  const [heroEntered, setHeroEntered] = useState(() => preloaderPhase === 'done');

  // If reduced motion turns on dynamically, bypass preloader immediately
  useEffect(() => {
    if (prefersReducedMotion) {
      setPreloaderPhase('done');
      setHeroEntered(true);
    }
  }, [prefersReducedMotion]);

  // Preloader progress tied to background image load + minimum 1.5s duration
  useEffect(() => {
    if (preloaderPhase !== 'loading') return;

    let rafId = 0;
    let fadeTimer = 0;
    let cancelled = false;
    let imageReady = false;
    const startTime = performance.now();
    const minDuration = 1500;
    const maxWait = 4500;

    const preloadImg = new Image();
    preloadImg.referrerPolicy = 'no-referrer';
    preloadImg.src = HERO_BG_URL;
    if (preloadImg.complete) {
      imageReady = true;
    } else {
      preloadImg.onload = () => {
        imageReady = true;
      };
      preloadImg.onerror = () => {
        imageReady = true;
      };
    }

    let currentDisplayed = 0;

    const finishLoading = () => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(HERO_PRELOADER_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in private contexts
      }
      setPreloaderContentFading(true);
      fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPreloaderPhase('curtain');
        setHeroEntered(true);
      }, 240);
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeProgress = Math.min(elapsed / minDuration, 1);
      const easedTime = 1 - Math.pow(1 - timeProgress, 2.3);

      let target: number;
      if (!imageReady && elapsed < maxWait) {
        target = Math.min(92, Math.floor(easedTime * 92));
      } else if (elapsed < minDuration) {
        target = Math.min(99, Math.floor(easedTime * 99));
      } else {
        target = 100;
      }

      if (target > currentDisplayed) {
        currentDisplayed = target;
        setLoadPercent(currentDisplayed);
      }

      if (currentDisplayed >= 100) {
        finishLoading();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
    };
  }, [preloaderPhase]);

  // Complete preloader after curtain slide-up finishes
  useEffect(() => {
    if (preloaderPhase !== 'curtain') return;
    const t = window.setTimeout(() => setPreloaderPhase('done'), 1150);
    return () => window.clearTimeout(t);
  }, [preloaderPhase]);

  // Safety net: force preloader to finish after 8s from mount
  useEffect(() => {
    const safetyTimer = window.setTimeout(() => {
      setPreloaderPhase((prev) => (prev !== 'done' ? 'done' : prev));
      setHeroEntered(true);
    }, 8000);
    return () => window.clearTimeout(safetyTimer);
  }, []);

  // Lock body scroll while preloader curtain is active, and restore when done
  useEffect(() => {
    if (preloaderPhase !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [preloaderPhase]);

  // Sticky scroll progress & spring smoothing
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // Scroll-driven transforms
  const bgScrollScale = useTransform(smoothProgress, [0, 1], [1, 1.16]);
  const bgDarkenOpacity = useTransform(smoothProgress, [0, 1], [0, 0.4]);

  const centralY = useTransform(smoothProgress, [0, 0.24], [0, -140]);
  const centralScale = useTransform(smoothProgress, [0, 0.24], [1, 0.88]);
  const centralOpacity = useTransform(smoothProgress, [0, 0.24], [1, 0]);
  const centralPointerEvents = useTransform(smoothProgress, (v) => (v > 0.2 ? 'none' : 'auto'));

  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);
  const scrollCueY = useTransform(smoothProgress, [0, 0.05], [0, 14]);

  const stat1Opacity = useTransform(smoothProgress, [0.30, 0.39, 0.51, 0.60], [0, 1, 1, 0]);
  const stat1X = useTransform(smoothProgress, [0.30, 0.39, 0.51, 0.60], [90, 0, 0, -90]);

  const stat2Opacity = useTransform(smoothProgress, [0.64, 0.73, 0.86, 0.95], [0, 1, 1, 0]);
  const stat2X = useTransform(smoothProgress, [0.64, 0.73, 0.86, 0.95], [-90, 0, 0, 90]);

  // Desktop mouse parallax (pointer: fine only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const bgParallaxX = useTransform(smoothMouseX, [-1, 1], [14, -14]);
  const bgParallaxY = useTransform(smoothMouseY, [-1, 1], [14, -14]);
  const logoParallaxX = useTransform(smoothMouseX, [-1, 1], [-10, 10]);
  const logoParallaxY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  const entryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const formattedPercent = String(loadPercent).padStart(3, '0');

  const preloaderPortal =
    preloaderPhase !== 'done' && typeof document !== 'undefined'
      ? createPortal(
          <motion.div
            initial={{ y: '0%' }}
            animate={preloaderPhase === 'curtain' ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 1.1, ease: [0.87, 0, 0.13, 1] }}
            className="fixed inset-0 z-[9999] bg-stone-950 flex flex-col items-center justify-center select-none overflow-hidden"
            aria-hidden={preloaderPhase === 'curtain'}
          >
            <motion.div
              animate={preloaderContentFading ? { opacity: 0, y: -32 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center px-6"
            >
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.55em] pl-[0.55em] text-stone-400 font-medium mb-6 sm:mb-8">
                SEFIROT DESARROLLOS
              </span>

              <div className="flex items-start justify-center">
                <span className="text-[96px] sm:text-[128px] md:text-[150px] font-extralight tabular-nums leading-none tracking-tight text-white">
                  {formattedPercent}
                </span>
                <span className="text-2xl sm:text-3xl md:text-4xl font-light text-[#e879b5] ml-1.5 mt-3 sm:mt-4 md:mt-5">
                  %
                </span>
              </div>

              <span className="mt-6 sm:mt-8 text-xs sm:text-sm italic font-light text-stone-400 tracking-[0.18em]">
                Construyendo espacios…
              </span>
            </motion.div>

            {/* Bottom 2px magenta gradient progress line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#921c65] via-[#d94695] to-[#f3a6cf] transition-transform duration-100 ease-out"
                style={{ transform: `scaleX(${loadPercent / 100})` }}
              />
            </div>
          </motion.div>,
          document.body
        )
      : null;

  return (
    <>
      {preloaderPortal}

      <section
        ref={sectionRef}
        className={`relative bg-stone-950 ${
          prefersReducedMotion ? 'h-[100svh]' : 'h-[200svh] md:h-[260vh]'
        }`}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-stone-950">
          {/* Fullscreen architectural background with mouse parallax + scroll zoom + entrance */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: bgParallaxX, y: bgParallaxY }}
            className="absolute -inset-5 z-0 pointer-events-none"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: bgScrollScale }}
              className="w-full h-full"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { scale: 1.18, opacity: 0 }}
                animate={
                  heroEntered || prefersReducedMotion
                    ? { scale: 1, opacity: 1 }
                    : { scale: 1.18, opacity: 0 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.4, ease: entryEase }
                }
                className="w-full h-full"
              >
                <img
                  src={HERO_BG_URL}
                  alt="Edificios de Sefirot en Rosario"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Vertical contrast gradient (darker top & bottom, clearer center) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.26) 38%, rgba(12,10,9,0.26) 60%, rgba(12,10,9,0.84) 100%)',
            }}
          />

          {/* Soft edge vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[2] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 82% 76% at 50% 50%, transparent 44%, rgba(12,10,9,0.62) 100%)',
            }}
          />

          {/* Subtle radial magenta aura behind the logo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[3] pointer-events-none flex items-center justify-center"
          >
            <div
              className="w-[min(85vw,760px)] h-[min(55vh,420px)] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(146,28,101,0.34) 0%, rgba(146,28,101,0.12) 45%, transparent 72%)',
              }}
            />
          </div>

          {/* Scroll-driven darkening veil (0% → 40%) */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: bgDarkenOpacity }}
              className="absolute inset-0 z-[4] bg-stone-950 pointer-events-none"
            />
          )}

          {/* Central Hero Composition */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: centralY,
                    scale: centralScale,
                    opacity: centralOpacity,
                    pointerEvents: centralPointerEvents,
                  }
            }
            className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center px-6 pt-16 pb-12"
          >
            {/* Eyebrow line */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={
                heroEntered || prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.35, ease: entryEase }
              }
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] sm:tracking-[0.35em] pl-[0.28em] sm:pl-[0.35em] text-stone-300/90 font-medium mb-3 sm:mb-4"
            >
              ROSARIO
              <span className="text-[#e879b5] mx-2">•</span>
              <span className="text-white font-bold">+20 AÑOS</span> CONSTRUYENDO
            </motion.p>

            {/* Monumental Logo Centerpiece */}
            <h1
              aria-label="Sefirot desarrollos inmobiliarios"
              className="flex flex-col items-center justify-center w-full"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? { perspective: 1200 }
                    : { perspective: 1200, x: logoParallaxX, y: logoParallaxY }
                }
                className="w-[min(85vw,1000px)] flex justify-center"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 72,
                          rotateX: -60,
                          scale: 0.9,
                          clipPath: 'inset(100% 0% 0% 0%)',
                        }
                  }
                  animate={
                    heroEntered || prefersReducedMotion
                      ? {
                          opacity: 1,
                          y: 0,
                          rotateX: 0,
                          scale: 1,
                          clipPath: 'inset(0% 0% 0% 0%)',
                        }
                      : {
                          opacity: 0,
                          y: 72,
                          rotateX: -60,
                          scale: 0.9,
                          clipPath: 'inset(100% 0% 0% 0%)',
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 1.4, delay: 0.05, ease: entryEase }
                  }
                  style={{ transformOrigin: '50% 80%' }}
                  className="w-full flex justify-center"
                >
                  <img
                    src={HERO_LOGO_URL}
                    alt="Sefirot"
                    width={1280}
                    height={720}
                    decoding="async"
                    className="w-full h-auto max-h-[30svh] sm:max-h-[36svh] md:max-h-[40svh] object-contain select-none drop-shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </motion.div>

              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
                animate={
                  heroEntered || prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 30 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.9, delay: 0.47, ease: entryEase }
                }
                className="italic font-light text-xl md:text-3xl text-stone-200/95 tracking-wide lowercase -mt-2 sm:-mt-3 md:-mt-4 block"
              >
                desarrollos inmobiliarios
              </motion.span>
            </h1>

            {/* Editorial subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={
                heroEntered || prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.59, ease: entryEase }
              }
              className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-stone-200/90 font-light tracking-wide max-w-md md:max-w-xl leading-relaxed"
            >
              Construimos espacios para{' '}
              <span className="text-[#f3a6cf] font-normal">disfrutar</span> de la vida.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={
                heroEntered || prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 30 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.71, ease: entryEase }
              }
              className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
            >
              <MagneticButton>
                <Link
                  to="/proyectos"
                  className="bg-primary hover:bg-[#a62274] text-white px-6 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[11px] sm:text-xs flex items-center gap-2 sm:gap-2.5 group shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-[1.03] active:scale-95 whitespace-nowrap"
                >
                  <span>Explorar obras</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:rotate-45 transition-transform duration-300"
                  />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/ubicaciones"
                  className="border border-white/35 hover:border-white/75 bg-white/5 hover:bg-white/15 backdrop-blur-md text-white px-6 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[11px] sm:text-xs flex items-center justify-center transition-all duration-300 hover:scale-[1.03] active:scale-95 whitespace-nowrap"
                >
                  Ver ubicaciones
                </Link>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Scroll Choreographed Statement 1: TRAYECTORIA (0.30 → 0.60) */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ opacity: stat1Opacity, x: stat1X }}
              className="pointer-events-none absolute z-20 inset-x-6 bottom-12 md:inset-x-auto md:right-[8vw] md:top-1/2 md:-translate-y-1/2 md:bottom-auto md:max-w-[560px] text-left"
            >
              <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.4em] text-[#e879b5] mb-3">
                TRAYECTORIA
              </span>
              <div className="flex items-baseline gap-2.5 sm:gap-4 whitespace-nowrap">
                <span className="text-[clamp(86px,22vw,112px)] md:text-[clamp(110px,12.5vw,180px)] font-bold tracking-tighter leading-[0.88] bg-gradient-to-b from-white via-[#f3a6cf] to-[#921c65] bg-clip-text text-transparent pr-1 pb-1">
                  +20
                </span>
                <span className="text-[clamp(42px,10.5vw,56px)] md:text-[clamp(52px,5.5vw,80px)] italic font-light text-white/95 tracking-tight leading-none">
                  años.
                </span>
              </div>
              <p className="mt-4 md:mt-5 text-sm sm:text-base md:text-lg text-stone-200/90 font-light leading-relaxed max-w-md">
                Más de dos décadas proyectando y construyendo edificios de categoría en Rosario y su región.
              </p>
            </motion.div>
          )}

          {/* Scroll Choreographed Statement 2: OBRAS (0.64 → 0.95) */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ opacity: stat2Opacity, x: stat2X }}
              className="pointer-events-none absolute z-20 inset-x-6 bottom-12 md:inset-x-auto md:left-[8vw] md:top-1/2 md:-translate-y-1/2 md:bottom-auto md:max-w-[580px] text-left"
            >
              <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.4em] text-[#e879b5] mb-3">
                OBRAS
              </span>
              <div className="flex items-baseline gap-2.5 sm:gap-4 whitespace-nowrap">
                <span className="text-[clamp(84px,21vw,112px)] md:text-[clamp(110px,12.5vw,180px)] font-bold tracking-tighter leading-[0.88] bg-gradient-to-b from-white via-[#f3a6cf] to-[#921c65] bg-clip-text text-transparent pr-1 pb-1">
                  10
                </span>
                <span className="text-[clamp(36px,9.5vw,54px)] md:text-[clamp(52px,5.5vw,80px)] italic font-light text-white/95 tracking-tight leading-none">
                  edificios.
                </span>
              </div>
              <p className="mt-4 md:mt-5 text-sm sm:text-base md:text-lg text-stone-200/90 font-light leading-relaxed max-w-md">
                Del Sefirot 1 al Sefirot 10, la misma firma de diseño y calidad en cada obra.
              </p>
            </motion.div>
          )}

          {/* Bottom Scroll Indicator ("DESLIZÁ") - hidden on short screens & fades out immediately on scroll */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ opacity: scrollCueOpacity, y: scrollCueY }}
              className="pointer-events-none absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 hidden [@media(min-height:680px)]:flex flex-col items-center gap-2.5"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={heroEntered ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.95 }}
                className="flex flex-col items-center gap-2.5"
              >
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.4em] pl-[0.4em] text-stone-300/80">
                  DESLIZÁ
                </span>
                <div className="w-[1px] h-10 md:h-12 bg-white/15 overflow-hidden relative">
                  <motion.div
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                    className="w-full h-full bg-gradient-to-b from-[#e879b5] via-[#921c65] to-transparent"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};

interface ProjectCardProps {
  key?: React.Key;
  title: string;
  category: string;
  image: string;
  delay: number;
  badge?: string;
  percentage?: string;
}

const RevealImage = ({ src, alt, className = "", delay = 0, layoutId, width = 800, height = 800 }: { src: string, alt: string, className?: string, delay?: number, layoutId?: string, width?: number, height?: number }) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        layoutId={layoutId}
        initial={{ scale: 1.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full"
      >
        <img 
          src={src} 
          alt={alt} 
          width={width}
          height={height}
          loading="lazy"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <motion.div
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-primary origin-top z-10"
      />
    </div>
  );
};

const ProjectCard = ({ title, category, image, delay, badge, percentage }: ProjectCardProps) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.7, 0, -0.7, 0] }}
        transition={{ duration: 5.2 + delay * 2, delay: delay * 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] cursor-pointer bg-stone-200 shadow-2xl"
      >
      <RevealImage 
        src={image} 
        alt={title} 
        delay={delay}
        width={1280}
        height={800}
        className="w-full h-full transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
      />

      {(badge || percentage) && (
        <div className="absolute top-6 left-6 z-40 group-hover:opacity-0 transition-opacity duration-300 flex gap-2">
          {badge && (
            <div className="bg-primary text-white px-4 py-1.5 rounded-full border border-primary/30 shadow-lg flex items-center justify-center">
              <span className="font-black tracking-[0.2em] uppercase text-[10px] text-center">
                {badge}
              </span>
            </div>
          )}
          {percentage && (
            <div className="bg-primary text-white px-4 py-1.5 rounded-full border border-primary/30 shadow-lg flex items-center justify-center">
              <span className="font-black tracking-[0.2em] uppercase text-[10px] text-center">
                {percentage}
              </span>
            </div>
          )}
        </div>
      )}
      
      <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[2px] z-20" />
      
      <div className="absolute inset-0 p-12 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 z-30">
        <div className="flex justify-between items-start">
          <span className="text-white/60 font-black uppercase tracking-[0.4em] text-[10px]">
            {category}
          </span>
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
            <ArrowUpRight size={20} />
          </div>
        </div>
        
        <div>
          <h3 className="text-4xl font-bold text-white tracking-tighter mb-2">
            {title}
          </h3>
          <div className="w-12 h-1 bg-primary rounded-full" />
        </div>
      </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    { title: "las mejores vistas", category: "Rooftop", image: "https://sefirot.com.ar/images/BQSGcc0v.webp", delay: 0.1 },
    { title: "Ubicaciones", category: "Residencial", image: "https://sefirot.com.ar/images/cLMLsHyR.webp", delay: 0.2 },
    { title: "Interiores Premium", category: "Diseño", image: "https://sefirot.com.ar/images/KzCSFzj3.webp", delay: 0.3 },
    { title: "Experiencia", category: "Corporativo", image: "https://sefirot.com.ar/images/50CKBm92.webp", delay: 0.4 },
  ];

  return (
    <SectionWrapper id="proyectos" className="py-40 px-6 bg-stone-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-stone-400 font-black uppercase tracking-[0.5em] text-[10px] mb-6 block"
            >
              Selección de Obras
            </motion.span>
            <RevealText className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight text-white">
              Proyectos en las <br /> <span className="italic font-light text-stone-300">Mejores Zonas.</span>
            </RevealText>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-stone-400 text-lg max-w-2xl font-light"
            >
              Nuestros proyectos están ubicados en las mejores zonas de nuestra ciudad, rodeados de verdes y parques, pensando espacios confortables y a tu medida.
            </motion.p>
          </div>
          <Link to="/proyectos">
            <motion.button
              whileHover={{ x: 15 }}
              className="flex items-center gap-3 text-stone-500 font-bold uppercase tracking-[0.3em] text-[10px] group transition-all"
            >
              Ver Portafolio Completo
              <ChevronRight size={16} className="text-primary" />
            </motion.button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <ProjectCard 
              key={i} 
              title={project.title}
              category={project.category}
              image={project.image}
              delay={project.delay}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const Services = () => {
  const services = [
    { 
      icon: <Building2 size={40} strokeWidth={1} />, 
      title: "Construcción Civil", 
      desc: "Ejecución de obras de alta complejidad con precisión milimétrica." 
    },
    { 
      icon: <Ruler size={40} strokeWidth={1} />, 
      title: "Diseño & Arquitectura", 
      desc: "Espacios que fusionan estética brutalista con confort moderno." 
    },
    { 
      icon: <HardHat size={40} strokeWidth={1} />, 
      title: "Gestión Integral", 
      desc: "Control total del ciclo de vida del proyecto, desde el suelo al cielo." 
    }
  ];

  return (
    <SectionWrapper id="servicios" className="py-40 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200 rounded-[3rem] overflow-hidden shadow-2xl">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 1 }}
              className="p-16 bg-white hover:bg-stone-50 transition-colors duration-700 group relative"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-primary mb-12 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500"
              >
                {service.icon}
              </motion.div>
              <h3 className="text-3xl font-bold mb-6 tracking-tighter">{service.title}</h3>
              <p className="text-stone-500 leading-relaxed font-light">
                {service.desc}
              </p>
              <div className="mt-10 flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Saber más <ChevronRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nombre, email, mensaje } = formData;
    const subject = encodeURIComponent(`Consulta de ${nombre} - Sefirot Desarrollos`);
    const body = encodeURIComponent(`Nombre: ${nombre}\nEmail: ${email}\n\nMensaje:\n${mensaje}`);
    window.location.href = `mailto:administracion@sefirot.com.ar?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <SectionWrapper id="contacto" className="py-40 px-6 bg-stone-950 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary rounded-full blur-[200px] -translate-y-1/2 translate-x-1/2" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div className="space-y-16">
            <div>
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-8 block"
              >
                Contacto
              </motion.span>
              <RevealText className="text-7xl md:text-8xl font-bold tracking-tighter leading-tight mb-12">
                Hablemos de <br /> su <span className="italic font-light">Legado.</span>
              </RevealText>
            </div>

            <div className="space-y-12">
              {[
                { 
                  icon: <MapPin size={24} />, 
                  label: "Oficina", 
                  val: "Martin Rodriguez 1694, Piso 08 Dpto B, Rosario", 
                  href: "https://maps.google.com/?q=Martin+Rodriguez+1694+Piso+08+Dpto+B+Rosario" 
                },
                { 
                  icon: <Phone size={24} />, 
                  label: "Administración (Celular)", 
                  val: "+54 9 341 365-5282", 
                  href: "https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20comunico%20con%20Administración" 
                },
                { 
                  icon: <Mail size={24} />, 
                  label: "Escríbenos", 
                  val: "administracion@sefirot.com.ar", 
                  href: "mailto:administracion@sefirot.com.ar" 
                }
              ].map((item, i) => (
                <motion.a 
                  key={i}
                  href={item.href}
                  target={item.href.startsWith('http') || item.href === '#' ? "_blank" : undefined}
                  rel={item.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-8 group cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-stone-500 text-[10px] uppercase tracking-[0.4em] font-black mb-2">{item.label}</p>
                    <p className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors leading-tight">{item.val}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/[0.02] backdrop-blur-3xl p-16 rounded-[3rem] border border-white/10 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-black">Nombre</label>
                  <motion.input 
                    whileFocus={{ scale: 1.02 }}
                    type="text" 
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:border-primary outline-none transition-colors text-xl font-light" 
                    placeholder="Juan Pérez" 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-black">Email</label>
                  <motion.input 
                    whileFocus={{ scale: 1.02 }}
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 py-4 focus:border-primary outline-none transition-colors text-xl font-light" 
                    placeholder="juan@ejemplo.com" 
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.4em] text-stone-500 font-black">Mensaje</label>
                <motion.textarea 
                  whileFocus={{ scale: 1.02 }}
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={4} 
                  className="w-full bg-transparent border-b border-white/20 py-4 focus:border-primary outline-none transition-colors text-xl font-light resize-none" 
                  placeholder="Cuéntanos sobre tu visión..."
                ></motion.textarea>
              </div>
              <MagneticButton className="w-full">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-primary text-white py-6 rounded-full font-black uppercase tracking-[0.4em] text-[12px] shadow-2xl shadow-primary/40"
                >
                  Enviar Mensaje
                </motion.button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 px-6 bg-stone-950 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Office and Administration Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10 border-b border-white/5 text-stone-400">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] font-black mb-2 text-stone-500">Oficina Administración</p>
            <p className="font-medium text-white text-base">Martin Rodriguez 1694 - Piso 08 Dpto B, Rosario</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] font-black mb-2 text-stone-500">Administración Celular</p>
            <p className="font-medium text-white text-base">+54 9 341 365-5282</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tighter text-primary">sefirot.desarrollos</span>
          </div>
          <p className="text-stone-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} sefirot.desarrollos. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {[
              { name: 'Instagram', url: 'https://www.instagram.com/sefirot.desarrollos' },
              { name: 'WhatsApp', url: 'https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20comunico%20desde%20la%20web!' },
              { name: 'Facebook', url: 'https://www.facebook.com/sefirot.desarrollos' }
            ].map((social, i) => (
              <motion.a 
                key={social.name} 
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-stone-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold"
              >
                {social.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

const ParallaxImage = ({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        width={533}
        height={800}
        loading="lazy"
        style={{ y }}
        className="absolute inset-0 w-full h-[130%] object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

const About = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <SectionWrapper id="nosotros" className="py-40 px-6 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative group"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.7, 0, -0.7, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
              className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative"
            >
              <ParallaxImage 
                src="https://sefirot.com.ar/images/ZnKCZ9Kd.webp" 
                alt="Sefirot Entrance" 
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-primary/30 mix-blend-color pointer-events-none group-hover:opacity-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none group-hover:opacity-0 transition-all duration-1000" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1 }}
              className="absolute -bottom-8 right-4 md:-bottom-12 md:-right-12 max-w-[calc(100%-2rem)]"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -9, 0], rotate: [0, -0.9, 0, 0.9, 0] }}
                transition={{ duration: 5, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
                className="glass p-6 md:p-10 rounded-[2rem] shadow-2xl border-white/40"
              >
                <p className="text-5xl md:text-6xl font-bold text-primary mb-1 tracking-tighter">
                  <Counter value="20+" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-stone-500">Años de Trayectoria</p>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">Nuestra Esencia</span>
              <RevealText className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
                Construimos <br /> con <span className="italic font-light">Propósito.</span>
              </RevealText>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-xl text-stone-500 leading-relaxed font-light"
            >
              Somos una empresa de la ciudad de Rosario dedicada a la construcción y desarrollo de edificios unifamiliares. Con una trayectoria de más de 20 años en el rubro, contamos con solidez técnica, diseño y estrategias comerciales acorde a las tendencias del mercado.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-stone-400 leading-relaxed font-light italic"
            >
              "Convencidos de que el equilibrio entre calidad, diseño y valor es posible, atendemos la demanda de nuestros clientes con gran compromiso y profesionalismo."
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, 0.6, 0, -0.6, 0] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                  className="p-8 rounded-3xl bg-stone-50 border border-stone-100 h-full"
                >
                  <h4 className="text-lg font-bold mb-3 uppercase tracking-widest">Misión</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">Fusionar la innovación tecnológica con la calidez humana en cada estructura.</p>
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, -0.6, 0, 0.6, 0] }}
                  transition={{ duration: 5.8, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
                  className="p-8 rounded-3xl bg-stone-50 border border-stone-100 h-full"
                >
                  <h4 className="text-lg font-bold mb-3 uppercase tracking-widest">Visión</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">Ser el referente global de arquitectura sustentable y de lujo accesible.</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Counter = ({ value }: { value: string }) => {
  const [display, setDisplay] = useState("0");
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const numericPart = parseFloat(value.replace(/[^0-9.]/g, ''));
      const suffix = value.replace(/[0-9.]/g, '');
      
      const controls = animate(0, numericPart, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplay(Math.floor(latest).toLocaleString() + suffix);
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
};

const Stats = () => {
  const stats = [
    { label: "Proyectos Completados", value: "8" },
    { label: "Metros Construidos", value: "15k+" },
    { label: "Años de Experiencia", value: "20+" },
    { label: "Clientes Satisfechos", value: "100+" },
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-6xl font-bold mb-2 tracking-tighter">
                <Counter value={stat.value} />
              </p>
              <p className="text-xs md:text-sm uppercase tracking-widest font-medium opacity-70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary z-[100] pointer-events-none hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary z-[100] pointer-events-none hidden md:block"
        animate={{ x: mousePos.x - 4, y: mousePos.y - 4 }}
        transition={{ type: 'spring', damping: 40, stiffness: 400, mass: 0.2 }}
      />
    </>
  );
};

const BackgroundElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-primary/5 rounded-full blur-3xl"
      />
    </div>
  );
};

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion() ?? false;
  
  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3;
  const maxIndex = CIRCULAR_PROJECT_IMAGES.length - itemsPerPage;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % (maxIndex + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + (maxIndex + 1)) % (maxIndex + 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <SectionWrapper className="py-24 bg-stone-50 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto relative group/carousel">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-4 block"
          >
            Nuestros Hitos
          </motion.span>
          <h2 className="text-5xl font-bold tracking-tighter">Explora <span className="italic font-light">la Trayectoria</span></h2>
        </div>

        <div className="flex items-center justify-between gap-4 relative">
          {/* Navigation Arrows */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-30 transition-transform duration-500">
            <button 
              onClick={prev}
              aria-label="Proyecto anterior"
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all duration-500 bg-white shadow-xl hover:scale-110 active:scale-95 shrink-0"
            >
              <ChevronLeft size={20} />
            </button>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30 transition-transform duration-500">
            <button 
              onClick={next}
              aria-label="Proyecto siguiente"
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-900 hover:text-white transition-all duration-500 bg-white shadow-xl hover:scale-110 active:scale-95 shrink-0"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-hidden relative px-4 py-16">
            {/* Gradient Masks to hide the edges smoothly */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-stone-50 to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-stone-50 to-transparent z-20 pointer-events-none" />

            <motion.div 
              animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="flex"
            >
              {CIRCULAR_PROJECT_IMAGES.map((item, idx) => (
                <div key={item.id} className="min-w-full md:min-w-[33.333%] flex justify-center px-4">
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.9, 0, -0.9, 0] }}
                    transition={{ duration: 4.8 + (idx % 3) * 0.6, delay: (idx % 3) * 0.45, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05, y: -10 }}
                      onClick={() => navigate('/proyectos', { state: { openProjectId: item.id } })}
                      className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] cursor-pointer relative group bg-stone-200"
                    >
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        width={800}
                        height={800}
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-500 ease-in-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-stone-900/40">
                        <span className="text-white font-black uppercase tracking-[0.2em] text-[9px] transform translate-y-4 group-hover:translate-y-0 transition-transform">Ver {item.id}</span>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const DepartmentCard = ({ dept }: { dept: any; key?: any }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white rounded-[3rem] overflow-hidden shadow-xl border border-stone-100 flex flex-col h-full hover:shadow-2xl hover:border-primary/20 transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={dept.image} 
          alt={dept.type} 
          width={1200}
          height={750}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 z-10 flex flex-wrap gap-2">
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase shadow-lg border backdrop-blur-md ${
            dept.status === 'Disponible' 
              ? 'bg-emerald-500/20 text-emerald-800 border-emerald-500/30 bg-white/90' 
              : dept.status === 'Proyecto en pozo'
              ? 'bg-white text-primary border-white/80 shadow-md'
              : dept.status === 'Proyecto con entrega proxima'
              ? 'bg-white text-sky-800 border-white/80 shadow-md'
              : dept.status === 'Reservado'
              ? 'bg-amber-500/20 text-amber-800 border-amber-500/30 bg-white/90'
              : 'bg-stone-500/20 text-stone-700 border-stone-500/30 bg-white/90'
          }`}>
            {dept.status}
          </span>
          <span className={`px-3 py-1.5 rounded-full text-[9px] font-bold tracking-wider uppercase shadow-md border ${
            dept.building <= 7 
              ? 'bg-white text-emerald-800 border-white/80'
              : 'bg-stone-100/95 text-stone-800 border-stone-300'
          }`}>
            {dept.building <= 7 ? 'Terminada' : 'En construcción'}
          </span>
        </div>
        <div className="absolute bottom-6 right-6 z-10">
          <div className="bg-primary border border-primary/30 text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg">
            Sefirot {dept.building}
          </div>
        </div>
      </div>

      <div className="p-8 md:p-10 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-3xl font-bold tracking-tighter text-stone-900 mb-1.5 flex flex-col leading-none">
              <span className="block">Piso {dept.floor}</span>
              <span className="text-primary italic font-medium text-2xl block mt-1.5">Unidad {dept.unit}</span>
            </h3>
            {dept.type && (
              <p className="text-stone-500 font-bold uppercase tracking-[0.25em] text-[10px]">{dept.type}</p>
            )}
            {dept.orientation && (
              <p className="text-stone-400 font-medium text-xs mt-1">{dept.orientation}</p>
            )}
          </div>
          {dept.supTotal && (
            <div className="text-right flex flex-col items-end">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400 block mb-0.5">Total</span>
              <span className="text-3xl font-black text-stone-900 tracking-tight block">
                {dept.supTotal} m²
              </span>
            </div>
          )}
        </div>

        {/* Breakdown details */}
        {(dept.supCubiertos || dept.supExclusivos || dept.supBalcon || dept.supPatio || dept.supTerrazaParrilla) && (
          <div className="bg-stone-50/80 rounded-2xl p-4 border border-stone-100 mb-6 space-y-2">
            {dept.supCubiertos && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500 font-medium">Cubiertos:</span>
                <span className="text-stone-900 font-bold">{dept.supCubiertos} m²</span>
              </div>
            )}
            {dept.supExclusivos && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500 font-medium">Exclusivos:</span>
                <span className="text-stone-900 font-bold">{dept.supExclusivos} m²</span>
              </div>
            )}
            {dept.supBalcon && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500 font-medium">Balcón:</span>
                <span className="text-stone-900 font-bold">{dept.supBalcon} m²</span>
              </div>
            )}
            {dept.supPatio && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500 font-medium">Patio:</span>
                <span className="text-stone-900 font-bold">{dept.supPatio} m²</span>
              </div>
            )}
            {dept.supTerrazaParrilla && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-500 font-medium">Terraza-parrilla:</span>
                <span className="text-stone-900 font-bold">{dept.supTerrazaParrilla} m²</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-auto space-y-6">
          <div className="h-px bg-stone-100 w-full" />
          <div className="flex items-center gap-6">
            <MagneticButton className="flex-1">
              <a 
                href={`https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20interesa%20la%20unidad%20Piso%20${dept.floor}%20Unidad%20${dept.unit}%20en%20Sefirot%20${dept.building}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-stone-950 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] text-center block hover:bg-primary transition-colors"
              >
                Consultar
              </a>
            </MagneticButton>
            <button
              aria-label={`Ver unidad Piso ${dept.floor} Unidad ${dept.unit} en Sefirot ${dept.building}`}
              className="w-16 h-16 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400 hover:text-primary hover:border-primary/30 transition-all group"
            >
              <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ComingSoonCard = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white rounded-[3rem] overflow-hidden shadow-xl border border-stone-100 flex flex-col h-full hover:shadow-2xl hover:border-primary/20 transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src="https://sefirot.com.ar/images/s10-acceso.webp" 
          alt="Sefirot 10, Dr. Ghío 270, San Lorenzo" 
          width={1200}
          height={750}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 z-10 flex flex-wrap gap-2">
          <span className="px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase shadow-lg border backdrop-blur-md bg-white text-primary border-white/80 shadow-md">
            Proyecto en pozo
          </span>
          <span className="px-3 py-1.5 rounded-full text-[9px] font-bold tracking-wider uppercase shadow-md border bg-stone-100/95 text-stone-800 border-stone-300">
            En construcción
          </span>
        </div>
        <div className="absolute bottom-6 right-6 z-10">
          <div className="bg-primary border border-primary/30 text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg">
            Sefirot 10
          </div>
        </div>
      </div>

      <div className="p-8 md:p-10 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-3xl font-bold tracking-tighter text-stone-900 mb-1.5 flex flex-col leading-none">
              <span className="block">Sefirot 10</span>
              <span className="text-primary italic font-medium text-2xl block mt-1.5">Dr. Ghío 270</span>
            </h3>
            <p className="text-stone-500 font-bold uppercase tracking-[0.25em] text-[10px]">San Lorenzo, Santa Fe</p>
          </div>
        </div>

        <div className="bg-stone-50/80 rounded-2xl p-4 border border-stone-100 mb-6">
          <p className="text-sm text-stone-500 leading-relaxed">
            Unidades disponibles próximamente. Consultanos y te avisamos antes del lanzamiento.
          </p>
        </div>

        <div className="mt-auto space-y-6">
          <div className="h-px bg-stone-100 w-full" />
          <div className="flex items-center gap-6">
            <MagneticButton className="flex-1">
              <a 
                href="https://api.whatsapp.com/send?phone=5493413655282&text=Hola!%20Me%20interesa%20Sefirot%2010%20en%20San%20Lorenzo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-stone-950 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] text-center block hover:bg-primary transition-colors"
              >
                Consultar
              </a>
            </MagneticButton>
            <button
              onClick={() => navigate('/proyectos', { state: { openProjectId: 11 } })}
              aria-label="Ver proyecto Sefirot 10"
              className="w-16 h-16 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400 hover:text-primary hover:border-primary/30 transition-all group"
            >
              <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const DepartmentsPage = () => {
  const [filterBuilding, setFilterBuilding] = useState<string>('todos');
  const [filterType, setFilterType] = useState<string>('todos');
  const [filterStatus, setFilterStatus] = useState<string>('todos');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredDepartments = DEPARTMENTS_LIST.filter(dept => {
    const matchBuilding = filterBuilding === 'todos' || dept.building.toString() === filterBuilding;
    const matchType = filterType === 'todos' || dept.type === filterType;
    
    // Sefirot 7 está terminado; Sefirot 8 y 9 están en construcción
    let matchStatus = true;
    if (filterStatus === 'terminadas') {
      matchStatus = dept.building <= 7;
    } else if (filterStatus === 'construccion') {
      matchStatus = dept.building >= 8;
    }
    
    return matchBuilding && matchType && matchStatus;
  });

  const showS10 =
    (filterBuilding === 'todos' || filterBuilding === '10') &&
    (filterStatus === 'todos' || filterStatus === 'construccion') &&
    filterType === 'todos';

  const buildings = Array.from({ length: 4 }, (_, i) => (i + 7).toString());
  const types = Array.from(new Set(DEPARTMENTS_LIST.map(d => d.type).filter(Boolean)));
  const statuses = Array.from(new Set(DEPARTMENTS_LIST.map(d => d.status)));

  return (
    <main className="min-h-screen bg-stone-50 pt-40 pb-40 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block"
          >
            Busca tu hogar
          </motion.span>
          <RevealText className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight text-stone-900 inline-block">
            Nuestros <span className="italic font-light text-primary">Departamentos Ofrecidos.</span>
          </RevealText>
        </header>

        {/* Filters */}
        <div className="mb-16 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-stone-100 flex flex-col md:flex-row gap-8 items-end">
          <div className="flex-1 w-full space-y-4">
            <label className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-black ml-2">Edificio Sefirot</label>
            <div className="relative">
              <select 
                value={filterBuilding}
                onChange={(e) => setFilterBuilding(e.target.value)}
                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 text-stone-900 font-bold appearance-none focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
              >
                <option value="todos">Todos los Edificios</option>
                {buildings.map(b => (
                  <option key={b} value={b}>Sefirot {b}</option>
                ))}
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                <ChevronRight size={20} className="rotate-90" />
              </div>
            </div>
          </div>

          <div className="flex-1 w-full space-y-4">
            <label className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-black ml-2">Ambientes / Tipo</label>
            <div className="relative">
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 text-stone-900 font-bold appearance-none focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
              >
                <option value="todos">Todos los Tipos</option>
                {types.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                <ChevronRight size={20} className="rotate-90" />
              </div>
            </div>
          </div>

          <div className="flex-1 w-full space-y-4">
            <label className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-black ml-2">Estado de Obra</label>
            <div className="relative">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full bg-stone-50 border-none rounded-2xl py-4 px-6 text-stone-900 font-bold appearance-none focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
              >
                <option value="todos">Unidades disponibles</option>
                <option value="terminadas">Unidades terminadas</option>
                <option value="construccion">Unidades en construcción</option>
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                <ChevronRight size={20} className="rotate-90" />
              </div>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setFilterBuilding('todos');
              setFilterType('todos');
              setFilterStatus('todos');
            }}
            className="md:w-32 py-4 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-primary transition-colors"
          >
            Limpiar
          </motion.button>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredDepartments.map((dept) => (
              <DepartmentCard key={dept.id} dept={dept} />
            ))}
            {showS10 && <ComingSoonCard key="sefirot-10-coming-soon" />}
          </AnimatePresence>
          
          {filteredDepartments.length === 0 && !showS10 && (
            <div className="col-span-full py-32 text-center">
              <p className="text-stone-400 text-xl font-light italic">No se encontraron departamentos con los filtros seleccionados.</p>
              <button 
                onClick={() => {
                  setFilterBuilding('todos');
                  setFilterType('todos');
                  setFilterStatus('todos');
                }}
                className="mt-6 text-primary font-black uppercase tracking-widest text-[10px] border-b-2 border-primary/20 hover:border-primary transition-all"
              >
                Restablecer Búsqueda
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

const SinceBanner = () => {
  const phrases = [
    { bold: 'CONSTRUIMOS', italic: 'Rosario' },
    { bold: 'DISEÑO', italic: '& Calidad' },
    { bold: 'ESPACIOS', italic: 'para vivir' },
  ];
  const items = [...phrases, ...phrases];

  return (
    <section
      aria-label="Construimos Rosario, Diseño & Calidad, Espacios para vivir"
      className="relative bg-stone-950 border-y border-white/10 py-8 md:py-10 overflow-hidden select-none"
    >
      <h2 className="sr-only">Construimos Rosario, Diseño & Calidad, Espacios para vivir</h2>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-36 bg-gradient-to-r from-stone-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-36 bg-gradient-to-l from-stone-950 to-transparent z-10" />

      <motion.div
        aria-hidden="true"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center"
      >
        {[0, 1].map((track) => (
          <div key={track} className="flex items-center shrink-0">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-center shrink-0">
                <span className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white px-8 md:px-12 whitespace-nowrap">
                  {item.bold} <span className="italic font-light text-stone-300">{item.italic}</span>
                </span>
                <span className="w-2.5 h-2.5 rotate-45 bg-primary shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
};

const Home = () => {
  return (
    <main className="relative z-10">
      <Hero />
      <About />
      <SinceBanner />
      <ProjectCarousel />
      <Projects />
      <Stats />
      <Services />
      <Contact />
    </main>
  );
};

/**
 * CONFIGURACIÓN DE IMÁGENES CIRCULARES (Home)
 * Aquí puedes cambiar las imágenes de los 9 círculos que aparecen en el carrusel de inicio.
 * Cambia el enlace dentro de "url" por la imagen que desees para cada número.
 */
const CIRCULAR_PROJECT_IMAGES = [
  { id: 1, url: "https://sefirot.com.ar/images/rsgnhkrp.webp", title: "Círculo Proyecto 1" },
  { id: 2, url: "https://sefirot.com.ar/images/nrTRdJDX.webp", title: "Círculo Proyecto 2" },
  { id: 3, url: "https://sefirot.com.ar/images/jqhFqzkB.webp", title: "Círculo Proyecto 3" },
  { id: 4, url: "https://sefirot.com.ar/images/ZYLMYrD1.webp", title: "Círculo Proyecto 4" },
  { id: 5, url: "https://sefirot.com.ar/images/L4Vb4zbd.webp", title: "Círculo Proyecto 5" },
  { id: 6, url: "https://sefirot.com.ar/images/Kc5Hcnsw.webp", title: "Círculo Proyecto 6" },
  { id: 7, url: "https://sefirot.com.ar/images/RVVbWNkN.webp", title: "Círculo Proyecto 7" },
  { id: 8, url: "https://sefirot.com.ar/images/wMFfWpmM.webp", title: "Círculo Proyecto 8" },
  { id: 9, url: "https://sefirot.com.ar/images/yxnQfHZk.webp", title: "Círculo Proyecto 9" },
  { id: 11, url: "https://sefirot.com.ar/images/s10-circulo.webp", title: "Círculo Proyecto 10" },
  { id: 10, url: "https://sefirot.com.ar/images/sv-circulo.webp", title: "Círculo Sefirot Viviendas" },
];

/**
 * CONFIGURACIÓN DE DEPARTAMENTOS
 * Unidades disponibles para filtrar.
 */
const DEPARTMENTS_LIST = [
  // SEFIROT 9 (Montevideo 1876) - Proyecto en pozo
  { 
    id: 912, 
    building: 9, 
    floor: '01', 
    unit: '02', 
    type: '1 Dormitorio', 
    orientation: 'Frente/Contrafrente',
    supTotal: '74,5', 
    supCubiertos: '52,7', 
    supBalcon: '6,05', 
    supPatio: '15,75',
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/bNj0ZSgh.webp' 
  },
  { 
    id: 913, 
    building: 9, 
    floor: '01', 
    unit: '03', 
    type: '1 Dormitorio', 
    orientation: 'Contrafrente',
    supTotal: '88,05', 
    supCubiertos: '45,1', 
    supBalcon: '6,3', 
    supPatio: '36,65',
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/R0gzYWLr.webp' 
  },
  { 
    id: 922, 
    building: 9, 
    floor: '02', 
    unit: '02', 
    type: '1 Dormitorio', 
    orientation: 'Frente/Contrafrente',
    supTotal: '58,75', 
    supCubiertos: '52,7', 
    supBalcon: '6,05', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/fTh7VSCQ.webp' 
  },
  { 
    id: 923, 
    building: 9, 
    floor: '02', 
    unit: '03', 
    type: '1 Dormitorio', 
    orientation: 'Contrafrente',
    supTotal: '51,4', 
    supCubiertos: '45,1', 
    supBalcon: '6,3', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/8CZVY7Bq.webp' 
  },
  { 
    id: 931, 
    building: 9, 
    floor: '03', 
    unit: '01', 
    type: '1 Dormitorio', 
    orientation: 'Frente',
    supTotal: '50,8', 
    supCubiertos: '44,75', 
    supBalcon: '6,05', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/8PVd7f4V.webp' 
  },
  { 
    id: 933, 
    building: 9, 
    floor: '03', 
    unit: '03', 
    type: '1 Dormitorio', 
    orientation: 'Contrafrente',
    supTotal: '51,4', 
    supCubiertos: '45,1', 
    supBalcon: '6,3', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/Wb6GgpYR.webp' 
  },
  { 
    id: 952, 
    building: 9, 
    floor: '05', 
    unit: '02', 
    type: '2 Dormitorios', 
    orientation: 'Contrafrente',
    supTotal: '86,45', 
    supCubiertos: '77', 
    supBalcon: '9,45', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/VLc9J0gY.webp' 
  },
  { 
    id: 981, 
    building: 9, 
    floor: '08', 
    unit: '01', 
    type: '2 Dormitorios', 
    orientation: 'Frente',
    supTotal: '82,7', 
    supCubiertos: '73,45', 
    supBalcon: '9,25', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/BQG5jPp9.webp' 
  },
  { 
    id: 982, 
    building: 9, 
    floor: '08', 
    unit: '02', 
    type: '2 Dormitorios', 
    orientation: 'Contrafrente',
    supTotal: '86,45', 
    supCubiertos: '65,05', 
    supBalcon: '21,4', 
    status: 'Proyecto en pozo', 
    image: 'https://sefirot.com.ar/images/8CZVY7Bq.webp' 
  },
  
  // SEFIROT 8 (M. Rodríguez 1680) - Proyecto con entrega proxima
  { 
    id: 861, 
    building: 8, 
    floor: '06', 
    unit: '01', 
    type: '2 Dormitorios', 
    orientation: 'Frente/Contrafrente',
    supTotal: '103', 
    supCubiertos: '83', 
    supBalcon: '12', 
    supTerrazaParrilla: '8',
    status: 'Proyecto con entrega proxima', 
    image: 'https://sefirot.com.ar/images/LX48YdNn.webp' 
  },
  { 
    id: 871, 
    building: 8, 
    floor: '07', 
    unit: '01', 
    type: '2 Dormitorios', 
    orientation: 'Frente/Contrafrente',
    supTotal: '103', 
    supCubiertos: '83', 
    supBalcon: '12', 
    supTerrazaParrilla: '8',
    status: 'Proyecto con entrega proxima', 
    image: 'https://sefirot.com.ar/images/C584Wj4s.webp' 
  },
  { 
    id: 881, 
    building: 8, 
    floor: '08', 
    unit: '01', 
    type: '2 Dormitorios', 
    orientation: 'Frente/Contrafrente',
    supTotal: '103', 
    supCubiertos: '83', 
    supBalcon: '12', 
    supTerrazaParrilla: '8',
    status: 'Proyecto con entrega proxima', 
    image: 'https://sefirot.com.ar/images/nLGLhVYJ.webp' 
  },
  
  // SEFIROT 7 (Ov. Lagos 1269) - Disponible (única unidad disponible: 10-02)
  { 
    id: 7102, 
    building: 7, 
    floor: '10', 
    unit: '02', 
    type: '', // Completar tipología exacta si corresponde
    status: 'Disponible', 
    image: 'https://sefirot.com.ar/images/GpZdcRCp.webp' 
  },
];

/**
 * CONFIGURACIÓN DE PROYECTOS
 * Aquí puedes cambiar las imágenes y textos de los 9 proyectos de la página "Proyectos".
 * mainImage: Imagen de la tarjeta principal.
 * gallery: Las 4 imágenes que aparecen al abrir el proyecto.
 */
const PROJECTS_LIST = [
  {
    id: 1,
    title: "Sefirot 1",
    address: "RODRIGUEZ 1694",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/cLMLsHyR.webp",
    description: "Donde el diseño se encuentra con la armonía. Ubicado en una esquina privilegiada, este proyecto destaca por su aprovechamiento integral de la luz y una arquitectura que dialoga con el entorno residencial. Ideal para quienes buscan tranquilidad sin alejarse del pulso urbano.",
    gallery: [
      "https://sefirot.com.ar/images/tCqHttjC.webp",
      "https://sefirot.com.ar/images/xTfSyy21.webp",
      "https://sefirot.com.ar/images/ZKbhFFSp.webp",
      "https://sefirot.com.ar/images/BQSGcc0v.webp",
    ]
  },
  {
    id: 2,
    title: "Sefirot 2",
    address: "9 DE JULIO 1547",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/3Jkrzb7k.webp",
    description: "Modernidad en el corazón de la ciudad. Una propuesta pensada para el ritmo de vida actual. Espacios funcionales con terminaciones de alta gama, situados en un punto estratégico que conecta la comodidad del centro con la calidez de un barrio tradicional.",
    gallery: [
      "https://sefirot.com.ar/images/t45nBDTq.webp",
      "https://sefirot.com.ar/images/5tXWrNWy.webp",
      "https://sefirot.com.ar/images/251Nt8N3.webp",
      "https://sefirot.com.ar/images/Gp4nfhn2.webp",
    ]
  },
  {
    id: 3,
    title: "Sefirot 3",
    address: "MARTIN RODRIGUEZ 1665",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/T1VrjD4T.webp",
    description: "Sofisticación y confort térmico. Este edificio redefine la experiencia de vivir en el centro-norte. Con una estética vanguardista y materiales de alta calidad, SEF 3 ofrece ambientes amplios diseñados para maximizar la entrada de aire y luz natural.",
    gallery: [
      "https://sefirot.com.ar/images/zBhR7YTh.webp",
      "https://sefirot.com.ar/images/C18f7pbb.webp",
      "https://sefirot.com.ar/images/vBp44NPV.webp",
      "https://sefirot.com.ar/images/zf6gTGHC.webp",
    ]
  },
  {
    id: 4,
    title: "Sefirot 4",
    address: "MONTEVIDEO 2517",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/6q5t3d6v.webp",
    description: "Equilibrio entre lo clásico y lo contemporáneo. Situado en una zona de gran crecimiento, este proyecto combina una fachada impactante con interiores minimalistas. Es la síntesis perfecta de espacialidad y diseño, pensado para quienes valoran los detalles constructivos.",
    gallery: [
      "https://sefirot.com.ar/images/j5hRt8T5.webp",
      "https://sefirot.com.ar/images/MHKqTyZR.webp",
      "https://sefirot.com.ar/images/hPRJgNQQ.webp",
      "https://sefirot.com.ar/images/7YrCDjJ4.webp",
      "https://sefirot.com.ar/images/hPRJgNQB.webp",
    ]
  },
  {
    id: 5,
    title: "Sefirot 5",
    address: "PELLEGRINI 2618",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/QxNSdWSW.webp",
    description: "Vida urbana con vistas inmejorables. Ubicado sobre una de las arterias más importantes de Rosario, SEF 5 ofrece una conexión directa con la recreación y los servicios. Arquitectura de alta gama con un enfoque en la durabilidad y el estilo de vida cosmopolita.",
    gallery: [
      "https://sefirot.com.ar/images/Qtfvfvs5.webp",
      "https://sefirot.com.ar/images/3JsVfXMP.webp",
      "https://sefirot.com.ar/images/cJmzJPK0.webp",
      "https://sefirot.com.ar/images/NFWJVcn8.webp",
      "https://sefirot.com.ar/images/qRnk5MLG.webp",
      "https://sefirot.com.ar/images/d1dqxtB2.webp",
      "https://sefirot.com.ar/images/3RpKcJBB.webp",
      "https://sefirot.com.ar/images/rmW8PFJr.webp",
      "https://sefirot.com.ar/images/fLXwrTKx.webp",
    ]
  },
  {
    id: 6,
    title: "Sefirot 6",
    address: "AV. OVIDIO LAGOS 1141",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/nrYWWxzy.webp",
    description: "Innovación en cada metro cuadrado. Un proyecto que destaca por su geometría limpia y soluciones espaciales inteligentes. SEF 6 es la opción ideal para inversores y residentes que buscan una ubicación dinámica con un estándar de construcción superior.",
    gallery: [
      "https://sefirot.com.ar/images/2jBPQcMW.webp",
      "https://sefirot.com.ar/images/Pf8BW39Y.webp",
      "https://sefirot.com.ar/images/YqKTbNBJ.webp",
      "https://sefirot.com.ar/images/D0GNZsRs.webp",
      "https://sefirot.com.ar/images/J0XFnJST.webp",
      "https://sefirot.com.ar/images/GmCW47L7.webp",
      "https://sefirot.com.ar/images/s2nq03pH.webp",
      "https://sefirot.com.ar/images/438qFXzz.webp",
      "https://sefirot.com.ar/images/ZqYXcWyR.webp",
      "https://sefirot.com.ar/images/sftdrfbY.webp",
      "https://sefirot.com.ar/images/xjWD2jB4.webp",
      "https://sefirot.com.ar/images/mZ0fsZKV.webp",
    ]
  },
  {
    id: 7,
    title: "Sefirot 7",
    address: "AV. OVIDIO LAGOS 1261",
    category: "Desarrollo Inmobiliario",
    mainImage: "https://sefirot.com.ar/images/brHg6tQX.webp",
    description: "El estándar de calidad que estabas buscando. Continuando con nuestra línea de excelencia sobre Av. Ovidio Lagos, este edificio se centra en la amplitud de sus ambientes y la selección de materiales nobles, garantizando una inversión segura y una habitabilidad excepcional.",
    gallery: [
      "https://sefirot.com.ar/images/gks483zR.webp",
      "https://sefirot.com.ar/images/6q0VVNXp.webp",
      "https://sefirot.com.ar/images/7ZtqW7tp.webp",
      "https://sefirot.com.ar/images/6Q7BJ3FP.webp",
      "https://sefirot.com.ar/images/Mp3zFRrk.webp",
      "https://sefirot.com.ar/images/5tZbxJVQ.webp",
      "https://sefirot.com.ar/images/QMBjGtRr.webp",
      "https://sefirot.com.ar/images/FK2N9v4c.webp",
      "https://sefirot.com.ar/images/0N69RQLS.webp",
      "https://sefirot.com.ar/images/GpZdcRCp.webp",
      "https://sefirot.com.ar/images/k5V734k6.webp",
      "https://sefirot.com.ar/images/Dztn2hTW.webp",
      "https://sefirot.com.ar/images/TPZfRx6L.webp",
    ]
  },
  {
    id: 8,
    title: "Sefirot 8",
    address: "RODRIGUEZ 1680",
    category: "Desarrollo Inmobiliario",
    badge: "EN CONSTRUCCIÓN",
    mainImage: "https://sefirot.com.ar/images/HLFsYw2L.webp",
    description: "Exclusividad y diseño de autor. A pasos de los principales parques de la ciudad, SEF 8 propone una arquitectura abierta y luminosa. Cada unidad refleja nuestro compromiso con las terminaciones de lujo y la optimización de los espacios comunes.",
    gallery: [
      "https://sefirot.com.ar/images/nLGLhVYJ.webp",
      "https://sefirot.com.ar/images/wvxjyK09.webp",
      "https://sefirot.com.ar/images/HL9LkW4W.webp",
      "https://sefirot.com.ar/images/LX48YdNn.webp",
      "https://sefirot.com.ar/images/J0XQ9bQk.webp",
      "https://sefirot.com.ar/images/C584Wj4s.webp",
      "https://sefirot.com.ar/images/3NGZPgZR.webp",
      "https://sefirot.com.ar/images/tTw5SrFW.webp",
      "https://sefirot.com.ar/images/xChRxsLb.webp",
      "https://sefirot.com.ar/images/D0GctqcW.webp",
    ]
  },
  {
    id: 9,
    title: "Sefirot 9",
    address: "MONTEVIDEO 1876",
    category: "Desarrollo Inmobiliario",
    badge: "EN CONSTRUCCIÓN",
    mainImage: "https://sefirot.com.ar/images/8CZVY7Bq.webp",
    description: "Tu refugio en el centro de Rosario. Una propuesta que prioriza la intimidad y el confort. Con una ubicación estratégica cerca de facultades y centros comerciales, este edificio equilibra la funcionalidad con el sello estético característico de Sefirot.",
    gallery: [
      "https://sefirot.com.ar/images/R0gzYWLr.webp",
      "https://sefirot.com.ar/images/d0sYn2rq.webp",
      "https://sefirot.com.ar/images/9fLjkDYc.webp",
      "https://sefirot.com.ar/images/bNj0ZSgh.webp",
      "https://sefirot.com.ar/images/8PVd7f4V.webp",
      "https://sefirot.com.ar/images/fTh7VSCQ.webp",
      "https://sefirot.com.ar/images/VLc9J0gY.webp",
      "https://sefirot.com.ar/images/BQG5jPp9.webp",
      "https://sefirot.com.ar/images/Wb6GgpYR.webp",
      "https://sefirot.com.ar/images/kXFQKMY3.webp",
    ]
  },
  {
    id: 11,
    title: "Sefirot 10",
    address: "DR. GHIO 270, SAN LORENZO",
    category: "Desarrollo Inmobiliario",
    badge: "PROYECTO EN POZO",
    mainImage: "https://sefirot.com.ar/images/s10-fachada.webp",
    description: "Sefirot llega a San Lorenzo. Nuestro nuevo desarrollo en Dr. Ghio 270 lleva el sello de calidad y diseño de Sefirot a una ciudad en pleno crecimiento. Un proyecto en pozo pensado para quienes buscan invertir desde el inicio, con la confianza de más de 20 años construyendo en la región.",
    gallery: [
      "https://sefirot.com.ar/images/s10-acceso.webp",
      "https://sefirot.com.ar/images/s10-cocheras.webp",
      "https://sefirot.com.ar/images/s10-dormitorio.webp",
      "https://sefirot.com.ar/images/s10-terraza.webp",
    ]
  },
  {
    id: 10,
    title: "Sefirot Viviendas",
    address: "Vida Club de Campo",
    category: "Desarrollo Residencial",
    mainImage: "https://sefirot.com.ar/images/Hn4Ghg1c.webp",
    description: "Arquitectura a medida en un entorno natural único. Con esta vivienda diseñada y construida íntegramente a medida en Vida Club de Campo, inauguramos una nueva etapa llevando el sello estético y la excelencia constructiva de Sefirot al mundo de las casas unifamiliares. Espacios amplios, líneas contemporáneas y terminaciones de alta gama pensadas para disfrutar cada detalle en Funes.",
    gallery: [
      "https://sefirot.com.ar/images/Wz6RHvct.webp",
      "https://sefirot.com.ar/images/hvbF5BR4.webp",
      "https://sefirot.com.ar/images/L5MKDs7c.webp",
      "https://sefirot.com.ar/images/PJksyqc9.webp",
      "https://sefirot.com.ar/images/0jqRnN3h.webp",
      "https://sefirot.com.ar/images/ZnhtHqg1.webp",
    ]
  }
];

const ProjectsPage = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const selectedProject = PROJECTS_LIST.find(p => p.id === selectedId);
  const allProjectImages = selectedProject ? [selectedProject.mainImage, ...selectedProject.gallery].filter(Boolean) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
    // Check if we reached this page from the carousel with a specific project to open
    if (location.state?.openProjectId) {
      setSelectedId(location.state.openProjectId);
      setActiveImageIndex(0);
    }
  }, [location.state]);

  useEffect(() => {
    const proyectoParam = new URLSearchParams(location.search).get('proyecto');
    if (proyectoParam) {
      const parsedId = Number(proyectoParam);
      if (PROJECTS_LIST.some(p => p.id === parsedId)) {
        setSelectedId(parsedId);
        setActiveImageIndex(0);
        navigate('/proyectos', { replace: true });
      }
    }
  }, [location.search, navigate]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (selectedId && allProjectImages.length > 1) {
      interval = setInterval(() => {
        setActiveImageIndex((prev) => (prev + 1) % allProjectImages.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [selectedId, allProjectImages.length, activeImageIndex]);

  return (
    <main className="min-h-screen bg-stone-950 pt-40 pb-40 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block"
          >
            Portafolio Completo
          </motion.span>
          <RevealText className="text-6xl md:text-9xl font-bold tracking-tighter leading-tight text-white inline-block">
            Nuestros <span className="italic font-light text-stone-300">Desarrollos.</span>
          </RevealText>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {PROJECTS_LIST.map((project, idx) => (
            <motion.div
              layoutId={`card-${project.id}`}
              onClick={() => {
                setSelectedId(project.id);
                setActiveImageIndex(0);
              }}
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-square overflow-hidden rounded-[2.5rem] bg-stone-900 cursor-pointer shadow-2xl border border-white/5"
            >
              {project.mainImage ? (
                <RevealImage 
                  src={project.mainImage} 
                  alt={project.title} 
                  delay={idx * 0.05}
                  layoutId={`image-${project.id}`}
                  className="w-full h-full transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3 text-white/20">
                    <Building2 size={48} strokeWidth={1.2} />
                    <span className="text-[10px] font-black uppercase tracking-[0.35em]">Próximamente imágenes</span>
                  </div>
                </div>
              )}

              {project.badge && (
                <div className="absolute top-6 left-6 z-40 md:group-hover:opacity-0 transition-opacity duration-300 flex gap-2">
                  <div className="bg-primary text-white px-4 py-1.5 rounded-full border border-primary/30 shadow-lg flex items-center justify-center">
                    <span className="font-black tracking-[0.2em] uppercase text-[10px] text-center">
                      {project.badge}
                    </span>
                  </div>
                </div>
              )}

              {/* Number Circle - Bottom Right */}
              {CIRCULAR_PROJECT_IMAGES.find(img => img.id === project.id) && (
                <div className="absolute bottom-6 right-6 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/50 overflow-hidden shadow-2xl md:group-hover:opacity-0 transition-opacity duration-300 bg-white/20 backdrop-blur-sm">
                  <img 
                    src={CIRCULAR_PROJECT_IMAGES.find(img => img.id === project.id)?.url} 
                    alt={project.title}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              
              {/* Permanent elegant gradient on mobile (or cards without image yet), interactive dynamic overlay on hover for desktop */}
              <div className={`absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent transition-all duration-700 md:backdrop-blur-[2px] z-20 ${project.mainImage ? 'opacity-100 md:opacity-0 md:group-hover:opacity-100' : 'opacity-100'}`} />
              
              <div className={`absolute inset-0 p-6 sm:p-8 md:p-10 flex flex-col justify-between transition-all duration-500 z-30 ${project.mainImage ? 'opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0' : 'opacity-100 translate-y-0'}`}>
                <div className="flex justify-between items-start">
                  <span className="text-white/80 md:text-white/60 font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[10px]">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white flex-shrink-0">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                
                <div>
                  <motion.h3 
                    layoutId={`title-${project.id}`}
                    className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tighter mb-2"
                  >
                    {project.title}
                  </motion.h3>
                  
                  {project.address && (
                    <p className="text-stone-300/90 font-bold uppercase tracking-[0.15em] text-[10px] mb-3 leading-snug flex items-center gap-1.5 whitespace-nowrap">
                      <MapPin size={12} className="text-primary flex-shrink-0" />
                      <span>{project.address}</span>
                    </p>
                  )}
                  <div className="w-12 h-1 bg-primary rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-stone-950/98 backdrop-blur-2xl z-0"
            />
            
            <motion.div 
              layoutId={`card-${selectedId}`}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-stone-50 rounded-[4rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/10 z-10"
            >
              <button 
                onClick={() => setSelectedId(null)}
                aria-label="Cerrar detalle del proyecto"
                className="absolute top-8 right-8 z-[60] p-5 bg-white shadow-xl hover:bg-stone-50 rounded-full transition-all group scale-90 md:scale-100"
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-500" />
              </button>

              <div className="w-full md:w-1/2 h-[400px] md:h-auto relative overflow-hidden bg-stone-900">
                {allProjectImages.length > 0 ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={activeImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        src={allProjectImages[activeImageIndex]}
                        alt="Current Display"
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                    
                    {/* Progress bar for slideshow */}
                    {allProjectImages.length > 1 && (
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-10">
                        <motion.div 
                          key={activeImageIndex}
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 5, ease: "linear" }}
                          className="h-full bg-primary"
                        />
                      </div>
                    )}
                    
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/30 bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950">
                    <Building2 size={64} strokeWidth={1.2} />
                    <span className="text-xs font-black uppercase tracking-[0.35em]">Imágenes próximamente</span>
                  </div>
                )}
              </div>

              <div className="w-full md:w-1/2 p-10 md:p-20 overflow-y-auto bg-white custom-scrollbar">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 block">
                    {selectedProject?.id === 8 
                      ? "Proyecto en Obra" 
                      : selectedProject?.id === 9 || selectedProject?.id === 11
                        ? "Proyecto en Pozo" 
                        : selectedProject?.id === 10
                          ? "Desarrollo Residencial"
                          : "Proyecto en Detalle"}
                  </span>
                  {selectedProject?.badge && (
                    <div className="mb-6">
                      <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase border border-primary/20 shadow-sm">
                        {selectedProject.badge}
                      </span>
                    </div>
                  )}
                  <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 text-stone-900">
                    {selectedProject?.title}
                  </h2>
                  {selectedProject?.address && (
                    <h3 className="text-sm sm:text-lg md:text-xl font-bold text-primary uppercase tracking-[0.12em] mb-12 flex items-center gap-2 whitespace-nowrap">
                      <MapPin size={20} className="flex-shrink-0" />
                      <span>{selectedProject.address}</span>
                    </h3>
                  )}
                  <p className="text-xl text-stone-500 font-light leading-relaxed mb-16">
                    {selectedProject?.description}
                  </p>

                  {allProjectImages.length > 0 && (
                    <div className="grid grid-cols-2 gap-6">
                      {allProjectImages.map((img, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9, y: 30 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          onClick={() => setActiveImageIndex(i)}
                          className={`aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg group border-4 cursor-pointer transition-all duration-500 relative ${activeImageIndex === i ? 'border-primary' : 'border-stone-100'}`}
                        >
                          <img 
                            src={img} 
                            alt={`Gallery ${i}`} 
                            width={800}
                            height={600}
                            loading="lazy"
                            className={`w-full h-full object-cover transition-transform duration-1000 ${activeImageIndex === i ? 'scale-110' : 'group-hover:scale-105'}`} 
                            referrerPolicy="no-referrer"
                          />
                          {activeImageIndex !== i && (
                            <div className="absolute inset-0 bg-white/40 group-hover:bg-transparent transition-colors duration-500" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}

                  <div className="mt-20 pt-10 border-t border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-400">
                        {selectedProject?.id === 10
                          ? "Funes, Gran Rosario"
                          : selectedProject?.id === 11
                            ? "San Lorenzo, Gran Rosario"
                            : "Rosario, Argentina"}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ x: -10 }}
                      onClick={() => setSelectedId(null)}
                      className="flex items-center gap-3 text-stone-900 font-black uppercase tracking-[0.3em] text-[10px] hover:text-primary transition-all"
                    >
                      <ArrowLeft size={16} /> Volver
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};

const LocationsPage = () => {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="bg-stone-50 pt-[68px] md:pt-[80px]">
      <iframe
        src="https://sefirot.com.ar/mapa/mapa-obras.html"
        title="Mapa de ubicaciones de las obras de Sefirot"
        allow="fullscreen"
        className="w-full border-0 block"
        style={{ height: isMobile ? 'calc(100dvh - 68px)' : 'calc(100dvh - 80px)', minHeight: 480 }}
      />
    </main>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <BrowserRouter>
      <div className="min-h-screen selection:bg-primary selection:text-white bg-stone-50">
        <CustomCursor />
        <BackgroundElements />
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
          style={{ scaleX }}
        />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/departamentos" element={<DepartmentsPage />} />
          <Route path="/ubicaciones" element={<LocationsPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
