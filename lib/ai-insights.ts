import type { Database } from '@/types/supabase';

export type DailyCheckinRow =
  Database['public']['Tables']['daily_checkins']['Row']; 

export interface AIInsight {
  gita_insight: string;
  psychology_nudge: string;
  actionable_step: string;
  encouragement: string;
}

export async function analyzeCheckin(
  checkinData: DailyCheckinRow
): Promise<AIInsight> {
  console.log('🧠 Analyzing checkin:', checkinData);

  const mood = checkinData.mood_score ?? 5;
  const urge = checkinData.urge_to_contact ?? 5;
  const sleep = checkinData.sleep_quality ?? 5;
  const trigger = (checkinData.trigger_summary || '').slice(0, 200);
  const win = (checkinData.small_win || '').slice(0, 200);

  if (process.env.GROQ_API_KEY) {
    try {
      const { generateText } = await import('ai');
      const { createGroq } = await import('@ai-sdk/groq');

      const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });

      const prompt = `User breakup check-in:

Mood (1-10): ${mood}
Urge to contact ex (0-10): ${urge}
Sleep quality (1-10): ${sleep}

Hardest trigger today: "${trigger}"
One small win: "${win}"

Give ONLY compact JSON:

{
  "gita_insight": "Short Gita wisdom (<70 chars)",
  "psychology_nudge": "CBT insight (<70 chars)",
  "actionable_step": "1 action tomorrow (<70 chars)",
  "encouragement": "Positive reinforcement (<70 chars)"
}
`;

      const { text } = await generateText({
        model: groq('llama3-8b-8192'),
        prompt,
      });

      return JSON.parse(text) as AIInsight;
    } catch (error) {
      console.error('Groq failed:', error);
    }
  }

  return {
    gita_insight:
      mood > 6
        ? 'Joy is your true nature (Gita 5.21)'
        : 'This too shall pass (Gita 2.14)',
    psychology_nudge:
      urge > 7
        ? 'Urges peak then fade—ride the wave, do not react.'
        : 'Your prefrontal cortex is online—use it to reframe thoughts.',
    actionable_step:
      mood > 6
        ? 'Repeat today’s practice and share one win with a friend.'
        : '5‑min walk + 10 deep breaths after the next trigger.',
    encouragement:
      'You showed up today. Each honest check‑in rewires your brain toward healing.',
  };
}
