// lib/sankalpa-actions.ts
import { supabase } from "@/lib/supabaseClient";

export async function refineSankalpa(vision: string) {
  const res = await fetch("/api/sankalpa/refine", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vision }),
  });

  if (!res.ok) throw new Error("Failed to refine Sankalpa");

  const data = await res.json();
  return data.sankalpa as string;
}

export async function reflectAlignment(payload: {
  sankalpa: string;
  thought: string;
  speech: string;
  action: string;
}) {
  const res = await fetch("/api/sankalpa/reflect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to reflect alignment");

  const data = await res.json();
  return data.reflection as string;
}

export async function saveSankalpaBoard(board: {
  vision: string;
  sankalpa: string;
  thought: string;
  speech: string;
  action: string;
  reflection: string;
}) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("User not authenticated");
  }

  const { error } = await supabase.from("sankalpa_boards").upsert({
    user_id: user.id,
    vision_text: board.vision,
    sankalpa_text: board.sankalpa,
    thought_karma: board.thought,
    speech_karma: board.speech,
    action_karma: board.action,
    ai_reflection: board.reflection,
    updated_at: new Date().toISOString(),
  });

  if (error) throw error;
}
