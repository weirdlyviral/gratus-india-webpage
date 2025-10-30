export const revalidate = 60;
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import EnhancedProductGallery from "@/components/enhanced-product-gallery";
import IndianMarketLegacy from "@/components/indian-market-legacy";
import SpecificationTabs from "@/components/specification-tabs";
import DualCTASection from "@/components/dual-cta-section";
import MobileCTASection from "@/components/mobile-cta-section";
import StickyMobileCTA from "@/components/sticky-mobile-cta";
import ScrollAnimation from "@/components/scroll-animation";
import SocialProofBar from "@/components/social-proof-bar";
import TrustIndicators from "@/components/trust-indicators";
import PortableTextRenderer from "@/components/portable-text";
import { client, queries } from "@/lib/sanity";
import { Product, WhereToBuy, SiteSettings } from "@/types";
import { ArrowLeft, Star, MapPin, Phone } from "lucide-react";
import { productCategories } from "@/lib/categories";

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

      {/* ZONE 1: HERO SECTION (0-800px) - Grab Attention */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
            {product.category.replace('-', ' ')}
          </div>
        </div>
        
        <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight mb-3">
          {product.title}
        </h1>
        {productCategories?.[product.category]?.label === "Air Conditioners" && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="font-bold text-gray-900">Tested in 52°C+ UAE Heat</span>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {siteSettings?.heritage?.uaeYears || 15}+ years proven reliability in extreme conditions means superior performance for Indian climate
          </p>
        </div> )}
      </div>
      

      {/* ZONE 2: ENGAGEMENT SECTION (800-1600px) - Build Interest */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-12 mb-8 md:mb-12">
        {/* Enhanced Image Gallery - Visual Engagement */}
        <div className="mb-6 lg:mb-0 lg:order-1">
          <div className="lg:sticky lg:top-8">
            <EnhancedProductGallery
              images={product.images}
              alt={product.title}
              className="w-full"
            />
            
            {/* Social Proof - Purchase Validation */}
            <SocialProofBar />
          </div>
        </div>

        {/* Product Information & Primary CTA */}
        <div className="space-y-6 lg:order-2">
          {/* Key Features - Visual Hierarchy */}
          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-bold text-gray-900 mb-3">Key Features</h3>
              <div className="space-y-2">
                {product.keyFeatures.slice(0, 4).map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-blue-600 text-sm">●</span>
                    <span className="text-sm font-medium text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Product Description - Condensed */}
          {product.description && (
            <div className="text-gray-600 prose prose-sm max-w-none">
              <PortableTextRenderer value={product.description} />
            </div>
          )}

          {/* Primary CTA Section - Enhanced */}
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

      {/* ZONE 3: CONSIDERATION SECTION (1600-2400px) - Address Concerns */}
      <div className="space-y-8 md:space-y-12 mb-8 md:mb-12">
        {/* UAE Heritage Story - Conversion Focused */}
        <IndianMarketLegacy product={product} siteSettings={siteSettings} />

        {/* Enhanced Specifications - Decision Support */}
        <SpecificationTabs product={product} className="scroll-mt-8" />

        {/* Trust & Credibility - Remove Purchase Barriers */}
        <TrustIndicators product={product} siteSettings={siteSettings} />
        
        {/* Customer Success Stories - Social Proof */}
        <ScrollAnimation animation="fadeInUp" delay={100}>
          <div data-section="customer-reviews" className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8 border border-blue-200">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                What Our Customers Say
              </h2>
              <p className="text-gray-600">Real experiences from UAE and India</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <ScrollAnimation animation="slideInLeft" delay={200}>
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "Survived 3 years in Dubai's extreme heat. Now works perfectly in Mumbai's humidity too."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">RK</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Rajesh Kumar</div>
                      <div className="text-sm text-gray-600">Dubai → Mumbai</div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
              
              <ScrollAnimation animation="slideInRight" delay={300}>
                <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">
                    "Bulk order for our hotel. Quality exceeded expectations, UAE experience shows."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">AS</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Amit Shah</div>
                      <div className="text-sm text-gray-600">Hotel Owner, Delhi</div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </ScrollAnimation>
      </div>

      {/* ZONE 4: CONVERSION SECTION (2400px+) - Final Push */}
      <div className="space-y-8">
        {/* Enhanced Why Choose Us */}
        <div className="bg-gradient-to-r from-gray-50 to-slate-100 rounded-2xl p-6 md:p-8 border border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {siteSettings?.marketingCopy?.whyChooseUs || "Why Choose Gratus India?"}
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                {siteSettings?.trustMessages?.mainTagline || "Your trusted partner for premium home appliances"}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">UAE Proven</h3>
                <p className="text-gray-600 text-sm">{siteSettings?.heritage?.uaeYears || 15}+ years tested in extreme conditions</p>
              </div>
              
              <div className="text-center bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Premium Quality</h3>
                <p className="text-gray-600 text-sm">Rigorous testing ensures reliability</p>
              </div>
              
              <div className="text-center bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow md:col-span-2 lg:col-span-1">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Local Support</h3>
                <p className="text-gray-600 text-sm">Comprehensive warranty & service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final Conversion Push - B2B Focus */}
        <ScrollAnimation animation="scaleIn" delay={100}>
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6 md:p-8 text-white hover:shadow-2xl transition-shadow">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <ScrollAnimation animation="slideInLeft" delay={200}>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">
                      Need Multiple Units?
                    </h3>
                    <p className="text-green-100 mb-6 leading-relaxed">
                      Perfect for hotels, offices, residential projects. Get volume discounts and dedicated support for bulk orders.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button asChild className="bg-white text-green-700 hover:bg-gray-100 font-bold hover:scale-105 transition-transform">
                        <Link href="/dealers">
                          Get Bulk Quote
                        </Link>
                      </Button>
                      <Button asChild className="bg-green-800 text-white hover:bg-green-900 border-green-800 hover:scale-105 transition-transform">
                        <Link href={`tel:${siteSettings?.phoneNumbers?.sales || siteSettings?.phoneNumbers?.main || "+91-XXX-XXX-XXXX"}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          Call Expert
                        </Link>
                      </Button>
                    </div>
                  </div>
                </ScrollAnimation>
                
                <ScrollAnimation animation="slideInRight" delay={300}>
                  <div className="bg-white/10 rounded-xl p-6 hover:bg-white/15 transition-colors">
                    <h4 className="font-bold mb-4">Bulk Order Benefits</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-green-300">✓</span>
                        <span>Volume discounts up to 15%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-300">✓</span>
                        <span>Extended warranty options</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-300">✓</span>
                        <span>Priority installation & support</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-300">✓</span>
                        <span>Flexible payment terms</span>
                      </div>
                    </div>
                  </div>
                </ScrollAnimation>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* Heritage Footer */}
        <div className="text-center py-6 border-t border-gray-200">
          <p className="text-gray-600 mb-4">
            <span className="text-xl">🇦🇪</span> <strong>Bringing UAE excellence to India since {siteSettings?.heritage?.establishedYear || 2009}</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span>✓ UAE-proven quality</span>
            <span>✓ Indian market focused</span>
            <span>✓ {siteSettings?.companyStats?.happyCustomers || "1000+"} satisfied customers</span>
            <span>✓ {siteSettings?.companyStats?.supportHours || "24/7"} support</span>
          </div>
        </div>
      </div>

      {/* Sticky Mobile CTA - Contextual Actions */}
      <StickyMobileCTA 
        product={product} 
        marketplaceLookup={marketplaceLookup}
        siteSettings={siteSettings}
      />
    </div>
  );
}