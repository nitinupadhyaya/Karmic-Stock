// app/api/sendDailyEmails/route.ts
import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";
import { createClient } from "@supabase/supabase-js";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: Request) {
  // 🔒 Cron security
  const AUTH_HEADER = req.headers.get("Authorization");
  if (AUTH_HEADER !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    // 1. Get all active users
    const { data: users, error: usersError } = await supabaseAdmin
      .from("users")
      .select("id, email");
    if (usersError) throw usersError;

    const since = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]; // YYYY-MM-DD

    let sentCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (const user of users) {
      if (!user.email) {
        skippedCount++;
        continue;
      }

      try {
        // 2. Fetch logs and moods
        const { data: notes } = await supabaseAdmin
          .from("habit_logs")
          .select("log_date, note")
          .eq("user_id", user.id)
          .gte("log_date", since);

        const { data: moods } = await supabaseAdmin
          .from("mood_checkins")
          .select("log_date, mood")
          .eq("user_id", user.id)
          .gte("log_date", since);

        if ((!notes || notes.length === 0) && (!moods || moods.length === 0)) {
          skippedCount++;
          continue;
        }

        // 3. Build digest HTML
        const digestHtml = `
          <h2>Your 6-Day Reflection Digest</h2>
          <h3>Notes</h3>
          <ul>${notes?.map((n) => `<li>${n.log_date}: ${n.note || "—"}</li>`).join("") || "<li>None</li>"}</ul>
          <h3>Moods</h3>
          <ul>${moods?.map((m) => `<li>${m.log_date}: ${m.mood}</li>`).join("") || "<li>None</li>"}</ul>
        `;

        // 4. Send email
        await sgMail.send({
          from: {
            email: "digest@therelationshipslab.com",
            name: "The Relationships Lab",
          },
          to: user.email,
          subject: "🌱 Your 6-Day Habit Digest",
          html: digestHtml,
          text: "Here’s your 6-day digest of moods & notes. Open in HTML email client to view details.",
        });

        sentCount++;
      } catch (userErr) {
        console.error(`❌ Failed for user ${user.email}:`, userErr);
        failedCount++;
      }
    }

    return NextResponse.json({
      status: "completed",
      sentCount,
      skippedCount,
      failedCount,
      total: users.length,
    });
  } catch (err: any) {
    console.error("Error in cron job:", err);
    return new Response(`Failed: ${err.message}`, { status: 500 });
  }
}
