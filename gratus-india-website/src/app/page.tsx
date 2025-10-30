export const revalidate = 60;
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product-card";
import HeroBanner from "@/components/hero-banner";
import HorizontalProductCarousel from "@/components/horizontal-product-carousel";
import { FlipWords } from "@/components/ui/flip-words";
import { client, queries } from "@/lib/sanity";
import { Product, Hero } from "@/types";
import { ArrowRight, Star, Shield, Zap } from "lucide-react";

export default async function Home() {
  const [products, hero]: [Product[], Hero] = await Promise.all([
    client.fetch(queries.products),
    client.fetch(queries.hero)
  ]);

  return (
    <div className="flex flex-col">
      {/* Enhanced Hero Banner */}
      {hero && hero.slides?.length > 0 ? (
        <HeroBanner hero={hero} />
      ) : (
        /* Fallback Hero Section */
        <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-8 sm:py-12 md:py-16 lg:py-20 px-4 overflow-hidden min-h-[35vh] sm:min-h-[45vh] md:min-h-[60vh] flex items-center">
          <div className="container mx-auto text-center relative z-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Discover{<br />}
              <FlipWords 
                words={["Innovation", "Quality", "Reliability", "Comfort"]} 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-600"
              />
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Experience premium home appliances with 15+ years of proven excellence from UAE to India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-8 sm:py-12 lg:py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">15 Years of Excellence</h3>
              <p className="text-gray-600">
                Trusted household appliance brand with 15 years of proven experience in the UAE market.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Quality Assurance</h3>
              <p className="text-gray-600">
                All appliances meet international standards with comprehensive warranty coverage.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2">Nationwide Delivery</h3>
              <p className="text-gray-600">
                Fast and reliable delivery of home appliances across India through our partner network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Dealer Section */}
      <section className="py-8 sm:py-12 lg:py-16 px-4 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-4">
                    🤝 Partnership Opportunity
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                    Become a Gratus Dealer
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                    Partner with an established OEM manufacturer. Join our growing network of 
                    authorized dealers and bring premium household appliances to your customers 
                    with our 15 years of proven UAE market success.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="text-center p-3 sm:p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">15+</div>
                    <div className="text-xs sm:text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-xl sm:text-2xl font-bold text-green-600">OEM</div>
                    <div className="text-xs sm:text-sm text-gray-600">Manufacturer</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Dealer Benefits</h3>
                <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">Territory protection and exclusive rights</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">Comprehensive marketing support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">Flexible payment terms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">Complete product training</span>
                  </li>
                </ul>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button asChild className="flex-1">
                    <Link href="/dealers">Learn More</Link>
                  </Button>
                  <Button variant="outline" asChild className="flex-1">
                    <Link href="/dealers/apply">Apply Now</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-8 sm:py-12 lg:py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          {/* Mobile & Tablet: Horizontal Carousel */}
          <div className="block lg:hidden">
            <HorizontalProductCarousel 
              products={products.slice(0, 8)}
              title="Featured Products"
              showViewAll={true}
              viewAllHref="/products"
            />
          </div>
          
          {/* Desktop: Grid Layout */}
          <div className="hidden lg:block">
            <div className="text-center mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Featured Products
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
                Explore our most popular appliances, loved by customers across India.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
              {products.slice(0, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            
            <div className="text-center">
              <Button size="lg" variant="outline" asChild>
                <Link href="/products">
                  View All Products <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
            Upgrade Your Home with Premium Appliances
          </h2>
          <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto">
            Experience the quality and reliability that has made Gratus a trusted name in Dubai for 15 years, now available in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/products">Shop Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-blue-600" asChild>
              <Link href="/where-to-buy">Find Retailers</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
