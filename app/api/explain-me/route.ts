import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

import { generateGroqChatCompletion } from '@/lib/groq';
import { CLARITY_INSIGHT_PROMPT } from '@/lib/prompts/clarityInsight';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/* ------------------ Prompt helper ------------------ */

function buildClarityUserPrompt(data: {
  name: string;
  situation?: string;
  attempts?: string;
  clarity_hope?: string;
  heaviness: number;
  input_type: 'text' | 'audio';
}) {
  return `
User name: ${data.name}
Heaviness: ${data.heaviness}/10
Input type: ${data.input_type}

Situation:
${data.situation ?? 'Audio reflection provided by the user'}

What they have tried:
${data.attempts ?? 'Not specified'}

What they hope to understand:
${data.clarity_hope ?? 'Not specified'}
`;
}

/* ------------------ Route ------------------ */

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const input_type = formData.get('input_type') as 'text' | 'audio';
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const heaviness = Number(formData.get('heaviness'));

    const dob_raw = formData.get('dob') as string;
    const tob_raw = formData.get('tob') as string;
    const pob_raw = formData.get('pob') as string;

    // ✅ Convert empty strings to NULL for optional date fields
    const dob = dob_raw ? dob_raw : null;
    const tob = tob_raw ? tob_raw : null;
    const pob = pob_raw ? pob_raw : null;

    console.log('Date fields:', { dob_raw, dob, tob_raw, tob, pob_raw, pob }); // Debug


    let situation: string | null = null;
    let attempts: string | null = null;
    let clarity_hope: string | null = null;
    let audio_url: string | null = null;

    if (input_type === 'text') {
      situation = formData.get('situation') as string;
      attempts = formData.get('attempts') as string;
      clarity_hope = formData.get('clarityHope') as string;
    }

    /* 1️⃣ Insert base record */
    const { data: row, error } = await supabase
  .from('clarity_requests')
  .insert({
    input_type,
    name,
    email,
    heaviness,
    situation,
    attempts,
    clarity_hope,
    dob,      // ✅ Now NULL when empty
    tob,      // ✅ Now NULL when empty
    pob,      // ✅ Now NULL when empty
    status: 'submitted',
  })
  .select()
  .single();

    if (error || !row) throw error;

    const requestId = row.id;

    /* 2️⃣ Build user prompt */
    const userPrompt = buildClarityUserPrompt({
      name,
      situation: situation ?? undefined,
      attempts: attempts ?? undefined,
      clarity_hope: clarity_hope ?? undefined,
      heaviness,
      input_type,
    });

    /* 3️⃣ Generate insight preview */
    /* 3️⃣ Generate insight preview */
let preview_insight = '';

try {
  const finalPrompt = `${CLARITY_INSIGHT_PROMPT}\n${userPrompt}`;

  console.log('🧠 GROQ PROMPT START ====================');
  console.log(finalPrompt);
  console.log('🧠 GROQ PROMPT END ======================');

  preview_insight = await generateGroqChatCompletion(finalPrompt);

  console.log('🧠 GROQ RETURNED TEXT ==================');
  console.log(preview_insight);
  console.log('🧠 GROQ TEXT END =======================');

  if (!preview_insight || preview_insight.trim().length === 0) {
  console.error('❌ Groq returned empty insight, skipping DB update');
} else {
  const { error: updateError } = await supabase
    .from('clarity_requests')
    .update({
      preview_insight,
      status: 'preview_ready',
    })
    .eq('id', requestId);

  if (updateError) {
    console.error('❌ SUPABASE UPDATE ERROR:', updateError);
  } else {
    console.log('✅ Supabase preview_insight saved');
  }
}

} catch (err) {
  console.error('❌ Groq insight failed (outer):', err);
}

    /* 4️⃣ Audio upload (if any) */
    if (input_type === 'audio') {
      const audio = formData.get('audio') as Blob;
      if (!audio) throw new Error('Audio missing');

      await supabase.storage
        .from('clarity-audio')
        .upload(`${requestId}.webm`, audio, {
          contentType: 'audio/webm',
        });

      const { data } = supabase.storage
        .from('clarity-audio')
        .getPublicUrl(`${requestId}.webm`);

      audio_url = data.publicUrl;

      await supabase
        .from('clarity_requests')
        .update({ audio_url })
        .eq('id', requestId);
    }

    /* 5️⃣ Admin notification */
  {/*
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Relationships Lab" <admin@therelationshipslab.com>`,
      to: 'admin@therelationshipslab.com',
      subject: 'New Clarity submission',
      text: `
New clarity request received.

Name: ${name}
Type: ${input_type}
Heaviness: ${heaviness}/10
Email: ${email}

Request ID:
${requestId}
`,
});

*/}

    /* 6️⃣ Success */
   return NextResponse.json({
    success: true,
    id: requestId,
    preview_insight,
  });



  } catch (err) {
    console.error('Explain-me error:', err);
    return NextResponse.json(
      { error: 'Internal error' },
      { status: 500 }
    );
  }
}

