import React from "react";
import { DayItinerary } from "../schema/output";

interface TimelineProps {
  itinerary: DayItinerary[];
}

export const Timeline: React.FC<TimelineProps> = ({ itinerary }) => {
  if (!itinerary || itinerary.length === 0) {
    return <p className="text-gray-500">暂无行程数据</p>;
  }
  
  return (
    <div className="timeline">
      {itinerary.map((day) => (
        <div key={day.day} className="timeline-item">
          <div className="card">
            <h3>第 {day.day} 天</h3>
            <p className="text-blue-600 font-medium mb-4">日预算: ¥{day.dayBudget.toFixed(2)}</p>
            
            <div className="space-y-4">
              {day.activities.map((activity, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{activity.name}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    <span className="text-green-600 font-medium">¥{activity.cost.toFixed(2)}</span>
                  </div>
                  <p className="mt-2 text-gray-700">{activity.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};