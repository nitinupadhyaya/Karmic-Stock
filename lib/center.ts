// lib/centre.ts  (shapes saved across visits; no JSX here)
export type VKey = "will" | "knowledge" | "action";
// Position on the triangle: index 0 top-left, 1 top-right, 2 bottom (so 0 -> 1 -> 2 runs clockwise).
export const VKEYS: VKey[] = ["will", "knowledge", "action"];
export type Side = "flows" | "strained" | null;
export type Insights = { pattern: string; tension: string; experiment: string; question: string; from: number[]; agree: boolean | null };
export type Followup = { did: "yes" | "partly" | "no"; note: string };
export type VertexRecord = {
  reading: string; evidence: string; agree: boolean | null;
  question: string; line: string;
  experiment: string;
  doneAt: string; dueAt: string; // ISO dates: when it was lit, and when the next point opens
  followup?: Followup;
};
export type Centre = { order: VKey[]; vertices: Partial<Record<VKey, VertexRecord>> };

export function orderFrom(start: VKey, clockwise: boolean): VKey[] {
  const i = VKEYS.indexOf(start);
  return [0, 1, 2].map((k) => VKEYS[(clockwise ? i + k : i - k + 3) % 3]);
}