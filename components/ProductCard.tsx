import Link from 'next/link';
import type { Product } from '@/types';
import { getInStockValue } from '@/lib/cosmic';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const name = product.metadata?.name || product.title;
  const price = product.metadata?.price;
  const featuredImage = product.metadata?.featured_image;
  const inStock = getInStockValue(product.metadata?.in_stock);
  const category = product.metadata?.category;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-storefront-200/60 transition-all hover:shadow-md hover:ring-storefront-300"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-storefront-100">
        {featuredImage ? (
          <img
            src={`${featuredImage.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg className="h-16 w-16 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute left-3 top-3">
          {inStock ? (
            <span className="inline-flex items-center rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              In Stock
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-red-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {category && (
          <span className="text-xs font-medium uppercase tracking-wider text-brand-600">
            {category.metadata?.name || category.title}
          </span>
        )}
        <h3 className="mt-1 text-base font-semibold text-storefront-900 group-hover:text-brand-600 transition-colors line-clamp-2">
          {name}
        </h3>
        {price !== undefined && price !== null && (
          <p className="mt-2 text-lg font-bold text-storefront-900">
            ${Number(price).toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}