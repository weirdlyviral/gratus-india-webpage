"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductCarousel from "@/components/product-carousel";
import PortableTextRenderer from "@/components/portable-text";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300 relative">
      <CardContent className="p-0">
        <div className="p-4">
          <ProductCarousel
            images={product.images}
            alt={product.title}
          />
        </div>
        
        <Link href={`/products/${product.slug.current}`}>
          <div className="p-6 cursor-pointer hover:bg-gray-50/50 transition-colors">
            <div className="mb-2">
              <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                {product.title}
              </h3>
            </div>
            
            {product.description && (
              <div className="text-muted-foreground text-sm mb-4 line-clamp-3">
                <PortableTextRenderer value={product.description} />
              </div>
            )}
            
            {product.specs && product.specs.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Key Specs:</h4>
                <div className="space-y-1">
                  {product.specs.slice(0, 2).map((spec) => (
                    <div key={spec._key} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{spec.key}:</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Link>
      </CardContent>
      
      {product.buyLinks.length > 0 && (
        <div className="absolute bottom-4 right-4 z-10">
          <Button 
            asChild 
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 shadow-lg"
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