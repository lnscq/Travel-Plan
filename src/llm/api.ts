import { z } from "zod";
import { outputSchema } from "../schema/output";
import { DEFAULT_PROMPT_VERSION, PROMPT_VERSIONS } from "./prompts/versions";

export type LLMProvider = "openai" | "openrouter";

export interface LLMOptions {
  apiKey: string;
  model: string;
  temperature?: number;
  provider?: LLMProvider;
}

// 主流便宜模型列表（OpenRouter上的模型）
export const POPULAR_AFFORDABLE_MODELS = [
  // 已知有效的免费模型
  { value: "mistralai/mistral-7b-instruct", label: "Mistral 7B Instruct", provider: "openrouter" as const, price: "$0.20/百万tokens" },
  { value: "qwen/qwen2-7b-instruct", label: "Qwen2 7B Instruct", provider: "openrouter" as const, price: "$0.06/百万tokens" },
  { value: "microsoft/phi-3-mini-128k-instruct", label: "Phi-3 Mini 128K Instruct", provider: "openrouter" as const, price: "$0.09/百万tokens" },
  { value: "google/gemma-7b-it", label: "Gemma 7B It", provider: "openrouter" as const, price: "$0.10/百万tokens" },
  { value: "deepseek-ai/deepseek-chat", label: "DeepSeek Chat", provider: "openrouter" as const, price: "$0.10/百万tokens" },
  { value: "meta-llama/llama-3.2-3b-instruct", label: "Llama 3.2 3B Instruct", provider: "openrouter" as const, price: "$0.20/百万tokens" },
  { value: "openai/gpt-3.5-turbo", label: "GPT-3.5 Turbo", provider: "openrouter" as const, price: "$0.50/百万tokens" },
  { value: "zephyr/zephyr-7b-beta", label: "Zephyr 7B Beta", provider: "openrouter" as const, price: "$0.10/百万tokens" },
  { value: "llama3-70b-8192", label: "Llama 3 70B", provider: "openrouter" as const, price: "$1.50/百万tokens" }
];

export const callLLM = async (
  prompt: string,
  options: LLMOptions
): Promise<z.infer<typeof outputSchema>> => {
  try {
    const provider = options.provider || "openai";
    const endpoint = provider === "openrouter" 
      ? "https://openrouter.ai/api/v1/chat/completions" 
      : "https://api.openai.com/v1/chat/completions";
    
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${options.apiKey}`,
        ...(provider === "openrouter" && {
          // OpenRouter要求的头部，HTTP-Referer可以是任何有效的URL
          "HTTP-Referer": window.location.origin,
          "X-Title": "Travel Planner"
        })
      },
      body: JSON.stringify({
        model: options.model,
        temperature: options.temperature || 0.7,
        messages: [
          { role: "system", content: PROMPT_VERSIONS[DEFAULT_PROMPT_VERSION].system },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      }),
      signal: AbortSignal.timeout(60000) // 60秒超时
    });

    if (!response.ok) {
      try {
        const errorData = await response.json();
        console.error(`API Error (${response.status}):`, errorData);
        throw new Error(`${errorData.error?.message || errorData.detail || `LLM API error: ${response.statusText}`}`);
      } catch (jsonError) {
        const errorText = await response.text().catch(() => '');
        console.error(`API Error (${response.status}):`, errorText);
        throw new Error(`LLM API error: ${response.statusText}. Response: ${errorText}`);
      }
    }

    const data = await response.json();
    const resultText = data.choices[0].message.content;
    
    // 提取并解析JSON
    const result = JSON.parse(resultText);
    
    // 验证返回数据格式
    return outputSchema.parse(result);
  } catch (error) {
    console.error("LLM API call failed:", error);
    throw error;
  }
};

// 重试机制
export const callLLMWithRetry = async (
  prompt: string,
  options: LLMOptions,
  maxRetries: number = 3
): Promise<z.infer<typeof outputSchema>> => {
  let lastError: Error | null = null;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await callLLM(prompt, options);
    } catch (error) {
      lastError = error as Error;
      console.log(`Retry ${i + 1}/${maxRetries} failed:`, error);
      
      // 指数退避
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      }
    }
  }
  
  throw lastError || new Error(`Failed after ${maxRetries} retries`);
};