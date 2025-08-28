import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import EnhancedProductGallery from "@/components/enhanced-product-gallery";
import IndianMarketLegacy from "@/components/indian-market-legacy";
import SpecificationTabs from "@/components/specification-tabs";
import DualCTASection from "@/components/dual-cta-section";
import MobileCTASection from "@/components/mobile-cta-section";
import TrustIndicators from "@/components/trust-indicators";
import PortableTextRenderer from "@/components/portable-text";
import { client, queries } from "@/lib/sanity";
import { Product, WhereToBuy, SiteSettings } from "@/types";
import { ArrowLeft, Star, MapPin } from "lucide-react";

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
  const [product, whereToBuyData, siteSettings]: [Product, WhereToBuy, SiteSettings] = await Promise.all([
    client.fetch(queries.productBySlug, { slug: id }),
    client.fetch(queries.whereToBuy),
    client.fetch(queries.siteSettings)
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
    <div className="container mx-auto px-3 md:px-4 py-3 md:py-8">
      {/* Breadcrumb Navigation */}
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
        <div className="text-xs md:text-sm text-gray-500 flex items-center gap-1 md:gap-2">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-700">Products</Link>
          <span>/</span>
          <Link 
            href={`/products/category/${product.category}`} 
            className="hover:text-gray-700 capitalize max-w-[80px] md:max-w-none truncate"
            title={product.category.replace('-', ' ')}
          >
            {product.category.replace('-', ' ')}
          </Link>
          <span>/</span>
          <span 
            className="text-gray-900 max-w-[120px] md:max-w-[200px] lg:max-w-none truncate" 
            title={product.title}
          >
            {product.title}
          </span>
        </div>
      </div>

      {/* Product Title - First on All Devices */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
            {product.category.replace('-', ' ')}
          </div>
        </div>
        <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
          {product.title}
        </h1>
      </div>

      {/* Hero Section - Mobile: Stacked, Desktop: Side by Side */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-12 mb-6 md:mb-12">
        {/* Enhanced Image Gallery - Second on Mobile, First on Desktop */}
        <div className="mb-6 lg:mb-0 lg:order-1">
          <EnhancedProductGallery
            images={product.images}
            alt={product.title}
            className="w-full lg:sticky lg:top-8"
          />
        </div>

        {/* Product Information - Third on Mobile, Second on Desktop */}
        <div className="space-y-4 md:space-y-6 lg:order-2">
          {/* Key Features Pills - Mobile: After Gallery, Desktop: After Title */}
          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.keyFeatures.map((feature, index) => (
                <span key={index} className="bg-green-50 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {feature}
                </span>
              ))}
            </div>
          )}

          {/* Product Description */}
          {product.description && (
            <div className="text-lg text-gray-600 prose max-w-none mb-6">
              <PortableTextRenderer value={product.description} />
            </div>
          )}

          {/* CTA Section - Mobile/Desktop Responsive */}
          <div className="lg:sticky lg:top-8">
            {/* Mobile CTA - Progressive Disclosure */}
            <div className="block lg:hidden">
              <MobileCTASection 
                product={product} 
                marketplaceLookup={marketplaceLookup}
                siteSettings={siteSettings}
              />
            </div>
            
            {/* Desktop CTA - Full Featured */}
            <div className="hidden lg:block">
              <DualCTASection 
                product={product} 
                marketplaceLookup={marketplaceLookup}
                siteSettings={siteSettings}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Indian Market Legacy Section */}
      <IndianMarketLegacy product={product} siteSettings={siteSettings} />

      {/* Enhanced Specifications */}
      <SpecificationTabs product={product} className="mb-6 md:mb-12" />

      {/* Trust & Credibility */}
      <TrustIndicators product={product} siteSettings={siteSettings} className="mb-6 md:mb-12" />

      {/* Additional Information - Enhanced */}
      <div className="bg-gradient-to-r from-gray-50 to-slate-100 rounded-2xl p-4 md:p-6 lg:p-8 border border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {siteSettings?.marketingCopy?.whyChooseUs || "Why Choose Gratus India?"}
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {siteSettings?.trustMessages?.mainTagline || "Your trusted partner for premium home appliances"}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Proven Experience</h3>
              <p className="text-gray-600">{siteSettings?.heritage?.uaeYears || 15}+ years of proven excellence from UAE to India</p>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 shadow-sm">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">{siteSettings?.trustMessages?.qualityPromise || "Rigorously tested for challenging conditions"}</p>
            </div>
            
            <div className="text-center bg-white rounded-xl p-6 shadow-sm md:col-span-2 lg:col-span-1">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowLeft className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Local Support</h3>
              <p className="text-gray-600">{siteSettings?.trustMessages?.servicePromise || "Comprehensive warranty and service network"}</p>
            </div>
          </div>
          
          {/* Call to Action Footer */}
          <div className="text-center mt-8 pt-8 border-t border-gray-200">
            <p className="text-gray-600 mb-4">
              🇮🇳 <strong>Bringing UAE excellence to India since {siteSettings?.heritage?.establishedYear || 2009}</strong> • Quality you can trust
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span>✓ UAE-proven quality</span>
              <span>✓ Indian market focused</span>
              <span>✓ {siteSettings?.companyStats?.happyCustomers || "1000+"} satisfied customers</span>
              <span>✓ {siteSettings?.companyStats?.supportHours || "24/7"} customer support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Placeholder */}
      <div className="mt-12 text-center text-gray-500">
        <p className="text-sm">Related products and recommendations coming soon...</p>
      </div>
    </div>
  );
}