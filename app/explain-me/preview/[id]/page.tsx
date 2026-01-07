import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';



const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // 🔑 critical
);

export default async function PreviewPage({
  params,
}: {
  params: { id: string };
}) {
  const { data, error } = await supabase
    .from('clarity_requests')
    .select(`
      id,
      name,
      situation,
      attempts,
      clarity_hope,
      heaviness,
      audio_url,
      created_at
    `)
    .eq('id', params.id)
    .single();

  if (error || !data) {
    console.error('Preview fetch error:', error);
    notFound();
  }

  if (!params.id || params.id === 'undefined') {
  notFound();
}


  return (
    <div className="max-w-3xl mx-auto py-16">
      <h1 className="text-3xl font-serif mb-6">
        Hi {data.name ?? 'there'}, here’s a glimpse of your clarity insight
      </h1>

      <div className="bg-white shadow-xl rounded-3xl p-8 space-y-6">
        {data.situation && (
          <section>
            <h3 className="font-semibold">Your situation</h3>
            <p className="text-slate-700 whitespace-pre-wrap">
              {data.situation}
            </p>
          </section>
        )}

        {data.attempts && (
          <section>
            <h3 className="font-semibold">What you’ve tried</h3>
            <p className="text-slate-700 whitespace-pre-wrap">
              {data.attempts}
            </p>
          </section>
        )}

        {data.clarity_hope && (
          <section>
            <h3 className="font-semibold">What you’re hoping to understand</h3>
            <p className="text-slate-700 whitespace-pre-wrap">
              {data.clarity_hope}
            </p>
          </section>
        )}

        {data.audio_url && (
          <section>
            <h3 className="font-semibold">Your voice note</h3>
            <audio controls src={data.audio_url} className="w-full" />
          </section>
        )}

        <p className="text-sm text-slate-500">
          Emotional weight: {data.heaviness}/10
        </p>
      </div>
    </div>
  );
}
