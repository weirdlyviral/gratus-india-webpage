"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/lib/sanity";
import { Hero } from "@/types";
import { cn } from "@/lib/utils";

interface HeroBannerProps {
  hero: Hero;
}

export default function HeroBanner({ hero }: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(hero.autoScrollEnabled || false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [animationKey, setAnimationKey] = useState(0);

  const slides = hero.slides || [];
  const hasMultipleSlides = slides.length > 1;
  
  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAnimationKey(prev => prev + 1); // Reset animation
  }, [slides.length]);

  const previousSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAnimationKey(prev => prev + 1); // Reset animation
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setAnimationKey(prev => prev + 1); // Reset animation
  }, []);

  // Touch event handlers for swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart || !hasMultipleSlides) return;
    
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    
    if (Math.abs(diff) > 50) { // Minimum swipe distance
      if (diff > 0) {
        nextSlide();
      } else {
        previousSlide();
      }
    }
    setTouchStart(null);
  };

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoPlaying || !hasMultipleSlides) return;

    const interval = setInterval(() => {
      nextSlide();
    }, (hero.autoScrollInterval || 5) * 1000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, hasMultipleSlides, nextSlide, hero.autoScrollInterval]);


  if (!slides.length) return null;

  return (
    <section 
      className="relative h-[35vh] sm:h-[45vh] md:h-[60vh] lg:h-[70vh] overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide._key || index}
            className={cn(
              "absolute inset-0 transition-opacity ease-in-out",
              prefersReducedMotion ? "duration-300" : "duration-1000",
              index === currentSlide ? "opacity-100" : "opacity-0"
            )}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={urlFor(slide.backgroundImage).width(1920).height(1080).quality(90).url()}
                alt={slide.headline || 'Hero slide'}
                fill
                sizes="100vw"
                quality={90}
                className="object-cover"
                priority={index === 0}
              />
            </div>

            {/* Action Buttons */}
            {(slide.primaryButton || slide.secondaryButton) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8 lg:px-16">
                <div className="flex flex-col sm:flex-row gap-4">
                  {slide.primaryButton && (
                    <Button size="lg" className="text-sm sm:text-base md:text-lg px-6 sm:px-8 py-2 sm:py-3" asChild>
                      <Link href={slide.primaryButton.link}>
                        {slide.primaryButton.text}
                      </Link>
                    </Button>
                  )}
                  {slide.secondaryButton && (
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="text-sm sm:text-base md:text-lg px-6 sm:px-8 py-2 sm:py-3 border-white bg-white/10 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm" 
                      asChild
                    >
                      <Link href={slide.secondaryButton.link}>
                        {slide.secondaryButton.text}
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Screen Reader Announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {hasMultipleSlides && (
          isAutoPlaying 
            ? `Slide ${currentSlide + 1} of ${slides.length}, auto-advancing` 
            : `Slide ${currentSlide + 1} of ${slides.length}, paused`
        )}
      </div>

      {/* Minimal Pill-Shaped Control */}
      {hasMultipleSlides && (
        <div 
          className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-2 bg-black/20 backdrop-blur-md rounded-full border border-white/10"
          role="group" 
          aria-label={`Slideshow controls, ${slides.length} slides total, currently showing slide ${currentSlide + 1}`}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "relative rounded-full touch-manipulation",
                "focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent",
                // Mobile: larger touch targets, desktop: smaller
                "min-w-[36px] min-h-[36px] sm:min-w-[44px] sm:min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center",
                prefersReducedMotion ? "transition-all duration-150" : "transition-all duration-300",
                index === currentSlide 
                  ? "h-2 w-6 sm:h-2 sm:w-8 md:h-2 md:w-8 bg-white" 
                  : "h-2 w-2 sm:h-2 sm:w-2 md:h-2 md:w-2 bg-white/50 hover:bg-white/75"
              )}
              aria-label={`Go to slide ${index + 1}${index === currentSlide ? ', current slide' : ''}`}
              aria-current={index === currentSlide ? 'true' : 'false'}
            >
              {/* Progress indicator for current slide */}
              {index === currentSlide && isAutoPlaying && (
                <div className="absolute inset-0 rounded-full overflow-hidden bg-white/30 shadow-inner">
                  <div 
                    key={`progress-${animationKey}`}
                    className={cn(
                      "h-full rounded-full shadow-sm transition-all",
                      "bg-gradient-to-r from-blue-50 to-blue-100/90",
                      prefersReducedMotion ? "w-1/2 duration-300" : "w-0"
                    )}
                    style={{
                      animation: prefersReducedMotion 
                        ? undefined 
                        : `fillProgress ${hero.autoScrollInterval || 5}s linear infinite`
                    }}
                  />
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Add CSS animation for progress indicator */}
      <style>{`
        @keyframes fillProgress {
          from { 
            width: 0%;
          }
          to { 
            width: 100%;
          }
        }
      `}</style>

    </section>
  );
}