import { generateAIResponse } from "./gemini.service";
import { generateOllamaResponse } from "./ollama.service";
import { z } from "zod";
import { parseAIJson } from "../utils/json.utils";

export const generateResponse = async (prompt: string) => {
  try {
    console.log("Using Gemini provider");

    const response = await generateAIResponse(prompt);

    if (!response?.trim()) {
      throw new Error("Empty Gemini response");
    }

    return {
      provider: "gemini",
      response,
    };
  } catch (error) {
    console.warn("Gemini failed. Switching to Ollama.");

    const response = await generateOllamaResponse(prompt);

    return {
      provider: "ollama",
      response,
    };
  }
};

export const generateStructuredResponse = async <T>(
  prompt: string,
  schema: z.ZodType<T>
) => {
  const jsonSchema = z.toJSONSchema(schema);

  const providers = [
    {
      name: "gemini",
      generate: generateAIResponse,
    },
    {
      name: "ollama",
      generate: generateOllamaResponse,
    },
  ];

  for (const provider of providers) {
    try {
      console.log(`Using ${provider.name}`);

      const response = await provider.generate(
        prompt,
        jsonSchema
      );

      if (!response?.trim()) {
        throw new Error("Empty AI response");
      }

      const parsed = parseAIJson(response);

      const validated = schema.safeParse(parsed);

      if (!validated.success) {
        throw new Error("Invalid AI response structure");
      }

      return {
        provider: provider.name,
        response: validated.data,
      };
    } catch (error) {
      console.warn(`${provider.name} failed`, error);
    }
  }

  throw new Error("All AI providers failed");
};