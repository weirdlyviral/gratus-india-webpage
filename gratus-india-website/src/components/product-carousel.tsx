"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { urlFor } from "@/lib/sanity";
import { SanityImage } from "@/types";

interface ProductCarouselProps {
  images: SanityImage[];
  alt: string;
  className?: string;
}

export default function ProductCarousel({
  images,
  alt,
  className,
}: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) return null;

  return (
    <div className={cn("w-full max-w-lg mx-auto", className)}>
      {/* Main Image */}
      <div className="aspect-[4/3] overflow-hidden rounded-lg relative mb-2 bg-white">
        <Image
          src={urlFor(images[currentIndex]).url()}
          alt={`${alt} - Image ${currentIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={85}
          className="object-contain transition-opacity duration-300"
        />
      </div>

      {/* Thumbnail Row */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              className={cn(
                "relative flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-200",
                index === currentIndex
                  ? "border-blue-600 ring-2 ring-blue-600/30"
                  : "border-gray-200 hover:border-gray-400"
              )}
              onClick={() => setCurrentIndex(index)}
              onMouseEnter={() => setCurrentIndex(index)}
            >
              <Image
                src={urlFor(image).width(80).height(80).url()}
                alt={`${alt} - Thumbnail ${index + 1}`}
                fill
                sizes="64px"
                quality={75}
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}