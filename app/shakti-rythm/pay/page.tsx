'use client';

import { useEffect } from 'react';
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

export default function ShaktiRhythmPayPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      router.replace('/shakti-rythm/start');
      return;
    }

    let parsed: PrescriptionState;
    try {
      parsed = JSON.parse(raw) as PrescriptionState;
    } catch {
      router.replace('/shakti-rythm/start');
      return;
    }

    if (parsed.moduleId !== 'shakti-rythm') {
      router.replace('/shakti-rythm/start');
      return;
    }

    if (!parsed.name || !parsed.startDate || !parsed.ritualComplete) {
      router.replace('/shakti-rythm/start');
      return;
    }

    // Main async function to load script + start checkout
    (async () => {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Unable to load payment gateway. Please try again.');
        router.replace('/shakti-rythm/start');
        return;
      }

      try {
        // Create Razorpay order on backend
        const res = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: 'shakti-rythm',
            name: parsed.name,
            email: parsed.email || null,
            startDate: parsed.startDate,
          }),
        });

        const data = await res.json();

        if (!data?.razorpayOrderId || !data?.amount) {
          throw new Error('Failed to create Razorpay order');
        }

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: data.amount, // in paise
          currency: 'INR',
          name: 'The Relationship Lab',
          description: 'Shakti Rythm 3-day Program',
          order_id: data.razorpayOrderId,
          prefill: {
            name: parsed.name,
            email: parsed.email || '',
          },
          theme: { color: '#F43F5E' },
          handler: function (response: any) {
            // Redirect to success page with Razorpay payment ID
            router.push(`/shakti-rythm/success?session=${response.razorpay_payment_id}`);
          },
          modal: {
            ondismiss: function () {
              alert('Payment cancelled. You can try again.');
              router.replace('/shakti-rythm/start');
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } catch (err) {
        console.error('Payment init error:', err);
        alert('Unable to start payment. Please try again.');
        router.replace('/shakti-rythm/start');
      }
    })();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-600">
      Redirecting to secure payment…
    </div>
  );
}

