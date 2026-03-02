import type { Metadata } from 'next';
import Link from 'next/link';
import { getCategories } from '@/lib/cosmic';
import CategoryCard from '@/components/CategoryCard';

export const metadata: Metadata = {
  title: 'Product Categories — My Online Store',
  description: 'Browse our product categories.'
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="py-12 sm:py-16">
      <div className="page-container">
        {/* Page Header */}
        <div className="border-b border-storefront-200 pb-8">
          <nav className="mb-4 flex items-center gap-2 text-sm text-storefront-400">
            <Link href="/" className="transition-colors hover:text-storefront-600">Home</Link>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-storefront-700">Categories</span>
          </nav>
          <h1 className="section-heading">Product Categories</h1>
          <p className="section-subheading">
            Browse our {categories.length} {categories.length === 1 ? 'category' : 'categories'}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mt-10">
          {categories.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-storefront-200 py-20">
              <svg className="h-16 w-16 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-storefront-700">No categories yet</h3>
              <p className="mt-1 text-sm text-storefront-500">
                Categories added in Cosmic will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}