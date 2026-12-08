"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { newTrends } from "./data";
import {
  MotionStaggerContainer,
  MotionStaggerItem,
  SPRING_SNAPPY,
  SPRING_SMOOTH,
} from "./motion";

export default function NewTrendsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const total = newTrends.length;

  const orderedProducts = Array.from(
    { length: total },
    (_, offset) => newTrends[(startIndex + offset) % total],
  );

  function showPrevious() {
    setStartIndex((current) => (current - 1 + total) % total);
  }

  function showNext() {
    setStartIndex((current) => (current + 1) % total);
  }

  function handleDragEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    if (info.offset.x < -50) {
      showNext();
    } else if (info.offset.x > 50) {
      showPrevious();
    }
  }

  return (
    <section
      aria-labelledby="new-trends-heading"
      className="bg-background"
      id="new-trends"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SectionTitle
          eyebrow="Fresh finds"
          href="#featured-products"
          title="New Trends"
          titleId="new-trends-heading"
        />
        <div className="mb-4 flex justify-end gap-2">
          <motion.button
            aria-label="Previous new trend products"
            className="flex size-8 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={showPrevious}
            transition={SPRING_SNAPPY}
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </motion.button>
          <motion.button
            aria-label="Next new trend products"
            className="flex size-8 items-center justify-center rounded-full bg-text-primary text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={showNext}
            transition={SPRING_SNAPPY}
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </motion.button>
        </div>

        <div className="overflow-hidden py-1 -my-1">
          <motion.div
            drag={shouldReduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            whileDrag={{ cursor: "grabbing" }}
          >
            <MotionStaggerContainer
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
              staggerDelay={0.06}
            >
              {orderedProducts.map((product) => (
                <MotionStaggerItem key={product.name}>
                  <motion.div
                    layout={!shouldReduceMotion}
                    transition={SPRING_SMOOTH}
                  >
                    <ProductCard animate compact product={product} />
                  </motion.div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
