"use client";

import { Product, SiteSettings } from "@/types";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle, Phone, Users, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import { useState } from "react";

interface MobileCTASectionProps {
  product: Product;
  marketplaceLookup: Map<string, { label: string; logo?: any }>;
  siteSettings?: SiteSettings;
}

export default function MobileCTASection({ product, marketplaceLookup, siteSettings }: MobileCTASectionProps) {
  const [showBulkOptions, setShowBulkOptions] = useState(false);
  const [showAllMarketplaces, setShowAllMarketplaces] = useState(false);

  // Show primary marketplace + "more options" if there are multiple
  const primaryMarketplace = product.buyLinks[0];
  const additionalMarketplaces = product.buyLinks.slice(1);

  return (
    <div className="space-y-4">
      {/* Primary Purchase Option */}
      {primaryMarketplace && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
          <div className="text-center mb-4">
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Buy Now
            </h3>
            <p className="text-sm text-gray-600">Get it delivered to your doorstep</p>
          </div>
          
          <Button 
            asChild 
            className="w-full justify-between text-base font-bold h-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white"
            size="lg"
          >
            <Link 
              href={primaryMarketplace.url} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <span className="flex items-center gap-3">
                {(() => {
                  const marketplace = marketplaceLookup.get(primaryMarketplace.label.toLowerCase());
                  return marketplace?.logo ? (
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center p-1">
                      <Image
                        src={urlFor(marketplace.logo).width(40).height(40).quality(90).url()}
                        alt={`${primaryMarketplace.label} logo`}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-xl">🛍️</span>
                  );
                })()}
                <span>Buy on {primaryMarketplace.label}</span>
              </span>
              <ExternalLink className="h-5 w-5" />
            </Link>
          </Button>

          {/* More Options Toggle */}
          {additionalMarketplaces.length > 0 && (
            <>
              <button
                onClick={() => setShowAllMarketplaces(!showAllMarketplaces)}
                className="w-full mt-3 py-3 min-h-[44px] text-sm text-blue-600 font-medium flex items-center justify-center gap-2 hover:text-blue-700 transition-colors"
              >
                <span>{showAllMarketplaces ? 'Show Less' : `+${additionalMarketplaces.length} More Options`}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAllMarketplaces ? 'rotate-180' : ''}`} />
              </button>

              {showAllMarketplaces && (
                <div className="mt-3 space-y-2 pt-3 border-t border-blue-200">
                  {additionalMarketplaces.map((link, index) => {
                    const marketplace = marketplaceLookup.get(link.label.toLowerCase());
                    return (
                      <Button 
                        key={index}
                        asChild 
                        variant="outline"
                        className="w-full justify-between h-10 border-blue-200 text-blue-700 hover:bg-blue-50"
                      >
                        <Link 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <span className="flex items-center gap-2">
                            {marketplace?.logo ? (
                              <div className="w-6 h-6 bg-white rounded flex items-center justify-center p-0.5">
                                <Image
                                  src={urlFor(marketplace.logo).width(32).height(32).quality(90).url()}
                                  alt={`${link.label} logo`}
                                  width={20}
                                  height={20}
                                  className="object-contain"
                                />
                              </div>
                            ) : (
                              <span className="text-sm">🛍️</span>
                            )}
                            <span className="text-sm">{link.label}</span>
                          </span>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* Quick Trust Indicators */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-blue-200 text-center">
            <div className="flex flex-col items-center">
              <span className="text-lg mb-1">🚚</span>
              <span className="text-xs font-medium text-gray-700">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg mb-1">🔒</span>
              <span className="text-xs font-medium text-gray-700">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg mb-1">💰</span>
              <span className="text-xs font-medium text-gray-700">Best Prices</span>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Purchase Toggle */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
        <button
          onClick={() => setShowBulkOptions(!showBulkOptions)}
          className="w-full flex items-center justify-between py-2 min-h-[44px]"
        >
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-green-600" />
            <div className="text-left">
              <div className="font-bold text-gray-900">Bulk Orders</div>
              <div className="text-sm text-gray-600">Get better pricing</div>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 text-green-600 transition-transform ${showBulkOptions ? 'rotate-180' : ''}`} />
        </button>

        {showBulkOptions && (
          <div className="mt-4 pt-4 border-t border-green-200 space-y-3">
            <div className="text-center mb-3">
              <p className="text-sm text-gray-600">Need multiple units? Perfect for:</p>
              <div className="text-xs text-gray-500 mt-1">Hotels • Offices • Residential Projects</div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button 
                asChild
                className="h-10 text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                size="sm"
              >
                <Link href="/dealers" className="flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Get Quote</span>
                </Link>
              </Button>

              <Button 
                asChild
                variant="outline"
                className="h-10 text-sm font-bold border border-green-600 text-green-700 hover:bg-green-50"
                size="sm"
              >
                <Link href={`tel:${siteSettings?.phoneNumbers?.sales || siteSettings?.phoneNumbers?.main || "+91-XXX-XXX-XXXX"}`} className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-green-200 text-center">
              <div>
                <div className="text-sm font-bold text-green-600">
                  {siteSettings?.businessHours?.responseTime || "24h"}
                </div>
                <div className="text-xs text-gray-600">Response</div>
              </div>
              <div>
                <div className="text-sm font-bold text-green-600">
                  {siteSettings?.heritage?.uaeYears || 15}+
                </div>
                <div className="text-xs text-gray-600">Years Exp</div>
              </div>
              <div>
                <div className="text-sm font-bold text-green-600">
                  {siteSettings?.companyStats?.projectsCompleted || "500+"}
                </div>
                <div className="text-xs text-gray-600">Projects</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}