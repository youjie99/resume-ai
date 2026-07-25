# ResumeAI：基于 LLM 与 RAG 的智能简历优化智能体

ResumeAI 是一个面向求职者的企业级 AI 简历优化平台，融合 Vue3、Spring Boot、LangChain4j、Agent、RAG、Milvus 和 DeepSeek，为简历解析、岗位匹配、ATS 评分、内容优化和模拟面试提供一站式工作台。

在线演示：[https://youjie99.github.io/resume-ai/](https://youjie99.github.io/resume-ai/)

> GitHub Pages 为前端界面演示模式；简历解析、ATS 评分、RAG 和 AI 面试等真实能力需要连接已部署的 Spring Boot 后端。

## 项目能力

- 简历上传与结构化解析
- PDF、Word、TXT 文件处理
- 岗位描述（JD）分析和岗位画像
- ATS 多维度匹配评分
- 技能缺口识别和优化建议
- 基于 RAG 知识库的简历内容优化
- AI 对话和模拟面试
- 面试记录、评估报告和历史简历管理
- MySQL、Redis、MinIO、Milvus 数据与文件存储
- Prometheus 与 Grafana 监控

## 系统架构

```text
用户浏览器
    │
    ▼
Vue3 + Vite + Nginx（frontend/）
    │ /api
    ▼
Spring Boot（后端根目录）
    │
    ├─ LangChain4j Agent Router
    ├─ Resume Agent / JD Agent / ATS Agent
    ├─ Optimization Agent / Interview Agent
    ├─ DeepSeek LLM
    └─ RAG + Milvus
        │
        ├─ MySQL
        ├─ Redis
        ├─ MinIO
        └─ Prometheus / Grafana
```

## 仓库结构

```text
resume-ai/
├─ frontend/               # Vue3 前端、Vite、Nginx
├─ resume-ai-server/       # Spring Boot Web 服务
├─ resume-ai-ai/           # LangChain4j Agent 与 LLM 能力
├─ resume-ai-rag/          # RAG、Embedding、Milvus 向量检索
├─ resume-ai-common/       # 公共 DTO、异常和工具
├─ deploy/                 # Prometheus、Grafana 配置
├─ compose.yaml            # 完整 Docker 服务编排
├─ Dockerfile              # Spring Boot 后端镜像
└─ .env.example            # 环境变量模板
```

## 技术栈

### 前端

- Vue 3
- Vite
- Vue Router
- Axios
- Element Plus
- ECharts
- Nginx

### 后端与 AI

- Java 17
- Spring Boot 3
- MyBatis-Plus
- Spring Security + JWT
- LangChain4j
- Agent Router
- RAG
- DeepSeek / OpenAI 兼容模型接口

### 基础设施

- MySQL 8.4
- Redis 7
- Milvus 2.6
- MinIO
- etcd
- Docker Compose
- Prometheus
- Grafana

## Docker 一键启动

环境要求：

- Docker Desktop
- Windows 已启用 WSL2 和 VirtualMachinePlatform
- Docker Desktop 至少分配 2 个 CPU 和 8 GB 内存

复制环境变量模板：

```powershell
cd D:\aiagent\resume-ai
Copy-Item .env.example .env
```

编辑 `.env`，配置自己的 DeepSeek Key：

```env
DEEPSEEK_API_KEY=你的DeepSeekKey
```

启动全部服务：

```powershell
docker compose up -d --build
```

访问地址：

```text
前端：http://localhost:8088
Grafana：http://localhost:3000
Prometheus：http://localhost:9095
MinIO：http://localhost:9001
```

查看服务状态：

```powershell
docker compose ps
```

查看后端日志：

```powershell
docker compose logs -f backend
```

## 本地开发

### 前端

```powershell
cd frontend
npm install
npm run dev
```

默认地址：

```text
http://localhost:5173
```

### 后端

```powershell
.\mvnw.cmd -pl resume-ai-server -am spring-boot:run
```

## 安全说明

- 不要提交 `.env`、DeepSeek API Key 或 JWT 密钥
- 不要提交 `frontend/node_modules`、`frontend/dist` 和 `data`
- 不要把用户简历、上传文件和运行日志上传到公开仓库
- 生产环境请替换默认数据库、Redis、MinIO、Grafana 密码
