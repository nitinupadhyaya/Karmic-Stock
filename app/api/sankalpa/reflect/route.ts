import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { sankalpa, thought, speech, action } = await req.json();

    const missing = [];
    if (!thought) missing.push("thought");
    if (!speech) missing.push("speech");
    if (!action) missing.push("action");

    if (missing.length) {
      return NextResponse.json({
        reflection: `Notice what is missing: ${missing.join(
          ", "
        )}. Alignment is strongest when all three are gently addressed.`,
      });
    }

    return NextResponse.json({
      reflection:
        "Your reflection shows awareness across thought, speech, and action. The key question for today is not perfection, but consistency. Where can you reduce friction by 5% tomorrow?",
    });
  } catch {
    return NextResponse.json(
      { error: "Reflection failed" },
      { status: 500 }
    );
  }
}
