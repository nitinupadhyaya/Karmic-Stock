export const dynamic = "force-dynamic"; // ⬅ absolutely required on Vercel for this route

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import type { User } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Initialize Supabase INSIDE the request, not at module load
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY! // must be set in Vercel
    );

    if (body.event === "payment.captured") {
      const { id: razorpay_payment_id } = body;
      const email = body.payload.payment.entity.email;

      // Fetch all users
      const { data: usersData, error: listError } =
        await supabaseAdmin.auth.admin.listUsers();

      if (listError) {
        console.error("User list error:", listError);
        return NextResponse.json({ error: "User list error" }, { status: 500 });
      }

      // Find the target user
      const targetUser = usersData?.users.find(
        (u: User) => u.email === email
      );

      if (targetUser?.id) {
        const { error } = await supabaseAdmin
          .from("program_enrollments")
          .insert({
            user_id: targetUser.id,
            razorpay_payment_id,
            pricing_tier: "self_paced",
          });

        if (error) {
          console.error("Enrollment error:", error);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

