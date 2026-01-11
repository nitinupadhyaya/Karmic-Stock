'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function ExplainMePaymentPage() {
  const router = useRouter();
  const params = useParams() as { id: string };
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initPayment = async () => {
      try {
        // 1. Load Razorpay
        await new Promise((resolve, reject) => {
          if ((window as any).Razorpay) return resolve(true);
          
          const script = document.createElement('script');
          script.id = 'razorpay-script';
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = () => resolve(true);
          script.onerror = () => reject(new Error('Razorpay script failed'));
          document.head.appendChild(script);
        });

        // 2. Create order
        const res = await fetch('/api/create-checkout-session/explain-me', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: `explain-me-${params.id}`,
            name: 'Test User',
            email: 'test@example.com',
            startDate: new Date().toISOString().split('T')[0],
            requestId: params.id,
          }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || 'Order failed');
        }

        const data = await res.json();
        console.log('✅ Order created:', data.razorpayOrderId);

        // 3. Open Razorpay ✅ FIXED KEY
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!, // ✅ CRITICAL FIX
          amount: data.amount,
          currency: data.currency || 'INR',
          name: 'The Relationships Lab',
          description: 'Explain-Me Full Report',
          order_id: data.razorpayOrderId,
          prefill: { name: 'Test User', email: 'test@example.com' },
          theme: { color: '#8B5CF6' },
          handler: (response: any) => {
            console.log('✅ Payment success:', response.razorpay_payment_id);
            router.push(`/explain-me/insight/${params.id}/success?payment_id=${response.razorpay_payment_id}`);
          },
          modal: { ondismiss: () => router.back() },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();

      } catch (err: any) {
        console.error('Payment error:', err);
        setTimeout(() => router.back(), 2000);
      }
    };

    initPayment();
  }, [router, params.id]);

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-indigo-600 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
        <h2 className="text-2xl font-serif font-medium mb-2">Secure Checkout</h2>
        <p>Opening payment window...</p>
      </div>
    </div>
  );
}
