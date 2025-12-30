export const USER_PROMPT_TEMPLATE = `请根据以下需求生成详细的旅游行程和精确预算：

旅游需求：{userInput}
人数：{peopleCount}人
预算倾向：{budgetPreference}
住宿标准：{accommodation}
行程强度：{intensity}
兴趣爱好：{interests}

请确保：
1. 行程合理，符合用户需求
2. 预算精确，各项费用明细清晰
3. 总预算控制在用户期望范围内
4. 提供可行的优化建议
`;

// 将预算倾向转换为中文
export const getBudgetPreferenceText = (preference: string): string => {
  const map = {
    budget: "经济型",
    normal: "舒适型",
    luxury: "豪华型"
  };
  return map[preference as keyof typeof map] || preference;
};

// 将住宿类型转换为中文
export const getAccommodationText = (type: string): string => {
  const map = {
    hotel: "酒店",
    hostel: "青旅",
    homestay: "民宿"
  };
  return map[type as keyof typeof map] || type;
};

// 将行程强度转换为中文
export const getIntensityText = (intensity: string): string => {
  const map = {
    relaxed: "轻松",
    moderate: "适中",
    intense: "紧凑"
  };
  return map[intensity as keyof typeof map] || intensity;
};