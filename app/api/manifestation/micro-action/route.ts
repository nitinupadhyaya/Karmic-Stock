import { NextResponse } from 'next/server';
import { generateVerseReflection } from '@/lib/generateVerseReflection';

export async function POST(req: Request) {
  try {
    const { sankalpa, thought, speech, action } = await req.json();

    const data = await generateVerseReflection({
      category: 'action',
      mode: 'micro-action',
      sankalpa,
      thought,
      speech,
      action,
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Unable to generate action' },
      { status: 500 }
    );
  }
}
