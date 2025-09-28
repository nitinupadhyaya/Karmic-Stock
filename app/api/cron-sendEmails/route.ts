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

    // Only yesterday’s date
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000)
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
        // 2. Fetch notes for yesterday
        const { data: notes } = await supabaseAdmin
          .from("habit_logs")
          .select("log_date, note")
          .eq("user_id", user.id)
          .eq("log_date", yesterday);

        // 3. Fetch moods for yesterday
        const { data: moods } = await supabaseAdmin
          .from("mood_checkins")
          .select("log_date, mood")
          .eq("user_id", user.id)
          .eq("log_date", yesterday);

        if ((!notes || notes.length === 0) && (!moods || moods.length === 0)) {
          skippedCount++;
          continue;
        }

        // 4. Build digest HTML
        const digestHtml = `
          <h2>Your Daily Reflection Digest</h2>
          <p>Here’s a summary of your reflections for <b>${yesterday}</b>.</p>
          <h3>Notes</h3>
          <ul>${notes?.map((n) => `<li>${n.note || "—"}</li>`).join("") || "<li>None</li>"}</ul>
          <h3>Moods</h3>
          <ul>${moods?.map((m) => `<li>${m.mood}</li>`).join("") || "<li>None</li>"}</ul>
        `;

        // 5. Send email
        await sgMail.send({
          from: {
            email: "digest@therelationshipslab.com",
            name: "The Relationships Lab",
          },
          to: user.email,
          subject: "🌿 Your Daily Reflection Digest",
          html: digestHtml,
          text: `Daily digest for ${yesterday}.\n\nNotes: ${notes?.map((n) => n.note).join(", ") || "None"}\nMoods: ${moods?.map((m) => m.mood).join(", ") || "None"}`,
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
  } catch (err: unknown) {
  if (err instanceof Error) {
    console.error("Error sending emails:", err.message);
    return new Response(`Failed: ${err.message}`, { status: 500 });
  }
  console.error("Unknown error:", err);
  return new Response("Failed: Unknown error", { status: 500 });
}
}
