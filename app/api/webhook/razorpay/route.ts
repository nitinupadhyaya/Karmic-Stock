import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(rawBody)
      .digest("hex");

    if (signature !== expectedSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const body = JSON.parse(rawBody);

    if (body.event !== "payment.captured") {
      return NextResponse.json({ received: true });
    }

    const payment = body.payload.payment.entity;
    const notes = payment.notes || {}; // { module, name, email, startDate } from order creation

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Idempotent: Update existing session matching order notes (recent, pending)
    const { error: updateError } = await supabase
      .from("checkout_sessions")
      .update({
        razorpay_payment_id: payment.id,
        status: "paid",
      })
      .eq("module_id", notes.module || "shakti-rythm")
      .eq("name", notes.name)
      .eq("status", "pending")
      .gte("created_at", new Date(Date.now() - 30 * 60 * 1000).toISOString()); // Within 30min

    if (updateError) {
      console.error("Webhook update error:", updateError);
      // Fallback: Insert new if no match (edge case)
      await supabase.from("checkout_sessions").insert({
        id: crypto.randomUUID(),
        module_id: notes.module || "shakti-rythm",
        name: notes.name,
        email: payment.email || notes.email,
        start_date: notes.startDate,
        razorpay_payment_id: payment.id,
        status: "paid",
      });
    }

    console.log(`Webhook: Updated payment ${payment.id} for ${notes.name}`);
    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

