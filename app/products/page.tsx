import type { Metadata } from 'next';
import { getProducts, getCategories } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'All Products — My Online Store',
  description: 'Browse our complete collection of products.'
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories()
  ]);

  return (
    <div className="py-12 sm:py-16">
      <div className="page-container">
        {/* Page Header */}
        <div className="border-b border-storefront-200 pb-8">
          <nav className="mb-4 flex items-center gap-2 text-sm text-storefront-400">
            <Link href="/" className="transition-colors hover:text-storefront-600">
              Home
            </Link>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-storefront-700">Products</span>
          </nav>
          <h1 className="section-heading">All Products</h1>
          <p className="section-subheading">
            Showing {products.length} {products.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row">
          {/* Sidebar */}
          {categories.length > 0 && (
            <aside className="w-full shrink-0 lg:w-56">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-storefront-500">
                Categories
              </h3>
              <ul className="mt-3 space-y-1.5">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="block rounded-md px-3 py-2 text-sm text-storefront-600 transition-colors hover:bg-storefront-100 hover:text-storefront-900"
                    >
                      {category.metadata?.name || category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-storefront-200 py-20">
                <svg className="h-16 w-16 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <h3 className="mt-4 text-lg font-semibold text-storefront-700">No products yet</h3>
                <p className="mt-1 text-sm text-storefront-500">
                  Products added in Cosmic will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}