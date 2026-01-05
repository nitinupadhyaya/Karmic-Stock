'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PrescriptionState } from '@/app/_modules/prescription-engine/types';

const STORAGE_KEY = 'activePrescription';

declare global {
  interface Window {
    Razorpay: any;
  }
}

// Helper to dynamically load Razorpay checkout script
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

export default function PrescriptionPayPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      router.replace('/prescription/start');
      return;
    }

    let parsed: PrescriptionState;
    try {
      parsed = JSON.parse(raw) as PrescriptionState;
    } catch {
      router.replace('/prescription/start');
      return;
    }

    if (parsed.moduleId !== 'heartbreak-recovery') {
      router.replace('/prescription/start');
      return;
    }

    if (!parsed.name || !parsed.startDate || !parsed.ritualComplete) {
      router.replace('/prescription/start');
      return;
    }

    // Main async function to load script + start checkout
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
          throw new Error('Unable to load payment gateway');
        }

        // Create Razorpay order on backend
        const res = await fetch('/api/create-checkout-session/prescription', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'heartbreak-recovery',
            name: parsed.name,
            email: parsed.email || null,
            startDate: parsed.startDate,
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
          key: process.env.RAZORPAY_KEY_ID, // Use public key
          amount: data.amount, // in paise
          currency: data.currency || 'INR',
          name: 'The Relationships Lab',
          description: 'Heartbreak Recovery 7-day Program',
          order_id: data.razorpayOrderId,
          prefill: {
            name: parsed.name,
            email: parsed.email || '',
          },
          theme: { color: '#F43F5E' },
          handler: async (response: any) => {
            console.log('✅ Payment Success - Bypassing verify:', {
    paymentId: response.razorpay_payment_id,
    orderId: response.razorpay_order_id
  });
  
            // Securely verify payment server-side before redirect
            {/*
            try {
              const verifyRes = await fetch('/api/verify-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  paymentId: response.razorpay_payment_id,
                  orderId: response.razorpay_order_id,
                }),
              });

              const verifyData = await verifyRes.json();

              if (verifyData.paid) {
                // Success: redirect with payment ID for ZIP download
                router.push(`/shakti-rythm/success?session=${response.razorpay_payment_id}`);
              } else {
                alert('Payment verification failed. Please contact support.');
                router.replace('/shakti-rythm/start');
              }
            } catch (verifyErr) {
              console.error('Verification error:', verifyErr);
              alert('Verification error. Please try again.');
              router.replace('/shakti-rythm/start');
            }
           */}
           // Direct success for testing
            router.push(`/prescription/success?session=${response.razorpay_payment_id}`);   
          },
          modal: {
            ondismiss: () => {
              alert('Payment cancelled. You can try again.');
              router.replace('/prescription/start');
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } catch (err: any) {
        console.error('Payment init error:', err);
        setError(err.message || 'Unable to start payment. Please try again.');
        router.replace('/prescription/start');
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-600 px-6">
      {loading ? (
        <div>Redirecting to secure payment...</div>
      ) : error ? (
        <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => router.replace('/prescription/start')}
            className="px-6 py-2 bg-rose-500 text-white rounded-xl"
          >
            Try Again
          </button>
        </div>
      ) : (
        <div>Loading payment...</div>
      )}
    </div>
  );
}
