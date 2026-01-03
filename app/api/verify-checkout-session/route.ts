import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: NextRequest) {
  try {
    const { paymentId, moduleId, orderId } = await req.json(); // ✅ moduleId from frontend
    
    console.log('Verify:', { paymentId, moduleId, orderId });

    if (!paymentId || !moduleId) {
      return NextResponse.json({ paid: false, error: 'Missing paymentId/moduleId' }, { status: 400 });
    }

    // Fetch payment from Razorpay
    const payment = await razorpay.payments.fetch(paymentId);
    console.log('Payment status:', payment.status, 'order_id:', payment.order_id);
    
    if (payment.status !== 'captured' || !payment.captured) {
      return NextResponse.json({ paid: false, error: `Status: ${payment.status}` });
    }

    if (orderId && payment.order_id !== orderId) {
      return NextResponse.json({ paid: false, error: 'Order mismatch' });
    }

    // Update Supabase (recent pending for this module)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: session } = await supabaseAdmin
      .from('checkout_sessions')
      .select('id')
      .eq('module_id', moduleId)  // ✅ Generic: shakti-rythm OR prescription
      .eq('status', 'pending')
      .gte('created_at', new Date(Date.now() - 60 * 60 * 1000).toISOString()) // 1hr window
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(); // Allow null

    if (session?.id) {
      const { error } = await supabaseAdmin
        .from('checkout_sessions')
        .update({ 
          razorpay_payment_id: paymentId,
          status: 'paid' 
        })
        .eq('id', session.id);
      
      if (error) console.error('Supabase update error:', error);
      else console.log(`✅ Updated ${moduleId} session ${session.id}`);
    } else {
      console.log('No matching session for', moduleId);
    }

    return NextResponse.json({ paid: true });
  } catch (err: any) {
    console.error('Verify full error:', err.message || err);
    return NextResponse.json({ paid: false, error: err.message || 'Server error' }, { status: 500 });
  }
}
