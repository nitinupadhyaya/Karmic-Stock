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

  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const raw = sessionStorage.getItem('prescription_data');
    if (!raw) {
      router.replace('/start');
      return;
    }

    try {
      const parsed = JSON.parse(raw) as PrescriptionSession;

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

        if (parsed.email) params.set('email', parsed.email);
        if (parsed.allowContact) params.set('allowContact', 'true');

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

  const handleEmailSubmit = async () => {
    if (!email) return;
    setSubmitted(true);

    try {
      const res = await fetch('/api/log-zip-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, allowContact: true }),
      });

      if (!res.ok) throw new Error('Failed to log email request');

      alert('Thank you! We will send the ZIP to your email shortly.');
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  const handleDownload = async () => {
    if (!downloadUrl) return;

    setDownloading(true);

    try {
      const res = await fetch(downloadUrl);
      if (!res.ok) throw new Error('Failed to download ZIP');

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `7-day-prescription-${name?.toLowerCase() || 'friend'}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);

      setDownloading(false);
      setDownloadSuccess(true);

      // Redirect after 2 seconds
      setTimeout(() => {
        router.push('/');
      }, 2000);
    } catch (err) {
      console.error(err);
      setDownloading(false);
      alert('Download failed. Please try again.');
    }
  };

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
          <>
            {!downloadSuccess && (
              <button
                onClick={handleDownload}
                disabled={downloading}
                className={`block w-full font-bold py-3 rounded-2xl shadow-lg transition-all mb-4
                  text-white bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600
                  ${downloading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {downloading ? 'Preparing your ZIP...' : '⬇️ Download Zip with PDF and Audio Files'}
              </button>
            )}

            {downloading && (
              <div className="mt-4 flex justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-amber-500"></div>
              </div>
            )}

            {downloadSuccess && (
              <p className="text-sm text-emerald-700 mt-2">
                ✅ Download successful! Redirecting to homepage...
              </p>
            )}

            {!submitted && !downloading && !downloadSuccess && (
              <div className="space-y-2">
                <p className="text-sm text-slate-700">
                  Or enter your email and we’ll send you the ZIP:
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your email"
                    className="flex-1 border rounded-lg px-3 py-2 text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    onClick={handleEmailSubmit}
                    className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-all"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {submitted && (
              <p className="text-sm text-emerald-700 mt-2">
                Thank you! We will send the ZIP to your email shortly.
              </p>
            )}
          </>
        )}

        <ul className="text-xs text-amber-700 space-y-2 mb-6 mt-4">
          <li>• Scan QR codes included in the PDF to stream audio content.</li>
          <li>• All audio files also included in the ZIP for offline listening.</li>
          <li>• Streaming works best in normal browser mode, avoid incognito.</li>
          <li>• For any queries, contact us admin@therelationshipslab.com</li>
        </ul>
      </div>
    </div>
  );
}

