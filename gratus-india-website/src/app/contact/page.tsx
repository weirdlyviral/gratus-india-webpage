import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail, Phone, Clock, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Have questions about our appliances or need assistance choosing the right products for your home? 
          We&apos;re here to help and would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium">Email Us</div>
                  <Link 
                    href="mailto:contact@gratusindia.com"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    contact@gratusindia.com
                  </Link>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Phone className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <div className="font-medium">Call Us</div>
                  <div className="text-gray-600">Available for appliance inquiries and dealer support</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <div className="font-medium">Business Hours</div>
                  <div className="text-gray-600">Monday - Friday: 9 AM - 6 PM IST</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-gray-600">India</div>
                </div>
              </div>
            </div>
          </div>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button asChild className="w-full justify-start">
                  <Link href="/products">
                    🏠 Browse Appliances
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full justify-start">
                  <Link href="/where-to-buy">
                    🏪 Find Retailers
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full justify-start">
                  <Link href="/dealers">
                    🤝 Become a Dealer
                  </Link>
                </Button>
                <Button variant="outline" asChild className="w-full justify-start">
                  <Link href="/about">
                    📖 Our Story
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Where can I buy Gratus appliances?</h3>
                <p className="text-gray-600 text-sm">
                  Our appliances are available through authorized retailers and major e-commerce platforms 
                  across India. Visit our 
                  <Link href="/where-to-buy" className="text-blue-600 hover:text-blue-700"> Where to Buy </Link>
                  page for retailer locations and online store links.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do Gratus appliances come with warranty?</h3>
                <p className="text-gray-600 text-sm">
                  Yes, all Gratus appliances come with comprehensive warranty coverage backed by our 
                  15 years of experience. Warranty terms vary by appliance type - check individual 
                  product pages for specific warranty details.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">What is your return and exchange policy?</h3>
                <p className="text-gray-600 text-sm">
                  Return and exchange policies are handled by our authorized retailers and e-commerce partners. 
                  Please refer to the specific retailer's return policy where you purchased your appliance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do you work with dealers and distributors?</h3>
                <p className="text-gray-600 text-sm">
                  Yes, we partner with authorized dealers and distributors across India. 
                  Visit our <Link href="/dealers" className="text-blue-600 hover:text-blue-700">Dealers page</Link> to 
                  learn about partnership opportunities or contact us directly for dealer applications.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">How can I stay updated with new appliances?</h3>
                <p className="text-gray-600 text-sm">
                  Follow us on our social media channels or bookmark our website. 
                  We regularly update our product catalog with the latest household appliances and innovations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}