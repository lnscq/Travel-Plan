# 旅游行程生成工具

基于大语言模型的智能旅游行程+预算生成工具，帮助用户快速规划完美的旅行方案。

## ✨ 功能特性

### 📋 行程规划
- 支持自然语言输入旅游需求
- 智能生成详细的每日行程
- 多种预算倾向选择（经济型/舒适型/豪华型）
- 多种住宿类型选择（酒店/青旅/民宿）
- 可调整行程强度（轻松/适中/紧凑）
- 支持自定义兴趣爱好

### 💰 预算管理
- 精确的总预算计算
- 详细的预算分类（住宿/交通/餐饮/活动/购物/其他）
- 预算超支提醒
- 智能优化建议

### 🗺️ 地图可视化
- 高德地图集成
- 旅行路线可视化
- 起点、途经点、终点标记
- 路线轨迹清晰展示
- 自适应地图视野

### 📄 导出功能
- 支持导出为PDF格式
- 完整行程内容包含
- 高质量输出
- 自动分页处理

### 🤖 LLM支持
- 支持OpenAI API
- 支持OpenRouter API
- 多种主流便宜模型选择
- 模型切换便捷
- API密钥测试功能

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.2.0 | 前端框架 |
| TypeScript | 5.2.2 | 类型安全 |
| Vite | 5.0.8 | 构建工具 |
| Zustand | 4.5.0 | 状态管理 |
| Zod | 3.23.0 | 数据校验 |
| React Router | 6.22.0 | 路由管理 |
| jsPDF | 2.5.2 | PDF生成 |
| html2canvas | 1.4.1 | HTML转图片 |
| 高德地图API | 2.0 | 地图可视化 |

## 🚀 快速开始

### 安装

```bash
# 克隆仓库
git clone <repository-url>

# 进入项目目录
cd travel-planner

# 安装依赖
npm install
```

### 配置

1. 复制 `.env.example` 文件为 `.env`（如果存在）
2. 在 `.env` 文件中配置必要的环境变量

### 运行

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 📖 使用说明

### 1. 配置API

- 在首页的API配置区域选择模型提供商（OpenAI/OpenRouter）
- 输入对应的API密钥
- 点击"测试密钥"验证有效性
- 选择合适的模型

### 2. 输入旅游需求

- 在"请描述您的旅游需求"中输入详细的旅行计划
- 选择人数、预期预算
- 选择预算倾向、住宿标准、行程强度
- 勾选兴趣爱好

### 3. 生成行程

- 点击"一键生成行程"按钮
- 等待生成完成
- 系统会自动跳转到结果页面

### 4. 查看结果

- 查看地图可视化路线
- 查看详细的预算分解
- 查看每日行程安排
- 查看优化建议

### 5. 导出PDF

- 在结果页面点击"📄 导出行程为PDF"按钮
- 等待PDF生成完成
- 自动下载PDF文件

## 📁 项目结构

```
travel-planner/
├── src/
│   ├── assets/               # 静态资源
│   ├── components/           # 通用组件
│   │   ├── Button.tsx        # 按钮组件
│   │   ├── Checkbox.tsx      # 复选框组件
│   │   ├── ErrorBoundary.tsx # 错误边界
│   │   ├── Input.tsx         # 输入组件
│   │   ├── Loading.tsx       # 加载组件
│   │   ├── MapComponent.tsx  # 地图组件
│   │   ├── ResultCard.tsx    # 结果卡片
│   │   └── Timeline.tsx      # 时间线组件
│   ├── hooks/                # 自定义Hooks
│   │   ├── useBudget.ts      # 预算分析
│   │   ├── useLLM.ts         # LLM调用
│   │   └── useTravelPlan.ts  # 行程生成
│   ├── llm/                  # LLM相关
│   │   ├── api.ts            # API调用
│   │   └── prompts/          # Prompt管理
│   ├── pages/                # 页面
│   │   ├── Home.tsx          # 首页
│   │   └── Result.tsx        # 结果页
│   ├── schema/               # 数据校验
│   │   ├── input.ts          # 输入Schema
│   │   └── output.ts         # 输出Schema
│   ├── store/                # 状态管理
│   │   └── useStore.ts       # Zustand Store
│   ├── App.tsx               # 应用入口
│   ├── index.css             # 全局样式
│   └── main.tsx              # 主入口
├── package.json              # 项目配置
├── tsconfig.json             # TypeScript配置
├── vite.config.ts            # Vite配置
└── README.md                 # 项目说明
```

## 🔧 API配置

### OpenAI API
1. 访问 [OpenAI官网](https://openai.com/) 获取API密钥
2. 选择"OpenAI"作为模型提供商
3. 输入API密钥

### OpenRouter API
1. 访问 [OpenRouter官网](https://openrouter.ai/) 获取API密钥
2. 选择"OpenRouter"作为模型提供商
3. 输入API密钥

### 模型选择
系统提供了多种主流便宜模型，包括：
- Mistral 7B Instruct
- Llama 3.2系列
- Gemma 7B It
- Qwen2 7B Instruct
- Phi-3 Mini 128K Instruct
- GPT-3.5 Turbo

## 🎨 UI设计

- **色彩方案**：天空蓝、薄荷绿、阳光橙为主色调
- **设计风格**：简洁现代，突出旅行主题
- **响应式设计**：适配移动端和桌面端
- **流畅动画**：平滑过渡效果
- **直观布局**：清晰的信息层次

## 🔄 开发流程

### 开发命令

```bash
# 启动开发服务器
npm run dev

# 运行类型检查
npm run build

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 代码规范

- 遵循TypeScript最佳实践
- 使用ESLint进行代码检查
- 使用Prettier进行代码格式化
- 组件化开发
- 清晰的命名规范

## 🤝 贡献指南

欢迎贡献代码！请按照以下步骤：

1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 📄 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目链接: <repository-url>
- 报告问题: <issues-url>
- 提交PR: <pulls-url>

## 🙏 致谢

- 感谢OpenAI和OpenRouter提供的大语言模型API
- 感谢高德地图提供的地图服务
- 感谢所有开源库的贡献者

## 📈 未来规划

- [ ] 支持更多地图服务商
- [ ] 添加实时天气信息
- [ ] 支持多人协作编辑
- [ ] 添加景点详情和评价
- [ ] 支持行程分享功能
- [ ] 移动端优化

---

**享受智能旅行规划的乐趣！** 🌍✈️
