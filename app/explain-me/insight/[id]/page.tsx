interface InsightPageProps {
  params: Promise<{ id: string }>;
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { id } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/explain-me/insight/${id}`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-serif mb-4">Insight not ready</h1>
        <p>Still processing or not found. Try again in a moment.</p>
      </div>
    );
  }

  const data = await res.json();

  if (!data?.preview_insight) {
    return <div className="p-10">We are preparing your insight…</div>;
  }

  return (
    <div className="max-w-2xl mx-auto py-16 space-y-10">
      <h1 className="text-3xl font-serif">
        Thank you, {data.name}
      </h1>

      <div className="bg-slate-50 border rounded-2xl p-6 space-y-4 text-slate-700">
        <p className="font-medium">Here's an initial reflection:</p>
        <p className="whitespace-pre-line">{data.preview_insight}</p>
      </div>

      {/* Payment CTA */}
      <div className="pt-8 border-t text-center">
        <p className="text-sm text-slate-500 mb-4">
          Ready for your full clarity report? (Human-reviewed)
        </p>
        <a
          href={`/explain-me/payment/${id}`}
          className="inline-block px-8 py-4 bg-rose-500 text-white rounded-xl font-medium hover:bg-rose-600 transition"
        >
          Get Full Report (₹299)
        </a>
      </div>
    </div>
  );
}
