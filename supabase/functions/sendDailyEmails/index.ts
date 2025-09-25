// supabase/functions/sendDailyEmails/index.ts
import { serve } from "https://deno.land/std@0.181.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SENDGRID_API_KEY = Deno.env.get("SENDGRID_API_KEY")!;
const FROM_EMAIL = "nitigna.u@gmail.com";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function sendEmail(to: string, subject: string, text: string) {
  console.log("SendGrid API Key present:", !!Deno.env.get("SENDGRID_API_KEY"));

  await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: FROM_EMAIL },
      subject,
      content: [
        {
          type: "text/plain",
          value: text,
        },
      ],
    }),
  });
}

serve(async (req) => {
  try {
    // Get verified users
    const { data: users, error: userError } = await supabase
      .from("users")
      .select("id, email")
      .eq("email_verified", true);

    if (userError || !users) throw new Error(userError?.message || "No users");

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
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
      await sendEmail(user.email, "Your Daily Emotional Nudge", emailContent);
    }

    return new Response("Daily emails sent.", { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), { status: 500 });
  }
});
