type Provider = "openai" | "gemini" | "claude";

function required(value: string | undefined, name: string): string {
  if (!value) throw new Error(`Thiếu biến môi trường ${name}.`);
  return value;
}

export async function askAI(provider: Provider, prompt: string): Promise<string> {
  let url = "";
  let headers: Record<string, string> = { "Content-Type": "application/json" };
  let body: Record<string, unknown> = {};

  if (provider === "openai") {
    const key = required(process.env.OPENAI_API_KEY, "OPENAI_API_KEY");
    const model = required(process.env.OPENAI_MODEL, "OPENAI_MODEL");
    url = "https://api.openai.com/v1/responses";
    headers.Authorization = `Bearer ${key}`;
    body = { model, input: prompt };
  } else if (provider === "gemini") {
    const key = required(process.env.GEMINI_API_KEY, "GEMINI_API_KEY");
    const model = required(process.env.GEMINI_MODEL, "GEMINI_MODEL");
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    headers["x-goog-api-key"] = key;
    body = { contents: [{ role: "user", parts: [{ text: prompt }] }] };
  } else {
    const key = required(process.env.ANTHROPIC_API_KEY, "ANTHROPIC_API_KEY");
    const model = required(process.env.ANTHROPIC_MODEL, "ANTHROPIC_MODEL");
    url = "https://api.anthropic.com/v1/messages";
    headers["x-api-key"] = key;
    headers["anthropic-version"] = "2023-06-01";
    body = { model, max_tokens: 1800, messages: [{ role: "user", content: prompt }] };
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(90000),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error?.message || data?.message || `HTTP ${response.status}`;
    throw new Error(`${provider}: ${message}`);
  }

  if (provider === "openai") {
    const output = data.output ?? [];
    return output.flatMap((item: any) => item.content ?? [])
      .filter((item: any) => item.type === "output_text")
      .map((item: any) => item.text)
      .join("\n") || "OpenAI không trả về văn bản.";
  }

  if (provider === "gemini") {
    return (data.candidates?.[0]?.content?.parts ?? [])
      .map((part: any) => part.text ?? "")
      .join("\n") || "Gemini không trả về văn bản.";
  }

  return (data.content ?? [])
    .filter((item: any) => item.type === "text")
    .map((item: any) => item.text)
    .join("\n") || "Claude không trả về văn bản.";
}
