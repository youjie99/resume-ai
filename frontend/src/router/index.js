import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

const isGitHubPages = import.meta.env.VITE_DEPLOY_TARGET === 'github-pages'
const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'

const router = createRouter({
  history: isGitHubPages
    ? createWebHashHistory(import.meta.env.BASE_URL)
    : createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('@/views/ResumeUpload.vue'),
      meta: { title: '上传与智能解析', description: '上传简历文件，由 Resume Agent 自动提取并生成结构化人才档案。' },
    },
    {
      path: '/history',
      component: () => import('@/views/ResumeHistory.vue'),
      meta: { title: '简历档案', description: '集中管理已解析的简历、结构化信息和历史版本。' },
    },
    {
      path: '/detail/:id',
      component: () => import('@/views/ResumeDetail.vue'),
      meta: { title: '简历详情', description: '查看简历原文与 AI 结构化解析结果。' },
    },
    {
      path: '/job',
      component: () => import('@/views/JobMatch.vue'),
      meta: { title: 'ATS 岗位匹配', description: '通过规则、语义与 LLM 多策略评估简历和岗位的匹配程度。' },
    },
    {
      path: '/optimize',
      component: () => import('@/views/ResumeOptimize.vue'),
      meta: { title: 'AI 简历优化', description: '结合目标岗位与 RAG 知识库，生成可信、专业的简历优化方案。' },
    },
    {
      path: '/interview',
      component: () => import('@/views/Interview.vue'),
      meta: { title: 'AI 模拟面试', description: '基于简历、JD 与技能缺口生成动态追问和专业反馈。' },
    },
    {
      path: '/interview-history',
      component: () => import('@/views/InterviewHistory.vue'),
      meta: { title: '面试记录', description: '复盘历史模拟面试表现、评分与改进建议。' },
    },
    {
      path: '/knowledge',
      component: () => import('@/views/KnowledgeBase.vue'),
      meta: { title: 'RAG 知识库', description: '管理简历案例、招聘规范、技术资料和面试题向量数据。' },
    },
    {
      path: '/chat',
      component: () => import('@/views/Chat.vue'),
      meta: { title: 'Agent 智能助手', description: '通过 Agent Router 自动调度简历、岗位、ATS、面试与 RAG 能力。' },
    },
    { path: '/login', component: () => import('@/views/Login.vue'), meta: { public: true, title: '登录' } },
  ],
})

router.beforeEach((to) => {
  if (isDemoMode) return true
  if (to.meta.public && localStorage.getItem('token')) return '/'
  if (!to.meta.public && !localStorage.getItem('token')) return '/login'
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '智能工作台'} · ResumeAI`
})

export default router
