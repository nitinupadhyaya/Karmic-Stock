import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      recipient,
      situation,
      tone,
      email
    } = body;

    const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // 👈 MUST be false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, // 👈 important for shared hosting
  },
});


    await transporter.sendMail({
      from: `"The Relationships Lab" <admin@therelationshipslab.com>`,
      to: 'admin@therelationshipslab.com',
      replyTo: email,
      subject: `New Explain This For Me request (${tone})`,
      text: `
Who is this for:
${recipient}

Preferred tone:
${tone}

Situation:
${situation}

User email:
${email}
      `
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
