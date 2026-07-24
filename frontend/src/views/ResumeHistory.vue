<template>
  <div class="container">
    <h1>历史简历</h1>
    <p>共 {{ list.length }} 条记录</p>
    <table v-if="list.length">
      <thead><tr><th>ID</th><th>文件名</th><th>操作</th></tr></thead>
      <tbody>
        <tr v-for="item in list" :key="item.id">
          <td>{{ item.id }}</td><td>{{ item.fileName }}</td>
          <td><button @click="$router.push(`/detail/${item.id}`)">查看</button></td>
        </tr>
      </tbody>
    </table>
    <p v-else>{{ loading ? '加载中…' : '暂无历史记录' }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getResumeList } from '@/api/resume'
const list = ref([])
const loading = ref(true)
const error = ref('')
onMounted(async () => {
  try { list.value = await getResumeList() }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
})
</script>

<style scoped>
table { width: 100%; border-collapse: collapse; }
th, td { border-bottom: 1px solid #e2e8f0; padding: 13px; text-align: left; }
button { border: 0; color: #2563eb; background: none; }
</style>
