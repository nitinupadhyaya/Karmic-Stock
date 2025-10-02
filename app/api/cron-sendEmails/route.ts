// app/api/cron-sendEmails/route.ts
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
    // 1. Get all active users from auth.users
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
        // 2. Fetch last 6 days of notes for this user
        const since = new Date();
        since.setDate(since.getDate() - 6);

        const { data: logs, error: logsError } = await supabaseAdmin
          .from("daily_entries")
          .select("log_date, note")
          .eq("user_id", user.id)
          .gte("log_date", since.toISOString().split("T")[0])
          .order("log_date", { ascending: false });

        if (logsError) throw logsError;

        if (!logs || logs.length === 0) {
          skippedCount++;
          continue;
        }

        // 3. Build digest HTML
        const digestHtml = `
          <h2>Your Reflection Digest</h2>
          <p>Here’s your log summary for the last 6 days.</p>
          <ul>
            ${logs
              .map(
                (log) =>
                  `<li><b>${log.log_date}</b>: ${log.note || "—"}</li>`
              )
              .join("")}
          </ul>
        `;

        // 4. Send email via SendGrid
        await sgMail.send({
          from: {
            email: "digest@therelationshipslab.com",
            name: "The Relationships Lab",
          },
          to: user.email,
          subject: "🌿 Your Reflection Digest",
          html: digestHtml,
          text:
            logs
              .map(
                (log) => `${log.log_date}: ${log.note || "(no note)"}`
              )
              .join("\n") || "No logs found",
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
      total: users?.length ?? 0,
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
