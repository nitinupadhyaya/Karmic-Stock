import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  const { moduleId, name, email, startDate } = await req.json();

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const sessionId = crypto.randomUUID();

  await supabase.from('checkout_sessions').insert({
    id: sessionId,
    module_id: moduleId,
    name,
    email,
    start_date: startDate,
    status: 'pending',
  });

  return NextResponse.json({ sessionId });
}
