import Link from 'next/link';
import type { Review } from '@/types';
import StarRating from '@/components/StarRating';

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export default function ReviewCard({ review, showProduct = true }: ReviewCardProps) {
  const reviewerName = review.metadata?.reviewer_name || 'Anonymous';
  const rating = review.metadata?.rating || 0;
  const comment = review.metadata?.comment || '';
  const product = review.metadata?.product;

  const initials = reviewerName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-storefront-200/60">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-storefront-900">{reviewerName}</p>
          <StarRating rating={rating} size="sm" />
        </div>
      </div>

      {/* Comment */}
      {comment && (
        <p className="mt-4 flex-1 text-sm text-storefront-600 leading-relaxed line-clamp-4">
          &ldquo;{comment}&rdquo;
        </p>
      )}

      {/* Linked Product */}
      {showProduct && product && (
        <div className="mt-4 border-t border-storefront-100 pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-storefront-50"
          >
            {product.metadata?.featured_image && (
              <img
                src={`${product.metadata.featured_image.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={product.metadata?.name || product.title}
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-storefront-500">Review for</p>
              <p className="truncate text-sm font-semibold text-storefront-800">
                {product.metadata?.name || product.title}
              </p>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}