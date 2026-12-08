"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { EASE_PREMIUM } from "@/components/home/motion";
import CategoryNavigation from "./CategoryNavigation";
import NavbarTools from "./NavbarTools";

function HomepageStickyHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const rawProgress = useTransform(scrollY, [0, 56], [0, 1]);
  const progress = useSpring(rawProgress, { stiffness: 260, damping: 30 });
  const shadowOpacity = useTransform(progress, [0, 1], [0, 0.08]);
  const backdropOpacity = useTransform(progress, [0, 1], [0.95, 1]);
  const boxShadow = useTransform(
    shadowOpacity,
    (value) => `0 10px 30px -12px rgba(2, 6, 23, ${value})`,
  );

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur"
      style={
        shouldReduceMotion
          ? undefined
          : {
              boxShadow,
              opacity: backdropOpacity,
            }
      }
    >
      {children}
    </motion.header>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const shouldReduceMotion = useReducedMotion();

  const logoLink = (
    <Link
      aria-label="Gadget Grove home"
      className="col-start-1 row-start-1 inline-flex w-fit items-center gap-1.5 rounded-lg text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-2"
      href="/"
    >
      <Image
        alt=""
        className="size-8 rounded-lg bg-surface p-0.5 object-contain ring-1 ring-border sm:size-10 sm:rounded-xl"
        height={1280}
        src="/logo.png"
        width={1280}
      />
      <span className="text-sm font-semibold tracking-tight sm:text-lg">
        Gadget <span className="text-primary">Grove</span>
      </span>
    </Link>
  );

  if (!isHomepage) {
    return (
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-5 lg:px-8"
        >
          {logoLink}
          <NavbarTools />
        </nav>
        <CategoryNavigation />
      </header>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <HomepageStickyHeader>
        <nav
          aria-label="Main navigation"
          className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-5 lg:px-8"
        >
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="col-start-1 row-start-1 w-fit"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          >
            {logoLink}
          </motion.div>

          <NavbarTools isHomepage />
        </nav>

        <CategoryNavigation isHomepage />
      </HomepageStickyHeader>
    </MotionConfig>
  );
}
