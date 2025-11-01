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
      className="relative w-full aspect-[3/1] overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => {
          const textPosition = slide.textPosition || 'center';
          const overlayOpacity = slide.overlayOpacity ?? 20;
          
          return (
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
                  src={urlFor(slide.backgroundImage).width(1200).height(400).quality(90).url()}
                  alt={slide.headline || 'Hero slide'}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 1200px, 1920px"
                  quality={90}
                  className="object-cover"
                  priority={index === 0}
                />
              </div>

              {/* Dark Overlay */}
              <div 
                className="absolute inset-0 bg-black z-10"
                style={{ opacity: overlayOpacity / 100 }}
              />

              {/* Content Container */}
              {(slide.headline || slide.subheadline || slide.primaryButton || slide.secondaryButton) && (
                <div className={cn(
                  "absolute inset-0 flex flex-col justify-center z-20 px-6 sm:px-8 md:px-12 lg:px-16 pb-20 sm:pb-16",
                  textPosition === 'left' && "items-start text-left",
                  textPosition === 'right' && "items-end text-right",
                  textPosition === 'center' && "items-center text-center"
                )}>
                  {/* Text Content */}
                  {(slide.headline || slide.subheadline) && (
                    <div className="mb-6 sm:mb-8 max-w-4xl">
                      {slide.headline && (
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                          {slide.headline}
                        </h1>
                      )}
                      {slide.subheadline && (
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 leading-relaxed drop-shadow-md">
                          {slide.subheadline}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  {(slide.primaryButton || slide.secondaryButton) && (
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      {slide.primaryButton && (
                        <Button 
                          className="min-h-[44px] text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4" 
                          asChild
                        >
                          <Link href={slide.primaryButton.link}>
                            {slide.primaryButton.text}
                          </Link>
                        </Button>
                      )}
                      {slide.secondaryButton && (
                        <Button 
                          variant="outline" 
                          className="min-h-[44px] text-sm sm:text-base md:text-lg px-6 sm:px-8 py-3 sm:py-4 border-white bg-white/10 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm" 
                          asChild
                        >
                          <Link href={slide.secondaryButton.link}>
                            {slide.secondaryButton.text}
                          </Link>
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Screen Reader Announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {hasMultipleSlides && (
          isAutoPlaying 
            ? `Slide ${currentSlide + 1} of ${slides.length}, auto-advancing` 
            : `Slide ${currentSlide + 1} of ${slides.length}, paused`
        )}
      </div>

      {/* Thin Pill Indicators */}
      {hasMultipleSlides && (
        <div 
          className="absolute bottom-4 sm:bottom-1 left-1/2 -translate-x-1/2 z-30 flex items-center"
          role="group" 
          aria-label={`Slideshow controls, ${slides.length} slides total, currently showing slide ${currentSlide + 1}`}
        >
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "rounded-full touch-manipulation transition-all",
                "focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent",
                // Larger touch target with transparent background
                "min-w-[32px] min-h-[32px] flex items-center justify-center p-1",
                // Negative margin to reduce gap between pills (except first)
                index > 0 && "-ml-1",
                prefersReducedMotion ? "duration-150" : "duration-300"
              )}
              aria-label={`Go to slide ${index + 1}${index === currentSlide ? ', current slide' : ''}`}
              aria-current={index === currentSlide ? 'true' : 'false'}
            >
              {/* Thin pill indicator */}
              <div className={cn(
                "rounded-full drop-shadow-sm transition-all",
                index === currentSlide 
                  ? "w-10 h-1 bg-black" 
                  : "w-2 h-1 bg-gray-400 hover:bg-gray-500"
              )}>
                {/* Progress indicator for current slide */}
                {index === currentSlide && isAutoPlaying && (
                  <div className="absolute inset-0 rounded-full overflow-hidden bg-gray-200">
                    <div 
                      key={`progress-${animationKey}`}
                      className={cn(
                        "h-full rounded-full bg-black",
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
              </div>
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