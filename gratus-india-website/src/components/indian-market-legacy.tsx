import { Product, SiteSettings } from "@/types";
import { Award, Shield, Star, CheckCircle, MapPin } from "lucide-react";

interface IndianMarketLegacyProps {
  product: Product;
  siteSettings?: SiteSettings;
}

export default function IndianMarketLegacy({ product, siteSettings }: IndianMarketLegacyProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 rounded-xl md:rounded-2xl p-3 md:p-6 border border-blue-200 mb-4 md:mb-8">
      {/* Header */}
      <div className="text-center mb-4 md:mb-6">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-3">
          <Award className="w-4 h-4" />
          {siteSettings?.heritage?.tagline || "Proven Excellence from UAE to India"}
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
          🇮🇳 Premium Quality, Now Available in India
        </h2>
        <p className="text-gray-700 text-lg">
          {siteSettings?.heritage?.uaeYears || 15}+ Years of UAE Market Leadership • Bringing World-Class Standards to India
        </p>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-6">
        <div className="text-center bg-white rounded-lg p-3 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {siteSettings?.heritage?.uaeYears || 15}+
          </div>
          <div className="text-sm text-gray-600">Years in UAE</div>
        </div>
        <div className="text-center bg-white rounded-lg p-3 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {siteSettings?.companyStats?.happyCustomers || "1M+"}
          </div>
          <div className="text-sm text-gray-600">Happy Customers</div>
        </div>
        <div className="text-center bg-white rounded-lg p-3 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {siteSettings?.companyStats?.projectsCompleted || "500+"}
          </div>
          <div className="text-sm text-gray-600">Projects</div>
        </div>
        <div className="text-center bg-white rounded-lg p-3 shadow-sm">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {siteSettings?.companyStats?.supportHours || "24/7"}
          </div>
          <div className="text-sm text-gray-600">Support</div>
        </div>
      </div>

      {/* UAE Heritage as Trust Signal */}
      <div className="bg-white rounded-lg p-6 mb-6 border border-blue-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Shield className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-bold text-gray-900">Why Our UAE Experience Matters for India</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Proven Quality */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              Proven Quality Standards
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {siteSettings?.heritage?.keyAchievements?.map((achievement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  {achievement}
                </li>
              )) || [
                <li key="1" className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Tested in extreme desert conditions (52°C+)
                </li>,
                <li key="2" className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Proven durability in harsh environments
                </li>,
                <li key="3" className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Superior performance under stress
                </li>
              ]}
            </ul>
          </div>

          {/* Perfect for India */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              Perfect for Indian Climate
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Built to handle extreme temperatures
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Dust and humidity resistant technology
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Optimized for Indian power conditions
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Extended lifespan in demanding conditions
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Trust Banner */}
      <div className="text-center mt-6 pt-4 border-t border-blue-200">
        <p className="text-sm text-gray-600 mb-2">
          🏆 <strong>From UAE Excellence to Indian Homes</strong> - Experience the same premium quality that made us leaders in the UAE market.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
          <span>• UAE market proven</span>
          <span>• Premium quality assured</span>
          <span>• Perfect for Indian conditions</span>
          <span>• Local service support</span>
        </div>
      </div>
    </div>
  );
}