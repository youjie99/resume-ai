<template>
  <div class="container">
    <h1>AI 模拟面试</h1>

    <section v-if="!session">
      <p>系统会结合简历、目标 JD 和 ATS 技能缺口生成多轮面试。</p>
      <label>简历 ID</label>
      <input v-model.trim="resumeId" placeholder="从历史记录中查看简历 ID" />
      <label>目标岗位 JD</label>
      <textarea v-model.trim="jd" placeholder="粘贴岗位职责和任职要求"></textarea>
      <label>面试轮数</label>
      <select v-model="maxRounds"><option>3</option><option>5</option><option>8</option></select>
      <button class="primary" :disabled="loading" @click="start">
        {{ loading ? '正在生成面试…' : '开始面试' }}
      </button>
    </section>

    <section v-else-if="session.status === 'ACTIVE'">
      <div class="progress">第 {{ session.currentRound }} / {{ session.maxRounds }} 轮</div>
      <div class="question-type">{{ typeName(session.questionType) }}</div>
      <h2>{{ session.currentQuestion }}</h2>
      <textarea v-model.trim="answer" class="answer" placeholder="请像真实面试一样组织回答"></textarea>
      <button class="primary" :disabled="loading" @click="submitAnswer">
        {{ loading ? 'AI 评分中…' : '提交回答' }}
      </button>
      <article v-if="lastTurn" class="feedback">
        <strong>上一轮得分：{{ lastTurn.score }}</strong>
        <p>{{ lastTurn.feedback }}</p>
        <p><b>参考要点：</b>{{ lastTurn.referencePoints }}</p>
      </article>
    </section>

    <section v-else-if="report">
      <div class="final-score">{{ report.totalScore }}<span>/100</span></div>
      <h2>面试完成 · {{ report.level }}</h2>
      <h3>优势</h3><ul><li v-for="item in report.strengths" :key="item">{{ item }}</li></ul>
      <h3>待改进</h3><ul><li v-for="item in report.weaknesses" :key="item">{{ item }}</li></ul>
      <h3>建议</h3><ul><li v-for="item in report.suggestions" :key="item">{{ item }}</li></ul>
      <details v-for="turn in report.turns" :key="turn.round">
        <summary>第 {{ turn.round }} 轮 · {{ turn.score }} 分</summary>
        <p><b>问题：</b>{{ turn.question }}</p>
        <p><b>回答：</b>{{ turn.answer }}</p>
        <p><b>反馈：</b>{{ turn.feedback }}</p>
      </details>
      <button class="primary restart" @click="reset">重新面试</button>
    </section>

    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { answerInterview, createInterview, getInterviewReport } from '@/api/resume'

const resumeId = ref('')
const jd = ref('')
const maxRounds = ref('5')
const session = ref()
const report = ref()
const answer = ref('')
const loading = ref(false)
const error = ref('')
const lastTurn = computed(() => session.value?.turns?.at(-1))

async function start() {
  if (!resumeId.value || !jd.value) return (error.value = '请输入简历 ID 和目标岗位 JD')
  loading.value = true
  error.value = ''
  try {
    session.value = await createInterview({
      resumeId: resumeId.value, jd: jd.value, maxRounds: Number(maxRounds.value),
    })
  } catch (e) { error.value = e.message }
  finally { loading.value = false }
}

async function submitAnswer() {
  if (!answer.value) return (error.value = '请输入面试回答')
  loading.value = true
  error.value = ''
  try {
    session.value = await answerInterview(session.value.sessionId, answer.value)
    answer.value = ''
    if (session.value.status === 'COMPLETED') {
      report.value = await getInterviewReport(session.value.sessionId)
    }
  } catch (e) { error.value = e.message }
  finally { loading.value = false }
}

function typeName(type) {
  return ({ TECHNICAL: '技术问题', PROJECT: '项目问题', HR: '综合问题' })[type] || '面试问题'
}

function reset() {
  session.value = undefined
  report.value = undefined
  answer.value = ''
}
</script>

<style scoped>
label { display: block; margin: 18px 0 8px; font-weight: 700; }
select { width: 120px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
button { display: block; margin-top: 18px; }
.progress { color: #64748b; }
.question-type { display: inline-block; margin-top: 14px; padding: 5px 10px; border-radius: 20px; color: #1d4ed8; background: #dbeafe; }
.answer { min-height: 220px; }
.feedback { margin-top: 24px; padding: 18px; border-left: 4px solid #2563eb; background: #eff6ff; }
.final-score { font-size: 72px; font-weight: 800; color: #2563eb; }
.final-score span { font-size: 20px; color: #64748b; }
details { margin: 12px 0; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; }
.restart { margin-top: 28px; }
</style>
