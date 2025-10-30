export const revalidate = 60;
import ProductCard from "@/components/product-card";
import { client, queries } from "@/lib/sanity";
import { Product } from "@/types";

export default async function ProductsPage() {
  const products: Product[] = await client.fetch(queries.products);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Our Appliances
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
          Discover our complete range of premium household appliances designed 
          to make your home life more comfortable and convenient.
        </p>
      </div>

      {/* All Products */}
      {products.length > 0 && (
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No appliances available at the moment.</p>
        </div>
      )}
    </div>
  );
}