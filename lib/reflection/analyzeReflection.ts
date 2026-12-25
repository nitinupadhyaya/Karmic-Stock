import { generateGroqChatCompletion } from "@/lib/groq";

export interface ReflectionAnalysis {
  emotionalState: string;
  coreIssue: string;
  summary: string;
  relationshipPattern: string;
  compassionateReframe: string;
  journalQuestions: string[];
}

export async function analyzeReflection(
  transcript: string
): Promise<ReflectionAnalysis> {

  const prompt = `
You are helping someone reflect on a personal experience.

This is NOT therapy.

Do NOT diagnose.

Do NOT judge.

Do NOT take sides.

Your role is to help organize the person's own thoughts.

Return ONLY valid JSON.

------------------------------------------------

Output Schema

{
  "emotionalState": "",
  "coreIssue": "",
  "summary": "",
  "relationshipPattern": "",
  "compassionateReframe": "",
  "journalQuestions": [
    "",
    "",
    ""
  ]
}

------------------------------------------------

Guidelines

Summary

Write a short factual summary of what happened.

Do not invent details.

-----------------------------------------------

Emotional State

Describe the dominant emotion.

Examples:

confused

hurt

frustrated

hopeful

lonely

anxious

grateful

-----------------------------------------------

Core Issue

Identify the central interpersonal issue.

Examples:

miscommunication

feeling unheard

boundary conflict

trust

expectations

uncertainty

-----------------------------------------------

Relationship Pattern

Only mention a recurring pattern if there is evidence.

Otherwise write:

"Not enough information."

-----------------------------------------------

Compassionate Reframe

Offer one gentle perspective.

Avoid advice.

Avoid telling the user what they should do.

-----------------------------------------------

Journal Questions

Generate exactly three open-ended questions.

The questions should encourage curiosity rather than self-criticism.

Do not ask yes/no questions.

------------------------------------------------

Transcript

${transcript}
`;

  const response =
    await generateGroqChatCompletion(
      prompt,
      {
        temperature: 0.3,
        maxTokens: 1200,
        jsonMode: true,
      }
    );

  const parsed =
    JSON.parse(response) as ReflectionAnalysis;

  return parsed;
}