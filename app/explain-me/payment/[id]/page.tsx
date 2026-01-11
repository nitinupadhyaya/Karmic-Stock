'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

const STORAGE_KEY = 'clarity_request_draft_v2';

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function ExplainMePaymentPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const requestId = params.id as string;
    if (!requestId) {
      router.replace('/explain-me');
      return;
    }

    // Load request data from sessionStorage
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      router.replace('/explain-me');
      return;
    }

    let draft: any;
    try {
      draft = JSON.parse(raw);
    } catch {
      router.replace('/explain-me');
      return;
    }

    if (!draft.name || !draft.email) {
      router.replace('/explain-me');
      return;
    }

    // Main payment flow
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
          throw new Error('Unable to load payment gateway');
        }

        // ✅ Use your existing explain-me checkout API
        const res = await fetch('/api/create-checkout-session/explain-me', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: `explain-me-${requestId}`, // Unique per request
            name: draft.name,
            email: draft.email,
            startDate: new Date().toISOString().split('T')[0], // Today
            requestId, // Pass clarity request ID
          }),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to create order');
        }

        const data = await res.json();

        if (!data?.razorpayOrderId || !data?.amount) {
          throw new Error('Invalid order data from server');
        }

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Frontend public key
          amount: data.amount,
          currency: data.currency || 'INR',
          name: 'The Relationships Lab',
          description: 'Explain-Me Full Clarity Report (₹999)',
          order_id: data.razorpayOrderId,
          prefill: {
            name: draft.name,
            email: draft.email || '',
          },
          theme: { color: '#8B5CF6' }, // Indigo theme
          handler: async (response: any) => {
            console.log('✅ Explain-Me Payment Success:', {
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id
            });
            
            // Redirect to success with payment ID
            router.push(`/explain-me/insight/${requestId}/success?payment_id=${response.razorpay_payment_id}`);
          },
          modal: {
            ondismiss: () => {
              alert('Payment cancelled. Return to your insights.');
              router.back();
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } catch (err: any) {
        console.error('Payment init error:', err);
        setError(err.message || 'Unable to start payment. Please try again.');
        router.replace(`/explain-me/insight/${requestId}`);
      } finally {
        setLoading(false);
      }
    })();
  }, [router, params.id]);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-600 px-6 bg-gradient-to-br from-indigo-50 to-rose-50">
      {loading ? (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl max-w-md w-full p-12 text-center border border-indigo-100">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-serif font-medium text-slate-900 mb-2">Secure Checkout</h2>
          <p>Redirecting to payment...</p>
        </div>
      ) : error ? (
        <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center border border-rose-100">
          <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-rose-600 mb-4">{error}</p>
          <button
            onClick={() => router.back()}
            className="px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-medium transition-all"
          >
            Back to Insights
          </button>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}
