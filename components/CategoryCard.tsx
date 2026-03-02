import Link from 'next/link';
import type { ProductCategory } from '@/types';

interface CategoryCardProps {
  category: ProductCategory;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const name = category.metadata?.name || category.title;
  const description = category.metadata?.description;
  const image = category.metadata?.image;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-storefront-200/60 transition-all hover:shadow-md hover:ring-storefront-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-storefront-100">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={200}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200">
            <svg className="h-16 w-16 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-lg font-bold text-white drop-shadow-sm">{name}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {description ? (
          <p className="text-sm text-storefront-500 line-clamp-2">{description}</p>
        ) : (
          <p className="text-sm text-storefront-400 italic">No description available</p>
        )}
        <span className="mt-3 inline-flex items-center text-sm font-semibold text-brand-600 group-hover:text-brand-700 transition-colors">
          Browse products
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}