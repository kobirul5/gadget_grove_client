"use client";

import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { featuredProducts } from "./data";
import {
  MotionSectionReveal,
  MotionStaggerContainer,
  MotionStaggerItem,
} from "./motion";

export default function FeaturedProductsSection() {
  return (
    <section
      aria-labelledby="featured-products-heading"
      className="bg-background-soft"
      id="featured-products"
    >
      <MotionSectionReveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SectionTitle
          eyebrow="Handpicked for you"
          href="#flash-sale"
          title="Featured Products"
          titleId="featured-products-heading"
        />
        <MotionStaggerContainer
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          staggerDelay={0.07}
        >
          {featuredProducts.map((product) => (
            <MotionStaggerItem key={product.name}>
              <ProductCard animate product={product} />
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </MotionSectionReveal>
    </section>
  );
}
