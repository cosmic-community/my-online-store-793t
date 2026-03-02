// app/products/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, getReviewsByProduct, getInStockValue } from '@/lib/cosmic';
import StarRating from '@/components/StarRating';
import ReviewCard from '@/components/ReviewCard';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found — My Online Store' };
  }

  return {
    title: `${product.metadata?.name || product.title} — My Online Store`,
    description: product.metadata?.description || `View details for ${product.title}`
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsByProduct(product.id);
  const inStock = getInStockValue(product.metadata?.in_stock);
  const price = product.metadata?.price;
  const featuredImage = product.metadata?.featured_image;
  const gallery = product.metadata?.gallery;
  const category = product.metadata?.category;
  const description = product.metadata?.description || '';

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.metadata?.rating || 0), 0) / reviews.length
      : 0;

  return (
    <div className="py-12 sm:py-16">
      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-storefront-400">
          <Link href="/" className="transition-colors hover:text-storefront-600">Home</Link>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link href="/products" className="transition-colors hover:text-storefront-600">Products</Link>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-storefront-700">{product.metadata?.name || product.title}</span>
        </nav>

        {/* Product Detail */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Image Section */}
          <div>
            {featuredImage ? (
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                  alt={product.metadata?.name || product.title}
                  width={600}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-square items-center justify-center rounded-2xl bg-storefront-100">
                <svg className="h-24 w-24 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}

            {/* Gallery Thumbnails */}
            {gallery && gallery.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {gallery.map((image, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-lg bg-white shadow-sm"
                  >
                    <img
                      src={`${image.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                      alt={`${product.metadata?.name || product.title} - image ${index + 1}`}
                      width={150}
                      height={150}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {category && (
              <Link
                href={`/categories/${category.slug}`}
                className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
              >
                {category.metadata?.name || category.title}
              </Link>
            )}

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-storefront-900 sm:text-4xl">
              {product.metadata?.name || product.title}
            </h1>

            {/* Rating Summary */}
            {reviews.length > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <StarRating rating={Math.round(averageRating)} />
                <span className="text-sm text-storefront-500">
                  ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            )}

            {/* Price */}
            {price !== undefined && price !== null && (
              <p className="mt-6 text-3xl font-bold text-storefront-900">
                ${Number(price).toFixed(2)}
              </p>
            )}

            {/* Stock Status */}
            <div className="mt-4">
              {inStock ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            {description && (
              <div className="mt-8 border-t border-storefront-200 pt-8">
                <h2 className="text-lg font-semibold text-storefront-900">Description</h2>
                <div className="mt-3 whitespace-pre-wrap text-storefront-600 leading-relaxed">
                  {description}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t border-storefront-200 pt-12">
          <h2 className="section-heading">Customer Reviews</h2>
          {reviews.length === 0 ? (
            <p className="mt-4 text-storefront-500">No reviews yet for this product.</p>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} showProduct={false} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}