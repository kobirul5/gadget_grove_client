"use client";

import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import { saleProducts } from "./data";
import {
  MotionSectionReveal,
  MotionStaggerContainer,
  MotionStaggerItem,
} from "./motion";

export default function FlashSaleSection() {
  return (
    <section
      aria-labelledby="flash-sale-heading"
      className="bg-background"
      id="flash-sale"
    >
      <MotionSectionReveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <SectionTitle
          eyebrow="A little something extra"
          href="#trending-now"
          title="Flash Sale"
          titleId="flash-sale-heading"
        />
        <MotionStaggerContainer
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          staggerDelay={0.07}
        >
          {saleProducts.map((product, index) => (
            <MotionStaggerItem key={`${product.name}-${index}`}>
              <ProductCard animate isFlashSale product={product} />
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </MotionSectionReveal>
    </section>
  );
}
