"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/product-card";
import { Product } from "@/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface HorizontalProductCarouselProps {
  products: Product[];
  title?: string;
  showViewAll?: boolean;
  viewAllHref?: string;
  className?: string;
}

export default function HorizontalProductCarousel({ 
  products, 
  title, 
  showViewAll = false, 
  viewAllHref = "/products",
  className = "" 
}: HorizontalProductCarouselProps) {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      
      // Calculate current index based on scroll position for mobile
      const cardWidth = window.innerWidth < 640 ? window.innerWidth * 0.9 : 192; // 90% of screen width for mobile, 192px for larger screens
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(newIndex, products.length - 1));
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [products]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isMobile = window.innerWidth < 640;
      const scrollAmount = isMobile 
        ? container.clientWidth * 0.9 // Scroll one card width on mobile
        : container.clientWidth * 0.8; // Scroll 80% of container width on desktop
      
      const newScrollLeft = direction === 'left' 
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;
        
      container.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  if (!products.length) return null;

  return (
    <div className={cn("w-full", className)}>
      {/* Header */}
      {title && (
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            {title}
          </h2>
          {showViewAll && (
            <Link
              href={viewAllHref}
              className="text-sm sm:text-base text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}

      {/* Carousel Container */}
      <div className="relative group">
        {/* Desktop Navigation Arrows */}
        <button
          onClick={() => scroll('left')}
          className={cn(
            "hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center bg-white rounded-full shadow-lg border transition-all duration-200",
            canScrollLeft 
              ? "hover:scale-110 hover:shadow-xl opacity-90 group-hover:opacity-100" 
              : "opacity-0 pointer-events-none"
          )}
          disabled={!canScrollLeft}
          aria-label="Scroll products left"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        <button
          onClick={() => scroll('right')}
          className={cn(
            "hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center bg-white rounded-full shadow-lg border transition-all duration-200",
            canScrollRight 
              ? "hover:scale-110 hover:shadow-xl opacity-90 group-hover:opacity-100" 
              : "opacity-0 pointer-events-none"
          )}
          disabled={!canScrollRight}
          aria-label="Scroll products right"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>

        {/* Scrollable Products Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScrollButtons}
          className="flex gap-2 sm:gap-4 lg:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2 px-4 sm:px-0"
          style={{
            scrollSnapType: 'x mandatory',
          }}
        >
          {products.map((product) => (
            <div
              key={product._id}
              className="flex-shrink-0 w-[80vw] sm:w-48 md:w-56 lg:w-64"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ProductCard product={product} />
            </div>
          ))}
          
          {/* Peek element to indicate more content */}
          {products.length > 2 && (
            <div className="flex-shrink-0 w-4 sm:w-6 md:w-8" />
          )}
        </div>

        {/* Mobile Scroll Indicator Dots */}
        <div className="flex justify-center mt-4 sm:hidden">
          <div className="flex gap-1.5">
            {products.map((_, index) => (
              <div
                key={index}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  index === currentIndex 
                    ? "bg-blue-600 scale-110" 
                    : "bg-gray-300"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}