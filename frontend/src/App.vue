<template>
  <router-view v-if="isPublicPage" />

  <div v-else class="app-shell">
    <div v-if="mobileOpen" class="sidebar-mask" @click="mobileOpen = false"></div>

    <aside :class="['app-sidebar', { collapsed, 'mobile-open': mobileOpen }]">
      <div class="brand">
        <div class="brand-mark" aria-hidden="true">
          <AppIcon name="sparkles" :size="22" />
        </div>
        <div v-if="!collapsed" class="brand-copy">
          <strong>ResumeAI</strong>
          <span>智能招聘决策平台</span>
        </div>
      </div>

      <div v-if="!collapsed" class="workspace-card">
        <div class="workspace-icon">AI</div>
        <div>
          <span>当前工作空间</span>
          <strong>个人求职中心</strong>
        </div>
        <AppIcon name="chevron" :size="16" />
      </div>

      <nav class="side-nav" aria-label="主导航">
        <div v-for="group in navigation" :key="group.label" class="nav-group">
          <p v-if="!collapsed" class="nav-group-title">{{ group.label }}</p>
          <router-link
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            :title="collapsed ? item.label : undefined"
            @click="mobileOpen = false"
          >
            <span class="nav-icon"><AppIcon :name="item.icon" :size="19" /></span>
            <span v-if="!collapsed" class="nav-label">{{ item.label }}</span>
            <span v-if="!collapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
          </router-link>
        </div>
      </nav>

      <div class="sidebar-footer">
        <div v-if="!collapsed" class="usage-card">
          <div class="usage-head">
            <span>平台能力模块</span>
            <strong>8 / 8</strong>
          </div>
          <div class="usage-track"><i></i></div>
          <small>Agent、RAG 与 ATS 能力已接入</small>
        </div>
        <button class="collapse-button" type="button" @click="collapsed = !collapsed">
          <AppIcon :name="collapsed ? 'panel-open' : 'panel-close'" :size="18" />
          <span v-if="!collapsed">收起导航</span>
        </button>
      </div>
    </aside>

    <div :class="['app-main', { expanded: collapsed }]">
      <header class="topbar">
        <div class="topbar-left">
          <button class="mobile-menu" type="button" aria-label="打开导航" @click="mobileOpen = true">
            <AppIcon name="menu" :size="22" />
          </button>
          <div>
            <div class="breadcrumb">
              <span>ResumeAI</span>
              <AppIcon name="chevron-right" :size="14" />
              <strong>{{ route.meta.title || '工作台' }}</strong>
            </div>
            <h1>{{ route.meta.title || '智能简历工作台' }}</h1>
          </div>
        </div>

        <div class="topbar-actions">
          <div :class="['system-status', serviceStatus]">
            <i></i>
            <span>{{ serviceStatusText }}</span>
          </div>
          <button class="icon-button" type="button" aria-label="帮助中心">
            <AppIcon name="help" :size="19" />
          </button>
          <button class="icon-button notification" type="button" aria-label="消息通知">
            <AppIcon name="bell" :size="19" />
            <i></i>
          </button>
          <div class="user-menu">
            <button type="button" class="user-trigger" @click="userMenuOpen = !userMenuOpen">
              <span class="avatar">RA</span>
              <span class="user-copy">
                <strong>求职用户</strong>
                <small>个人版账户</small>
              </span>
              <AppIcon name="chevron" :size="15" />
            </button>
            <div v-if="userMenuOpen" class="user-dropdown">
              <div class="dropdown-user">
                <span class="avatar">RA</span>
                <div><strong>求职用户</strong><small>ResumeAI 账户</small></div>
              </div>
              <button type="button" @click="logout">
                <AppIcon name="logout" :size="17" />
                退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      <main class="content-area">
        <div class="page-intro">
          <div>
            <p>{{ route.meta.eyebrow || 'AI TALENT INTELLIGENCE' }}</p>
            <h2>{{ route.meta.title || '智能简历工作台' }}</h2>
            <span>{{ route.meta.description || '使用 AI Agent 提升简历质量与岗位匹配效率。' }}</span>
          </div>
          <div class="page-intro-meta">
            <span><AppIcon name="shield" :size="15" /> 数据安全保护中</span>
            <span>企业级工作空间</span>
          </div>
        </div>
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)
const mobileOpen = ref(false)
const userMenuOpen = ref(false)
const serviceStatus = ref('checking')
const isPublicPage = computed(() => Boolean(route.meta.public))
const serviceStatusText = computed(() => ({
  online: 'AI 服务正常',
  offline: '服务连接异常',
  checking: '服务检测中',
})[serviceStatus.value])

const navigation = [
  {
    label: '简历中心',
    items: [
      { to: '/', label: '上传分析', icon: 'upload' },
      { to: '/history', label: '简历档案', icon: 'document' },
    ],
  },
  {
    label: '智能评估',
    items: [
      { to: '/job', label: 'ATS 岗位匹配', icon: 'target' },
      { to: '/optimize', label: 'AI 简历优化', icon: 'wand', badge: 'AI' },
      { to: '/interview', label: '模拟面试', icon: 'mic' },
      { to: '/interview-history', label: '面试记录', icon: 'history' },
    ],
  },
  {
    label: 'AI 能力',
    items: [
      { to: '/knowledge', label: 'RAG 知识库', icon: 'database' },
      { to: '/chat', label: 'Agent 助手', icon: 'message', badge: 'Beta' },
    ],
  },
]

watch(() => route.fullPath, () => {
  userMenuOpen.value = false
})

onMounted(async () => {
  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  try {
    const response = await fetch(`${apiBase}/test`, { signal: AbortSignal.timeout(5000) })
    serviceStatus.value = response.ok ? 'online' : 'offline'
  } catch {
    serviceStatus.value = 'offline'
  }
})

function logout() {
  localStorage.removeItem('token')
  userMenuOpen.value = false
  router.push('/login')
}
</script>
