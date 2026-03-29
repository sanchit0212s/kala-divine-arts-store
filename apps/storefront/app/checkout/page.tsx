'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

interface CartItem {
  productId: string;
  title: string;
  priceINR: number;
  quantity: number;
  imageUrl?: string;
}

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [couponCode, setCouponCode] = useState('');

  const [form, setForm] = useState({
    email: '',
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
  });

  useEffect(() => {
    const stored = localStorage.getItem('kala_cart');
    if (stored) {
      try { setCart(JSON.parse(stored)); } catch {}
    }
  }, []);

  const subtotal = cart.reduce((s, i) => s + i.priceINR * i.quantity, 0);
  const shipping = subtotal >= 1500 ? 0 : 150;
  const tax = Math.round(((subtotal) * 18) / 100);
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) { setError('Your cart is empty'); return; }
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lineItems: cart.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          email: form.email,
          fullName: form.fullName,
          phone: form.phone,
          addressLine1: form.addressLine1,
          addressLine2: form.addressLine2 || undefined,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          couponCode: couponCode || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || 'Checkout failed. Please try again.');
        setLoading(false);
        return;
      }

      const data = await res.json();

      // Build a hidden form and submit to PayU
      const form2 = document.createElement('form');
      form2.method = 'POST';
      form2.action = data.payuActionUrl;
      Object.entries(data.payuPayload as Record<string, string>).forEach(([k, v]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = k;
        input.value = v;
        form2.appendChild(input);
      });
      document.body.appendChild(form2);
      form2.submit();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const inputCls =
    'w-full border border-stone-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white';

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-serif text-stone-800 mb-8 text-center">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-8">
          {/* Left — contact + address */}
          <div className="lg:col-span-3 space-y-6">
            <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-stone-700 mb-4">Contact</h2>
              <div className="space-y-3">
                <input
                  className={inputCls}
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <input
                  className={inputCls}
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </section>

            <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-stone-700 mb-4">Delivery Address</h2>
              <div className="space-y-3">
                <input
                  className={inputCls}
                  name="fullName"
                  placeholder="Full name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
                <input
                  className={inputCls}
                  name="addressLine1"
                  placeholder="Address line 1"
                  value={form.addressLine1}
                  onChange={handleChange}
                  required
                />
                <input
                  className={inputCls}
                  name="addressLine2"
                  placeholder="Address line 2 (optional)"
                  value={form.addressLine2}
                  onChange={handleChange}
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    className={inputCls}
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                  <input
                    className={inputCls}
                    name="state"
                    placeholder="State"
                    value={form.state}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  className={inputCls}
                  name="postalCode"
                  placeholder="PIN code"
                  value={form.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </section>

            {/* Coupon */}
            <section className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-stone-700 mb-4">Coupon Code</h2>
              <input
                className={inputCls}
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
            </section>
          </div>

          {/* Right — order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-6">
              <h2 className="text-lg font-semibold text-stone-700 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-stone-600">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="font-medium">₹{item.priceINR * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>GST (18%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between font-semibold text-stone-800 text-base border-t border-stone-200 pt-2 mt-2">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {error && (
                <p className="mt-3 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading || cart.length === 0}
                className="mt-5 w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                {loading ? 'Processing…' : `Pay ₹${total}`}
              </button>

              <p className="mt-3 text-xs text-stone-400 text-center">
                Secured by PayU · 256-bit SSL
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-400">Loading…</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
