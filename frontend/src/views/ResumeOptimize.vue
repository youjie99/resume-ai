<template>
  <div class="container">
    <h1>AI 简历优化</h1>
    <p>基于真实简历和目标 JD 重写，不自动虚构经历或数据。</p>
    <label>简历 ID</label>
    <input v-model.trim="resumeId" placeholder="从历史记录中查看简历 ID" />
    <label>目标岗位 JD</label>
    <textarea v-model.trim="jd" placeholder="粘贴目标岗位描述"></textarea>
    <button class="primary" :disabled="loading" @click="optimize">
      {{ loading ? 'AI 优化中…' : '开始优化' }}
    </button>
    <p v-if="error" class="error">{{ error }}</p>
    <section v-if="rendered" class="result">
      <h2>优化结果</h2>
      <div class="markdown" v-html="rendered"></div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { optimizeResume } from '@/api/resume'
const resumeId = ref('')
const jd = ref('')
const result = ref('')
const error = ref('')
const loading = ref(false)
const rendered = computed(() => result.value ? DOMPurify.sanitize(marked.parse(result.value)) : '')
async function optimize() {
  if (!resumeId.value || !jd.value) return (error.value = '请输入简历 ID 和目标岗位 JD')
  loading.value = true
  error.value = ''
  try { result.value = await optimizeResume({ resumeId: resumeId.value, jd: jd.value }) }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
}
</script>

<style scoped>
label { display: block; margin: 18px 0 8px; font-weight: 700; }
button { margin-top: 16px; }
.result { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
.markdown { line-height: 1.8; }
.markdown :deep(pre) { overflow: auto; padding: 16px; color: white; background: #0f172a; }
</style>
