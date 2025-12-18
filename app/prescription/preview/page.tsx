// app/prescription/preview/page.tsx

import { PrescriptionPage } from '@/components/prescription/PrescriptionPage';
import Link from 'next/link';

export default function PrescriptionPreviewPage() {
  return (
    <div className="bg-slate-100 min-h-screen">

      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Preview: 7-Day Emotional Reset Prescription
          </p>

          <Link
            href="/prescription/start"
            className="px-5 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition"
          >
            Continue →
          </Link>
        </div>
      </div>

      {/* PREVIEW */}
      <div className="pt-8">
        <PrescriptionPage />
      </div>
    </div>
  );
}
