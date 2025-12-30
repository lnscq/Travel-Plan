import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { useLLM } from "./useLLM";
import { USER_PROMPT_TEMPLATE, getBudgetPreferenceText, getAccommodationText, getIntensityText } from "../llm/prompts/user";
import { UserInput } from "../schema/input";

export const useTravelPlan = () => {
  const navigate = useNavigate();
  const { generate, isLoading, error, resetError } = useLLM();
  const { userInput, apiKey, provider, model, setResult, setIsLoading, setError } = useStore();
  
  // 组装Prompt
  const assemblePrompt = useCallback((input: UserInput): string => {
    return USER_PROMPT_TEMPLATE
      .replace("{userInput}", input.userInput)
      .replace("{peopleCount}", input.peopleCount.toString())
      .replace("{budgetPreference}", getBudgetPreferenceText(input.budgetPreference))
      .replace("{accommodation}", getAccommodationText(input.accommodation))
      .replace("{intensity}", getIntensityText(input.intensity))
      .replace("{interests}", input.interests.join(", "));
  }, []);
  
  // 生成行程
  const generateTravelPlan = useCallback(async () => {
    if (!apiKey) {
      setError("请先配置API密钥");
      return;
    }
    
    if (!userInput.userInput.trim()) {
      setError("请输入旅游需求");
      return;
    }
    
    resetError();
    setIsLoading(true);
    
    try {
      const prompt = assemblePrompt(userInput);
      const result = await generate(prompt, {
        apiKey,
        model,
        provider,
        temperature: 0.7
      });
      
      if (result) {
        setResult(result);
        // 生成成功后导航到结果页面
        navigate('/result');
      } else {
        setError("生成失败，请检查API密钥或重试");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "生成失败，请重试";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [userInput, apiKey, provider, model, generate, assemblePrompt, resetError, setIsLoading, setError, setResult]);
  
  return {
    generateTravelPlan,
    isLoading,
    error
  };
};