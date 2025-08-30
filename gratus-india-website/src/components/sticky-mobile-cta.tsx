"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Phone, MessageCircle, ChevronUp, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import { Product, SiteSettings } from "@/types";
import { cn } from "@/lib/utils";

interface StickyMobileCTAProps {
  product: Product;
  marketplaceLookup: Map<string, { label: string; logo?: any }>;
  siteSettings?: SiteSettings;
}

export default function StickyMobileCTA({ product, marketplaceLookup, siteSettings }: StickyMobileCTAProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentAction, setCurrentAction] = useState<'buy' | 'bulk' | 'specs'>('buy');

  useEffect(() => {
    const handleScroll = () => {
      const newScrollY = window.scrollY;
      setScrollY(newScrollY);
      
      // Show CTA bar after scrolling past hero section (about 600px)
      setIsVisible(newScrollY > 600);
      
      // Change CTA action based on scroll position
      if (newScrollY < 1200) {
        setCurrentAction('buy');
      } else if (newScrollY < 2000) {
        setCurrentAction('specs');
      } else {
        setCurrentAction('bulk');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSpecs = () => {
    const specsElement = document.querySelector('[class*="scroll-mt-8"]');
    if (specsElement) {
      specsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const primaryMarketplace = product.buyLinks[0];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 md:hidden">
      <div className="px-4 py-3">
        {/* Product Title Bar */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center p-1.5 flex-shrink-0">
              <Image
                src={urlFor(product.images[0]).width(48).height(48).quality(80).url()}
                alt={product.title}
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-gray-900 text-sm truncate">{product.title}</h3>
              <div className="flex items-center gap-1">
                <span className="text-xs text-green-600 font-medium">In Stock</span>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost" 
            size="sm"
            onClick={scrollToTop}
            className="p-2 h-8 w-8 flex-shrink-0"
          >
            <ChevronUp className="w-4 h-4" />
          </Button>
        </div>

        {/* Contextual Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          {currentAction === 'buy' && (
            <>
              {primaryMarketplace && (
                <Button 
                  asChild 
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-xs col-span-3"
                  size="sm"
                >
                  <Link href={primaryMarketplace.url} target="_blank" rel="noopener noreferrer">
                    <div className="flex items-center gap-2">
                      {(() => {
                        const marketplace = marketplaceLookup.get(primaryMarketplace.label.toLowerCase());
                        return marketplace?.logo ? (
                          <div className="w-4 h-4 bg-white rounded flex items-center justify-center p-0.5">
                            <Image
                              src={urlFor(marketplace.logo).width(16).height(16).quality(90).url()}
                              alt={primaryMarketplace.label}
                              width={12}
                              height={12}
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <ExternalLink className="w-3 h-3" />
                        );
                      })()}
                      <span>Buy Now</span>
                    </div>
                  </Link>
                </Button>
              )}
            </>
          )}

          {currentAction === 'specs' && (
            <>
              <Button 
                onClick={scrollToSpecs}
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50 text-xs col-span-3"
                size="sm"
              >
                View Specifications
              </Button>
            </>
          )}

          {currentAction === 'bulk' && (
            <>
              <Button 
                asChild
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-xs col-span-2"
                size="sm"
              >
                <Link href="/dealers" className="flex items-center justify-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  <span>Bulk Quote</span>
                </Link>
              </Button>

              <Button 
                asChild
                variant="outline"
                className="border-green-600 text-green-700 hover:bg-green-50 text-xs"
                size="sm"
              >
                <Link href={`tel:${siteSettings?.phoneNumbers?.sales || siteSettings?.phoneNumbers?.main || "+91-XXX-XXX-XXXX"}`}>
                  <Phone className="w-3 h-3" />
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}