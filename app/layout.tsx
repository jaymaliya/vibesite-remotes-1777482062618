import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'remotes — Universal AC Remotes',
  description: 'Universal AC remote, compatible with all major brands. Minimal design, premium quality.',
  openGraph: {
    title: 'remotes — Universal AC Remotes',
    description: 'Universal AC remote, compatible with all major brands.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'remotes — Universal AC Remotes',
    description: 'Universal AC remote, compatible with all major brands.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <header className="border-b border-brand-line bg-white sticky top-0 z-40">
            <div className="max-w-site mx-auto px-6 py-5 flex items-center justify-between">
              <Link href="/" className="text-xl font-semibold tracking-tight">
                remotes
              </Link>
              <nav className="hidden md:flex items-center gap-8 text-sm text-brand-muted">
                <Link href="/" className="hover:text-black transition-colors">Home</Link>
                <Link href="/products/ac-remote" className="hover:text-black transition-colors">Shop</Link>
              </nav>
              <Link href="/cart" className="text-sm font-medium hover:opacity-70 transition-opacity">
                Cart
              </Link>
            </div>
          </header>
          <main className="min-h-screen">{children}</main>
          <footer className="border-t border-brand-line mt-24">
            <div className="max-w-site mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-base font-semibold mb-3">remotes</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Universal AC remotes, compatible with all major brands.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-3">Shop</h4>
                <ul className="space-y-2 text-sm text-brand-muted">
                  <li><Link href="/products/ac-remote" className="hover:text-black">AC Remote</Link></li>
                  <li><Link href="/cart" className="hover:text-black">Cart</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-3">Support</h4>
                <ul className="space-y-2 text-sm text-brand-muted">
                  <li>support@remotes.com</li>
                  <li>Mon–Fri, 9am–6pm</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-brand-line">
              <div className="max-w-site mx-auto px-6 py-6 text-xs text-brand-muted">
                © {new Date().getFullYear()} remotes. All rights reserved.
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
