import { PrescriptionPage } from '@/components/prescription/PrescriptionPage';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function PrescriptionPreviewPage() {
  return (
    <div className="bg-[#fffaf3]-50 min-h-screen">
      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-[#fffaf3]-50/95 border-b border-slate-200 backdrop-blur">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <h2 className="text-base md:text-lg font-semibold text-amber-700">
            Preview: 7-Day Emotional Prescription
          </h2>

          <Link
            href="/prescription/start"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition"
          >
            Generate your Emotional Prescription Now!
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* PREVIEW */}
      <div className="pt-8">
        <PrescriptionPage />
        
      </div>
     <div className="mt-12 flex justify-center">
    <Link
    href="/prescription/start"
    className="
      inline-flex items-center gap-2
      px-6 py-3
      rounded-2xl
      bg-gradient-to-r from-rose-500 to-amber-500
      text-white font-semibold
      shadow-lg
      hover:shadow-xl
      transition
      whitespace-nowrap
    "
    >
      Begin Your 7-Day Emotional Makeover Now!
      <span aria-hidden className="text-lg">→</span>
      </Link>
    </div>

    </div>
  );
}
