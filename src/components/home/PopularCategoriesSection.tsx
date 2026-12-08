"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { getParentProductCategory } from "@/components/products/catalog";
import SectionTitle from "./SectionTitle";
import { categories } from "./data";
import {
  MotionStaggerContainer,
  MotionStaggerItem,
  SPRING_SNAPPY,
  SPRING_SMOOTH,
} from "./motion";

export default function PopularCategoriesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="popular-categories-heading"
      className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8"
      id="popular-categories"
    >
      <SectionTitle
        eyebrow="Find your next favorite"
        title="Popular Categories"
        titleId="popular-categories-heading"
      />
      <MotionStaggerContainer
        className="grid grid-cols-4 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-8"
        staggerDelay={0.05}
      >
        {categories.map((category) => {
          const parent =
            getParentProductCategory(category.name)?.label ?? category.name;
          const params = new URLSearchParams({
            category: category.name,
            parent,
          });

          return (
            <MotionStaggerItem key={category.name}>
              <motion.div
                transition={SPRING_SMOOTH}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -4, scale: 1.04 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              >
                <Link
                  className="group flex flex-col items-center gap-2 text-center"
                  href={`/products?${params.toString()}`}
                >
                  <motion.span
                    className="flex size-14 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:size-16"
                    transition={SPRING_SNAPPY}
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.05 }
                    }
                  >
                    <category.icon
                      aria-hidden="true"
                      className="size-5 transition-transform duration-200 group-hover:scale-110 sm:size-6"
                    />
                  </motion.span>
                  <span className="text-[10px] font-medium text-text-primary transition-colors duration-200 group-hover:text-primary sm:text-xs">
                    {category.name}
                  </span>
                </Link>
              </motion.div>
            </MotionStaggerItem>
          );
        })}
      </MotionStaggerContainer>
    </section>
  );
}
