import OpenAI from "openai";
import { z } from "zod";

const openAIEnvSchema = z.object({
  OPENAI_API_KEY: z.string().min(20),
  OPENAI_MODEL: z.string().min(2).optional(),
});

let client: OpenAI | null = null;

export function getOpenAIClient() {
  if (!client) {
    const env = openAIEnvSchema.parse({
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
      OPENAI_MODEL: process.env.OPENAI_MODEL,
    });
    client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }
  return client;
}

export function getOpenAIModel() {
  const env = openAIEnvSchema.parse({
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    OPENAI_MODEL: process.env.OPENAI_MODEL,
  });
  return env.OPENAI_MODEL ?? "gpt-5.4-mini";
}
