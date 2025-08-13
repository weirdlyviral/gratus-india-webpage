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
    <Card className="overflow-hidden group border-0 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative">
      <CardContent className="p-0">
        {/* Product image */}
        <div className="p-3 pb-2">
          <div className="aspect-[4/3] overflow-hidden rounded-lg relative bg-white">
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
        
        <Link href={`/products/${product.slug.current}`}>
          <div className="px-4 pb-16 pt-1 cursor-pointer hover:bg-gray-50/50 transition-colors">
            {/* Compact title spacing */}
            <div className="mb-2">
              <h3 className="text-lg font-semibold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {product.title}
              </h3>
            </div>
            
            {/* Enhanced specs display with badge-style layout */}
            {product.specs && product.specs.length > 0 && (
              <div className="space-y-2">
                {/* Primary specs as prominent badges */}
                <div className="flex flex-wrap gap-2">
                  {product.specs.slice(0, 2).map((spec) => (
                    <div key={spec._key} className="flex items-center bg-muted/60 rounded-lg px-3 py-2 border border-muted">
                      <div className="flex flex-col items-start min-w-0">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {spec.key}
                        </span>
                        <span className="text-sm font-semibold text-foreground truncate">
                          {spec.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Additional specs as compact pills if more than 2 */}
                {product.specs.length > 2 && (
                  <div className="flex flex-wrap gap-1.5">
                    {product.specs.slice(2, 5).map((spec) => (
                      <div key={spec._key} className="bg-accent/40 text-accent-foreground rounded-full px-2.5 py-1 text-xs font-medium border border-accent/20">
                        <span className="text-muted-foreground">{spec.key}:</span> {spec.value}
                      </div>
                    ))}
                    {product.specs.length > 5 && (
                      <div className="bg-muted/40 text-muted-foreground rounded-full px-2.5 py-1 text-xs font-medium border border-muted/20">
                        +{product.specs.length - 5} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </Link>
      </CardContent>
      
      {product.buyLinks.length > 0 && (
        <div className="absolute bottom-4 right-4 z-10">
          <Button 
            asChild 
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 min-h-11 sm:px-6 sm:py-2 sm:min-h-auto shadow-lg"
          >
            <Link href={product.buyLinks[0].url} target="_blank" rel="noopener noreferrer">
              Buy Now
            </Link>
          </Button>
        </div>
      )}
    </Card>
  );
}