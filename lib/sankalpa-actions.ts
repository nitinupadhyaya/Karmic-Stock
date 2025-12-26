// lib/sankalpa-actions.ts

export async function refineSankalpa(vision: string) {
  const res = await fetch("/api/sankalpa/refine", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vision }),
  });

  if (!res.ok) {
    throw new Error("Failed to refine Sankalpa");
  }

  const data = await res.json();
  return data.sankalpa as string;
}

export async function reflectAlignment(input: {
  sankalpa: string;
  thought: string;
  speech: string;
  action: string;
}) {
  const res = await fetch("/api/sankalpa/reflect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error("Failed to reflect alignment");
  }

  const data = await res.json();
  return data.reflection as string;
}

export async function saveSankalpaBoard(payload: {
  vision: string;
  sankalpa: string;
  thought: string;
  speech: string;
  action: string;
  reflection: string;
}) {
  const res = await fetch("/api/sankalpa/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to save Sankalpa board");
  }
}
