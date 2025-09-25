import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const AUTH_HEADER = req.headers.get('Authorization');
  if (AUTH_HEADER !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  // Call your Supabase Edge Function URL here
  const supabaseFunctionUrl = process.env.SUPABASE_SENDDAILYEMAILS_URL!;
  const supabaseAuthToken = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  const response = await fetch(supabaseFunctionUrl, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${supabaseAuthToken}`
    }
  });

  if (response.ok) {
    return NextResponse.json({ status: 'Emails triggered successfully' });
  } else {
    const errorText = await response.text();
    return new Response(`Failed to trigger emails: ${errorText}`, { status: 500 });
  }
}
