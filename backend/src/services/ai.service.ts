import { generateAIResponse } from "./gemini.service";
import { generateOllamaResponse } from "./ollama.service";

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