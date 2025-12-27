// app/api/log-zip-email/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/supabase-server';

export async function POST(req: NextRequest) {
  const { name, email, allowContact } = await req.json();

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  const { error } = await supabaseServer.from('download_events').insert({
    event_type: 'zip_request',
    user_name: name,
    user_email: email,
    allow_contact: allowContact ?? true,
  });

  if (error) {
    console.error('Supabase insert error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
