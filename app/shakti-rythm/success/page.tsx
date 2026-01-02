'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PrescriptionState } from '@/app/_modules/prescription-engine/types';

const STORAGE_KEY = 'activePrescription';
const MODULE_ID = 'shakti-rythm';

const IS_DEV = process.env.NODE_ENV === 'development';

const isTestOverride = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('test') === '1';

export default function ShaktiRythmSuccessPage() {
  const router = useRouter();

  const [state, setState] = useState<PrescriptionState | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const allowBypass = IS_DEV || isTestOverride();

    let raw = localStorage.getItem(STORAGE_KEY);

    /**
     * --------------------------------------------------
     * DEV MODE: hard seed or repair state
     * --------------------------------------------------
     */
    if (allowBypass) {
      const today = new Date().toISOString().split('T')[0];

      const devState: PrescriptionState & { paymentConfirmed: boolean } = {
        moduleId: MODULE_ID,
        name: 'Test User',
        startDate: today,
        intention: 'Understanding the Shakti Rythm',
        ritualComplete: true,
        paymentConfirmed: true,
      };

      // overwrite any broken or mismatched data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devState));
      raw = JSON.stringify(devState);
    }

    if (!raw) {
      router.replace(`/${MODULE_ID}/start`);
      return;
    }

    try {
      const parsed = JSON.parse(raw) as PrescriptionState & {
        paymentConfirmed?: boolean;
      };

      if (
        parsed.moduleId !== MODULE_ID ||
        (!parsed.paymentConfirmed && !allowBypass) ||
        !parsed.name ||
        !parsed.startDate
      ) {
        router.replace(`/${MODULE_ID}/start`);
        return;
      }

      setState(parsed);

      const params = new URLSearchParams({
        name: parsed.name,
        startDate: parsed.startDate,
      });

      if (parsed.intention) {
        params.set('intention', parsed.intention);
      }

      setDownloadUrl(`/api/${MODULE_ID}-zip?${params.toString()}`);
    } catch (err) {
      console.error('Success page error:', err);
      router.replace(`/${MODULE_ID}/start`);
    }
  }, [router]);

  const friendlyDate =
    state?.startDate &&
    new Date(state.startDate).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const handleDownload = async () => {
    if (!downloadUrl) return;

    setDownloading(true);

    try {
      const res = await fetch(downloadUrl);
      if (!res.ok) throw new Error('Download failed');

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `shakti-rythm-${state?.name?.toLowerCase() || 'participant'}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
      setDownloaded(true);
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center space-y-5">
        <h1 className="font-serif text-3xl text-slate-900">
          Welcome{state?.name ? `, ${state.name}` : ''}
        </h1>

        <p className="text-slate-600">
          Your 3-day Shakti Rythm journey is ready.
        </p>

        {friendlyDate && (
          <p className="text-sm text-rose-700">
            You’ll begin on <strong>{friendlyDate}</strong>
          </p>
        )}

        {state?.intention && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-sm text-rose-800">
            <p className="font-medium mb-1">Your learning intention</p>
            <p className="italic">“{state.intention}”</p>
          </div>
        )}

        <button
          onClick={handleDownload}
          disabled={downloading || downloaded}
          className="w-full py-3 rounded-2xl font-semibold text-white
            bg-gradient-to-r from-rose-500 to-amber-500
            hover:from-rose-600 hover:to-amber-600
            disabled:opacity-60"
        >
          {downloading
            ? 'Preparing your materials…'
            : downloaded
            ? 'Downloaded ✓'
            : '⬇️ Download Program ZIP'}
        </button>

        <ul className="text-xs text-slate-500 space-y-1 pt-3">
          <li>• Includes PDFs + guided audio</li>
          <li>• Designed for quiet, reflective listening</li>
          <li>• For support: admin@therelationshipslab.com</li>
        </ul>
      </div>
    </div>
  );
}
