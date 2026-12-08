"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  EASE_PREMIUM,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "./motion";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  href?: string;
  titleId?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  href,
  titleId,
}: SectionTitleProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-6 flex items-end justify-between gap-4 sm:mb-8"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: EASE_PREMIUM }}
      viewport={VIEWPORT_ONCE}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div>
        <p className="mb-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
          {eyebrow}
        </p>
        <h2
          className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
          id={titleId}
        >
          {title}
        </h2>
      </div>
      {href && (
        <motion.div
          className="hidden sm:inline-flex"
          transition={SPRING_SNAPPY}
          whileHover={shouldReduceMotion ? undefined : { x: 3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        >
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-primary"
            href={href}
          >
            View all
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
