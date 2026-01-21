import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Razorpay from 'razorpay'; // Import SDK
import crypto from 'crypto';  // ✅ Added


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!, // Add this to .env
});

export async function POST(req: NextRequest) {
  try {
    const { moduleId, name, email, startDate } = await req.json();

    // Validate input
    if (!moduleId || !name || !startDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create Razorpay Order (amount in paise, e.g., 99900 for ₹999)
    const razorpayOrder = await razorpay.orders.create({
      amount: 299900, // Replace with your price * 100
      currency: 'INR',
      receipt: `heartbreak-${Date.now()}`, // Unique receipt
      notes: {
        module: moduleId,
        name,
        email: email || null,
        startDate,
        },
    });

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const sessionId = crypto.randomUUID(); // Keep for your tracking

    const { error } = await supabase.from('checkout_sessions').insert({
      id: sessionId,
      module_id: moduleId,
      name,
      email,
      start_date: startDate,
      razorpay_payment_id: null, // Will update via webhook/verification
      status: 'pending',
    });

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to save session' }, { status: 500 });
    }

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      sessionId, // Optional, for your tracking
    });
  } catch (err: any) {
    console.error('Create order error:', err);
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 });
  }
}
