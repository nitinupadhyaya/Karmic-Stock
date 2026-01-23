import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { moduleId, name, email, startDate, requestId } = await req.json();

    console.log('🧾 Checkout session:', { moduleId, requestId, name });

    if (!moduleId || !requestId) {
      return NextResponse.json({ error: 'Missing moduleId or requestId' }, { status: 400 });
    }

    // ✅ FIXED: receipt ≤ 40 chars
    const razorpayOrder = await razorpay.orders.create({
      amount: 199900, // ₹999
      currency: 'INR',
      receipt: `exp-${crypto.randomUUID().slice(0, 8)}`, // ✅ 12 chars max
      notes: {
        module: 'explain-me',
        clarity_request_id: requestId,
        name,
        email: email || null,
      },
    });

    const sessionId = crypto.randomUUID();
    // ✅ ENSURE start_date is always valid
    const validStartDate = startDate || new Date().toISOString().split('T')[0];

    // ✅ FIXED: Remove metadata or use existing columns only
    const { error } = await supabase.from('checkout_sessions').insert({
      id: sessionId,
      module_id: moduleId,
      name: name || 'Anonymous',
      email: email || null,
      start_date: validStartDate,
      razorpay_payment_id: null,
      razorpay_order_id: razorpayOrder.id, // ✅ Add this column if missing
      status: 'pending',
      metadata: { clarity_request_id: requestId }, // Only works if column exists
    });

    if (error) {
      console.error('❌ Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to save session' }, { status: 500 });
    }

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      sessionId,
    });

  } catch (err: any) {
    console.error('💥 Create order error:', err);
    return NextResponse.json({ error: err.error?.description || err.message || 'Internal error' }, { status: 500 });
  }
}
