"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  stagger,
  useReducedMotion,
} from "motion/react";
import {
  EASE_PREMIUM,
  SPRING_SNAPPY,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
} from "./motion";

const heroSlides = [
  {
    id: "galaxy-s-series",
    eyebrow: "introducing the new",
    titleTop: "Galaxy S Series",
    titleAccent: "Made for more.",
    description: "Meet the next generation of everyday performance.",
    ctaLabel: "Explore the range",
    ctaHref: "#new-trends",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "New generation smartphone",
  },
  {
    id: "studio-audio",
    eyebrow: "immersive everyday sound",
    titleTop: "Studio Wireless",
    titleAccent: "Built to move.",
    description: "Crisp acoustic clarity and all-day comfort wherever you go.",
    ctaLabel: "Explore the range",
    ctaHref: "#featured-products",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Studio wireless headphones",
  },
  {
    id: "pavilion-power",
    eyebrow: "ready for work & study",
    titleTop: "HP Pavilion 16",
    titleAccent: "Space to create.",
    description: "Ryzen 7 performance paired with a roomy 16-inch display.",
    ctaLabel: "Explore the range",
    ctaHref: "#flash-sale",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "HP Pavilion 16 laptop",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "100% Genuine",
    detail: "Authentic products",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    detail: "Nationwide shipping",
  },
  {
    icon: BadgeCheck,
    title: "Official Warranty",
    detail: "Shopping with confidence",
  },
  {
    icon: ArrowRight,
    title: "Easy Returns",
    detail: "7-day return policy",
  },
];

const heroContentContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.08, { startDelay: 0.08 }),
    },
  },
};

const heroContentItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: EASE_PREMIUM },
  },
};

const benefitContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.08, { startDelay: 0.1 }),
    },
  },
};

const benefitItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_PREMIUM },
  },
};

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  return (
    <section className="bg-background-soft">
      <div className="mx-auto max-w-7xl px-4 pt-5 pb-8 sm:px-6 sm:pt-7 sm:pb-10 lg:px-8">
        <div className="grid gap-3 md:grid-cols-[1.7fr_0.9fr]">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="relative isolate flex min-h-64 overflow-hidden rounded-2xl bg-footer text-footer-foreground sm:min-h-80"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            onBlur={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                animate={{ opacity: 0.55, scale: 1 }}
                aria-label={currentSlide.imageAlt}
                className="absolute inset-0 sm:inset-y-0 sm:right-0 sm:left-[30%]"
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0.55, scale: 1 }
                    : { opacity: 0, scale: 1.09 }
                }
                key={currentSlide.id}
                role="img"
                transition={{ duration: 0.7, ease: EASE_PREMIUM }}
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -6, 0] }
                  }
                  className="h-full w-full bg-cover bg-center will-change-transform"
                  style={{
                    backgroundImage: `url("${currentSlide.image}")`,
                    scale: shouldReduceMotion ? 1 : 1.03,
                  }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : {
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-r from-footer via-footer/85 to-footer/15" />

            <div className="relative z-10 flex max-w-lg flex-col justify-center p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  animate="visible"
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, transition: { duration: 0.2 } }
                  }
                  initial={shouldReduceMotion ? "visible" : "hidden"}
                  key={currentSlide.id}
                  variants={heroContentContainer}
                >
                  <motion.p
                    className="text-xs text-footer-foreground/75"
                    variants={heroContentItem}
                  >
                    {currentSlide.eyebrow}
                  </motion.p>
                  <motion.h1
                    className="mt-2 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl"
                    variants={heroContentItem}
                  >
                    {currentSlide.titleTop}
                    <span className="mt-1 block text-primary">
                      {currentSlide.titleAccent}
                    </span>
                  </motion.h1>
                  <motion.p
                    className="mt-3 max-w-sm text-xs leading-5 text-footer-foreground/75 sm:text-sm"
                    variants={heroContentItem}
                  >
                    {currentSlide.description}
                  </motion.p>
                  <motion.div
                    className="mt-5 w-fit"
                    variants={heroContentItem}
                  >
                    <motion.div
                      className="inline-block"
                      transition={SPRING_SNAPPY}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    >
                      <Link
                        className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                        href={currentSlide.ctaHref}
                      >
                        {currentSlide.ctaLabel}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              <div
                aria-label={`Slide ${activeSlide + 1} of ${heroSlides.length}`}
                className="mt-6 flex items-center gap-1.5"
                role="tablist"
              >
                {heroSlides.map((slide, index) => {
                  const isActive = index === activeSlide;
                  return (
                    <button
                      aria-label={`Show slide ${index + 1}: ${slide.titleTop}`}
                      aria-selected={isActive}
                      className="relative flex h-3 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      key={slide.id}
                      onClick={() => setActiveSlide(index)}
                      role="tab"
                      type="button"
                    >
                      {isActive ? (
                        <motion.span
                          className="h-1 w-6 rounded-full bg-primary"
                          layoutId="hero-slide-indicator"
                          transition={SPRING_SMOOTH}
                        />
                      ) : (
                        <span className="size-1.5 rounded-full bg-footer-foreground/40 transition-colors hover:bg-footer-foreground/70" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="group relative flex min-h-48 items-end overflow-hidden rounded-2xl bg-background-soft p-5 sm:min-h-64 sm:p-7"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: 0.58, delay: 0.12, ease: EASE_PREMIUM }}
          >
            <motion.div
              animate={{ scale: 1, opacity: 1 }}
              aria-label="Colorful smartphones"
              className="absolute inset-0 bg-cover bg-center will-change-transform"
              initial={
                shouldReduceMotion
                  ? false
                  : { scale: 1.08, opacity: 0.7 }
              }
              role="img"
              style={{
                backgroundImage:
                  'url("https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1000&q=85")',
              }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_PREMIUM }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent" />
            <motion.div
              animate="visible"
              className="relative z-10"
              initial={shouldReduceMotion ? "visible" : "hidden"}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    delayChildren: stagger(0.08, { startDelay: 0.2 }),
                  },
                },
              }}
            >
              <motion.p
                className="text-[10px] font-semibold tracking-widest text-primary uppercase"
                variants={heroContentItem}
              >
                The everyday upgrade
              </motion.p>
              <motion.h2
                className="mt-1 max-w-xs text-xl font-semibold text-text-primary sm:text-2xl"
                variants={heroContentItem}
              >
                Find your perfect match.
              </motion.h2>
              <motion.div
                className="mt-3 w-fit"
                variants={heroContentItem}
                whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              >
                <Link
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
                  href="#featured-products"
                >
                  Shop smartphones
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
          initial={shouldReduceMotion ? "visible" : "hidden"}
          variants={benefitContainer}
          viewport={VIEWPORT_ONCE}
          whileInView="visible"
        >
          {benefits.map((benefit) => (
            <motion.div
              className="group flex items-center gap-2.5 rounded-lg p-1 -m-1 transition-colors"
              key={benefit.title}
              transition={SPRING_SNAPPY}
              variants={benefitItem}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            >
              <motion.span
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                initial={
                  shouldReduceMotion
                    ? false
                    : { scale: 0.78, rotate: -10 }
                }
                transition={SPRING_SMOOTH}
                viewport={VIEWPORT_ONCE}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { scale: 1.08, rotate: 6 }
                }
                whileInView={{ scale: 1, rotate: 0 }}
              >
                <benefit.icon aria-hidden="true" className="size-4" />
              </motion.span>
              <span>
                <strong className="block text-[11px] font-semibold text-text-primary transition-colors group-hover:text-primary">
                  {benefit.title}
                </strong>
                <span className="text-[10px] text-text-secondary">
                  {benefit.detail}
                </span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
