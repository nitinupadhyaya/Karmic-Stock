// lib/reflection/types.ts

/**
 * Determines whether an uploaded transcript
 * should proceed through the reflection pipeline.
 */
export interface TranscriptClassification {
  shouldProcess: boolean;

  category:
    | "reflection"
    | "music"
    | "noise"
    | "empty"
    | "test"
    | "other";

  confidence: number;

  reason: string;
}