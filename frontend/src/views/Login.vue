<template>
  <main class="auth-page">
    <section class="brand-panel">
      <div class="brand-glow glow-one"></div>
      <div class="brand-glow glow-two"></div>
      <div class="grid-pattern"></div>

      <div class="auth-brand">
        <span class="auth-logo"><AppIcon name="sparkles" :size="23" /></span>
        <div>
          <strong>ResumeAI</strong>
          <small>智能招聘决策平台</small>
        </div>
      </div>

      <div class="brand-content">
        <div class="eyebrow"><i></i> ENTERPRISE AI CAREER PLATFORM</div>
        <h1>让每一份简历，<br /><span>更接近理想岗位</span></h1>
        <p>融合 LLM、RAG 与多智能体协作，为简历解析、岗位匹配、内容优化和模拟面试提供可信赖的 AI 决策能力。</p>

        <div class="feature-grid">
          <article>
            <span><AppIcon name="document" :size="19" /></span>
            <div><strong>智能简历解析</strong><small>多格式文档结构化处理</small></div>
          </article>
          <article>
            <span><AppIcon name="target" :size="19" /></span>
            <div><strong>ATS 精准匹配</strong><small>五维岗位适配度评估</small></div>
          </article>
          <article>
            <span><AppIcon name="wand" :size="19" /></span>
            <div><strong>RAG 内容优化</strong><small>基于专业知识库生成</small></div>
          </article>
          <article>
            <span><AppIcon name="mic" :size="19" /></span>
            <div><strong>AI 模拟面试</strong><small>动态追问与能力反馈</small></div>
          </article>
        </div>
      </div>

      <div class="brand-footer">
        <div class="trusted-avatars">
          <span>AI</span><span>HR</span><span>JD</span>
        </div>
        <p><strong>全链路智能求职体验</strong><small>从简历到面试，一站式能力提升</small></p>
      </div>
    </section>

    <section class="form-panel">
      <div class="mobile-brand">
        <span class="auth-logo"><AppIcon name="sparkles" :size="21" /></span>
        <strong>ResumeAI</strong>
      </div>

      <div class="auth-card">
        <div class="form-heading">
          <div class="welcome-icon"><AppIcon name="shield" :size="22" /></div>
          <p>{{ isRegister ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK' }}</p>
          <h2>{{ isRegister ? '创建 ResumeAI 账户' : '欢迎回来' }}</h2>
          <span>{{ isRegister ? '注册后即可开启智能简历优化之旅' : '登录企业级 AI 简历优化工作台' }}</span>
        </div>

        <div class="mode-switch" role="tablist">
          <button :class="{ active: !isRegister }" type="button" @click="switchMode(false)">账号登录</button>
          <button :class="{ active: isRegister }" type="button" @click="switchMode(true)">免费注册</button>
        </div>

        <form @submit.prevent="submit">
          <label for="username">用户名</label>
          <div class="field">
            <span class="field-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
            </span>
            <input
              id="username"
              v-model.trim="username"
              autocomplete="username"
              placeholder="请输入用户名"
              maxlength="64"
            />
          </div>

          <div class="label-row">
            <label for="password">密码</label>
            <button v-if="!isRegister" type="button" class="text-button">忘记密码？</button>
          </div>
          <div class="field">
            <span class="field-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            </span>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              :autocomplete="isRegister ? 'new-password' : 'current-password'"
              placeholder="请输入至少 6 位密码"
              @keyup.enter="submit"
            />
            <button class="password-toggle" type="button" @click="showPassword = !showPassword">
              {{ showPassword ? '隐藏' : '显示' }}
            </button>
          </div>

          <template v-if="isRegister">
            <label for="confirm-password">确认密码</label>
            <div class="field">
              <span class="field-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>
              </span>
              <input
                id="confirm-password"
                v-model="confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="请再次输入密码"
                @keyup.enter="submit"
              />
            </div>
          </template>

          <div class="form-options">
            <label class="checkbox">
              <input v-model="remember" type="checkbox" />
              <i><svg viewBox="0 0 16 16"><path d="m3.5 8 3 3 6-6"/></svg></i>
              <span>{{ isRegister ? '我已阅读并同意服务条款' : '保持登录状态' }}</span>
            </label>
            <span v-if="!isRegister" class="secure-tip">
              <i></i> 安全连接
            </span>
          </div>

          <button class="submit-button" :disabled="loading" type="submit">
            <span v-if="loading" class="spinner"></span>
            <template v-else>
              {{ isRegister ? '创建账户' : '登录工作台' }}
              <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </template>
          </button>

          <div v-if="error" class="auth-error">
            <span>!</span>{{ error }}
          </div>
        </form>

        <div class="security-note">
          <span><AppIcon name="shield" :size="15" /> 数据加密传输</span>
          <i></i>
          <span>隐私安全保护</span>
          <i></i>
          <span>JWT 身份认证</span>
        </div>
      </div>

      <footer class="form-footer">
        <span>© 2026 ResumeAI</span>
        <a href="#">隐私政策</a>
        <a href="#">服务条款</a>
        <a href="#">帮助中心</a>
      </footer>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/utils/request'
import AppIcon from '@/components/AppIcon.vue'

const router = useRouter()
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const registerMode = ref(false)
const showPassword = ref(false)
const remember = ref(true)
const loading = ref(false)
const error = ref('')
const isRegister = computed(() => registerMode.value)

function switchMode(value) {
  registerMode.value = value
  error.value = ''
  confirmPassword.value = ''
}

async function submit() {
  if (!username.value || !password.value) {
    error.value = '请输入用户名和密码'
    return
  }
  if (password.value.length < 6) {
    error.value = '密码长度不能少于 6 位'
    return
  }
  if (isRegister.value && password.value !== confirmPassword.value) {
    error.value = '两次输入的密码不一致'
    return
  }
  if (isRegister.value && !remember.value) {
    error.value = '请先阅读并同意服务条款'
    return
  }

  loading.value = true
  error.value = ''
  try {
    if (isRegister.value) {
      await request.post('/auth/register', {
        username: username.value,
        password: password.value,
      })
    }
    const data = await request.post('/auth/login', {
      username: username.value,
      password: password.value,
    })
    localStorage.setItem('token', data.token)
    router.push('/')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  display: grid;
  min-height: 100vh;
  grid-template-columns: minmax(480px, 1.05fr) minmax(500px, .95fr);
  overflow: hidden;
  background: #f7f9fc;
}

.brand-panel {
  position: relative;
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  overflow: hidden;
  padding: 38px clamp(44px, 6vw, 92px);
  color: white;
  background:
    radial-gradient(circle at 20% 12%, rgba(67, 112, 255, .24), transparent 28%),
    linear-gradient(145deg, #111b35 0%, #0b1328 48%, #0a1020 100%);
}

.grid-pattern {
  position: absolute;
  inset: 0;
  opacity: .12;
  background-image:
    linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
  background-size: 52px 52px;
  mask-image: linear-gradient(to bottom, black, transparent 85%);
}

.brand-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
}

.glow-one {
  top: 28%;
  right: -180px;
  width: 430px;
  height: 430px;
  background: radial-gradient(circle, rgba(58, 101, 231, .23), transparent 68%);
}

.glow-two {
  bottom: -160px;
  left: -120px;
  width: 380px;
  height: 380px;
  background: radial-gradient(circle, rgba(32, 184, 158, .12), transparent 68%);
}

.auth-brand {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
}

.auth-logo {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  color: white;
  background: linear-gradient(145deg, #5b8bff, #3263e9);
  border: 1px solid rgba(255, 255, 255, .22);
  border-radius: 12px;
  box-shadow: 0 10px 28px rgba(40, 89, 220, .3);
}

.auth-brand > div {
  display: flex;
  flex-direction: column;
}

.auth-brand strong {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -.4px;
}

.auth-brand small {
  margin-top: 2px;
  color: #8d9ab2;
  font-size: 9px;
  letter-spacing: .8px;
}

.brand-content {
  position: relative;
  z-index: 2;
  width: min(620px, 100%);
  margin: auto 0;
  padding: 50px 0;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #87a6f7;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.eyebrow i {
  width: 22px;
  height: 1px;
  background: #6d96ff;
}

.brand-content h1 {
  margin: 22px 0 20px;
  color: #f7f9ff;
  font-size: clamp(34px, 4vw, 55px);
  font-weight: 750;
  line-height: 1.24;
  letter-spacing: -2.2px;
}

.brand-content h1 span {
  color: transparent;
  background: linear-gradient(90deg, #78a0ff, #a7c1ff 52%, #7bd6cc);
  background-clip: text;
}

.brand-content > p {
  max-width: 570px;
  margin: 0;
  color: #96a2b9;
  font-size: 13px;
  line-height: 1.9;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 34px;
}

.feature-grid article {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: rgba(255, 255, 255, .04);
  border: 1px solid rgba(255, 255, 255, .07);
  border-radius: 11px;
  backdrop-filter: blur(8px);
}

.feature-grid article > span {
  display: grid;
  width: 37px;
  height: 37px;
  flex: 0 0 auto;
  place-items: center;
  color: #8eaeff;
  background: rgba(71, 111, 227, .13);
  border-radius: 9px;
}

.feature-grid article div {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.feature-grid strong {
  color: #e5eafa;
  font-size: 11px;
  font-weight: 650;
}

.feature-grid small {
  color: #718097;
  font-size: 9px;
}

.brand-footer {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 13px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, .07);
}

.trusted-avatars {
  display: flex;
}

.trusted-avatars span {
  display: grid;
  width: 29px;
  height: 29px;
  margin-left: -6px;
  place-items: center;
  color: #dce6ff;
  background: #263654;
  border: 2px solid #0d162a;
  border-radius: 50%;
  font-size: 7px;
  font-weight: 800;
}

.trusted-avatars span:first-child {
  margin-left: 0;
  background: #365fc8;
}

.brand-footer p {
  display: flex;
  margin: 0;
  flex-direction: column;
  gap: 2px;
}

.brand-footer strong {
  color: #bdc6d8;
  font-size: 10px;
}

.brand-footer small {
  color: #68758c;
  font-size: 8px;
}

.form-panel {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px clamp(35px, 6vw, 90px) 24px;
  background:
    radial-gradient(circle at 100% 0, rgba(60, 112, 240, .06), transparent 30%),
    #f8fafc;
}

.auth-card {
  width: min(410px, 100%);
}

.form-heading {
  margin-bottom: 24px;
}

.welcome-icon {
  display: grid;
  width: 44px;
  height: 44px;
  margin-bottom: 18px;
  place-items: center;
  color: #3768df;
  background: #edf3ff;
  border: 1px solid #dce8ff;
  border-radius: 12px;
}

.form-heading p {
  margin: 0 0 7px;
  color: #3567dd;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.form-heading h2 {
  margin: 0 0 8px;
  color: #172033;
  font-size: 27px;
  font-weight: 750;
  letter-spacing: -.8px;
}

.form-heading span {
  color: #7b8699;
  font-size: 11px;
}

.mode-switch {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 4px;
  margin-bottom: 22px;
  padding: 4px;
  background: #edf1f6;
  border: 1px solid #e2e7ee;
  border-radius: 10px;
}

.mode-switch button {
  height: 35px;
  color: #778296;
  background: transparent;
  border: 0;
  border-radius: 7px;
  font-size: 10px;
  font-weight: 650;
}

.mode-switch button.active {
  color: #2857c8;
  background: white;
  box-shadow: 0 2px 7px rgba(29, 47, 78, .09);
}

form > label,
.label-row label {
  display: block;
  margin: 15px 0 7px;
  color: #465267;
  font-size: 10px;
  font-weight: 650;
}

.label-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.text-button {
  margin-bottom: 7px;
  padding: 0;
  color: #3767d6;
  background: transparent;
  border: 0;
  font-size: 9px;
}

.field {
  position: relative;
}

.field input {
  height: 47px;
  padding: 10px 55px 10px 43px;
  color: #263247;
  background: white;
  border: 1px solid #d5dce7;
  border-radius: 10px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, .025);
  font-size: 11px;
}

.field input:focus {
  border-color: #4a79e9;
  box-shadow: 0 0 0 3px rgba(53, 109, 243, .1);
}

.field-icon {
  position: absolute;
  z-index: 2;
  top: 50%;
  left: 14px;
  width: 17px;
  height: 17px;
  color: #8b97aa;
  transform: translateY(-50%);
}

.field-icon svg {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.password-toggle {
  position: absolute;
  z-index: 2;
  top: 50%;
  right: 13px;
  padding: 3px;
  color: #6f7a8d;
  background: transparent;
  border: 0;
  font-size: 9px;
  transform: translateY(-50%);
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 16px 0 19px;
}

.checkbox {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  color: #667287;
  cursor: pointer;
  font-size: 9px;
  font-weight: 500;
}

.checkbox input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.checkbox i {
  display: grid;
  width: 15px;
  height: 15px;
  place-items: center;
  color: white;
  background: white;
  border: 1px solid #cbd3df;
  border-radius: 4px;
}

.checkbox svg {
  width: 11px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  opacity: 0;
}

.checkbox input:checked + i {
  background: #3567dd;
  border-color: #3567dd;
}

.checkbox input:checked + i svg {
  opacity: 1;
}

.secure-tip {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #739184;
  font-size: 8px;
}

.secure-tip i {
  width: 5px;
  height: 5px;
  background: #28af78;
  border-radius: 50%;
}

.submit-button {
  display: flex;
  width: 100%;
  height: 48px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: white;
  background: linear-gradient(135deg, #3e76f2, #2759d4);
  border: 1px solid #2759d4;
  border-radius: 10px;
  box-shadow: 0 8px 22px rgba(39, 89, 212, .22);
  font-size: 11px;
  font-weight: 700;
  transition: transform .18s ease, box-shadow .18s ease, opacity .18s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 11px 27px rgba(39, 89, 212, .28);
}

.submit-button:disabled {
  cursor: not-allowed;
  opacity: .65;
}

.submit-button svg {
  width: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, .35);
  border-top-color: white;
  border-radius: 50%;
  animation: spin .7s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.auth-error {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 9px 11px;
  color: #b83b42;
  background: #fff1f1;
  border: 1px solid #ffd9db;
  border-radius: 8px;
  font-size: 9px;
}

.auth-error span {
  display: grid;
  width: 16px;
  height: 16px;
  place-items: center;
  color: white;
  background: #dd555b;
  border-radius: 50%;
  font-size: 9px;
  font-weight: 800;
}

.security-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 25px;
  padding-top: 17px;
  color: #99a2b1;
  border-top: 1px solid #e8ecf2;
  font-size: 7px;
}

.security-note span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.security-note i {
  width: 2px;
  height: 2px;
  background: #c2c9d3;
  border-radius: 50%;
}

.form-footer {
  display: flex;
  width: min(410px, 100%);
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: auto;
  padding-top: 28px;
  color: #a0a8b5;
  font-size: 8px;
}

.form-footer a {
  color: #7f899a;
  text-decoration: none;
}

.form-footer a:hover {
  color: #3567dd;
}

.mobile-brand {
  display: none;
}

@media (max-width: 980px) {
  .auth-page {
    grid-template-columns: minmax(380px, .8fr) minmax(440px, 1.2fr);
  }

  .brand-panel {
    padding-inline: 38px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .feature-grid article:nth-child(n+3) {
    display: none;
  }
}

@media (max-width: 760px) {
  .auth-page {
    display: block;
    background:
      radial-gradient(circle at 100% 0, rgba(60, 112, 240, .1), transparent 30%),
      #f7f9fc;
  }

  .brand-panel {
    display: none;
  }

  .form-panel {
    min-height: 100vh;
    justify-content: flex-start;
    padding: 24px 22px;
  }

  .mobile-brand {
    display: flex;
    width: min(410px, 100%);
    align-items: center;
    gap: 10px;
    margin-bottom: 45px;
    color: #17223a;
  }

  .mobile-brand .auth-logo {
    width: 38px;
    height: 38px;
  }

  .mobile-brand strong {
    font-size: 17px;
    font-weight: 800;
  }

  .welcome-icon {
    display: none;
  }

  .form-heading h2 {
    font-size: 25px;
  }

  .form-footer {
    flex-wrap: wrap;
  }
}
</style>
