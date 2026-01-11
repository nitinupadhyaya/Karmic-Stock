export default function ExplainMeSuccessPage({ params, searchParams }: any) {
  const { id } = params;
  const paymentId = searchParams.payment_id;

  return (
    <div className="max-w-2xl mx-auto py-20 text-center space-y-8">
      <div className="w-24 h-24 bg-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
        <svg className="w-16 h-16 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-4xl font-serif font-medium text-slate-900">
        Payment Successful!
      </h1>
      <p className="text-xl text-slate-600">
        Full clarity report processing (24-48 hours)
      </p>
      <p className="text-sm text-slate-500">
        Payment ID: <strong>{paymentId}</strong> | Request: <strong>{id}</strong>
      </p>
      <a
        href={`/explain-me/insight/${id}`}
        className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium"
      >
        View Insights
      </a>
    </div>
  );
}
