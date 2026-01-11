import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;  // ← Await here!

  const { data, error } = await supabase
    .from('clarity_requests')
    .select('name, preview_insight, email')
    .eq('id', id)
    .single();

  if (error || !data) {
    console.error('clarity_requests fetch error', error);
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json({
    name: data.name,
    mail: data.email,  // ✅ Add this
    preview_insight: data.preview_insight,
  });
}
