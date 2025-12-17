import { ExplainThisForm } from '@/components/ExplainThisForm';

export default function ExplainThisFormPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-semibold text-slate-800">
        Tell me what you need help explaining
      </h1>

      <p className="mt-3 text-sm text-slate-600">
        You’ll receive a thoughtful response by email within 24 hours.
      </p>

      <div className="mt-8">
        <ExplainThisForm />
      </div>
    </main>
  );
}