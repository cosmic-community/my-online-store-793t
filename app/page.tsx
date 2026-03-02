import Link from 'next/link';
import { getProducts, getCategories, getReviews } from '@/lib/cosmic';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import ReviewCard from '@/components/ReviewCard';

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews()
  ]);

  const featuredProducts = products.slice(0, 4);
  const featuredReviews = reviews.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-storefront-900 via-storefront-800 to-brand-900 py-24 sm:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)'
          }} />
        </div>
        <div className="page-container relative z-10 text-center">
          <span className="inline-block rounded-full bg-brand-500/20 px-4 py-1.5 text-sm font-medium text-brand-300">
            Welcome to Our Store
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            My Online Store
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-storefront-300">
            Discover our curated collection of quality products. Browse by category,
            read customer reviews, and find exactly what you&apos;re looking for.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center rounded-lg bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/30"
            >
              Shop All Products
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/categories"
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      {categories.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="page-container">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="section-heading">Shop by Category</h2>
                <p className="section-subheading">Find products organized by category</p>
              </div>
              <Link
                href="/categories"
                className="hidden text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:inline-flex sm:items-center"
              >
                View all categories
                <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="page-container">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="section-heading">Featured Products</h2>
                <p className="section-subheading">Our hand-picked selection for you</p>
              </div>
              <Link
                href="/products"
                className="hidden text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:inline-flex sm:items-center"
              >
                View all products
                <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Section */}
      {featuredReviews.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="page-container">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="section-heading">Customer Reviews</h2>
                <p className="section-subheading">What our customers are saying</p>
              </div>
              <Link
                href="/reviews"
                className="hidden text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:inline-flex sm:items-center"
              >
                Read all reviews
                <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-storefront-900 py-16 sm:py-20">
        <div className="page-container text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to start shopping?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-storefront-300">
            Explore our full catalog and find the perfect products for you.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center rounded-lg bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  );
}