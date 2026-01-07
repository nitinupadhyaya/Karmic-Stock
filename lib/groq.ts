export async function generateGroqChatCompletion(prompt: string) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant', // ✅ SUPPORTED
      messages: [
        { role: 'system', content: 'You are a calm, emotionally intelligent clarity assistant.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  });

  const data = await res.json();

  return data?.choices?.[0]?.message?.content ?? '';
}
