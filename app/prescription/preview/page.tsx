import { PrescriptionPage } from '@/components/prescription/PrescriptionPage';
import Link from 'next/link';

export default function PrescriptionPreviewPage() {
  return (
    <div className="bg-[#fffaf3]-50 min-h-screen">
      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-[#fffaf3]-50/95 border-b border-slate-200 backdrop-blur">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <h2 className="text-base md:text-lg font-semibold text-amber-700">
            Preview: 7-Day Emotional Reset Prescription
          </h2>

          <Link
            href="/prescription/start"
            className="px-5 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition"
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
