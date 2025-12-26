import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { vision } = await req.json();

    if (!vision || vision.trim().length < 10) {
      return NextResponse.json(
        { error: "Vision too short" },
        { status: 400 }
      );
    }

    // TEMP: deterministic logic before AI
    const sankalpa = `I commit to showing up with awareness, consistency, and integrity as I work toward ${vision
      .toLowerCase()
      .replace(/^i want to /i, "")
      .replace(/^to /i, "")}.`;

    return NextResponse.json({ sankalpa });
  } catch (err) {
    return NextResponse.json(
      { error: "Unable to refine Sankalpa" },
      { status: 500 }
    );
  }
}
