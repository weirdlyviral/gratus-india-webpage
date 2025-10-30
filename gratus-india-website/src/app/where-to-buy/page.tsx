export const revalidate = 60;
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { client, queries, urlFor } from "@/lib/sanity";
import { WhereToBuy } from "@/types";
import { ExternalLink } from "lucide-react";

export default async function WhereToBuyPage() {
  const whereToBuyData: WhereToBuy = await client.fetch(queries.whereToBuy);
  const marketplaces = whereToBuyData?.marketplaces || [];
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Where to Buy
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Find Gratus household appliances on trusted retail platforms across India. 
          We partner with leading marketplaces to bring you authentic products with reliable service.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {marketplaces.map((marketplace) => (
          <Card key={marketplace._key} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-6 overflow-hidden">
                {marketplace.logo ? (
                  <Image
                    src={urlFor(marketplace.logo).width(80).height(80).url()}
                    alt={`${marketplace.label} logo`}
                    width={80}
                    height={80}
                    sizes="80px"
                    quality={85}
                    className="object-contain"
                  />
                ) : (
                  <span className="text-2xl font-bold text-gray-600">
                    {marketplace.label.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-4">{marketplace.label}</h3>
              <Button asChild className="w-full">
                <Link 
                  href={marketplace.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Visit Store
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold mb-4">Can't Find What You're Looking For?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Contact our team for assistance with finding the right appliances for your home or 
          for bulk orders and dealer inquiries.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/products">View Products</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}