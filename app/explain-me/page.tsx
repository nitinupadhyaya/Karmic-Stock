import { Suspense } from 'react';
import ExplainMeClient from './ExplainMeClient';

export default function ExplainMePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50/40 via-white to-amber-50/30 px-6 py-20">
      <Suspense fallback={<div className="text-center">Loading…</div>}>
        <ExplainMeClient />
      </Suspense>
    </main>
  );
}
