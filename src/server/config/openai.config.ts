export const openAIConfig = {
  get apiKey() {
    return process.env.OPENAI_API_KEY?.trim();
  },
  model: process.env.OPENAI_MODEL?.trim() || "gpt-5.4",
  timeout: 45_000,
  maxRetries: 0,
};
