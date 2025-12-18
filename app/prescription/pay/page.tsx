'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PayPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = sessionStorage.getItem('prescription_data');

    if (!raw) {
      router.push('/prescription/start');
      return;
    }

    // Optionally validate the contents
    try {
      const parsed = JSON.parse(raw) as { name?: string; startDate?: string };
      if (!parsed.name || !parsed.startDate) {
        router.push('/prescription/start');
        return;
      }
    } catch {
      router.push('/prescription/start');
      return;
    }

    const paymentUrl =
      'https://pages.razorpay.com/pl_RqENm5EFfwlrZc/view';

    window.location.href = paymentUrl;
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-600">
      Redirecting to secure payment…
    </div>
  );
}
