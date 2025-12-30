import { create } from "zustand";
import { UserInput } from "../schema/input";
import { OutputResult } from "../schema/output";
import { LLMProvider } from "../llm/api";

export interface AppState {
  // 用户输入
  userInput: UserInput;
  setUserInput: (input: Partial<UserInput>) => void;
  
  // 生成结果
  result: OutputResult | null;
  setResult: (result: OutputResult | null) => void;
  
  // 应用状态
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  
  // API配置
  apiKey: string;
  setApiKey: (key: string) => void;
  provider: LLMProvider;
  setProvider: (provider: LLMProvider) => void;
  model: string;
  setModel: (model: string) => void;
}

export const useStore = create<AppState>((set) => ({
  // 用户输入默认值
  userInput: {
    userInput: "",
    peopleCount: 1,
    budgetPreference: "normal",
    accommodation: "hotel",
    intensity: "moderate",
    interests: [],
    expectedBudget: 5000
  },
  setUserInput: (input) => set((state) => ({ userInput: { ...state.userInput, ...input } })),
  
  // 生成结果
  result: null,
  setResult: (result) => set({ result }),
  
  // 应用状态
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error }),
  
  // API配置
  apiKey: "",
  setApiKey: (key) => set({ apiKey: key }),
  provider: "openrouter", // 默认使用openrouter
  setProvider: (provider) => set({ provider }),
  model: "mistralai/mistral-7b-instruct", // 默认使用有效的模型
  setModel: (model) => set({ model })
}));