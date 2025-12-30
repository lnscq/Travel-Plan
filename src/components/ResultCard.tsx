import React from "react";
import { BudgetBreakdown, OutputResult } from "../schema/output";
import { BudgetBar } from "./BudgetBar";
import { useBudget } from "../hooks/useBudget";

interface ResultCardProps {
  result: OutputResult;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const { budgetAnalysis } = useBudget();
  
  if (!budgetAnalysis) {
    return null;
  }
  
  const renderBudgetBreakdown = (breakdown: BudgetBreakdown) => {
    const items = [
      { key: "accommodation", label: "住宿", value: breakdown.accommodation },
      { key: "transportation", label: "交通", value: breakdown.transportation },
      { key: "food", label: "餐饮", value: breakdown.food },
      { key: "activities", label: "活动", value: breakdown.activities },
      { key: "shopping", label: "购物", value: breakdown.shopping },
      { key: "other", label: "其他", value: breakdown.other }
    ];
    
    return (
      <div className="budget-breakdown">
        {items.map((item) => (
          <div key={item.key} className="budget-item">
            <div className="budget-item-label">{item.label}</div>
            <div className="budget-item-value">¥{item.value.toFixed(2)}</div>
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <div className="result-container">
      {/* 预算概览 */}
      <div className="card">
        <h2>预算概览</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span>总预算</span>
              <span className="text-2xl font-bold">¥{result.totalBudget.toFixed(2)}</span>
            </div>
            <BudgetBar 
              current={result.totalBudget} 
              total={budgetAnalysis.expectedBudget} 
              showPercentage={true}
            />
            {budgetAnalysis.isOverBudget ? (
              <p className="text-red-500 text-sm mt-2">
                ⚠️ 超出预算 ¥{budgetAnalysis.difference.toFixed(2)}
              </p>
            ) : (
              <p className="text-green-500 text-sm mt-2">
                ✅ 低于预算 ¥{Math.abs(budgetAnalysis.difference).toFixed(2)}
              </p>
            )}
          </div>
          
          <div>
            <h3>预算明细</h3>
            {renderBudgetBreakdown(result.budgetBreakdown)}
          </div>
        </div>
      </div>
      
      {/* 优化建议 */}
      {result.optimizationSuggestions.length > 0 && (
        <div className="card">
          <h2>优化建议</h2>
          <ul className="suggestions-list">
            {result.optimizationSuggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};