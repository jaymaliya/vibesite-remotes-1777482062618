import Link from 'next/link';
import { products } from '@/lib/products';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-brand-line">
        <div className="max-w-site mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-brand-muted mb-6">
              Universal · Reliable · Minimal
            </p>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">
              One remote.<br />Every AC.
            </h1>
            <p className="text-base md:text-lg text-brand-muted leading-relaxed mb-8 max-w-md">
              A universal AC remote engineered to work with all major brands. No setup. No clutter. Just cool.
            </p>
            <div className="flex gap-3">
              <Link href="/products/ac-remote" className="btn-primary">
                Shop now
              </Link>
              <Link href="/products/ac-remote" className="btn-secondary">
                Learn more
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="bg-brand-bg w-full max-w-sm aspect-[3/4] flex items-center justify-center">
              <img src="/product.svg" alt="AC Remote" className="w-3/4 h-3/4 object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-site mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { t: 'Universal compatibility', d: 'Works with every major AC brand out of the box.' },
            { t: 'Zero setup', d: 'No codes, no hassle. Insert batteries and go.' },
            { t: '1 year warranty', d: 'Built to last, backed by a full year of support.' },
          ].map((f) => (
            <div key={f.t}>
              <div className="w-8 h-px bg-black mb-5" />
              <h3 className="text-lg font-semibold mb-2">{f.t}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="bg-brand-bg border-y border-brand-line">
        <div className="max-w-site mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-brand-muted mb-2">Catalog</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Products</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group bg-white border border-brand-line hover:border-black transition-colors"
              >
                <div className="aspect-square bg-brand-bg flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-3/4 h-3/4 object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 border-t border-brand-line">
                  <h3 className="text-base font-medium mb-1">{p.name}</h3>
                  <p className="text-sm text-brand-muted mb-3">{p.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">₹{p.price}</span>
                    <span className="text-xs uppercase tracking-wider text-brand-muted group-hover:text-black">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-site mx-auto px-6 py-24">
        <p className="text-xs tracking-[0.2em] uppercase text-brand-muted mb-2 text-center">
          Reviews
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-16">
          What customers say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { q: 'Worked instantly with my old AC. Great build quality.', n: 'Aarav S.' },
            { q: 'Simple, clean, and reliable. Exactly what I needed.', n: 'Priya M.' },
            { q: 'Replaced three different remotes with one. Brilliant.', n: 'Rohit K.' },
          ].map((t) => (
            <div key={t.n} className="border border-brand-line p-8">
              <p className="text-base leading-relaxed mb-6">“{t.q}”</p>
              <p className="text-sm text-brand-muted">— {t.n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-brand-line">
        <div className="max-w-site mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Ready to simplify?
          </h2>
          <p className="text-brand-muted mb-8 max-w-md mx-auto">
            One remote that works with every AC. Order yours today.
          </p>
          <Link href="/products/ac-remote" className="btn-primary">
            Shop the AC Remote
          </Link>
        </div>
      </section>
    </div>
  );
}
