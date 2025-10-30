export const revalidate = 60;
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  TrendingUp, 
  Shield, 
  Handshake, 
  Award, 
  Globe, 
  Users, 
  CheckCircle 
} from "lucide-react";

export default function DealersPage() {
  const benefits = [
    {
      icon: Building2,
      title: "Established Brand",
      description: "Partner with a trusted name that has served the UAE market for 15 years."
    },
    {
      icon: TrendingUp,
      title: "Growing Market",
      description: "Tap into India's expanding home appliances market with proven products."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "All products meet international standards with comprehensive warranty support."
    },
    {
      icon: Handshake,
      title: "OEM Flexibility",
      description: "As an OEM, we offer flexible partnership models and custom solutions."
    },
    {
      icon: Award,
      title: "Marketing Support",
      description: "Comprehensive marketing materials and promotional support for dealers."
    },
    {
      icon: Globe,
      title: "Territory Rights",
      description: "Exclusive territory rights and protected dealer margins in your area."
    }
  ];

  const requirements = [
    "Established retail presence or distribution network",
    "Minimum investment capability for initial inventory",
    "Dedicated space for appliance display and storage",
    "After-sales service capability or partnership",
    "Local market knowledge and customer relationships",
    "Commitment to brand standards and customer service"
  ];

  const supportOffered = [
    "Product training and technical support",
    "Marketing materials and promotional campaigns",
    "Flexible payment terms and credit facilities",
    "Regular inventory management support",
    "Customer service and warranty claim assistance",
    "Territory protection and exclusive dealership rights"
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section with Prominent CTA */}
      <div className="text-center mb-16">
        <Badge variant="secondary" className="bg-blue-100 text-blue-800 px-3 py-2 font-bold rounded-full mb-4">B2B Partnership Opportunity</Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Become a Gratus Dealer
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
          Join our expanding network of authorized dealers across India. Partner with an established 
          OEM manufacturer with 15 years of proven success in the UAE market and bring premium 
          household appliances to your customers.
        </p>
        
        {/* Prominent Start Application Button */}
        <div className="bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 rounded-2xl p-8 max-w-2xl mx-auto mb-8">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Handshake className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Start Your Journey?</h2>
            <p className="text-gray-600">
              Begin your application now and join our growing dealer network
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              asChild
              className="text-lg px-8 py-6 h-auto font-bold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/dealers/apply">
                🚀 Start Application Now
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-6 py-6 h-auto">
              <Link href="#requirements">Learn Requirements</Link>
            </Button>
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Quick Process</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Territory Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Marketing Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Partner With Us */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Partner With Gratus?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Leverage our manufacturing expertise and market-proven products to grow your business.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Requirements & Support */}
      <section id="requirements" className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Dealer Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Support Offered */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-green-600" />
                What We Offer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {supportOffered.map((support, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{support}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Categories */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Product Range
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive range of household appliances to meet diverse customer needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <Link href="/products/category/air-conditioner" className="block">
          <Card className="text-center hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer h-full">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Air Conditioners</h3>
              <p className="text-sm text-gray-600">Split, Window, and Inverter ACs for every space</p>
            </CardContent>
          </Card>
          </Link>

          <Link href="/products/category/washing-machine" className="block">
          <Card className="text-center hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer h-full">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Washing Machines</h3>
              <p className="text-sm text-gray-600">Advanced washing technology for superior fabric care</p>
            </CardContent>
          </Card>
          </Link>

          <Link href="/products/category/tv" className="block">
          <Card className="text-center hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer h-full">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">TVs</h3>
              <p className="text-sm text-gray-600">Next-generation entertainment displays</p>
            </CardContent>
          </Card>
          </Link>
        </div>
      </section>

      {/* Application Process */}
      <section className="mb-16">
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Partner With Us?
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Take the first step towards a profitable partnership. Our team will guide you 
              through the application process and help you get started.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold">1</span>
                </div>
                <h4 className="font-semibold mb-2">Submit Application</h4>
                <p className="text-sm text-gray-600">Fill out our dealer inquiry form with your business details</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold">2</span>
                </div>
                <h4 className="font-semibold mb-2">Business Review</h4>
                <p className="text-sm text-gray-600">Our team evaluates your application and business credentials</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-bold">3</span>
                </div>
                <h4 className="font-semibold mb-2">Partnership Launch</h4>
                <p className="text-sm text-gray-600">Sign agreement and begin your journey as a Gratus dealer</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/dealers/apply">Start Application</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/products">View Products</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact Information */}
      <section>
        <Card>
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-semibold mb-4">Have Questions?</h3>
            <p className="text-gray-600 mb-6">
              Our business development team is ready to discuss partnership opportunities 
              and answer any questions about becoming a Gratus dealer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/contact">Contact Our B2B Team</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/about">Learn About Gratus</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}