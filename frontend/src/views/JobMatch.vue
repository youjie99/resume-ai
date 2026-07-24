<template>
  <div class="container">
    <h1>ATS 岗位匹配</h1>
    <p>评分由关键词 30%、技能 25%、项目 20%、格式 15%、经验 10% 组成。</p>
    <label>简历 ID</label>
    <input v-model.trim="resumeId" placeholder="从历史记录中查看简历 ID" />
    <label>岗位描述（JD）</label>
    <textarea v-model.trim="jd" placeholder="粘贴完整岗位职责和任职要求"></textarea>
    <button class="primary" :disabled="loading" @click="match">
      {{ loading ? '分析中…' : '开始匹配' }}
    </button>
    <p v-if="error" class="error">{{ error }}</p>

    <section v-if="result" class="result">
      <div class="visual">
        <div class="score">{{ result.score }}<span>/100</span></div>
        <div ref="chartEl" class="chart"></div>
      </div>
      <div class="dimensions">
        <div v-for="(value, name) in result.dimensions" :key="name">
          <p><strong>{{ name }}</strong><span>{{ value }} / {{ dimensionMax[name] }}</span></p>
          <div class="bar"><i :style="{ width: `${value / dimensionMax[name] * 100}%` }"></i></div>
        </div>
      </div>
      <h3>已匹配技能</h3><p>{{ result.matchedSkills.join('、') || '暂无' }}</p>
      <h3>缺失技能</h3><p>{{ result.missingSkills.join('、') || '无明显缺失' }}</p>
      <h3>优化建议</h3>
      <ul><li v-for="item in result.suggestions" :key="item">{{ item }}</li></ul>
      <details><summary>查看 JD 结构化画像</summary><pre>{{ JSON.stringify(result.jobProfile, null, 2) }}</pre></details>
    </section>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref } from 'vue'
import { init, use } from 'echarts/core'
import { RadarChart } from 'echarts/charts'
import { RadarComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
use([RadarChart, RadarComponent, TooltipComponent, CanvasRenderer])
import { matchJob } from '@/api/resume'
const resumeId = ref('')
const jd = ref('')
const result = ref()
const error = ref('')
const loading = ref(false)
const chartEl = ref()
let chart
const dimensionMax = { 关键词匹配: 30, 技能匹配: 25, 项目匹配: 20, 格式完整度: 15, 经验匹配: 10 }
async function match() {
  if (!resumeId.value || !jd.value) return (error.value = '请输入简历 ID 和岗位描述')
  loading.value = true
  error.value = ''
  try {
    result.value = await matchJob(resumeId.value, jd.value)
    await nextTick()
    renderChart()
  }
  catch (e) { error.value = e.message }
  finally { loading.value = false }
}
function renderChart() {
  chart ||= init(chartEl.value)
  const names = Object.keys(dimensionMax)
  chart.setOption({
    tooltip: {},
    radar: { indicator: names.map(name => ({ name, max: dimensionMax[name] })), radius: '66%' },
    series: [{ type: 'radar', data: [{ value: names.map(name => result.value.dimensions[name]), name: 'ATS 评分',
      areaStyle: { color: 'rgba(37,99,235,.25)' }, lineStyle: { color: '#2563eb' } }] }],
  })
}
onBeforeUnmount(() => chart?.dispose())
</script>

<style scoped>
label { display: block; margin: 18px 0 8px; font-weight: 700; }
button { margin-top: 16px; }
.result { margin-top: 30px; padding-top: 24px; border-top: 1px solid #e2e8f0; }
.score { font-size: 64px; font-weight: 800; color: #2563eb; }
.score span { font-size: 18px; color: #64748b; }
.visual { display: grid; grid-template-columns: 180px 1fr; align-items: center; }
.chart { height: 360px; }
.dimensions { display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: 12px; }
.dimensions > div { padding: 14px; border-radius: 8px; background: #eff6ff; }
.dimensions p { display: flex; justify-content: space-between; margin: 0 0 10px; }
.bar { height: 7px; overflow: hidden; border-radius: 10px; background: #dbeafe; }
.bar i { display: block; height: 100%; border-radius: 10px; background: #2563eb; }
pre { overflow: auto; padding: 16px; background: #f1f5f9; }
@media (max-width: 700px) { .visual { grid-template-columns: 1fr; } }
</style>
