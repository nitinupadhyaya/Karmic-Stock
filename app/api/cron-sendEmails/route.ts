// app/api/sendDailyEmails/route.ts

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function GET(req: Request) {
  // 🔒 Cron security
  const AUTH_HEADER = req.headers.get("Authorization");
  if (AUTH_HEADER !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    // Get all users
    const { data: { users }, error: usersError } = await supabase.auth.admin.listUsers();
    if (usersError) throw usersError;

    const since = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString();

    for (const user of users) {
      if (!user.email) continue;

      // Fetch notes
      const { data: notes } = await supabase
        .from("habit_logs")
        .select("log_date, note")
        .eq("user_id", user.id)
        .gte("log_date", since);

      // Fetch moods
      const { data: moods } = await supabase
        .from("mood_checkins")
        .select("log_date, mood")
        .eq("user_id", user.id)
        .gte("log_date", since);

      if (!notes?.length && !moods?.length) continue;

      // Format digest
      const digestHtml = `
        <h2>Your 6-Day Reflection Digest</h2>
        <h3>Notes</h3>
        <ul>${notes?.map((n) => `<li>${n.log_date}: ${n.note || "—"}</li>`).join("")}</ul>
        <h3>Moods</h3>
        <ul>${moods?.map((m) => `<li>${m.log_date}: ${m.mood}</li>`).join("")}</ul>
      `;

      // Send email
      await sgMail.send({
        from: "digest@therelationshipslab.com",
        to: user.email,
        subject: "Your 6-Day Habit Digest",
        html: digestHtml,
      });
    }

    return NextResponse.json({ status: "Emails sent successfully" });

  } catch (err: any) {
    console.error("Error sending emails:", err);
    return new Response(`Failed: ${err.message}`, { status: 500 });
  }
}
