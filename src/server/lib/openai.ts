import OpenAI from "openai";
import { openAIConfig } from "../config/openai.config";

let client: OpenAI | undefined;

export class MissingApiKeyError extends Error {}

export const getOpenAI = () => {
  const { apiKey, timeout, maxRetries } = openAIConfig;
  if (!apiKey) throw new MissingApiKeyError();
  if (!client || client.apiKey !== apiKey) {
    client = new OpenAI({ apiKey, timeout, maxRetries });
  }
  return client;
};
