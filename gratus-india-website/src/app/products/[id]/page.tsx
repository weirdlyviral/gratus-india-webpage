import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import ProductCarousel from "@/components/product-carousel";
import PortableTextRenderer from "@/components/portable-text";
import { client, queries, urlFor } from "@/lib/sanity";
import { Product, WhereToBuy } from "@/types";
import { ExternalLink, ArrowLeft } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const products: Product[] = await client.fetch(queries.products);
  return products.map((product) => ({
    id: product.slug.current,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const [product, whereToBuyData]: [Product, WhereToBuy] = await Promise.all([
    client.fetch(queries.productBySlug, { slug: id }),
    client.fetch(queries.whereToBuy)
  ]);

  if (!product) {
    notFound();
  }

  // Create a lookup map for marketplace logos
  const marketplaceLookup = new Map();
  whereToBuyData?.marketplaces?.forEach(marketplace => {
    marketplaceLookup.set(marketplace.label.toLowerCase(), marketplace);
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Button variant="ghost" asChild>
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <ProductCarousel
            images={product.images}
            alt={product.title}
            className="w-full"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>
            {product.description && (
              <div className="text-lg text-gray-600 prose max-w-none">
                <PortableTextRenderer value={product.description} />
              </div>
            )}
          </div>

          {/* Buy Links - Enhanced Focus - Moved Up for Priority */}
          {product.buyLinks.length > 0 && (
            <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-6 border-2 border-primary/20">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">🛒 Buy Now</h2>
                <p className="text-muted-foreground">Choose your preferred platform below</p>
              </div>
              
              <div className="space-y-4">
                {product.buyLinks.map((link, index) => {
                  const marketplace = marketplaceLookup.get(link.label.toLowerCase());
                  return (
                    <Button 
                      key={index} 
                      asChild 
                      className="w-full justify-between text-base font-bold h-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary relative overflow-hidden group"
                      size="lg"
                    >
                      <Link 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10 flex items-center gap-3">
                          {marketplace?.logo ? (
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-2 shadow-sm">
                              <Image
                                src={urlFor(marketplace.logo).width(80).height(80).quality(90).url()}
                                alt={`${link.label} logo`}
                                width={40}
                                height={40}
                                className="object-contain"
                              />
                            </div>
                          ) : (
                            <span className="text-xl">🛍️</span>
                          )}
                          Buy on {link.label}
                        </span>
                        <ExternalLink className="h-5 w-5 relative z-10" />
                      </Link>
                    </Button>
                  );
                })}
              </div>
              
              {/* Trust Indicators */}
              <div className="mt-6 pt-4 border-t border-primary/20">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-1">🚚</span>
                    <span className="text-sm font-medium text-foreground">Fast Delivery</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-1">🔒</span>
                    <span className="text-sm font-medium text-foreground">Secure Payment</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  * Prices and availability may vary by platform
                </p>
              </div>
            </div>
          )}

          <Separator />

          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Specifications</h2>
              <div className="space-y-3">
                {product.specs.map((spec) => (
                  <div key={spec._key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="font-medium text-gray-700">{spec.key}</span>
                    <span className="text-gray-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}


          <Separator />

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold mb-2">Why Choose Gratus India?</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Premium quality products with warranty</li>
              <li>• Fast delivery across India</li>
              <li>• Trusted by thousands of customers</li>
              <li>• Excellent customer support</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products could be added here */}
    </div>
  );
}