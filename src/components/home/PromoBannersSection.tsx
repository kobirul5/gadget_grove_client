"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, stagger, useReducedMotion } from "motion/react";
import {
  EASE_PREMIUM,
  SPRING_SMOOTH,
  VIEWPORT_ONCE,
  imageRevealVariants,
} from "./motion";

const banners = [
  {
    href: "#featured-products",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Smart watch collection",
    eyebrow: "Find your rhythm",
    title: "Smartwatch Collection",
  },
  {
    href: "#featured-products",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Tablet and laptop collection",
    eyebrow: "Make room for ideas",
    title: "iPad Collection",
  },
];

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.08, { startDelay: 0.14 }),
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_PREMIUM },
  },
};

export default function PromoBannersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Featured collections"
      className="mx-auto grid max-w-7xl gap-3 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-2 lg:px-8"
    >
      {banners.map((banner, index) => (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          key={banner.title}
          transition={{
            duration: 0.55,
            delay: index * 0.1,
            ease: EASE_PREMIUM,
          }}
          viewport={VIEWPORT_ONCE}
          whileHover={shouldReduceMotion ? undefined : "hover"}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Link
            className="group relative flex min-h-44 items-end overflow-hidden rounded-xl bg-surface-secondary p-6"
            href={banner.href}
          >
            <motion.div
              aria-label={banner.imageAlt}
              className="absolute inset-0 will-change-transform"
              initial={shouldReduceMotion ? "visible" : "hidden"}
              role="img"
              variants={imageRevealVariants}
              viewport={VIEWPORT_ONCE}
              whileInView="visible"
            >
              <motion.div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url("${banner.image}")`,
                }}
                transition={SPRING_SMOOTH}
                variants={{
                  hover: { scale: 1.05 },
                }}
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-footer/90 via-footer/40 to-transparent" />
            <motion.div
              className="relative z-10 max-w-xs text-footer-foreground"
              initial={shouldReduceMotion ? "visible" : "hidden"}
              variants={textContainerVariants}
              viewport={VIEWPORT_ONCE}
              whileInView="visible"
            >
              <motion.p
                className="text-[10px] font-semibold tracking-widest uppercase"
                variants={textItemVariants}
              >
                {banner.eyebrow}
              </motion.p>
              <motion.h2
                className="mt-1 text-xl font-semibold"
                variants={textItemVariants}
              >
                {banner.title}
              </motion.h2>
              <motion.span
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium"
                variants={textItemVariants}
              >
                Explore collection
                <motion.span
                  className="inline-flex"
                  transition={SPRING_SMOOTH}
                  variants={{
                    hover: { x: 4 },
                  }}
                >
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </motion.span>
              </motion.span>
            </motion.div>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
