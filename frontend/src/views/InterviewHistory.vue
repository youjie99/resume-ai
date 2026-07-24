<template>
  <div class="container">
    <h1>面试历史</h1>
    <p v-if="loading">加载中…</p>
    <p v-else-if="!records.length">暂无面试记录</p>
    <div v-else class="records">
      <article v-for="item in records" :key="item.sessionId" class="record">
        <div>
          <h3>{{ item.positionName || '未命名岗位' }}</h3>
          <p>{{ formatTime(item.createTime) }} · {{ statusName(item.status) }}</p>
        </div>
        <strong>{{ item.totalScore ?? '--' }} 分</strong>
        <button @click="showDetail(item.sessionId)">查看</button>
      </article>
    </div>

    <section v-if="detail" class="detail">
      <h2>面试报告</h2>
      <div v-if="report" class="score">{{ report.totalScore }}<span>/100</span></div>
      <p v-if="report">评级：{{ report.level }}</p>
      <details v-for="turn in session?.turns || []" :key="turn.round">
        <summary>第 {{ turn.round }} 轮 · {{ turn.score }} 分</summary>
        <p><b>问题：</b>{{ turn.question }}</p>
        <p><b>回答：</b>{{ turn.answer }}</p>
        <p><b>反馈：</b>{{ turn.feedback }}</p>
        <p><b>参考要点：</b>{{ turn.referencePoints }}</p>
      </details>
    </section>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getInterviewHistory, getInterviewHistoryDetail } from '@/api/resume'

const records = ref([])
const detail = ref()
const session = ref()
const report = ref()
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try { records.value = await getInterviewHistory() }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
})

async function showDetail(sessionId) {
  try {
    detail.value = await getInterviewHistoryDetail(sessionId)
    session.value = detail.value.sessionJson ? JSON.parse(detail.value.sessionJson) : undefined
    report.value = detail.value.reportJson ? JSON.parse(detail.value.reportJson) : undefined
  } catch (e) { error.value = e.message }
}

function formatTime(value) { return value ? value.replace('T', ' ') : '' }
function statusName(value) { return value === 'COMPLETED' ? '已完成' : '进行中' }
</script>

<style scoped>
.records { display: grid; gap: 12px; }
.record { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 20px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 10px; }
.record h3, .record p { margin: 4px 0; }
.record p { color: #64748b; }
.record button { border: 0; color: #2563eb; background: none; }
.detail { margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
.score { font-size: 56px; font-weight: 800; color: #2563eb; }
.score span { font-size: 18px; color: #64748b; }
details { margin: 12px 0; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; }
</style>
