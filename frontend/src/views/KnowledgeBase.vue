<template>
  <div class="container">
    <h1>RAG 知识库</h1>
    <p>录入优秀简历案例、招聘规范、技术知识或面试题，系统会自动切片并写入向量库。</p>

    <div class="tabs">
      <button :class="{ active: tab === 'ingest' }" @click="tab = 'ingest'">文档导入</button>
      <button :class="{ active: tab === 'search' }" @click="tab = 'search'">检索测试</button>
    </div>

    <section v-if="tab === 'ingest'">
      <label>来源名称</label>
      <input v-model.trim="source" placeholder="例如：Java高级工程师面试题库" />
      <label>文档分类</label>
      <select v-model="category">
        <option value="RESUME_CASE">简历案例</option>
        <option value="INTERVIEW">面试题库</option>
        <option value="JD">岗位资料</option>
        <option value="TECHNICAL">技术知识</option>
        <option value="GENERAL">通用知识</option>
      </select>
      <label>知识库文本</label>
      <textarea v-model.trim="text" placeholder="粘贴需要入库的文档内容"></textarea>
      <button class="primary" :disabled="loading" @click="ingest">
        {{ loading ? '正在切片入库…' : '导入知识库' }}
      </button>
      <p v-if="chunks !== undefined" class="success">导入成功，共生成 {{ chunks }} 个文档切片。</p>
    </section>

    <section v-else>
      <label>检索问题</label>
      <input v-model.trim="query" placeholder="例如：Redis 缓存击穿如何回答" @keyup.enter="search" />
      <label>返回数量</label>
      <select v-model="topK"><option>3</option><option>5</option><option>8</option></select>
      <button class="primary" :disabled="loading" @click="search">测试检索</button>
      <pre v-if="searchResult">{{ searchResult }}</pre>
    </section>

    <section class="documents">
      <div class="document-title">
        <h2>已导入文档</h2>
        <button @click="loadDocuments">刷新</button>
      </div>
      <p v-if="!documents.length">暂无文档</p>
      <article v-for="item in documents" :key="item.id" class="document">
        <div>
          <strong>{{ item.sourceName }}</strong>
          <p>{{ categoryName(item.category) }} · v{{ item.documentVersion }} · {{ item.chunkCount }} 个切片</p>
        </div>
        <span :class="['status', item.status.toLowerCase()]">{{ item.status }}</span>
        <button v-if="item.status !== 'DELETED'" class="delete" @click="remove(item)">删除</button>
      </article>
    </section>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { deleteKnowledgeDocument, getKnowledgeDocuments, ingestKnowledge, searchKnowledge } from '@/api/resume'
const tab = ref('ingest')
const source = ref('')
const text = ref('')
const category = ref('GENERAL')
const query = ref('')
const topK = ref('3')
const chunks = ref()
const searchResult = ref('')
const loading = ref(false)
const error = ref('')
const documents = ref([])
onMounted(loadDocuments)
async function ingest() {
  if (!text.value) return (error.value = '请输入知识库文本')
  loading.value = true; error.value = ''; chunks.value = undefined
  try {
    chunks.value = (await ingestKnowledge({
      source: source.value, category: category.value, text: text.value,
    })).chunks
    await loadDocuments()
  }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
}
async function loadDocuments() {
  try { documents.value = await getKnowledgeDocuments() }
  catch (e) { error.value = e.message }
}
async function remove(item) {
  if (!window.confirm(`确认删除知识文档“${item.sourceName}”及其向量数据吗？`)) return
  try { await deleteKnowledgeDocument(item.id); await loadDocuments() }
  catch (e) { error.value = e.message }
}
function categoryName(value) {
  return ({ RESUME_CASE: '简历案例', INTERVIEW: '面试题库', JD: '岗位资料',
    TECHNICAL: '技术知识', GENERAL: '通用知识' })[value] || value
}
async function search() {
  if (!query.value) return (error.value = '请输入检索问题')
  loading.value = true; error.value = ''
  try { searchResult.value = await searchKnowledge(query.value, Number(topK.value)) }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
}
</script>

<style scoped>
.tabs { display: flex; gap: 8px; margin: 24px 0; border-bottom: 1px solid #e2e8f0; }
.tabs button { border: 0; padding: 10px 16px; color: #64748b; background: transparent; }
.tabs button.active { color: #2563eb; border-bottom: 3px solid #2563eb; }
label { display: block; margin: 18px 0 8px; font-weight: 700; }
select { width: 100px; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
section > .primary { margin-top: 18px; }
.success { color: #15803d; }
pre { margin-top: 20px; padding: 20px; white-space: pre-wrap; border-radius: 10px; background: #f1f5f9; }
.documents { margin-top: 34px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
.document-title { display: flex; align-items: center; justify-content: space-between; }
.document-title button { border: 0; color: #2563eb; background: none; }
.document { display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 14px; padding: 14px; border-bottom: 1px solid #e2e8f0; }
.document p { margin: 5px 0 0; color: #64748b; }
.status { padding: 4px 8px; border-radius: 12px; font-size: 12px; background: #e2e8f0; }
.status.active { color: #15803d; background: #dcfce7; }
.status.failed { color: #b91c1c; background: #fee2e2; }
.status.deleted { color: #64748b; }
.delete { border: 0; color: #dc2626; background: none; }
</style>
