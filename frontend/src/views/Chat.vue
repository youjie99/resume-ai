<template>
  <div class="container chat-page">
    <div class="header">
      <div>
        <h1>AI 智能助手</h1>
        <p>Agent Router 会根据你的问题自动选择简历、JD、ATS、优化、面试或 RAG 能力。</p>
      </div>
      <button @click="clear">新建会话</button>
    </div>

    <div class="settings">
      <input v-model.trim="resumeId" placeholder="简历 ID（ATS/优化/面试时填写）" />
      <input v-model.trim="jd" placeholder="目标 JD（ATS/优化/面试时填写）" />
      <select v-model="mode">
        <option value="AUTO">自动路由</option>
        <option value="RAG_ASSISTANT">知识问答</option>
        <option value="RESUME_AGENT">简历解析</option>
        <option value="JD_AGENT">岗位分析</option>
        <option value="ATS_AGENT">ATS 匹配</option>
        <option value="OPTIMIZE_AGENT">简历优化</option>
        <option value="INTERVIEW_AGENT">开始面试</option>
      </select>
    </div>

    <div ref="listEl" class="messages">
      <div v-if="!messages.length" class="empty">
        例如：<br />
        “帮我分析这个岗位需要哪些技能”<br />
        “我的简历和这个岗位匹配度怎么样”<br />
        “帮我准备 Java 面试”
      </div>
      <article v-for="(item, index) in messages" :key="index" :class="['message', item.role]">
        <span class="badge">{{ item.role === 'user' ? '我' : item.route || 'AI' }}</span>
        <div class="bubble" v-html="render(item.content)"></div>
        <small v-if="item.confidence" class="confidence">路由置信度 {{ Math.round(item.confidence * 100) }}%</small>
      </article>
    </div>

    <form class="composer" @submit.prevent="send">
      <textarea v-model.trim="input" :disabled="loading" placeholder="输入你的问题…" @keydown.enter.exact.prevent="send"></textarea>
      <button class="primary" :disabled="loading || !input">{{ loading ? '思考中…' : '发送' }}</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { chatAssistant } from '@/api/resume'

const sessionId = ref('')
const resumeId = ref('')
const jd = ref('')
const mode = ref('AUTO')
const input = ref('')
const messages = ref([])
const loading = ref(false)
const error = ref('')
const listEl = ref()

async function send() {
  if (!input.value || loading.value) return
  const message = input.value
  messages.value.push({ role: 'user', content: message })
  input.value = ''
  loading.value = true
  error.value = ''
  try {
    const response = await chatAssistant({
      sessionId: sessionId.value || undefined,
      message, resumeId: resumeId.value || undefined, jd: jd.value || undefined, mode: mode.value,
    })
    sessionId.value = response.sessionId
    messages.value.push({ role: 'assistant', route: response.route,
      confidence: response.confidence, content: response.content })
    await nextTick()
    listEl.value?.scrollTo({ top: listEl.value.scrollHeight, behavior: 'smooth' })
  } catch (e) {
    error.value = e.message
  } finally { loading.value = false }
}

function render(content) { return DOMPurify.sanitize(marked.parse(content || '')) }
function clear() { sessionId.value = ''; messages.value = []; error.value = '' }
</script>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: start; }
.header button { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; color: #475569; background: white; }
.settings { display: grid; grid-template-columns: 1fr 2fr 150px; gap: 10px; margin: 22px 0; }
.messages { height: 460px; overflow-y: auto; padding: 18px; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; }
.empty { padding-top: 130px; text-align: center; line-height: 2; color: #94a3b8; }
.message { display: flex; gap: 10px; margin: 16px 0; }
.message.user { flex-direction: row-reverse; }
.badge { flex: 0 0 auto; width: 34px; height: 34px; padding-top: 8px; border-radius: 50%; text-align: center; font-size: 11px; color: white; background: #64748b; }
.message.assistant .badge { background: #2563eb; }
.bubble { max-width: 78%; padding: 12px 16px; border-radius: 12px; background: white; line-height: 1.7; }
.message.user .bubble { color: white; background: #2563eb; }
.bubble :deep(p) { margin: 4px 0; }
.bubble :deep(pre) { overflow: auto; padding: 10px; color: #dbeafe; background: #0f172a; }
.confidence { align-self: end; color: #94a3b8; white-space: nowrap; }
.composer { display: flex; gap: 12px; margin-top: 16px; }
.composer textarea { min-height: 70px; }
.composer button { align-self: end; min-width: 90px; }
@media (max-width: 700px) { .settings { grid-template-columns: 1fr; } .composer { flex-direction: column; } .composer button { align-self: stretch; } }
</style>
