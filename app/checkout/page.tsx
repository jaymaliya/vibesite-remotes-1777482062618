'use client';

import { useState } from 'react';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total * 100 }),
      });
      const data = await res.json();
      if (!data.orderId) throw new Error(data.error || 'Order creation failed');

      const options = {
        key: data.key,
        amount: total * 100,
        currency: 'INR',
        name: 'remotes',
        description: 'AC Remote purchase',
        order_id: data.orderId,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#111111' },
        handler: async (response: any) => {
          const verifyRes = await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            clear();
            alert('Payment successful! Thank you for your order.');
            router.push('/');
          } else {
            alert('Payment verification failed.');
          }
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err: any) {
      alert(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-site mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-tight mb-4">Nothing to checkout</h1>
        <Link href="/products/ac-remote" className="btn-primary">Shop now</Link>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="max-w-site mx-auto px-6 py-12 md:py-16">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-12">Checkout</h1>
        <div className="grid lg:grid-cols-3 gap-12">
          <form onSubmit={handlePay} className="lg:col-span-2 space-y-5">
            <h2 className="text-lg font-semibold mb-4">Shipping details</h2>
            <Field label="Full name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
            <div>
              <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows={3}
                className="w-full border border-brand-line px-4 py-3 focus:border-black outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City" name="city" value={form.city} onChange={handleChange} required />
              <Field label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-4 disabled:opacity-50">
              {loading ? 'Processing…' : `Pay ₹${total}`}
            </button>
          </form>

          <div className="lg:col-span-1">
            <div className="border border-brand-line p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-6">Order</h2>
              <div className="space-y-3 mb-6 pb-6 border-b border-brand-line">
                {items.map((i) => (
                  <div key={i.slug} className="flex justify-between text-sm">
                    <span>{i.name} × {i.quantity}</span>
                    <span>₹{i.price * i.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-brand-muted mb-2">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full border border-brand-line px-4 py-3 focus:border-black outline-none"
      />
    </div>
  );
}
