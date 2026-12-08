"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { getProductSlug, type Product } from "./data";
import { EASE_PREMIUM, SPRING_SNAPPY, SPRING_SMOOTH } from "./motion";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
  animate?: boolean;
  isFlashSale?: boolean;
};

export default function ProductCard({
  product,
  compact = false,
  animate = false,
  isFlashSale = false,
}: ProductCardProps) {
  const productHref = `/products/${getProductSlug(product)}`;
  const shouldReduceMotion = useReducedMotion();
  const enableMotion = animate && !shouldReduceMotion;

  if (!animate) {
    return (
      <article className="group min-w-0 overflow-hidden rounded-xl border border-border/80 bg-surface transition-shadow hover:shadow-md hover:shadow-primary/5">
        <Link
          aria-label={`View details for ${product.name}`}
          className="relative block aspect-[1.08/1] overflow-hidden bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href={productHref}
        >
          <div
            aria-label={product.name}
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
            role="img"
            style={{ backgroundImage: `url("${product.image}")` }}
          />
          {product.label && (
            <span className="absolute top-2 left-2 rounded-full bg-primary px-2 py-1 text-[9px] font-semibold text-primary-foreground">
              {product.label}
            </span>
          )}
          {!compact && (
            <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-1 text-[9px] font-semibold text-primary-foreground">
              Sale
            </span>
          )}
        </Link>
        <div className={compact ? "p-3" : "p-3.5"}>
          <p className="truncate text-[10px] text-text-secondary">
            {product.category}
          </p>
          <h3 className="mt-1 truncate text-xs font-medium text-text-primary sm:text-sm">
            <Link
              className="rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              href={productHref}
            >
              {product.name}
            </Link>
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-semibold text-text-primary">
              {product.price}
            </span>
            <span className="text-[10px] text-text-secondary line-through">
              {product.oldPrice}
            </span>
          </div>
          <Link
            className="mt-3 inline-flex min-h-9 w-full items-center justify-center rounded-lg border border-primary/40 px-2 py-2 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            href={productHref}
          >
            View product
          </Link>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      className="group min-w-0 overflow-hidden rounded-xl border border-border/80 bg-surface transition-shadow hover:shadow-lg hover:shadow-primary/10"
      initial="rest"
      transition={SPRING_SMOOTH}
      whileHover={enableMotion ? "hover" : undefined}
    >
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: -4, transition: SPRING_SMOOTH },
        }}
      >
        <Link
          aria-label={`View details for ${product.name}`}
          className="relative block aspect-[1.08/1] overflow-hidden bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href={productHref}
        >
          <motion.div
            aria-label={product.name}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            role="img"
            style={{ backgroundImage: `url("${product.image}")` }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.06 },
            }}
          />
          {product.label && (
            <motion.span
              className="absolute top-2 left-2 rounded-full bg-primary px-2 py-1 text-[9px] font-semibold text-primary-foreground"
              initial={enableMotion ? { opacity: 0, scale: 0.85 } : false}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView={{ opacity: 1, scale: 1 }}
            >
              {product.label}
            </motion.span>
          )}
          {!compact && (
            <motion.span
              animate={
                isFlashSale && enableMotion
                  ? {
                      scale: [1, 1.06, 1],
                      opacity: [0.92, 1, 0.92],
                    }
                  : { opacity: 1, scale: 1 }
              }
              className="absolute top-2 right-2 rounded-full bg-primary px-2 py-1 text-[9px] font-semibold text-primary-foreground"
              initial={enableMotion ? { opacity: 0, scale: 0.85 } : false}
              transition={
                isFlashSale && enableMotion
                  ? {
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.35, ease: EASE_PREMIUM }
              }
            >
              Sale
            </motion.span>
          )}
        </Link>
        <div className={compact ? "p-3" : "p-3.5"}>
          <p className="truncate text-[10px] text-text-secondary">
            {product.category}
          </p>
          <h3 className="mt-1 truncate text-xs font-medium text-text-primary transition-colors group-hover:text-primary sm:text-sm">
            <Link
              className="rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              href={productHref}
            >
              {product.name}
            </Link>
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-semibold text-text-primary transition-colors duration-200 group-hover:text-primary">
              {product.price}
            </span>
            <motion.span
              className="text-[10px] text-text-secondary line-through"
              initial={
                isFlashSale && enableMotion
                  ? { opacity: 0, x: -4 }
                  : false
              }
              transition={{ duration: 0.35, delay: 0.08, ease: EASE_PREMIUM }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              {product.oldPrice}
            </motion.span>
          </div>
          <motion.div
            className="mt-3"
            transition={SPRING_SNAPPY}
            whileHover={enableMotion ? { scale: 1.015 } : undefined}
            whileTap={enableMotion ? { scale: 0.97 } : undefined}
          >
            <Link
              className="inline-flex min-h-9 w-full items-center justify-center rounded-lg border border-primary/40 px-2 py-2 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              href={productHref}
            >
              View product
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.article>
  );
}
