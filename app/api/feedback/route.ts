// app/api/feedback/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/supabase-server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { error } = await supabaseServer
      .from('feedback_responses')
      .insert({
        user_name: body.user_name || null,
        user_email: body.user_email || null,
        allow_contact: body.allow_contact || false,

        experience_rating: body.experience_rating || null,
        clarity_rating: body.clarity_rating || null,
        audio_helpfulness: body.audio_helpfulness || null,
        emotional_impact: body.emotional_impact || null,

        testimonial: body.testimonial || null,
        consent_to_publish: body.consent_to_publish || false,

        // ✅ New pricing/WTP fields
        willingness_to_pay_range: body.willingness_to_pay_range || null,
        pricing_reason: body.pricing_reason || null,

        // Optional source tag for tracking
        source: body.source || '7-day-reset',
      });

    if (error) {
      console.error('Feedback insert error:', error);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Feedback POST error:', err);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
