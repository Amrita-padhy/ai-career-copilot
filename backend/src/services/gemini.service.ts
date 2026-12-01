import { GoogleGenAI } from "@google/genai";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const generateAIResponse = async (prompt: string, schema?: object) => {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      //   const response = await ai.models.generateContent({
      //     model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      //     contents: prompt,
      //   });
      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
        contents: prompt,
        ...(schema && {
          config: {
            responseMimeType: "application/json",
            responseJsonSchema: schema,
          },
        }),
      });

      return response.text;
    } catch (error) {
      console.error(`Attempt ${attempt} failed`);

      const status = (error as { status?: number }).status;

      if (status !== 503 || attempt === maxAttempts) {
        throw error;
      }

      const waitTime = 1000 * Math.pow(2, attempt - 1);

      console.log(`Retrying after ${waitTime}ms`);

      await delay(waitTime);
    }
  }
};
