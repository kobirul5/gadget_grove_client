"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import SectionTitle from "./SectionTitle";
import { getProductSlug, trendingProducts } from "./data";
import {
  EASE_PREMIUM,
  MotionStaggerContainer,
  MotionStaggerItem,
  SPRING_SNAPPY,
  SPRING_SMOOTH,
} from "./motion";

export default function TrendingNowSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="trending-now-heading"
      className="bg-background-soft"
      id="trending-now"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SectionTitle
          eyebrow="What everyone's talking about"
          href="#top-brand-products"
          title="Trending Now"
          titleId="trending-now-heading"
        />
        <MotionStaggerContainer
          className="grid gap-3 sm:grid-cols-2 sm:gap-4"
          staggerDelay={0.07}
        >
          {trendingProducts.map((product) => (
            <MotionStaggerItem key={product.name}>
              <motion.div
                initial="rest"
                transition={SPRING_SMOOTH}
                whileHover={shouldReduceMotion ? undefined : "hover"}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              >
                <motion.div
                  variants={{
                    rest: { x: 0 },
                    hover: { x: 4, transition: SPRING_SMOOTH },
                  }}
                >
                  <Link
                    className="group flex items-center gap-3 overflow-hidden rounded-xl border border-border/80 bg-surface p-2.5 transition-colors duration-200 hover:border-primary/40 hover:bg-surface-secondary/70 hover:shadow-md sm:gap-4 sm:p-3"
                    href={`/products/${getProductSlug(product)}`}
                  >
                    <div className="size-20 shrink-0 overflow-hidden rounded-lg bg-surface-secondary sm:size-24">
                      <motion.div
                        aria-label={product.name}
                        className="h-full w-full bg-cover bg-center will-change-transform"
                        role="img"
                        style={{ backgroundImage: `url("${product.image}")` }}
                        transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                        variants={{
                          rest: { scale: 1 },
                          hover: { scale: 1.07 },
                        }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] text-text-secondary">
                        {product.category}
                      </p>
                      <h3 className="mt-1 truncate text-sm font-medium text-text-primary transition-colors group-hover:text-primary">
                        {product.name}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-text-primary">
                          {product.price}
                        </span>
                        <span className="text-[10px] text-text-secondary line-through">
                          {product.oldPrice}
                        </span>
                      </div>
                    </div>
                    <motion.span
                      className="mr-1 inline-flex shrink-0 text-text-secondary transition-colors group-hover:text-primary"
                      transition={SPRING_SNAPPY}
                      variants={{
                        rest: { x: 0 },
                        hover: { x: 4 },
                      }}
                    >
                      <ChevronRight aria-hidden="true" className="size-4" />
                    </motion.span>
                  </Link>
                </motion.div>
              </motion.div>
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </div>
    </section>
  );
}
