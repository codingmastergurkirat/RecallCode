import { z } from "zod";
import {
  buildLearningPackPrompt,
  LEARNING_PACK_SYSTEM_PROMPT,
  TUTOR_SYSTEM_PROMPT,
} from "@/prompts/learning-pack";

const learningPackSchema = z.object({
  feedback: z.string().min(1),
  mistakes: z.array(z.string()).max(8),
  better_solution: z.string().min(1),
  time_complexity: z.string().min(1),
  space_complexity: z.string().min(1),
  interview_tips: z.array(z.string()).max(8),
  similar_questions: z.array(z.string()).max(8),
  flashcards: z
    .array(
      z.object({
        front: z.string().min(1),
        back: z.string().min(1),
        difficulty: z.number().int().min(1).max(5),
      }),
    )
    .min(5)
    .max(10),
  active_recall: z.array(z.string().min(1)).min(4).max(6),
});

export type LearningPack = z.infer<typeof learningPackSchema>;

export interface AIResult<T> {
  data: T;
  provider: "gemini";
  model: string;
}

const GEMINI_MODEL = "gemini-4-hydrogen";

function parseJsonObject(text: string) {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const first = cleaned.indexOf("{");
  const last = cleaned.lastIndexOf("}");
  if (first === -1 || last === -1) {
    throw new Error("AI response did not contain JSON.");
  }
  return JSON.parse(cleaned.slice(first, last + 1)) as unknown;
}

async function callGemini(
  system: string,
  prompt: string,
  jsonMode: boolean,
) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured.");
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.25,
          ...(jsonMode ? { responseMimeType: "application/json" } : {}),
        },
      }),
      signal: AbortSignal.timeout(30_000),
    },
  );
  if (!response.ok) throw new Error(`Gemini returned ${response.status}.`);
  const value: unknown = await response.json();
  const content =
    value &&
    typeof value === "object" &&
    "candidates" in value &&
    Array.isArray(value.candidates) &&
    value.candidates[0] &&
    typeof value.candidates[0] === "object" &&
    "content" in value.candidates[0] &&
    value.candidates[0].content &&
    typeof value.candidates[0].content === "object" &&
    "parts" in value.candidates[0].content &&
    Array.isArray(value.candidates[0].content.parts)
      ? (value.candidates[0].content.parts as unknown[])
          .filter(
            (part: unknown): part is { text: string } =>
              !!part &&
              typeof part === "object" &&
              "text" in part &&
              typeof part.text === "string",
          )
          .map((part) => part.text)
          .join("")
      : null;
  if (!content) throw new Error("Gemini returned an empty response.");
  return { content, provider: "gemini" as const, model: GEMINI_MODEL };
}

export async function generateLearningPack(input: {
  title: string;
  pattern: string;
  topic: string;
  language: string;
  code: string;
  output: string;
}): Promise<AIResult<LearningPack>> {
  const result = await callGemini(
    LEARNING_PACK_SYSTEM_PROMPT,
    buildLearningPackPrompt(input),
    true,
  );
  return {
    data: learningPackSchema.parse(parseJsonObject(result.content)),
    provider: result.provider,
    model: result.model,
  };
}

export async function askTutor(input: {
  title: string;
  pattern: string;
  language: string;
  code: string;
  question: string;
}): Promise<AIResult<string>> {
  const prompt = `Problem: ${input.title}
Pattern: ${input.pattern}
Language: ${input.language}
Student code:
${input.code}

Student question: ${input.question}`;
  const result = await callGemini(TUTOR_SYSTEM_PROMPT, prompt, false);
  return {
    data: result.content.trim(),
    provider: result.provider,
    model: result.model,
  };
}
