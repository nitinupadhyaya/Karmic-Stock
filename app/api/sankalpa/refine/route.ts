import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("🟢 /api/sankalpa/refine hit");

  try {
    const { vision } = await req.json();

    if (!vision || vision.trim().length < 10) {
      return NextResponse.json(
        { error: "Vision too short" },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      console.error("❌ GROQ_API_KEY missing");
      return NextResponse.json(
        { error: "Server misconfigured" },
        { status: 500 }
      );
    }

    const aiRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant", // ✅ CORRECT MODEL
          messages: [
            {
              role: "system",
              content:
                "Rewrite the user's vision into ONE sentence starting with 'I commit to'. No outcomes. No promises.",
            },
            {
              role: "user",
              content: vision,
            },
          ],
          temperature: 0.4,
        }),
      }
    );

    if (!aiRes.ok) {
      const text = await aiRes.text();
      console.error("❌ Groq HTTP error:", aiRes.status, text);
      throw new Error(`Groq API failed: ${aiRes.status}`);
    }

    const aiJson = await aiRes.json();
    console.log("🧠 Groq response:", JSON.stringify(aiJson, null, 2));

    const sankalpa = aiJson?.choices?.[0]?.message?.content?.trim();

    const safeSankalpa =
      sankalpa ||
      `I commit to showing up with awareness and integrity as I work toward ${vision
        .toLowerCase()
        .replace(/^i want to\s+/i, "")
        .replace(/^to\s+/i, "")}.`;

    return NextResponse.json({ sankalpa: safeSankalpa });
  } catch (err) {
    console.error("❌ Refine Sankalpa Error:", err);
    return NextResponse.json(
      { error: "Unable to refine Sankalpa" },
      { status: 500 }
    );
  }
}
