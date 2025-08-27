"use client";

import { useState, useCallback, useEffect, useRef } from "react";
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
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const previousImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleMouseEnter = () => {
    setShowMagnifier(true);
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
          className="h-[300px] md:h-[400px] lg:h-[450px] rounded-xl relative mb-4 bg-gradient-to-br from-gray-50 to-gray-100 group cursor-crosshair lg:cursor-crosshair cursor-pointer flex items-center justify-center p-2 md:p-4 lg:p-6"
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
          <Image
            src={urlFor(images[currentIndex]).quality(90).url()}
            alt={`${alt} - Image ${currentIndex + 1}`}
            width={0}
            height={0}
            sizes="100vw"
            quality={90}
            className="w-auto h-auto max-w-full max-h-[250px] md:max-h-[350px] lg:max-h-[400px] transition-transform duration-200"
            priority={currentIndex === 0}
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

          {/* Image Counter */}
          {images.length > 1 && (
            <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
              {currentIndex + 1} / {images.length}
            </div>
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
                    src={urlFor(image).width(80).height(80).quality(80).url()}
                    alt={`${alt} - Thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    quality={80}
                    className="object-contain"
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

      {/* Amazon-Style Magnifier Overlay */}
      {showMagnifier && (
        <div 
          className="fixed top-1/2 right-20 -translate-y-1/2 w-150 h-150 bg-white border-2 border-gray-300 rounded-lg shadow-2xl z-50 hidden lg:block pointer-events-none"
          style={{
            backgroundImage: `url(${urlFor(images[currentIndex]).quality(95).url()})`,
            backgroundSize: '150%',
            backgroundPosition: `${imagePosition.x}% ${imagePosition.y}%`,
            backgroundRepeat: 'no-repeat'
          }}
        />
      )}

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