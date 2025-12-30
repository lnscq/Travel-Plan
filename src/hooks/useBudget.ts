import { useMemo } from "react";
import { useStore } from "../store/useStore";

export interface BudgetAnalysis {
  totalBudget: number;
  expectedBudget: number;
  difference: number;
  isOverBudget: boolean;
  percentage: number;
}

export const useBudget = () => {
  const { result, userInput } = useStore();
  
  // 预算分析
  const budgetAnalysis = useMemo<BudgetAnalysis | null>(() => {
    if (!result) return null;
    
    const totalBudget = result.totalBudget;
    const expectedBudget = userInput.expectedBudget;
    const difference = totalBudget - expectedBudget;
    const isOverBudget = difference > 0;
    const percentage = Math.round((totalBudget / expectedBudget) * 100);
    
    return {
      totalBudget,
      expectedBudget,
      difference,
      isOverBudget,
      percentage
    };
  }, [result, userInput.expectedBudget]);
  
  // 按天预算排序
  const sortedDailyBudgets = useMemo(() => {
    if (!result) return [];
    
    return [...result.itinerary]
      .sort((a, b) => a.dayBudget - b.dayBudget)
      .map(day => ({
        day: day.day,
        budget: day.dayBudget
      }));
  }, [result]);
  
  return {
    budgetAnalysis,
    sortedDailyBudgets
  };
};