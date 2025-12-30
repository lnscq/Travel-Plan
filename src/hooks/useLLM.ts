import { useState, useCallback } from "react";
import { callLLMWithRetry, LLMProvider } from "../llm/api";
import { outputSchema } from "../schema/output";
import { z } from "zod";

export interface UseLLMOptions {
  apiKey: string;
  model: string;
  temperature?: number;
  provider?: LLMProvider;
}

export const useLLM = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const generate = useCallback(async (
    prompt: string,
    options: UseLLMOptions
  ): Promise<z.infer<typeof outputSchema> | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await callLLMWithRetry(prompt, {
        apiKey: options.apiKey,
        model: options.model,
        provider: options.provider,
        temperature: options.temperature
      });
      
      setIsLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "生成失败，请重试";
      setError(errorMessage);
      setIsLoading(false);
      return null;
    }
  }, []);
  
  const resetError = useCallback(() => {
    setError(null);
  }, []);
  
  return {
    generate,
    isLoading,
    error,
    resetError
  };
};