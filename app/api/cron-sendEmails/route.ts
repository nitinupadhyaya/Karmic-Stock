import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const auth = req.headers.get('Authorization');
    if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
      return new Response("Unauthorized", { status: 401 });
    }

    const url = process.env.SUPABASE_SENDDAILYEMAILS_URL;
    const token = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !token) {
      console.error('Missing required env vars:', { url, token });
      return new Response("Server misconfigured", { status: 500 });
    }

    const supabaseRes = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    const body = await supabaseRes.text();
    if (!supabaseRes.ok) {
      console.error('Supabase API error:', supabaseRes.status, body);
      return new Response(`Supabase API error: ${supabaseRes.status} - ${body}`, { status: 500 });
    }

    return NextResponse.json({ success: true, body });
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.error('Unhandled error in cron endpoint:', e.message);
    } else {
      console.error('Unhandled error in cron endpoint:', e);
    }
    return new Response('Internal Server Error', { status: 500 });
  }
}
