'use client';

import { Suspense } from 'react';
import StartPrescriptionInner from './start-inner';

export default function StartPrescriptionPage() {
  return (
    <Suspense fallback={null}>
      <StartPrescriptionInner />
    </Suspense>
  );
}

