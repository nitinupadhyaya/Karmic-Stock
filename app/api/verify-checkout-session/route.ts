import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import fetch from 'node-fetch';

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });
    }

    // 1️⃣ Initialize Supabase Admin
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // 2️⃣ Fetch session record from Supabase
    const { data: session, error: sessionError } = await supabaseAdmin
      .from('checkout_sessions')
      .select('id, status, module_id, razorpay_payment_id')
      .eq('id', sessionId)
      .single();

    if (sessionError || !session) {
      return NextResponse.json({ paid: false, error: 'Session not found' }, { status: 404 });
    }

    // 3️⃣ Optional: Verify payment with Razorpay API
    if (session.razorpay_payment_id) {
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!;
      const razorpaySecret = process.env.RAZORPAY_KEY_SECRET!;

      const auth = Buffer.from(`${razorpayKey}:${razorpaySecret}`).toString('base64');

      // After fetching from Razorpay
const res = await fetch(
  `https://api.razorpay.com/v1/payments/${session.razorpay_payment_id}`,
  {
    headers: {
      Authorization: `Basic ${auth}`,
    },
  }
);

// Tell TS the expected shape
interface RazorpayPayment {
  status: string;
  id: string;
  [key: string]: any; // allow other fields we don't care about
}

const paymentData = (await res.json()) as RazorpayPayment;

if (paymentData.status !== 'captured') {
  return NextResponse.json({ paid: false });
}



      // ✅ Optionally update Supabase status if not already
      if (session.status !== 'paid') {
        await supabaseAdmin
          .from('checkout_sessions')
          .update({ status: 'paid' })
          .eq('id', sessionId);
      }
    }

    return NextResponse.json({
      paid: true,
      moduleId: session.module_id,
    });
  } catch (err) {
    console.error('Verify session error:', err);
    return NextResponse.json({ paid: false, error: 'Internal server error' }, { status: 500 });
  }
}
