// lib/ai-insights.ts
export interface AIInsight {
  gita_insight: string;
  psychology_nudge: string;
  actionable_step: string;
  encouragement: string;
}

export interface CheckinRecord {
  mood_score?: number | null;
  urge_to_contact?: number | null;
  sleep_quality?: number | null;
  trigger_summary?: string | null;
  small_win?: string | null;
  free_text?: string | null;
  // add other fields you actually read, or a catch-all:
  [key: string]: unknown;
}


export async function analyzeCheckin(checkinData: CheckinRecord): Promise<AIInsight> {
  console.log('🧠 Analyzing checkin:', checkinData);
  
  // 🆕 REAL GROQ (if key exists)
  if (process.env.GROQ_API_KEY) {
    try {
      const { generateText } = await import('ai');
      const { createGroq } = await import('@ai-sdk/groq');
      
      const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
      
      const prompt = `User checkin data:
Mood: ${checkinData.mood_score}/10
Urge: ${checkinData.urge_to_contact}/10
"${checkinData.free_text?.slice(0, 200)}..."

Give JSON response:
{
  "gita_insight": "Short Gita wisdom (<70 chars)",
  "psychology_nudge": "CBT insight (<70 chars)",
  "actionable_step": "1 action tomorrow (<70 chars)",
  "encouragement": "Positive reinforcement (<70 chars)"
}`;

      const { text } = await generateText({ 
        model: groq('llama3-8b-8192'), 
        prompt 
      });
      return JSON.parse(text);
    } catch (error) {
      console.error('Groq failed:', error);
    }
  }

  // 🆕 FIXED FALLBACK - NO checkinsCompleted reference
  const mood = checkinData.mood_score || 5;
  const urge = checkinData.urge_to_contact || 5;
  
  return {
    gita_insight: mood > 6 ? "Joy is your true nature (Gita 5.21)" : "This too shall pass (Gita 2.14)",
    psychology_nudge: urge > 7 ? "Urges peak at 20min then fade 80%" : "Good mood = prefrontal cortex online",
    actionable_step: mood > 6 ? "Double this practice tomorrow" : "5min walk + deep breathing",
    encouragement: "Excellent work! Each check-in builds your inner strength 💪"
  };
}
