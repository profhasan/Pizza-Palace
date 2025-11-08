"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');

  if (!heroImage) {
    // Fallback in case the image isn't found, though it should be.
    return <div className="relative w-full aspect-[16/9] bg-muted" />;
  }

  return (
    <section id="home" className="relative w-full">
      <div className="relative w-full aspect-[16/9]">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      </div>
    </section>
  );
}
