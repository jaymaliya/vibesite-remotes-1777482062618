'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import type { Product } from '@/lib/products';

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-site mx-auto px-6 py-12 md:py-16">
      <div className="text-xs text-brand-muted mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        <div className="bg-brand-bg aspect-square flex items-center justify-center">
          <img src={product.image} alt={product.name} className="w-2/3 h-2/3 object-contain" />
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-brand-muted mb-3">Universal</p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">{product.name}</h1>
          <p className="text-2xl font-semibold mb-6">₹{product.price}</p>
          <p className="text-base text-brand-muted leading-relaxed mb-8">
            {product.longDescription}
          </p>

          <ul className="space-y-3 mb-8 border-t border-b border-brand-line py-6">
            {product.features.map((f) => (
              <li key={f} className="text-sm flex items-start gap-3">
                <span className="text-black mt-1">—</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-brand-line">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-4 py-3 hover:bg-brand-bg"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-4 py-3 min-w-[3rem] text-center">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-3 hover:bg-brand-bg"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1">
              {added ? 'Added ✓' : 'Add to cart'}
            </button>
          </div>

          <Link href="/cart" className="text-sm underline text-brand-muted hover:text-black">
            View cart →
          </Link>
        </div>
      </div>
    </div>
  );
}
