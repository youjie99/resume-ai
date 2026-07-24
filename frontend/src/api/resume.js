import request from '@/utils/request'

export const uploadResume = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return request.post('/resume/upload', formData)
}

export const optimizeResume = (data) => request.post('/resume/optimize', data)
export const getResumeList = () => request.get('/resume/list')
export const getResumeDetail = (id) => request.get(`/resume/${id}`)
export const matchJob = (resumeId, jd) =>
  request.post('/job/match', null, { params: { resumeId, jd } })

export const createInterview = (data) => request.post('/interview/sessions', data)
export const answerInterview = (sessionId, answer) =>
  request.post(`/interview/sessions/${sessionId}/answers`, { answer })
export const getInterviewReport = (sessionId) =>
  request.get(`/interview/sessions/${sessionId}/report`)
export const getInterviewHistory = () => request.get('/interview/history')
export const getInterviewHistoryDetail = (sessionId) =>
  request.get(`/interview/history/${sessionId}`)
export const ingestKnowledge = (data) => request.post('/knowledge/ingest', data)
export const searchKnowledge = (query, topK = 3) =>
  request.get('/knowledge/search', { params: { query, topK } })
export const getKnowledgeDocuments = () => request.get('/knowledge/documents')
export const deleteKnowledgeDocument = (id) => request.delete(`/knowledge/documents/${id}`)
export const chatAssistant = (data) => request.post('/chat', data)
