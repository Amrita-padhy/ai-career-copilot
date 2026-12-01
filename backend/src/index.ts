import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {
  generateResponse,
  generateStructuredResponse,
} from "./services/ai.service";
import { createInterviewQuestionsPrompt } from "./prompts/interview.prompt";
import {
  interviewRequestSchema,
  interviewResponseSchema,
} from "./schemas/interview.schema";

import { parseAIJson } from "./utils/json.utils";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Career Copilot backend is running",
  });
});
app.post("/api/ai/interview", async (req, res) => {
  try {
    const input = interviewRequestSchema.safeParse(req.body);

    if (!input.success) {
      return res.status(400).json({
        success: false,
        errors: input.error.issues,
      });
    }

    const { topic, experience } = input.data;

    const prompt = createInterviewQuestionsPrompt(topic, experience);

    // const result = await generateResponse(prompt);
    const result = await generateStructuredResponse(
      prompt,
      interviewResponseSchema,
    );

    return res.status(200).json({
      success: true,
      provider: result.provider,
      data: result.response,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate interview questions",
    });
  }
});
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const enhancedPrompt = createInterviewQuestionsPrompt(prompt, 5); // Assuming 5 years of experience

    const result = await generateResponse(enhancedPrompt);

    return res.status(200).json({
      success: true,
      provider: result.provider,
      data: result.response,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
