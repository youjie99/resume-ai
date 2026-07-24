# ResumeAI 智能简历优化平台前端

ResumeAI 是一个面向求职者的企业级智能简历优化平台。前端基于 Vue 3 构建，为简历解析、岗位匹配、ATS 评分、内容优化、知识库检索和 AI 面试提供统一的 Web 工作台。

## 项目功能

- 用户注册、登录和 JWT 鉴权
- PDF、Word、TXT 和图片简历上传
- 简历结构化解析与历史记录管理
- 岗位描述（JD）输入和岗位匹配分析
- ATS 多维度评分与技能缺口展示
- 基于 LLM 与 RAG 的简历内容优化
- AI 对话和模拟面试
- 面试记录、评估报告和知识库管理
- 响应式企业级登录页和工作台界面

## 技术栈

- Vue 3
- Vite
- Vue Router
- Axios
- Element Plus
- ECharts
- Markdown 渲染
- Nginx（生产环境反向代理）
- Docker

## 目录结构

```text
src/
├─ api/              # 后端接口封装
├─ assets/           # 全局样式和静态资源
├─ components/       # 通用组件
├─ router/           # 路由和登录鉴权
├─ utils/            # Axios 请求拦截器等工具
├─ views/            # 登录、简历、岗位、面试等页面
├─ App.vue
└─ main.js
```

## 本地开发

环境要求：

- Node.js 22+
- npm 10+
- 已启动 ResumeAI Spring Boot 后端

安装依赖：

```powershell
npm install
```

启动开发服务器：

```powershell
npm run dev
```

默认访问地址：

```text
http://localhost:5173
```

构建生产版本：

```powershell
npm run build
```

## Docker 部署

前端 Dockerfile 使用多阶段构建：先通过 Node.js 构建 Vite 静态资源，再由 Nginx 提供页面并代理 `/api/` 请求到 Spring Boot 后端。

在后端项目目录启动完整服务：

```powershell
cd D:\aiagent\resume-ai-agent
docker compose up -d --build
```

生产访问地址：

```text
http://localhost:8088
```

## 相关项目

- 后端仓库：[resume-ai-agent](https://github.com/youjie99/resume-ai-agent)
- 前端仓库：[resume-ai-web](https://github.com/youjie99/resume-ai-web)

## 开发建议

- 不要提交 `.env`、API Key、简历原文件或 `node_modules`
- 修改接口地址时优先检查 `src/utils/request.js`
- 修改页面后执行 `npm run build` 验证生产构建
