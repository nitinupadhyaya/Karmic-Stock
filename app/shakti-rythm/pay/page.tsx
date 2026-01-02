'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PrescriptionState } from '@/app/_modules/prescription-engine/types';

const STORAGE_KEY = 'activePrescription';

export default function ShaktiRhythmPayPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      router.push('/shakti-rhythm/start');
      return;
    }

    try {
      const parsed = JSON.parse(raw) as PrescriptionState;

      // ✅ Validate this is the correct module
      if (parsed.moduleId !== 'shakti-rhythm') {
        router.push('/shakti-rhythm/start');
        return;
      }

      // ✅ Required fields
      if (!parsed.name || !parsed.startDate || !parsed.ritualComplete) {
        router.push('/shakti-rhythm/start');
        return;
      }

    } catch {
      router.push('/shakti-rhythm/start');
      return;
    }

    // 🚧 TEMP: Razorpay / Stripe checkout
    const paymentUrl =
      'https://rzp.io/rzp/VCh88EC';

    window.location.href = paymentUrl;
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-slate-600">
      Redirecting to secure payment…
    </div>
  );
}
