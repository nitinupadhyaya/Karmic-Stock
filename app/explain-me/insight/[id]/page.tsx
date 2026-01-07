export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function InsightPage({
  params,
}: {
  params: { id: string };
}) {
  const { data, error } = await supabase
    .from('clarity_requests')
    .select('name, preview_insight')
    .eq('id', params.id)
    .single();

  if (error || !data || !data.preview_insight) {
    return (
      <div className="p-10">
        We are preparing your insight…
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-16 space-y-10">
      <h1 className="text-3xl font-serif">
        Thank you, {data.name}
      </h1>

      <div className="bg-slate-50 border rounded-2xl p-6 space-y-4 text-slate-700">
        <p className="font-medium">Here’s an initial reflection:</p>
        <p className="whitespace-pre-line">{data.preview_insight}</p>
      </div>
    </div>
  );
}
