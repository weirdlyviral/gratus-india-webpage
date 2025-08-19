import ProductCard from "@/components/product-card";
import { client, queries } from "@/lib/sanity";
import { Product } from "@/types";
import { notFound } from "next/navigation";
import { productCategories, CategoryKey } from "@/lib/categories";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(productCategories).map((category) => ({
    category,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = productCategories[params.category as CategoryKey];
  
  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.label} - Gratus India`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const categoryKey = params.category as CategoryKey;
  const category = productCategories[categoryKey];

  // Check if category exists
  if (!category) {
    notFound();
  }

  // Check if category is available
  if (!category.available) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-6xl mb-6 flex justify-center">
            {typeof category.icon === 'string' ? (
              <span>{category.icon}</span>
            ) : (
              <category.icon className="w-16 h-16 text-gray-400" />
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.label}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {category.description}
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Coming Soon</h2>
            <p className="text-gray-600 mb-4">
              We're working hard to bring you the best {category.label.toLowerCase()} available in the market.
            </p>
            <p className="text-sm text-blue-600 font-medium">
              Expected launch: Q2 2025
            </p>
          </div>

          <div className="mt-8">
            <a 
              href="/products" 
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-lime-200 to-blue-400 hover:from-lime-300 hover:to-blue-500 text-black font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              Browse All Products
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Fetch products for this category
  const products: Product[] = await client.fetch(queries.productsByCategory, { 
    category: categoryKey 
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4 flex justify-center">
          {typeof category.icon === 'string' ? (
            <span>{category.icon}</span>
          ) : (
            <category.icon className="w-16 h-16 text-blue-600" />
          )}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {category.label}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {category.description}
        </p>
      </div>

      {/* Products Grid */}
      {products.length > 0 && (
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {products.length === 0 && category.available && (
        <div className="text-center py-12">
          <div className="bg-gray-50 rounded-lg p-8 max-w-md mx-auto">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {category.label} Available
            </h3>
            <p className="text-gray-600">
              We're currently updating our {category.label.toLowerCase()} inventory. Please check back soon!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}