"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import {
  allProducts,
  brandProducts,
  brands,
  getProductSlug,
} from "./data";
import {
  EASE_PREMIUM,
  MotionSectionReveal,
  SPRING_SNAPPY,
  SPRING_SMOOTH,
} from "./motion";

export default function TopBrandProductsSection() {
  const [selectedBrand, setSelectedBrand] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredProducts = useMemo(() => {
    if (selectedBrand === "All") return brandProducts;

    const normalizedBrand = selectedBrand.toLowerCase();
    return allProducts.filter(
      (product) =>
        product.attributes?.brand?.toLowerCase() === normalizedBrand ||
        product.category.toLowerCase() === normalizedBrand ||
        product.name.toLowerCase().includes(normalizedBrand),
    );
  }, [selectedBrand]);

  return (
    <section
      aria-labelledby="top-brand-products-heading"
      className="bg-background"
      id="top-brand-products"
    >
      <MotionSectionReveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SectionTitle
          eyebrow="Brands worth knowing"
          title="Top Brand Products"
          titleId="top-brand-products-heading"
        />
        <div
          aria-label="Featured brands"
          className="mb-6 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
        >
          {brands.map((brand) => {
            const isSelected = selectedBrand === brand;

            return (
              <motion.button
                aria-selected={isSelected}
                className={`relative shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? "border-primary text-primary-foreground"
                    : "border-border bg-surface-secondary text-text-secondary hover:border-primary/50 hover:text-text-primary"
                }`}
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                role="tab"
                transition={SPRING_SNAPPY}
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              >
                {isSelected ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary"
                    layoutId="top-brand-active-pill"
                    transition={SPRING_SNAPPY}
                  />
                ) : null}
                <span className="relative z-10">{brand}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="grid gap-3 sm:grid-cols-3 sm:gap-4"
          layout={!shouldReduceMotion}
          transition={SPRING_SMOOTH}
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <motion.div
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, y: 8 }
                  }
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, scale: 0.96, y: 12 }
                  }
                  key={`${selectedBrand}-${getProductSlug(product)}`}
                  layout={!shouldReduceMotion}
                  transition={{ duration: 0.34, ease: EASE_PREMIUM }}
                >
                  <ProductCard animate product={product} />
                </motion.div>
              ))
            ) : (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="col-span-full rounded-xl border border-border bg-surface p-8 text-center"
                exit={{ opacity: 0 }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                key={`empty-${selectedBrand}`}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              >
                <p className="text-sm font-medium text-text-primary">
                  No products listed under {selectedBrand} yet.
                </p>
                <button
                  className="mt-3 inline-flex min-h-9 items-center justify-center rounded-lg border border-primary/40 px-4 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSelectedBrand("All")}
                  type="button"
                >
                  View all brands
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </MotionSectionReveal>
    </section>
  );
}
