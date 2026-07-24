<template>
  <div class="container">
    <h1>上传并结构化简历</h1>
    <p>支持 PDF、Word、TXT 和图片；图片需要后端配置 OCR 服务。</p>
    <input type="file" accept=".pdf,.docx,.txt,.md,.png,.jpg,.jpeg,.webp" @change="chooseFile" />
    <p v-if="file">已选择：{{ file.name }}</p>
    <button class="primary" :disabled="loading" @click="upload">
      {{ loading ? 'AI 分析中…' : '上传分析' }}
    </button>
    <p v-if="error" class="error">{{ error }}</p>
    <section v-if="result" class="result">
      <h2>结构化结果 <small>简历 ID：{{ result.id }}</small></h2>
      <pre>{{ JSON.stringify(result.profile, null, 2) }}</pre>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { uploadResume } from '@/api/resume'
const file = ref()
const result = ref()
const loading = ref(false)
const error = ref('')
function chooseFile(event) { file.value = event.target.files?.[0] }
async function upload() {
  if (!file.value) return (error.value = '请选择 PDF 文件')
  loading.value = true
  error.value = ''
  try { result.value = await uploadResume(file.value) }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
}
</script>

<style scoped>
button { margin-top: 16px; }
.result { margin-top: 28px; }
small { color: #64748b; font-size: 14px; }
pre { overflow: auto; padding: 20px; border-radius: 10px; color: #dbeafe; background: #0f172a; }
</style>
