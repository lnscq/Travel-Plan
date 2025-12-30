import React from "react";

interface BudgetBarProps {
  current: number;
  total: number;
  height?: number;
  showPercentage?: boolean;
}

export const BudgetBar: React.FC<BudgetBarProps> = ({
  current,
  total,
  height = 20,
  showPercentage = true
}) => {
  const percentage = Math.min((current / total) * 100, 100);
  const isOverBudget = current > total;
  
  return (
    <div className="budget-bar-container">
      <div 
        className="budget-bar" 
        style={{ height: `${height}px` }}
      >
        <div
          className={`budget-bar-fill ${isOverBudget ? 'over' : 'under'}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {showPercentage && (
        <div className="flex justify-between mt-2 text-sm">
          <span className="text-gray-600">
            ¥{current.toFixed(2)} / ¥{total.toFixed(2)}
          </span>
          <span className={`font-medium ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
            {percentage.toFixed(0)}%
          </span>
        </div>
      )}
    </div>
  );
};