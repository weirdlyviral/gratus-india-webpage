"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/lib/sanity";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden group border-0 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
      <CardContent className="p-0 flex flex-col flex-1">
        {/* Product image */}
        <div className="p-2 sm:p-3 pb-1 sm:pb-2">
          <div className="aspect-[4/3] overflow-hidden rounded-md sm:rounded-lg relative bg-white">
            <Image
              src={urlFor(product.images[0]).url()}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={85}
              className="object-contain"
            />
          </div>
        </div>
        
        <Link href={`/products/${product.slug.current}`} className="flex-1">
          <div className="px-2 sm:px-3 pb-2 pt-1 cursor-pointer hover:bg-gray-50/50 transition-colors">
            {/* Compact title spacing */}
            <div className="mb-2">
              <h3 className="text-base sm:text-lg font-semibold leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                {product.title}
              </h3>
            </div>
            
            {/* Enhanced specs display with badge-style layout */}
            {product.specs && product.specs.length > 0 && (
              <div className="space-y-2">
                {/* Primary specs as prominent badges */}
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {product.specs.slice(0, 2).map((spec) => (
                    <div key={spec._key} className="flex items-center bg-gray-50 rounded px-1.5 sm:px-2 py-1 sm:py-1.5 border border-gray-200 text-xs">
                      <div className="flex flex-col items-start min-w-0">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          {spec.key}
                        </span>
                        <span className="text-xs font-semibold text-gray-900 truncate">
                          {spec.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Additional specs as compact pills if more than 2 */}
                {product.specs.length > 2 && (
                  <div className="flex flex-wrap gap-1">
                    {product.specs.slice(2, 4).map((spec) => (
                      <div key={spec._key} className="bg-blue-50 text-blue-900 rounded-full px-1.5 sm:px-2 py-0.5 text-xs font-medium border border-blue-200">
                        <span className="text-blue-600">{spec.key}:</span> {spec.value}
                      </div>
                    ))}
                    {product.specs.length > 4 && (
                      <div className="bg-gray-100 text-gray-600 rounded-full px-1.5 sm:px-2 py-0.5 text-xs font-medium border border-gray-300">
                        +{product.specs.length - 4} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </Link>
        
        {product.buyLinks.length > 0 && (
          <div className="p-2 sm:p-3 pt-2">
            <Button 
              asChild 
              className="bg-green-600 hover:bg-green-700 text-white font-semibold w-full min-h-11 shadow-lg text-sm sm:text-base"
            >
              <Link href={product.buyLinks[0].url} target="_blank" rel="noopener noreferrer">
                Buy Now
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}