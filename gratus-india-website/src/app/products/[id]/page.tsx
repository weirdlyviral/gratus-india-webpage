import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import ProductCarousel from "@/components/product-carousel";
import PortableTextRenderer from "@/components/portable-text";
import { client, queries } from "@/lib/sanity";
import { Product } from "@/types";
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
  const product: Product = await client.fetch(queries.productBySlug, { slug: id });

  if (!product) {
    notFound();
  }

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

          {/* Buy Links */}
          {product.buyLinks.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Where to Buy</h2>
              <div className="space-y-3">
                {product.buyLinks.map((link, index) => (
                  <Button 
                    key={index} 
                    asChild 
                    className="w-full justify-between"
                    size="lg"
                  >
                    <Link 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <span>Buy on {link.label}</span>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">
                * Prices and availability may vary by platform
              </p>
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