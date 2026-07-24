<template>
  <div class="container">
    <h1>简历详情</h1>
    <div v-if="detail">
      <h3>{{ detail.fileName }}</h3>
      <h2>结构化分析</h2>
      <pre>{{ formattedProfile }}</pre>
      <details><summary>查看原始文本</summary><pre class="raw">{{ detail.resumeContent }}</pre></details>
    </div>
    <p v-else>{{ error || '加载中…' }}</p>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getResumeDetail } from '@/api/resume'
const route = useRoute()
const detail = ref()
const error = ref('')
const formattedProfile = computed(() => {
  if (!detail.value) return ''
  try { return JSON.stringify(JSON.parse(detail.value.analysisResult), null, 2) }
  catch { return detail.value.analysisResult }
})
onMounted(async () => {
  try { detail.value = await getResumeDetail(route.params.id) }
  catch (e) { error.value = e.message }
})
</script>

<style scoped>
pre { overflow: auto; padding: 20px; border-radius: 10px; white-space: pre-wrap; background: #f1f5f9; }
details { margin-top: 24px; }
.raw { max-height: 420px; }
</style>
