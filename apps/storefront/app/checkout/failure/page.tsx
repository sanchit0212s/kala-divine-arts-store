'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

function FailureContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-stone-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8 text-center">
        {/* Failure icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-2xl font-serif text-stone-800 mb-2">Payment Failed</h1>
        <p className="text-stone-500 text-sm mb-6">
          Your payment could not be processed. No amount has been charged. Please try again.
        </p>

        <div className="bg-stone-50 rounded-xl p-4 mb-6 text-sm text-stone-500">
          <p>If your account was debited, the amount will be refunded within 5–7 business days.</p>
        </div>

        <div className="space-y-3">
          <Link
            href="/checkout"
            className="block w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="block w-full border border-stone-200 hover:border-amber-300 text-stone-600 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutFailurePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-400">Loading…</div>}>
      <FailureContent />
    </Suspense>
  );
}
