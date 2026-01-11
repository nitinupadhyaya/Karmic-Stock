import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Razorpay from 'razorpay'; // Import SDK
import crypto from 'crypto';  // ✅ Added


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!, // Add this to .env
});

// Add requestId handling and update clarity_requests table
export async function POST(req: NextRequest) {
  try {
    const { moduleId, name, email, startDate, requestId } = await req.json();

    if (!moduleId || !name || !requestId) { // Add requestId validation
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: 100, // ₹999
      currency: 'INR',
      receipt: `explain-me-${requestId}`,
      notes: {
        module: 'explain-me',
        clarity_request_id: requestId, // Link back to clarity_requests
        name,
        email: email || null,
        startDate,
      },
    });

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const sessionId = crypto.randomUUID();

    const { error } = await supabase.from('checkout_sessions').insert({
      id: sessionId,
      module_id: moduleId,
      name,
      email,
      start_date: startDate,
      razorpay_payment_id: null,
      status: 'pending',
      metadata: { clarity_request_id: requestId }, // Link to clarity request
    });

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to save session' }, { status: 500 });
    }

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      sessionId,
    });
  } catch (err: any) {
    console.error('Create order error:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}
