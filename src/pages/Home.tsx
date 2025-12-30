import React from "react";
import { Input, Textarea } from "../components/Input";
import { Checkbox, Radio } from "../components/Checkbox";
import { Button } from "../components/Button";
import { useStore } from "../store/useStore";
import { useTravelPlan } from "../hooks/useTravelPlan";
import { POPULAR_AFFORDABLE_MODELS } from "../llm/api";

const Home: React.FC = () => {
  const { userInput, setUserInput, apiKey, setApiKey, provider, setProvider, model, setModel, error, setError, isLoading, setIsLoading } = useStore();
  const { generateTravelPlan } = useTravelPlan();
  
  // 兴趣选项
  const interestOptions = [
    "自然风光", "历史文化", "美食探店", "购物血拼",
    "户外运动", "休闲度假", "亲子活动", "摄影打卡"
  ];
  
  // 预算倾向选项
  const budgetOptions = [
    { value: "budget", label: "经济型" },
    { value: "normal", label: "舒适型" },
    { value: "luxury", label: "豪华型" }
  ];
  
  // 住宿类型选项
  const accommodationOptions = [
    { value: "hotel", label: "酒店" },
    { value: "hostel", label: "青旅" },
    { value: "homestay", label: "民宿" }
  ];
  
  // 行程强度选项
  const intensityOptions = [
    { value: "relaxed", label: "轻松" },
    { value: "moderate", label: "适中" },
    { value: "intense", label: "紧凑" }
  ];
  
  const handleInterestChange = (interest: string, checked: boolean) => {
    if (checked) {
      setUserInput({ 
        interests: [...userInput.interests, interest] 
      });
    } else {
      setUserInput({ 
        interests: userInput.interests.filter(i => i !== interest) 
      });
    }
  };
  
  // 测试API密钥
  const testApiKey = async () => {
    if (!apiKey) {
      setError("请先输入API密钥");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // 使用简单的测试prompt
      const testPrompt = "请返回一个简单的测试JSON: {\"test\": true}";
      const response = await fetch(provider === "openrouter" ? "https://openrouter.ai/api/v1/chat/completions" : "https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
          ...(provider === "openrouter" && {
            "HTTP-Referer": window.location.origin,
            "X-Title": "Travel Planner"
          })
        },
        body: JSON.stringify({
          model: model,
          temperature: 0.1,
          messages: [
            { role: "system", content: "请严格按照JSON格式输出，不要添加任何额外内容" },
            { role: "user", content: testPrompt }
          ],
          response_format: { type: "json_object" }
        }),
        signal: AbortSignal.timeout(30000) // 30秒超时
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || errorData.detail || `API错误: ${response.statusText}`);
      }
      
      const data = await response.json();
      if (data.choices && data.choices[0]?.message?.content) {
        setError("✅ API密钥有效");
        setTimeout(() => setError(null), 3000); // 3秒后清除成功信息
      } else {
        throw new Error("API返回格式不正确");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "测试失败，请重试";
      setError(`❌ 测试失败: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-center mb-8">旅游行程生成工具</h1>
      
      {/* API密钥配置 */}
      <div className="card mb-6">
        <h3>API配置</h3>
        
        {/* 提供商选择 */}
        <div className="form-group">
          <label className="form-label">模型提供商</label>
          <div className="radio-group">
            <Radio
              label="OpenRouter"
              value="openrouter"
              name="provider"
              checked={provider === "openrouter"}
              onChange={(e) => setProvider(e.target.value as any)}
            />
            <Radio
              label="OpenAI"
              value="openai"
              name="provider"
              checked={provider === "openai"}
              onChange={(e) => setProvider(e.target.value as any)}
            />
          </div>
        </div>
        
        {/* API密钥输入 */}
        <div className="flex gap-2">
          <Input
            label={`${provider === "openrouter" ? "OpenRouter" : "OpenAI"} API密钥`}
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={provider === "openrouter" ? "sk-or-..." : "sk-..."}
            fullWidth
          />
          <Button
            variant="secondary"
            size="medium"
            onClick={testApiKey}
            isLoading={isLoading}
            style={{ height: "42px", marginTop: "24px" }}
          >
            测试密钥
          </Button>
        </div>
        
        {/* 模型选择 */}
        <div className="form-group">
          <label className="form-label">选择模型</label>
          <select
            className="form-input"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            {POPULAR_AFFORDABLE_MODELS.map((modelOption) => (
              <option key={modelOption.value} value={modelOption.value}>
                {modelOption.label} ({modelOption.price})
              </option>
            ))}
          </select>
        </div>
        
        <p className="text-sm text-gray-500 mt-2">
          {provider === "openrouter" 
            ? "请输入您的OpenRouter API密钥，用于调用大语言模型生成行程" 
            : "请输入您的OpenAI API密钥，用于调用大语言模型生成行程"}
        </p>
      </div>
      
      {/* 错误提示 */}
      {error && <div className="error-message">{error}</div>}
      
      <div className="card">
        <h2>旅游需求</h2>
        
        <form onSubmit={(e) => { e.preventDefault(); generateTravelPlan(); }}>
          {/* 自然语言需求 */}
          <Textarea
            label="请描述您的旅游需求"
            placeholder="例如：我想去北京玩5天，想看看故宫、长城，吃北京烤鸭"
            value={userInput.userInput}
            onChange={(e) => setUserInput({ userInput: e.target.value })}
            required
          />
          
          {/* 人数 */}
          <Input
            label="人数"
            type="number"
            min="1"
            max="20"
            value={userInput.peopleCount}
            onChange={(e) => setUserInput({ peopleCount: parseInt(e.target.value) || 1 })}
            required
          />
          
          {/* 预期总预算 */}
          <Input
            label="预期总预算（元）"
            type="number"
            min="100"
            max="100000"
            value={userInput.expectedBudget}
            onChange={(e) => setUserInput({ expectedBudget: parseFloat(e.target.value) || 5000 })}
            required
          />
          
          {/* 预算倾向 */}
          <div className="form-group">
            <label className="form-label">预算倾向</label>
            <div className="radio-group">
              {budgetOptions.map((option) => (
                <Radio
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  name="budgetPreference"
                  checked={userInput.budgetPreference === option.value}
                  onChange={(e) => setUserInput({ 
                    budgetPreference: e.target.value as any 
                  })}
                />
              ))}
            </div>
          </div>
          
          {/* 住宿类型 */}
          <div className="form-group">
            <label className="form-label">住宿类型</label>
            <div className="radio-group">
              {accommodationOptions.map((option) => (
                <Radio
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  name="accommodation"
                  checked={userInput.accommodation === option.value}
                  onChange={(e) => setUserInput({ 
                    accommodation: e.target.value as any 
                  })}
                />
              ))}
            </div>
          </div>
          
          {/* 行程强度 */}
          <div className="form-group">
            <label className="form-label">行程强度</label>
            <div className="radio-group">
              {intensityOptions.map((option) => (
                <Radio
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  name="intensity"
                  checked={userInput.intensity === option.value}
                  onChange={(e) => setUserInput({ 
                    intensity: e.target.value as any 
                  })}
                />
              ))}
            </div>
          </div>
          
          {/* 兴趣爱好 */}
          <div className="form-group">
            <label className="form-label">兴趣爱好</label>
            <div className="checkbox-group">
              {interestOptions.map((interest) => (
                <Checkbox
                  key={interest}
                  label={interest}
                  value={interest}
                  checked={userInput.interests.includes(interest)}
                  onChange={(e) => handleInterestChange(interest, e.target.checked)}
                />
              ))}
            </div>
          </div>
          
          {/* 提交按钮 */}
          <div className="mt-8">
            <Button
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              isLoading={isLoading}
            >
              一键生成行程
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Home;