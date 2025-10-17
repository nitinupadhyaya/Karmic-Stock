// app/api/daily-cron/route.ts
import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// ---- Supabase Admin Setup ----
const supabaseAdmin: SupabaseClient = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ---- SendGrid Setup ----
sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

// ---- Cron Secret ----
const CRON_SECRET = process.env.CRON_SECRET!;

export async function GET(req: Request) {
  // 🔒 Cron security
  const authHeader = req.headers.get("Authorization");
  if (authHeader !== `Bearer ${CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    // =========================
    // 1️⃣ Convert Expired Habits
    // =========================
    const { data: expiredHabits, error: habitError } = await supabaseAdmin
      .from("user_habits")
      .select("*")
      .eq("is_active", false)
      .or("shares_allocated.eq.0,shares_allocated.is.null")
      .lte("end_date", today);

    if (habitError) throw habitError;

    let stocksCreated = 0;

    for (const habit of expiredHabits || []) {
      const userHabitId = habit.id;
      const userId = habit.user_id;

      // Calculate stock_value from daily_entries
      const { data: entries, error: entriesError } = await supabaseAdmin
        .from("daily_entries")
        .select("credits, debits")
        .eq("user_habit_id", userHabitId)
        .eq("user_id", userId);

      if (entriesError) throw entriesError;

      const stockValue =
        (entries || []).reduce((sum, e) => sum + (e.credits ?? 0), 0) -
        (entries || []).reduce((sum, e) => sum + (e.debits ?? 0), 0);

      // Check if stock already exists
      const { data: existingStock } = await supabaseAdmin
        .from("user_stocks")
        .select("id")
        .eq("user_habit_id", userHabitId)
        .maybeSingle();

      if (!existingStock) {
        const { error: insertError } = await supabaseAdmin
          .from("user_stocks")
          .insert({
            user_id: userId,
            user_habit_id: userHabitId,
            quantity: 108,
            stock_value: stockValue,
          });

        if (insertError) throw insertError;

        // Update habit to mark shares_allocated
        await supabaseAdmin
          .from("user_habits")
          .update({ shares_allocated: 108 })
          .eq("id", userHabitId);

        stocksCreated++;
      }
    }

    // =========================
    // 2️⃣ Send Daily Email Digest
    // =========================
    const { data: users, error: usersError } = await supabaseAdmin
      .from("auth.users")
      .select("id, email");

    if (usersError) throw usersError;

    let sentCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (const user of users || []) {
      if (!user.email) {
        skippedCount++;
        continue;
      }

      try {
        const { data: logs, error: logsError } = await supabaseAdmin
          .from("daily_entries")
          .select("log_date, note")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(6);

        if (logsError) throw logsError;

        if (!logs || logs.length === 0) {
          skippedCount++;
          continue;
        }

        const digestHtml = `
          <h2>Your Reflection Digest</h2>
          <p>Here’s your last 6 reflections.</p>
          <ul>
            ${logs.map((l) => `<li><b>${l.log_date}</b>: ${l.note || "—"}</li>`).join("")}
          </ul>
        `;

        await sgMail.send({
          from: { email: "digest@therelationshipslab.com", name: "The Relationships Lab" },
          to: user.email,
          subject: "🌿 Your Daily Reflection Digest",
          html: digestHtml,
          text: logs.map((l) => `${l.log_date}: ${l.note || "(no note)"}`).join("\n"),
        });

        sentCount++;
      } catch (err) {
        console.error(`❌ Failed sending email to ${user.email}:`, err);
        failedCount++;
      }
    }

    return NextResponse.json({
      status: "completed",
      stocksCreated,
      expiredHabitsCount: expiredHabits?.length ?? 0,
      usersCount: users?.length ?? 0,
      sentCount,
      skippedCount,
      failedCount,
    });
  } catch (err) {
    console.error("Daily Cron Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}

