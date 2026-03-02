import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-storefront-200 bg-white">
      <div className="page-container py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-storefront-900">My Online Store</span>
            </Link>
            <p className="mt-3 text-sm text-storefront-500 leading-relaxed">
              Quality products, curated with care. Powered by Cosmic CMS.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-storefront-900">Shop</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/products" className="text-sm text-storefront-500 transition-colors hover:text-storefront-800">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-storefront-500 transition-colors hover:text-storefront-800">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-sm text-storefront-500 transition-colors hover:text-storefront-800">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-storefront-900">Support</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <span className="text-sm text-storefront-500">help@myonlinestore.com</span>
              </li>
              <li>
                <span className="text-sm text-storefront-500">1-800-STORE</span>
              </li>
            </ul>
          </div>

          {/* Powered By */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-storefront-900">Powered By</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="https://www.cosmicjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-storefront-500 transition-colors hover:text-storefront-800"
                >
                  Cosmic CMS
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-storefront-500 transition-colors hover:text-storefront-800"
                >
                  Next.js
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-storefront-200 pt-6">
          <p className="text-center text-sm text-storefront-400">
            &copy; {currentYear} My Online Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}