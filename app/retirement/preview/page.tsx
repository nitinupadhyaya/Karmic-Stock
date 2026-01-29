'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PrescriptionPage } from '@/components/retirement/PrescriptionPage';

type Variant = 'employee' | 'hr' | 'spouse';

export default function RetirementPreviewPage() {
  const [variant, setVariant] = useState<Variant>('employee');

  const titles = {
    employee: 'Preview: Pre-Retirement Emotional Transition',
    hr: 'Preview: Retirement Readiness Program (For Organizations)',
    spouse: 'Preview: Companion Guide for Families',
  };

  return (
    <div className="bg-[#fffaf3] min-h-screen">
      {/* TOP BAR */}
      <div className="sticky top-0 z-20 bg-[#fffaf3]/95 border-b border-slate-200 backdrop-blur">
        <div className="max-w-3xl mx-auto px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-lg font-semibold text-amber-700">
              {titles[variant]}
            </h2>

            <Link
              href="/retirement/start"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white text-sm font-semibold hover:bg-rose-600 transition"
            >
              Begin Program
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* TOGGLE */}
          <div className="flex gap-2">
            <ToggleButton
              active={variant === 'employee'}
              onClick={() => setVariant('employee')}
            >
              For Employees
            </ToggleButton>

            <ToggleButton
              active={variant === 'hr'}
              onClick={() => setVariant('hr')}
            >
              For HR
            </ToggleButton>

            <ToggleButton
              active={variant === 'spouse'}
              onClick={() => setVariant('spouse')}
            >
              For Families
            </ToggleButton>
          </div>
        </div>
      </div>

      {/* PREVIEW CONTENT */}
      <div className="pt-8">
        <PrescriptionPage variant={variant} />
      </div>

      {/* BOTTOM CTA */}
      <div className="mt-12 pb-16 flex justify-center">
        <Link
          href="/retirement/start"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold shadow-lg hover:shadow-xl transition"
        >
          Start This Program
          <span aria-hidden className="text-lg">→</span>
        </Link>
      </div>
    </div>
  );
}

/* ---------- Toggle Button ---------- */

function ToggleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition
        ${
          active
            ? 'bg-amber-600 text-white shadow'
            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
        }
      `}
    >
      {children}
    </button>
  );
}