// supabase/functions/sendDailyEmails/index.ts
import { serve } from "https://deno.land/std@0.181.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SmtpClient } from "https://deno.land/x/smtp@v0.12.0/mod.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SMTP_HOST = Deno.env.get("SMTP_HOST")!;  // smtp.secureserver.net
const SMTP_PORT = Number(Deno.env.get("SMTP_PORT")!); // 465 (SSL) or 587 (TLS)
const SMTP_USER = Deno.env.get("SMTP_USER")!; // admin@therelationshipslab.com
const SMTP_PASS = Deno.env.get("SMTP_PASS")!; // Your email password

const FROM_EMAIL = "admin@therelationshipslab.com";
const smtpClient = new SmtpClient();

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Send one email
async function sendEmail({
  to,
  subject,
  content,
}: {
  to: string;
  subject: string;
  content: string;
}) {
  await smtpClient.connectTLS({
    hostname: SMTP_HOST,
    port: SMTP_PORT,
    username: SMTP_USER,
    password: SMTP_PASS,
  });

  await smtpClient.send({
    from: FROM_EMAIL,
    to,
    subject,
    content,
  });

  await smtpClient.close();
}

serve(async (req) => {
  try {
    // Get verified users
    const { data: users, error: userError } = await supabase
      .from("users")
      .select("id, email")
      .eq("email_verified", true);

    if (userError || !users) throw new Error(userError?.message || "No users");

    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const yesterdayISO = yesterday.toISOString();

    for (const user of users) {
      // Fetch locked habit(s)
      const { data: habits } = await supabase
        .from("user_habits")
        .select("habit_name")
        .eq("user_id", user.id);

      // Get verse (change logic as needed)
      const { data: verse } = await supabase
        .from("verses")
        .select("text")
        .limit(1)
        .single();

      // Fetch yesterday's notes
      const { data: notes } = await supabase
        .from("notes")
        .select("content")
        .eq("user_id", user.id)
        .gte("created_at", yesterdayISO);

      // Fetch yesterday's mood logs
      const { data: moods } = await supabase
        .from("mood_logs")
        .select("mood")
        .eq("user_id", user.id)
        .gte("date", yesterdayISO);

      const emailContent = `
Hello,

Here is your daily emotional nudge:

1) Reminder to stick to your locked-in habit(s): ${habits?.map(h => h.habit_name).join(", ") || "None"}

2) Reflect on this verse: 
${verse?.text || "No verse today"}

3) Your notes from yesterday:
${notes?.map(n => `- ${n.content}`).join("\n") || "No notes"}

4) Your mood logs from yesterday:
${moods?.map(m => `- ${m.mood}`).join("\n") || "No mood logs"}

Keep up the great work!
`;

      // Send email
      await sendEmail({
        to: user.email,
        subject: "Your Daily Emotional Nudge",
        content: emailContent,
      });
    }

    return new Response("Daily emails sent.", { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), { status: 500 });
  }
});
