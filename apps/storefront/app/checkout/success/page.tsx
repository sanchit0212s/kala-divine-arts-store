'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface Order {
  orderNumber: string;
  totalINR: number;
  items: { title: string; quantity: number; unitPriceINR: number }[];
  address: { line1: string; city: string; state: string; postalCode: string };
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    // Clear cart after successful payment
    localStorage.removeItem('kala_cart');
    window.dispatchEvent(new Event('kala_cart_updated'));
    setLoading(false);
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-stone-400">Loading…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8 text-center">
        {/* Success icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-serif text-stone-800 mb-2">Payment Successful!</h1>
        <p className="text-stone-500 text-sm mb-6">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>

        <div className="bg-amber-50 rounded-xl p-4 mb-6 text-sm text-stone-600">
          <p>Your order is being processed and will be dispatched within 2–4 business days.</p>
        </div>

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/collection"
            className="block w-full border border-stone-200 hover:border-amber-300 text-stone-600 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            Browse Collections
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-400">Loading…</div>}>
      <SuccessContent />
    </Suspense>
  );
}
