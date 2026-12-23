import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';

export type AIProvider = 'gemini' | 'openai' | 'fallback';

function getGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() || undefined;
}

function getOpenAIApiKey(): string | undefined {
  return process.env.OPENAI_API_KEY?.trim() || undefined;
}

export function getActiveAIProvider(): AIProvider {
  if (getGeminiApiKey()) {
    return 'gemini';
  }
  if (getOpenAIApiKey()) {
    return 'openai';
  }
  return 'fallback';
}

export function getLanguageModel() {
  const provider = getActiveAIProvider();
  if (provider === 'gemini') {
    const google = createGoogleGenerativeAI({ apiKey: getGeminiApiKey() });
    return google('gemini-2.5-flash');
  }
  if (provider === 'openai') {
    const openai = createOpenAI({ apiKey: getOpenAIApiKey() });
    return openai('gpt-4o-mini');
  }
  return null;
}
