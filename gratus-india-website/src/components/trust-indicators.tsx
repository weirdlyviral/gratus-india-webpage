import { Product, SiteSettings } from "@/types";
import { Badge, Shield, Award, Clock, MapPin, CheckCircle } from "lucide-react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

interface TrustIndicatorsProps {
  product: Product;
  siteSettings?: SiteSettings;
  className?: string;
}

export default function TrustIndicators({ product, siteSettings, className }: TrustIndicatorsProps) {
  return (
    <div className={`bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-4 md:p-6 border border-gray-200 ${className}`}>
      <div className="text-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
          <Shield className="w-6 h-6 text-blue-600" />
          Trust & Credibility
        </h2>
        <p className="text-gray-600">Your assurance of quality and reliability</p>
      </div>

      <div className="grid gap-6">
        {/* Certifications */}
        {product.certifications && product.certifications.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Badge className="w-5 h-5 text-green-600" />
              </div>
              Certifications & Standards
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {product.certifications.map((cert, index) => (
                <div key={index} className="text-center bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  {cert.logo && (
                    <div className="w-12 h-12 mx-auto mb-2 relative">
                      <Image
                        src={urlFor(cert.logo).width(80).height(80).quality(90).url()}
                        alt={`${cert.name} certification`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                  <div className="text-sm font-semibold text-gray-900">{cert.name}</div>
                  <div className="text-xs text-gray-600 mt-1">{cert.region}</div>
                  {cert.description && (
                    <div className="text-xs text-gray-500 mt-1">{cert.description}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warranty Information */}
        {product.warrantyInfo && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              Warranty Coverage
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-gray-900">Warranty Period</span>
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  {product.warrantyInfo.period}
                </div>
                {product.warrantyInfo.regional && (
                  <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
                    <MapPin className="w-4 h-4" />
                    India Specific Coverage
                  </div>
                )}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-700 mb-2">Coverage includes:</div>
                <ul className="space-y-1">
                  {product.warrantyInfo.coverage.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* India Market Authority */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Award className="w-5 h-5 text-orange-600" />
            </div>
            {siteSettings?.trustMessages?.mainTagline || "Trusted Brand Excellence"}
          </h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {siteSettings?.heritage?.uaeYears || 15}+
              </div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {siteSettings?.companyStats?.happyCustomers || "1M+"}
              </div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {siteSettings?.companyStats?.projectsCompleted || "50K+"}
              </div>
              <div className="text-sm text-gray-600">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {siteSettings?.companyStats?.supportHours || "24/7"}
              </div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>

          {/* Key Trust Points */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 text-sm">Quality Promise</h4>
              <ul className="space-y-1">
                {siteSettings?.trustMessages?.trustPoints?.slice(0, 3).map((point, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                )) || [
                  <li key="1" className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Proven in UAE's challenging climate
                  </li>,
                  <li key="2" className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Premium quality components
                  </li>,
                  <li key="3" className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Rigorous quality testing
                  </li>
                ]}
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900 text-sm">Service Excellence</h4>
              <ul className="space-y-1">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {siteSettings?.trustMessages?.servicePromise || "Comprehensive warranty coverage"}
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Expert technical support team
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Local service network
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Key Features Trust */}
        {product.keyFeatures && product.keyFeatures.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              Why Choose This Model
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {product.keyFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <div className="bg-purple-600 text-white rounded-full p-1 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Trust Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-6 h-6" />
            <span className="text-xl font-bold">
              {siteSettings?.trustMessages?.qualityPromise || "Peace of Mind Guaranteed"}
            </span>
          </div>
          <p className="text-blue-100 text-sm">
            🇮🇳 Bringing UAE-proven quality to Indian homes  • 🛠️ Local service support • 🚀 {siteSettings?.heritage?.uaeYears || 15}+ years of excellence
          </p>
        </div>
      </div>
    </div>
  );
}