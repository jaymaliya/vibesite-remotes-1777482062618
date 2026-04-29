'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';

export default function CartPage() {
  const { items, updateQuantity, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-site mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight mb-4">Your cart is empty</h1>
        <p className="text-brand-muted mb-8">Add a remote to get started.</p>
        <Link href="/products/ac-remote" className="btn-primary">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-site mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">Cart</h1>
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 border-t border-brand-line">
          {items.map((item) => (
            <div key={item.slug} className="flex gap-6 py-6 border-b border-brand-line">
              <div className="w-24 h-24 bg-brand-bg flex items-center justify-center flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-3/4 h-3/4 object-contain" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <h3 className="font-medium">{item.name}</h3>
                  <span className="font-semibold">₹{item.price * item.quantity}</span>
                </div>
                <p className="text-sm text-brand-muted mb-4">₹{item.price} each</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-brand-line">
                    <button
                      onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                      className="px-3 py-1.5 hover:bg-brand-bg text-sm"
                    >
                      −
                    </button>
                    <span className="px-3 py-1.5 text-sm min-w-[2.5rem] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                      className="px-3 py-1.5 hover:bg-brand-bg text-sm"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.slug)}
                    className="text-sm text-brand-muted hover:text-black underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="border border-brand-line p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-6">Summary</h2>
            <div className="space-y-3 text-sm mb-6 pb-6 border-b border-brand-line">
              <div className="flex justify-between">
                <span className="text-brand-muted">Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Shipping</span>
                <span>Free</span>
              </div>
            </div>
            <div className="flex justify-between font-semibold mb-6">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <Link href="/checkout" className="btn-primary w-full">Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
