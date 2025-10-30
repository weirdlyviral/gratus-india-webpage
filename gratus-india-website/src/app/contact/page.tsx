export const revalidate = 60;
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail, Phone, Clock, MapPin, MessageCircle } from "lucide-react";
import { client, queries } from "@/lib/sanity";
import { SiteSettings } from "@/types";

export default async function ContactPage() {
  const siteSettings: SiteSettings = await client.fetch(queries.siteSettings);
  return (
    <div className="flex flex-col">
      {/* Modern Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-12 sm:py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCAxMzAsIDI0NiwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h1>
          
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
            {siteSettings?.trustMessages?.mainTagline || siteSettings?.trustMessages?.servicePromise || 
            "Have questions about our appliances or need assistance choosing the right products for your home? We're here to help and would love to hear from you."}
          </p>
          
          {/* Floating Contact CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {siteSettings?.emails?.main && (
              <Button size="lg" asChild className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <Link href={`mailto:${siteSettings.emails.main}`}>
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </Link>
              </Button>
            )}
            
            {siteSettings?.phoneNumbers?.whatsapp && (
              <Button size="lg" variant="outline" asChild className="border-green-200 bg-white/80 backdrop-blur-sm text-green-700 hover:bg-green-50 hover:border-green-300 shadow-lg hover:shadow-xl transition-all duration-300">
                <Link 
                  href={`https://wa.me/${siteSettings.phoneNumbers.whatsapp.replace(/\s+/g, '')}?text=Hi! I'm interested in your appliances and would like more information.`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 sm:py-16">

      {/* Asymmetrical Grid Layout - Mobile First */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
        {/* Contact Information - 40% width */}
        <div className="md:col-span-1 lg:col-span-2 space-y-6 sm:space-y-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Contact Information
            </h2>
            <div className="space-y-6">
              {/* Email Card */}
              <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-blue-50/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-200 transition-shadow duration-300">
                      <Mail className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">Email Us</div>
                      <Link 
                        href={`mailto:${siteSettings?.emails?.main || 'contact@gratusindia.com'}`}
                        className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                      >
                        {siteSettings?.emails?.main || 'contact@gratusindia.com'}
                      </Link>
                      <div className="text-sm text-gray-500 mt-1">Primary contact for all inquiries</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Phone Card */}
              {siteSettings?.phoneNumbers?.main && (
                <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/30">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-gray-200 transition-shadow duration-300">
                        <Phone className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">Call Us</div>
                        <Link 
                          href={`tel:${siteSettings.phoneNumbers.main}`}
                          className="text-gray-700 hover:text-gray-800 font-medium transition-colors"
                        >
                          {siteSettings.phoneNumbers.main}
                        </Link>
                        <div className="text-sm text-gray-500 mt-1">Available for appliance inquiries and dealer support</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Business Hours Card */}
              <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-200 transition-shadow duration-300">
                      <Clock className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">Business Hours</div>
                      <div className="text-purple-700 font-medium">
                        {siteSettings?.businessHours?.weekdays || 'Monday - Friday: 9 AM - 6 PM IST'}
                      </div>
                      {siteSettings?.businessHours?.weekends && (
                        <div className="text-sm text-gray-600 mt-1">
                          Weekends: {siteSettings.businessHours.weekends}
                        </div>
                      )}
                      {siteSettings?.businessHours?.responseTime && (
                        <div className="text-sm text-gray-500 mt-1">
                          Response time: {siteSettings.businessHours.responseTime}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* WhatsApp Card */}
              {siteSettings?.phoneNumbers?.whatsapp && (
                <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-green-50/30">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-green-200 transition-shadow duration-300">
                        <MessageCircle className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">WhatsApp</div>
                        <Link 
                          href={`https://wa.me/${siteSettings.phoneNumbers.whatsapp.replace(/\s+/g, '')}?text=Hi! I'm interested in your appliances and would like more information.`}
                          className="text-green-600 hover:text-green-700 font-medium transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {siteSettings.phoneNumbers.whatsapp}
                        </Link>
                        <div className="text-sm text-gray-500 mt-1">Quick inquiries and instant support</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Service Area Card */}
              <Card className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-orange-50/30">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-orange-200 transition-shadow duration-300">
                      <MapPin className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">Service Area</div>
                      <div className="text-orange-700 font-medium">India</div>
                      <div className="text-sm text-gray-500 mt-1">Nationwide delivery and support</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Company Heritage Showcase */}
          {siteSettings?.heritage && (
            <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">Our Heritage</h3>
                <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">{siteSettings.heritage.uaeYears}+</div>
                    <div className="text-blue-100 text-sm">Years in UAE</div>
                  </div>
                  {siteSettings.heritage.establishedYear && (
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">{siteSettings.heritage.establishedYear}</div>
                      <div className="text-blue-100 text-sm">Established</div>
                    </div>
                  )}
                </div>
                {siteSettings.heritage.tagline && (
                  <div className="text-center pt-4 border-t border-blue-500">
                    <p className="text-blue-100 italic text-sm">"{siteSettings.heritage.tagline}"</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-6 text-gray-900">Quick Actions</h3>
              <div className="space-y-4">
                <Button 
                  asChild 
                  className="w-full justify-start h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <Link href="/products">
                    Browse Appliances
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild 
                  className="w-full justify-start h-12 border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <Link href="/where-to-buy">
                    Find Retailers
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild 
                  className="w-full justify-start h-12 border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <Link href="/dealers">
                    Become a Dealer
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild 
                  className="w-full justify-start h-12 border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <Link href="/about">
                    Our Story
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section - 60% width */}
        <div className="md:col-span-1 lg:col-span-3">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            
            {/* Dynamic Trust-based FAQs */}
            {siteSettings?.trustMessages?.qualityPromise && (
              <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-blue-50/20 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">What is your quality assurance?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {siteSettings.trustMessages.qualityPromise}
                    {siteSettings?.heritage && ` With ${siteSettings.heritage.uaeYears} years of proven experience in the UAE market, we maintain the highest standards in all our appliances.`}
                  </p>
                </CardContent>
              </Card>
            )}

            {siteSettings?.trustMessages?.servicePromise && (
              <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-green-50/20 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">What kind of service support do you provide?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {siteSettings.trustMessages.servicePromise}
                    {siteSettings?.businessHours?.responseTime && ` We typically respond ${siteSettings.businessHours.responseTime}.`}
                  </p>
                </CardContent>
              </Card>
            )}

            {siteSettings?.companyStats && (
              <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-purple-50/20 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg">How experienced is Gratus in the appliance industry?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Gratus has {siteSettings.companyStats.yearsInBusiness} years of experience in the appliance industry.
                    {siteSettings.companyStats.happyCustomers && ` We have served ${siteSettings.companyStats.happyCustomers} satisfied customers`}
                    {siteSettings.companyStats.projectsCompleted && ` and completed ${siteSettings.companyStats.projectsCompleted} projects`}.
                    {siteSettings?.heritage && ` Our expertise in the UAE market for ${siteSettings.heritage.uaeYears} years gives us deep understanding of quality standards expected by discerning customers.`}
                  </p>
                </CardContent>
              </Card>
            )}
            <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-orange-50/20 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Where can I buy Gratus appliances?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our appliances are available through authorized retailers and major e-commerce platforms 
                  across India. Visit our{' '}
                  <Link href="/where-to-buy" className="text-blue-600 hover:text-blue-700 font-medium">
                    Where to Buy
                  </Link>{' '}
                  page for retailer locations and online store links.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-indigo-50/20 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Do Gratus appliances come with warranty?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Yes, all Gratus appliances come with comprehensive warranty coverage backed by our{' '}
                  {siteSettings?.companyStats?.yearsInBusiness || 15} years of experience. 
                  Warranty terms vary by appliance type - check individual product pages for specific warranty details.
                  {siteSettings?.trustMessages?.qualityPromise && ` ${siteSettings.trustMessages.qualityPromise}`}
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-red-50/20 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">What is your return and exchange policy?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Return and exchange policies are handled by our authorized retailers and e-commerce partners. 
                  Please refer to the specific retailer's return policy where you purchased your appliance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-yellow-50/20 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">Do you work with dealers and distributors?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Yes, we partner with authorized dealers and distributors across India. 
                  Visit our <Link href="/dealers" className="text-blue-600 hover:text-blue-700 font-medium">Dealers page</Link> to 
                  learn about partnership opportunities or contact us directly for dealer applications.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-teal-50/20 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-3 text-lg">How can I stay updated with new appliances?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Follow us on our social media channels or bookmark our website. 
                  We regularly update our product catalog with the latest household appliances and innovations.
                  {siteSettings?.phoneNumbers?.whatsapp && (
                    <span>
                      {' '}You can also{' '}
                      <Link href={`https://wa.me/${siteSettings.phoneNumbers.whatsapp.replace(/\s+/g, '')}`} className="text-blue-600 hover:text-blue-700 font-medium">
                        message us on WhatsApp
                      </Link>
                      {' '}for instant updates.
                    </span>
                  )}
                </p>
              </CardContent>
            </Card>

            {/* Trust Points as FAQ if available */}
            {siteSettings?.trustMessages?.trustPoints && siteSettings.trustMessages.trustPoints.length > 0 && (
              <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-br from-white to-blue-50/20 hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-4 text-lg">Why should I choose Gratus appliances?</h3>
                  <div className="text-gray-600 space-y-3">
                    {siteSettings.trustMessages.trustPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
            
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}