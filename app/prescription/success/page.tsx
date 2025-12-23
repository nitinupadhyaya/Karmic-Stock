'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type PrescriptionSession = {
  name?: string;
  email?: string;
  allowContact?: boolean;
  startDate?: string;
  accessMode?: 'early' | 'paid';
  paymentConfirmed?: boolean;
};

export default function SuccessPage() {
  const router = useRouter();

  const [name, setName] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = sessionStorage.getItem('prescription_data');
    if (!raw) {
      router.replace('/start');
      return;
    }

    try {
      const parsed = JSON.parse(raw) as PrescriptionSession;

      // 🔐 Access guard
      const isEarlyAccess = parsed.accessMode === 'early';
      const isPaidUser = parsed.paymentConfirmed === true;

      if (!isEarlyAccess && !isPaidUser) {
        router.replace('/start');
        return;
      }

      if (parsed.name) setName(parsed.name);
      if (parsed.startDate) setStartDate(parsed.startDate);

      if (parsed.name && parsed.startDate) {
        const params = new URLSearchParams({
          name: parsed.name,
          startDate: parsed.startDate,
        });

        // ✅ PASS EMAIL & CONSENT
        if (parsed.email) {
          params.set('email', parsed.email);
        }

        if (parsed.allowContact) {
          params.set('allowContact', 'true');
        }

        setDownloadUrl(`/api/prescription-pdf?${params.toString()}`);
      }
    } catch {
      router.replace('/start');
    }
  }, [router]);

  const friendlyDate =
    startDate &&
    new Date(startDate).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center space-y-4">
        <h1 className="font-serif text-3xl text-slate-900">
          You’re all set{ name ? `, ${name}` : '' }
        </h1>

        <p className="text-slate-600">
          Your personalised emotional prescription is ready.
        </p>

        {friendlyDate && (
          <p className="text-sm text-emerald-700">
            We’ll walk with you from <strong>{friendlyDate}</strong> for 7 days.
          </p>
        )}

        {downloadUrl && (
          <a
            href={downloadUrl}
            className="block w-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            ⬇️ Download Zip with PDF and Audio Files
          </a>
        )}

        <ul className="text-xs text-amber-700 space-y-2 mb-6">
          <li>• Scan QR codes included in the PDF to stream audio content.</li>
          <li>• All audio files also included in the ZIP for offline listening.</li>
          <li>• Streaming works best in normal browser mode, avoid incognito.</li>
          <li>• For any queries, contact us admin@therelationshipslab.com</li>
        </ul>
      </div>
    </div>
  );
}
