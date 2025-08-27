import { Product, WhereToBuy, SiteSettings } from "@/types";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle, Users, Phone, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

interface DualCTASectionProps {
  product: Product;
  marketplaceLookup: Map<string, any>;
  siteSettings?: SiteSettings;
}

export default function DualCTASection({ product, marketplaceLookup, siteSettings }: DualCTASectionProps) {
  return (
    <div className="space-y-8">
      {/* Individual Purchase - Marketplace Links */}
      {product.buyLinks.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 rounded-2xl p-4 md:p-6 lg:p-8 border-2 border-blue-200">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
              {siteSettings?.marketingCopy?.individualPurchaseHeading || "Shop now and bring home world class cooling!"}
            </h2>
            <p className="text-gray-600 text-lg">Available at these trusted retailers</p>
          </div>
          
          <div className="space-y-4 mb-6">
            {product.buyLinks.map((link, index) => {
              const marketplace = marketplaceLookup.get(link.label.toLowerCase());
              return (
                <Button 
                  key={index} 
                  asChild 
                  className="w-full justify-between text-sm md:text-base font-bold h-12 md:h-16 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white relative overflow-hidden group"
                  size="lg"
                >
                  <Link 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10 flex items-center gap-4">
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
                        <span className="text-2xl">🛍️</span>
                      )}
                      <div className="text-left">
                        <div className="text-lg">Buy on {link.label}</div>
                      </div>
                    </span>
                    <ExternalLink className="h-5 w-5 relative z-10" />
                  </Link>
                </Button>
              );
            })}
          </div>
          
          {/* Trust Indicators for Individual Purchase */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center pt-4 border-t border-blue-200">
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">🚚</span>
              <span className="text-sm font-medium text-gray-900">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">🔒</span>
              <span className="text-sm font-medium text-gray-900">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-1">💰</span>
              <span className="text-sm font-medium text-gray-900">Best Prices</span>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-4 text-center">
            * Prices and availability may vary by platform
          </p>
        </div>
      )}

      {/* Bulk Purchase - Contact for Better Rates */}
      <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 rounded-2xl p-4 md:p-6 lg:p-8 border-2 border-green-200">
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
            <Users className="w-7 h-7 text-green-600" />
            {siteSettings?.marketingCopy?.bulkOrderHeading || "Bulk Orders & Better Pricing"}
          </h2>
          <p className="text-gray-600 text-lg">Need multiple units? Get wholesale rates!</p>
        </div>

        {/* Bulk Benefits */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">💼</span>
              Business Benefits
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Volume discounts
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Extended warranty options
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Priority technical support
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">🏢</span>
              Perfect For
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Hotels & hospitality projects
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Office buildings & commercial spaces
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Residential complexes & villas
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">•</span>
                Retail chains & restaurants
              </li>
            </ul>
          </div>
        </div>

        {/* Contact CTAs */}
        <div className="grid md:grid-cols-2 gap-4">
          <Button 
            asChild
            className="h-14 text-base font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            <Link href="/dealers" className="flex items-center justify-center gap-3">
              <MessageCircle className="w-5 h-5" />
              <div className="text-left">
                <div>Contact for Quote</div>
                <div className="text-xs opacity-90">Get wholesale pricing</div>
              </div>
            </Link>
          </Button>

          <Button 
            asChild
            variant="outline"
            className="h-14 text-base font-bold border-2 border-green-600 text-green-700 hover:bg-green-50 shadow-md hover:shadow-lg transition-all duration-300"
            size="lg"
          >
            <Link href={`tel:${siteSettings?.phoneNumbers?.sales || siteSettings?.phoneNumbers?.main || "+91-XXX-XXX-XXXX"}`} className="flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" />
              <div className="text-left">
                <div>Call Direct</div>
                <div className="text-xs opacity-75">Bulk sales hotline</div>
              </div>
            </Link>
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-green-200 text-center">
          <div>
            <div className="text-xl font-bold text-green-600">
              {siteSettings?.businessHours?.responseTime ? siteSettings.businessHours.responseTime : "24h"}
            </div>
            <div className="text-xs text-gray-600">Quote Response</div>
          </div>
          <div>
            <div className="text-xl font-bold text-green-600">
              {siteSettings?.heritage?.uaeYears || 15}+
            </div>
            <div className="text-xs text-gray-600">Years Experience</div>
          </div>
          <div>
            <div className="text-xl font-bold text-green-600">
              {siteSettings?.companyStats?.projectsCompleted || "500+"}
            </div>
            <div className="text-xs text-gray-600">Projects Completed</div>
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-4 text-center">
          🇮🇳 Bringing UAE-proven excellence to India since {siteSettings?.heritage?.establishedYear || 2009} • Local installation & support available
        </p>
      </div>
    </div>
  );
}