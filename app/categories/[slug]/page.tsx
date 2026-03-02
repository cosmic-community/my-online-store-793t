// app/categories/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getProductsByCategory } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: 'Category Not Found — My Online Store' };
  }

  return {
    title: `${category.metadata?.name || category.title} — My Online Store`,
    description: category.metadata?.description || `Browse products in ${category.title}`
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.id);
  const categoryImage = category.metadata?.image;

  return (
    <div className="py-12 sm:py-16">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-storefront-400">
          <Link href="/" className="transition-colors hover:text-storefront-600">Home</Link>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link href="/categories" className="transition-colors hover:text-storefront-600">Categories</Link>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-storefront-700">{category.metadata?.name || category.title}</span>
        </nav>

        {/* Category Header */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex flex-col md:flex-row">
            {categoryImage && (
              <div className="w-full shrink-0 md:w-80">
                <img
                  src={`${categoryImage.imgix_url}?w=640&h=480&fit=crop&auto=format,compress`}
                  alt={category.metadata?.name || category.title}
                  width={320}
                  height={240}
                  className="h-48 w-full object-cover md:h-full"
                />
              </div>
            )}
            <div className="flex flex-col justify-center p-8">
              <h1 className="text-3xl font-bold tracking-tight text-storefront-900 sm:text-4xl">
                {category.metadata?.name || category.title}
              </h1>
              {category.metadata?.description && (
                <p className="mt-3 text-storefront-500 leading-relaxed">
                  {category.metadata.description}
                </p>
              )}
              <p className="mt-4 text-sm font-medium text-storefront-400">
                {products.length} {products.length === 1 ? 'product' : 'products'} in this category
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-10">
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-storefront-200 py-20">
              <svg className="h-16 w-16 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-storefront-700">No products in this category</h3>
              <p className="mt-1 text-sm text-storefront-500">
                Check back later for new additions.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}