interface OllamaResponse {
  response: string;
  done: boolean;
}

export const generateOllamaResponse = async (prompt: string) => {
  const response = await fetch(
    `${process.env.OLLAMA_BASE_URL}/api/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL,
        prompt,
        stream: false,
      }),
      signal: AbortSignal.timeout(60000),
    }
  );

  if (!response.ok) {
    throw new Error(`Ollama API failed: ${response.status}`);
  }

  const data = (await response.json()) as OllamaResponse;

  if (typeof data.response !== "string" || !data.response.trim()) {
    throw new Error("Invalid Ollama response");
  }

  return data.response;
};