import { z } from "zod";

export const interviewRequestSchema = z.object({
  topic: z.string().trim().min(1),
  experience: z.number().min(0).max(30),
});

export const interviewResponseSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().min(1),
      answer: z.string().min(1),
      difficulty: z.enum(["easy", "medium", "hard"]),
    })
  ).length(3),
});

export const interviewJsonSchema = z.toJSONSchema(
  interviewResponseSchema
);

export type InterviewResponse = z.infer<
  typeof interviewResponseSchema
>;