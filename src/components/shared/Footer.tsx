"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  EASE_PREMIUM,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  staggerItemVariants,
} from "@/components/home/motion";

type FooterLink = {
  label: string;
  href: string;
};

type PromiseHighlight = {
  label: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

const exploreLinks: FooterLink[] = [
  { label: "All products", href: "/products" },
  { label: "Shop categories", href: "/#popular-categories" },
  { label: "New Trends", href: "/#new-trends" },
  { label: "Featured Products", href: "/#featured-products" },
  { label: "Flash Sale", href: "/#flash-sale" },
];

const supportLinks: FooterLink[] = [
  { label: "Careful delivery", href: "/delivery" },
  { label: "Genuine products", href: "/genuine-products" },
  { label: "Help center", href: "/help" },
  { label: "Shopping cart", href: "/cart" },
];

const accountLinks: FooterLink[] = [
  { label: "Your account", href: "/account" },
  { label: "Sign in", href: "/login" },
  { label: "Create account", href: "/register" },
  { label: "Checkout", href: "/checkout" },
];

const promiseItems: PromiseHighlight[] = [
  {
    label: "Careful delivery",
    description: "Packed securely and shipped with clear tracking.",
    href: "/delivery",
    Icon: Truck,
  },
  {
    label: "Genuine products",
    description: "Authentic models, verified details, and warranty info.",
    href: "/genuine-products",
    Icon: ShieldCheck,
  },
  {
    label: "Here to help",
    description: "Straightforward answers before and after you order.",
    href: "/help",
    Icon: BadgeCheck,
  },
];

function FooterNavColumn({
  title,
  ariaLabel,
  links,
  animate,
}: {
  title: string;
  ariaLabel: string;
  links: FooterLink[];
  animate: boolean;
}) {
  const content = (
    <nav aria-label={ariaLabel}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-footer-foreground/90">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {animate ? (
              <motion.div
                className="w-fit"
                transition={SPRING_SNAPPY}
                whileHover={{ x: 4 }}
              >
                <Link
                  className="group inline-flex items-center gap-1.5 text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  href={link.href}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  />
                </Link>
              </motion.div>
            ) : (
              <Link
                className="group inline-flex items-center gap-1.5 text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                href={link.href}
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 text-primary opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );

  if (!animate) return content;

  return <motion.div variants={staggerItemVariants}>{content}</motion.div>;
}

function PromiseHighlightCard({
  item,
  animate,
}: {
  item: PromiseHighlight;
  animate: boolean;
}) {
  const { label, description, href, Icon } = item;

  const cardLink = (
    <Link
      className="group flex items-start gap-3.5 rounded-2xl border border-footer-foreground/10 bg-footer-foreground/[0.04] p-4 transition-colors hover:border-primary/40 hover:bg-footer-foreground/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      href={href}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2 text-sm font-semibold text-footer-foreground">
          {label}
          <ArrowRight
            aria-hidden="true"
            className="size-3.5 shrink-0 text-footer-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
          />
        </span>
        <span className="mt-1 block text-xs leading-5 text-footer-foreground/65">
          {description}
        </span>
      </span>
    </Link>
  );

  if (!animate) return cardLink;

  return (
    <motion.div
      transition={SPRING_SNAPPY}
      variants={staggerItemVariants}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
    >
      {cardLink}
    </motion.div>
  );
}

function FooterSectionWrapper({
  children,
  className,
  animate,
}: {
  children: ReactNode;
  className: string;
  animate: boolean;
}) {
  if (!animate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.07, delayChildren: 0.04 },
        },
      }}
      viewport={VIEWPORT_ONCE}
      whileInView="visible"
    >
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const shouldReduceMotion = useReducedMotion();
  const animate = isHomepage && !shouldReduceMotion;

  const brandHeader = (
    <Link
      aria-label="Gadget Grove home"
      className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      href="/"
    >
      <Image
        alt=""
        className="size-11 rounded-xl bg-surface p-1 object-contain ring-1 ring-border"
        height={1280}
        src="/logo.png"
        width={1280}
      />
      <span className="text-xl font-semibold tracking-tight">
        Gadget <span className="text-primary">Grove</span>
      </span>
    </Link>
  );

  const brandActions = (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <Link
        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        href="/products"
      >
        Browse catalog
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
      <Link
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-footer-foreground/15 px-4 text-xs font-semibold text-footer-foreground/85 transition-colors hover:border-primary/50 hover:text-footer-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        href="/#popular-categories"
      >
        Get to know the Grove
      </Link>
    </div>
  );

  const footerMarkup = (
    <footer className="relative overflow-hidden border-t border-footer-foreground/10 bg-footer text-footer-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[min(44rem,90vw)] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-7 sm:px-6 sm:pt-14 lg:px-8">
        <FooterSectionWrapper
          animate={animate}
          className="grid gap-3 pb-10 md:grid-cols-3 md:gap-4"
        >
          {promiseItems.map((item) => (
            <PromiseHighlightCard
              animate={animate}
              item={item}
              key={item.label}
            />
          ))}
        </FooterSectionWrapper>

        <FooterSectionWrapper
          animate={animate}
          className="grid gap-10 border-y border-footer-foreground/12 py-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8"
        >
          {animate ? (
            <motion.div className="max-w-sm" variants={staggerItemVariants}>
              <motion.div
                className="inline-block"
                transition={SPRING_SNAPPY}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {brandHeader}
              </motion.div>
              <p className="mt-4 text-sm leading-6 text-footer-foreground/70">
                Thoughtful tech, carefully picked. Everyday devices and smart
                accessories chosen to make work, study, and downtime effortless.
              </p>
              {brandActions}
            </motion.div>
          ) : (
            <div className="max-w-sm">
              {brandHeader}
              <p className="mt-4 text-sm leading-6 text-footer-foreground/70">
                Thoughtful tech, carefully picked. Everyday devices and smart
                accessories chosen to make work, study, and downtime effortless.
              </p>
              {brandActions}
            </div>
          )}

          <FooterNavColumn
            animate={animate}
            ariaLabel="Shop"
            links={exploreLinks}
            title="Explore"
          />
          <FooterNavColumn
            animate={animate}
            ariaLabel="Customer support"
            links={supportLinks}
            title="The Grove promise"
          />
          <FooterNavColumn
            animate={animate}
            ariaLabel="Your account"
            links={accountLinks}
            title="Account"
          />
        </FooterSectionWrapper>

        {animate ? (
          <motion.div
            className="flex flex-col gap-4 pt-6 text-xs text-footer-foreground/60 sm:flex-row sm:items-center sm:justify-between"
            initial={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_PREMIUM }}
            viewport={VIEWPORT_ONCE}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <p>Gadget Grove. Made for the curious.</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-footer-foreground/12 bg-footer-foreground/[0.04] px-3 py-1 text-[11px] font-medium text-footer-foreground/75">
                <Sparkles aria-hidden="true" className="size-3 text-primary" />
                Cash on delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Good tech. Good feeling.
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4 pt-6 text-xs text-footer-foreground/60 sm:flex-row sm:items-center sm:justify-between">
            <p>Gadget Grove. Made for the curious.</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-footer-foreground/12 bg-footer-foreground/[0.04] px-3 py-1 text-[11px] font-medium text-footer-foreground/75">
                <Sparkles aria-hidden="true" className="size-3 text-primary" />
                Cash on delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Good tech. Good feeling.
              </span>
            </div>
          </div>
        )}
      </div>
    </footer>
  );

  if (!isHomepage) {
    return footerMarkup;
  }

  return <MotionConfig reducedMotion="user">{footerMarkup}</MotionConfig>;
}
