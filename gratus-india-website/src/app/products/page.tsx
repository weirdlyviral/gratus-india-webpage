import ProductCard from "@/components/product-card";
import { client, queries } from "@/lib/sanity";
import { Product } from "@/types";

export default async function ProductsPage() {
  const products: Product[] = await client.fetch(queries.products);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Appliances
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover our complete range of premium household appliances designed 
          to make your home life more comfortable and convenient.
        </p>
      </div>

      {/* All Products */}
      {products.length > 0 && (
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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