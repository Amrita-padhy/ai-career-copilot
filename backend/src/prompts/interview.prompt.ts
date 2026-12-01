export const createInterviewQuestionsPrompt = (
  topic: string,
  experience: number
) => `
You are a senior technical interviewer.

Generate exactly 3 interview questions about ${topic}
for a developer with ${experience} years of experience.

Return only valid JSON in the following format:

{
  "questions": [
    {
      "question": "Interview question",
      "answer": "Concise answer",
      "difficulty": "medium"
    }
  ]
}

Rules:
- Difficulty must be easy, medium, or hard.
- Do not include Markdown.
- Do not include any text outside the JSON object.
`;