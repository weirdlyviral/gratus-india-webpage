"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { urlFor } from "@/lib/sanity";
import { SanityImage } from "@/types";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EnhancedProductGalleryProps {
  images: SanityImage[];
  alt: string;
  className?: string;
}

export default function EnhancedProductGallery({
  images,
  alt,
  className,
}: EnhancedProductGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const galleryRef = useRef<HTMLDivElement>(null);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const previousImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleMouseEnter = () => {
    setShowMagnifier(true);
    updateMagnifierPosition();
  };

  const updateMagnifierPosition = () => {
    if (galleryRef.current) {
      const rect = galleryRef.current.getBoundingClientRect();
      const magnifierWidth = 550; // Even larger for better zoom experience
      const magnifierHeight = 550; // Even larger for better zoom experience
      
      // Position magnifier to the right of gallery, vertically centered
      const x = rect.right + 24; // Slightly more gap for larger magnifier
      const y = rect.top + (rect.height / 2) - (magnifierHeight / 2);
      
      // Ensure magnifier doesn't go off screen
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      const finalX = Math.min(x, viewportWidth - magnifierWidth - 24);
      const finalY = Math.max(24, Math.min(y, viewportHeight - magnifierHeight - 24));
      
      setMagnifierPosition({ x: finalX, y: finalY });
    }
  };

  const handleMouseLeave = () => {
    setShowMagnifier(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate the percentage position for background positioning
    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;
    
    setImagePosition({ x: xPercent, y: yPercent });
  };

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    const activeThumbnail = thumbnailRefs.current[currentIndex];
    if (activeThumbnail && thumbnailsRef.current) {
      activeThumbnail.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [currentIndex]);

  // Mobile preview handlers
  const openMobilePreview = () => {
    setShowMobilePreview(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeMobilePreview = () => {
    setShowMobilePreview(false);
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
    document.body.style.overflow = 'unset';
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, 3));
    if (zoomLevel >= 3) setPanPosition({ x: 0, y: 0 });
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => {
      const newZoom = Math.max(prev - 1, 1);
      if (newZoom === 1) setPanPosition({ x: 0, y: 0 });
      return newZoom;
    });
  };

  const handleDoubleClick = () => {
    if (zoomLevel === 1) {
      setZoomLevel(2);
    } else {
      setZoomLevel(1);
      setPanPosition({ x: 0, y: 0 });
    }
  };

  // Touch gesture handlers for swipe navigation
  const handleTouchStart = useRef({ x: 0, y: 0 });

  const onTouchStart = (e: React.TouchEvent) => {
    handleTouchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!handleTouchStart.current.x || !handleTouchStart.current.y) return;

    const xUp = e.changedTouches[0].clientX;
    const yUp = e.changedTouches[0].clientY;

    const xDiff = handleTouchStart.current.x - xUp;
    const yDiff = handleTouchStart.current.y - yUp;

    // Only trigger if horizontal swipe is more significant than vertical
    if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(xDiff) > 50) {
      if (xDiff > 0) {
        // Swipe left - next image
        nextImage();
      } else {
        // Swipe right - previous image  
        previousImage();
      }
    }
  };

  // Update magnifier position on scroll/resize
  useEffect(() => {
    const handleScrollResize = () => {
      if (showMagnifier) {
        updateMagnifierPosition();
      }
    };

    window.addEventListener('scroll', handleScrollResize, { passive: true });
    window.addEventListener('resize', handleScrollResize);
    
    return () => {
      window.removeEventListener('scroll', handleScrollResize);
      window.removeEventListener('resize', handleScrollResize);
    };
  }, [showMagnifier]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (images.length === 0) return null;

  return (
    <>
      <div className={cn("w-full max-w-2xl mx-auto", className)}>
        {/* Main Image */}
        <div 
          ref={galleryRef}
          className="h-[300px] md:h-[400px] lg:h-[450px] rounded-xl relative mb-4 bg-white group cursor-crosshair lg:cursor-crosshair cursor-pointer flex items-center justify-center p-2 md:p-4 lg:p-6"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onClick={(e) => {
            // Only open modal on mobile/tablet (not desktop)
            if (window.innerWidth < 1024) {
              openMobilePreview();
            }
          }}
        >
          {/* Loading skeleton */}
          {isLoading && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg flex items-center justify-center">
              <div className="text-gray-400 text-sm">Loading...</div>
            </div>
          )}
          
          <Image
            src={urlFor(images[currentIndex])
              .quality(90)
              .format('webp')
              .url()}
            alt={`${alt} - Image ${currentIndex + 1}`}
            width={600}
            height={450}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
            quality={90}
            className={cn(
              "w-auto h-auto max-w-full max-h-[250px] md:max-h-[350px] lg:max-h-[400px] transition-all duration-300 hover:scale-[1.02]",
              isLoading ? "opacity-0" : "opacity-100"
            )}
            priority={currentIndex === 0}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+Rj5m9T0QdMyiKjN4UNRpnvELZmhyrhFOzHpjfaWCNzYhvyjLwH3wBRsNCWYPsaOe9bA4tEJ0xEPvwMGzBLYb5NwX/Z"
            onLoad={() => setIsLoading(false)}
          />

          {/* Navigation Arrows for Mobile */}
          {images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md md:hidden"
                onClick={(e) => {
                  e.stopPropagation();
                  previousImage();
                }}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md md:hidden"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </>
          )}
        </div>

        {/* Thumbnail Carousel - Horizontal Scroll */}
        {images.length > 1 && (
          <div 
            ref={thumbnailsRef}
            className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-1"
          >
            {images.map((image, index) => (
              <button
                key={index}
                ref={(el) => { thumbnailRefs.current[index] = el; }}
                className={cn(
                  "relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 hover:shadow-md snap-center",
                  index === currentIndex
                    ? "border-blue-600 ring-2 ring-blue-600/30 shadow-md"
                    : "border-gray-200 hover:border-gray-400"
                )}
                onClick={() => setCurrentIndex(index)}
                onMouseEnter={() => setCurrentIndex(index)} // Desktop hover preview
              >
                <div className="absolute inset-1 md:inset-2 flex items-center justify-center">
                  <Image
                    src={urlFor(image)
                      .width(80)
                      .height(80)
                      .quality(80)
                      .format('webp')
                      .url()}
                    alt={`${alt} - Thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    quality={80}
                    className="object-contain transition-opacity duration-200"
                    loading="lazy"
                  />
                </div>
                {/* Selected Overlay */}
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-blue-600/10" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Magnifier rendered via Portal outside stacking context */}
      {showMagnifier && typeof window !== 'undefined' && 
        createPortal(
          <div 
            className="fixed bg-white border-2 border-gray-300 rounded-lg shadow-2xl pointer-events-none"
            style={{
              left: `${magnifierPosition.x}px`,
              top: `${magnifierPosition.y}px`,
              width: '550px',
              height: '550px',
              zIndex: 999999,
              backgroundImage: `url(${urlFor(images[currentIndex]).quality(95).url()})`,
              backgroundSize: '150%',
              backgroundPosition: `${imagePosition.x}% ${imagePosition.y}%`,
              backgroundRepeat: 'no-repeat',
              display: window.innerWidth >= 1024 ? 'block' : 'none'
            }}
          />,
          document.body
        )
      }

      {/* Mobile Preview Modal */}
      {showMobilePreview && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col lg:hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Header with Close Button and Counter */}
          <div className="flex items-center justify-between p-4 text-white">
            <span className="text-sm font-medium">
              {currentIndex + 1} / {images.length}
            </span>
            <button
              onClick={closeMobilePreview}
              className="p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image Container */}
          <div 
            className="flex-1 flex items-center justify-center p-4 relative overflow-hidden"
            onClick={(e) => {
              // Close modal if clicking background (not the image)
              if (e.target === e.currentTarget) {
                closeMobilePreview();
              }
            }}
          >
            <div
              className="relative max-w-full max-h-full transition-transform duration-200 ease-out"
              style={{
                transform: `scale(${zoomLevel}) translate(${panPosition.x}px, ${panPosition.y}px)`,
                transformOrigin: 'center center'
              }}
              onDoubleClick={handleDoubleClick}
            >
              <Image
                src={urlFor(images[currentIndex]).quality(95).url()}
                alt={`${alt} - Preview ${currentIndex + 1}`}
                width={0}
                height={0}
                sizes="100vw"
                quality={95}
                className="w-auto h-auto max-w-[90vw] max-h-[70vh] object-contain"
              />
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    previousImage();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-center gap-4 p-4 text-white">
            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 1}
              className="p-3 rounded-full bg-black/50 hover:bg-black/70 disabled:opacity-50 disabled:hover:bg-black/50 transition-colors"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => {
                setZoomLevel(1);
                setPanPosition({ x: 0, y: 0 });
              }}
              className="p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            
            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 3}
              className="p-3 rounded-full bg-black/50 hover:bg-black/70 disabled:opacity-50 disabled:hover:bg-black/50 transition-colors"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>

          {/* Tap Instructions */}
          {zoomLevel === 1 && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/70 text-sm text-center px-4">
              Double tap to zoom • Swipe to navigate
            </div>
          )}
        </div>
      )}
    </>
  );
}