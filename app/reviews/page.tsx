import type { Metadata } from 'next';
import Link from 'next/link';
import { getReviews } from '@/lib/cosmic';
import ReviewCard from '@/components/ReviewCard';

export const metadata: Metadata = {
  title: 'Customer Reviews — My Online Store',
  description: 'Read what our customers are saying about our products.'
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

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
            <span className="text-storefront-700">Reviews</span>
          </nav>
          <h1 className="section-heading">Customer Reviews</h1>
          <p className="section-subheading">
            {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'} from our happy customers
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-10">
          {reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-storefront-200 py-20">
              <svg className="h-16 w-16 text-storefront-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-storefront-700">No reviews yet</h3>
              <p className="mt-1 text-sm text-storefront-500">
                Reviews added in Cosmic will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} showProduct={true} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}