export const createInterviewPrompt = (question: string) => `
You are an experienced technical interviewer.

Answer the following interview question.

Question: ${question}

Instructions:
- Keep the answer concise.
- Use simple technical language.
- Include one practical example.
- Limit the answer to 200 words.
- Do not invent information.
`;