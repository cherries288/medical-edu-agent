# 医学专业特色智能体 (Medical-Edu-Agent)

> 面向医学院校的教学实训与校园健康服务信息化平台

[![React](https://img.shields.io/badge/react-18.x-61dafb.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/typescript-5.x-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/vite-6.x-646cff.svg)](https://vite.dev)

---

## 📋 项目简介

医学专业特色智能体覆盖**护理操作指导**、**合理用药助手**、**公共卫生指引**三大核心场景，为医学生、专业教师和校内普通师生提供专业、安全、便捷的医学智能服务。

### 🎯 核心定位

- **教学工具**：面向医学院系的专业教学实训工具
- **校园服务**：适配校园场景的轻量健康服务
- **隐私合规**：纯浏览器本地存储，不上传任何用户信息

### ✨ 核心功能

| 功能模块 | 说明 |
|---------|------|
| 🏥 护理操作指导 | 15+临床护理操作标准化流程，易错点闯关考核，3D操作引导 |
| 💊 合理用药助手 | 药品查询、药物相互作用可视化图谱、特殊人群用药过滤 |
| 🦠 公共卫生指引 | 校园传染病知识库、模拟监测看板、应急处置流程、风险自测 |
| 💬 智能医学问答 | 文本/语音输入，8个场景快捷入口，身份适配回答深度 |
| 👤 个人学习中心 | 学习进度追踪、错题本、健康档案、收藏管理 |

### 🚀 创新特色

1. **护理操作3D简化引导** — 基于 @react-three/fiber 的低多边形3D人体模型
2. **药物相互作用动态图谱** — SVG力导向图可视化多药关联网络
3. **个人健康趋势画像** — 多维度健康指标趋势图，加密本地存储

---

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript 5 |
| 构建 | Vite 6 |
| UI | Tailwind CSS 4 + shadcn/ui |
| 状态管理 | Zustand |
| 路由 | react-router-dom |
| 3D渲染 | @react-three/fiber + three.js |
| 图表 | recharts |
| 内容渲染 | react-markdown + mermaid |
| 语音 | Web Speech API |
| 存储 | localStorage (浏览器本地) |

---

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build
```

### 静态部署

构建产物位于 `dist/` 目录，可部署至 Vercel、Nginx 或学校校内服务器。

---

## 📚 医学知识库维护

知识库数据位于 `src/data/` 目录：

```
src/data/
├── nursing/operations.ts        # 护理操作流程
├── medication/drugs.ts          # 药品知识库
├── medication/interactions.ts   # 药物相互作用矩阵
├── publicHealth/diseases.ts     # 传染病知识库
├── publicHealth/assessments.ts  # 风险评估量表
└── qa-knowledge.ts              # 智能问答知识库
```

### 添加新护理操作

编辑 `src/data/nursing/operations.ts`，按 `NursingOperation` 接口添加新条目。

### 添加新药品/相互作用

编辑 `src/data/medication/drugs.ts` 和 `interactions.ts`。

---

## ⚖️ 合规说明

### 三级免责体系

| 层级 | 位置 | 触发条件 |
|------|------|---------|
| **Tier 1** | 首页弹窗 | 首次进入系统，不可跳过 |
| **Tier 2** | 页面顶部 | 所有医疗功能页面常驻显示 |
| **Tier 3** | 导出报告 | 所有打印/导出内容自动添加 |

### 数据隐私

- ✅ 所有用户数据仅存储在浏览器本地
- ✅ 不上传任何用户数据至第三方服务器
- ✅ 健康档案使用 Web Crypto API 加密存储
- ✅ 支持一键清除所有本地数据
- ✅ 无账号体系、无用户追踪

### 内容合规

- ✅ 所有医学内容标注权威引用来源
- ✅ 高风险医疗提问自动引导线下就医
- ✅ 遵循国家卫健委《互联网医院管理办法》等行业法规

---

## 📖 引用来源

| 来源 | 类型 |
|------|------|
| 《基础护理学》第7版，人民卫生出版社 | 教材 (A级) |
| 《内科学》第9版，人民卫生出版社 | 教材 (A级) |
| 《中国药典》2020版 | 法定标准 (A级) |
| 《国家基本药物临床应用指南》 | 临床指南 (A级) |
| 国家卫健委《学校传染病防控技术方案》 | 法规文件 (A级) |
| FDA Drug Safety Database | 数据库 (A级) |
| AHA CPR Guidelines 2020 | 国际指南 (A级) |

---

## ⚠️ 免责声明

本系统提供的所有内容**仅供医学教学参考和健康科普教育使用**，不能替代执业医师的专业诊断、治疗或处方。如遇身体不适或医疗紧急情况，请立即前往正规医疗机构就诊或拨打120急救电话。

---

## 📄 许可证

MIT License
