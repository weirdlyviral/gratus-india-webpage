export const revalidate = 60;
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Users, Target, Award, Heart } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Quality First",
      description: "Every appliance is rigorously tested to meet international standards and our 15-year legacy of excellence."
    },
    {
      icon: Users,
      title: "Family Focused",
      description: "We understand family needs and design appliances that make daily life easier and more comfortable."
    },
    {
      icon: Award,
      title: "Proven Experience",
      description: "15 years of success in the UAE market gives us deep insights into what makes appliances truly reliable."
    },
    {
      icon: Heart,
      title: "Accessible Excellence",
      description: "We believe every Indian family deserves access to premium quality household appliances."
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          About Gratus India
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Gratus is a leading household appliances brand that has been trusted in Dubai 
          and the UAE for over 15 years. We are now bringing our proven expertise and 
          premium quality appliances to the Indian market, making modern home living 
          accessible to families across the country.
        </p>
      </div>

      {/* Story Section */}
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Gratus began its journey 15 years ago in Dubai, establishing itself as a 
                trusted household appliances brand across the UAE. Our commitment to quality, 
                reliability, and customer satisfaction has made us a household name in the region.
              </p>
              <p>
                With over a decade and a half of experience serving Middle Eastern families, 
                we understood the evolving needs of modern homes. From air conditioners to 
                kitchen appliances, our products have been designed to enhance daily living 
                while maintaining the highest standards of performance and durability.
              </p>
              <p>
                Now, we&apos;re excited to bring this legacy of excellence to India. Our expansion 
                represents not just growth, but a commitment to serving Indian families with 
                the same quality and reliability that has made us successful in Dubai and the UAE.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-8 text-center">
            <div className="space-y-6">
              <div>
                <div className="text-4xl font-bold text-blue-600">15</div>
                <div className="text-gray-600">Years in UAE</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600">1000s</div>
                <div className="text-gray-600">Families Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600">100%</div>
                <div className="text-gray-600">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            These core values guide everything we do and every decision we make.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <Card key={value.title} className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Experience Gratus Quality</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Join thousands of families who have trusted Gratus for their home appliance needs. 
          Discover the quality and reliability that has made us a household name in Dubai, now in India.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/products">Explore Appliances</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-blue-600" asChild>
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}