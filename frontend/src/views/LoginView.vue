<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../services/authService'

const router = useRouter()
const form = reactive({ email: 'ana.morales@empresa.com', password: 'demo1234' })
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''
  loading.value = true
  setTimeout(() => {
    const res = login(form.email, form.password)
    loading.value = false
    if (!res.ok) {
      error.value = res.error
      return
    }
    router.push('/app')
  }, 350)
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-shell">
      <section class="auth-panel">
        <p class="panel-kicker">Qalibra</p>
        <h1>Convierte datos operativos en decisiones claras.</h1>
        <p class="lead">
          Qalibra es una plataforma de análisis cuantitativo diseñada para apoyar la toma de decisiones
          gerenciales. Permite modelar proyectos, definir variables y restricciones reales, y obtener una
          recomendación fundamentada sobre el mejor curso de acción.
        </p>
        <p class="lead secondary">
          A través del método simplex y el análisis de dualidad, la plataforma ayuda a identificar la
          asignación óptima de recursos, el valor de cada restricción y las acciones que generan mayor
          impacto en los resultados del negocio.
        </p>

        <div class="info-grid">
          <div class="info-item">
            <p class="info-title">Modelado estructurado</p>
            <p class="info-text">Proyectos con variables, restricciones y valores presentes de la operación.</p>
          </div>
          <div class="info-item">
            <p class="info-title">Análisis riguroso</p>
            <p class="info-text">Solución óptima, tablas simplex y dualidad para sustentar cada decisión.</p>
          </div>
          <div class="info-item">
            <p class="info-title">Criterio gerencial</p>
            <p class="info-text">Recomendaciones claras sobre qué aumentar, reducir o mantener.</p>
          </div>
        </div>
      </section>

      <section class="auth-card card">
        <div class="auth-card-head">
          <p class="card-kicker">Acceso</p>
          <h2>Iniciar sesión</h2>
          <p>Ingresa a tu espacio para gestionar y evaluar tus proyectos de optimización.</p>
        </div>

        <form class="form" @submit.prevent="submit">
          <div class="field">
            <label for="email">Correo electrónico</label>
            <input id="email" v-model="form.email" type="email" autocomplete="email" placeholder="tu@empresa.com" required />
          </div>
          <div class="field">
            <label for="password">Contraseña</label>
            <input id="password" v-model="form.password" type="password" autocomplete="current-password" placeholder="Ingresa tu contraseña" required />
          </div>

          <p v-if="error" class="form-error" role="alert">{{ error }}</p>

          <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
            {{ loading ? 'Ingresando…' : 'Entrar' }}
          </button>
        </form>

        <div class="demo-box">
          <p class="demo-title">Acceso de demostración</p>
          <p class="demo-line"><span>Correo</span> <code>ana.morales@empresa.com</code></p>
          <p class="demo-line"><span>Contraseña</span> <code>demo1234</code></p>
        </div>

        <p class="auth-alt">
          ¿No tienes cuenta?
          <router-link to="/register">Crear cuenta</router-link>
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 2.5rem 0;
  background:
    radial-gradient(ellipse 55% 60% at 0% 0%, rgba(31, 122, 100, 0.16) 0%, transparent 65%),
    radial-gradient(ellipse 35% 45% at 100% 100%, rgba(217, 164, 65, 0.14) 0%, transparent 65%),
    linear-gradient(135deg, #f3f8f6 0%, #eef5f2 45%, #f7f8f4 100%);
}
.auth-shell {
  width: min(1160px, calc(100% - 48px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3.5rem;
  align-items: center;
}
.auth-panel { padding: 1rem 0; }
.panel-kicker {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f7a64;
  margin-bottom: 1.75rem;
  letter-spacing: -0.02em;
}
.auth-panel h1 {
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  line-height: 1.15;
  margin-bottom: 1.25rem;
  max-width: 640px;
  color: #17312b;
}
.lead {
  color: #4a6360;
  font-size: 1rem;
  max-width: 600px;
  line-height: 1.85;
  margin-bottom: 1rem;
}
.lead.secondary { margin-bottom: 2rem; color: #56706b; }
.info-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  max-width: 680px;
}
.info-item {
  padding: 1rem 0;
  border-top: 1px solid #cfe0da;
}
.info-title {
  font-weight: 700;
  font-size: 0.88rem;
  color: #17312b;
  margin-bottom: 0.35rem;
}
.info-text {
  font-size: 0.82rem;
  color: #5f7470;
  line-height: 1.65;
}

.auth-card { padding: 2.25rem; max-width: 500px; width: 100%; justify-self: end; }
.auth-card-head { margin-bottom: 1.75rem; }
.card-kicker {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #1f7a64;
  margin-bottom: 0.6rem;
}
.auth-card-head h2 { font-size: 1.75rem; margin-bottom: 0.45rem; color: #17312b; }
.auth-card-head p { color: var(--ink-muted); font-size: 0.94rem; line-height: 1.7; }
.form { display: flex; flex-direction: column; gap: 1.1rem; }
.form-error {
  background: var(--danger-soft); color: #a84435; border: 1px solid #f2d3ce;
  padding: 0.75rem 0.9rem; border-radius: 10px; font-size: 0.86rem;
}
.btn-block { width: 100%; justify-content: center; padding: 0.9rem 1rem; margin-top: 0.25rem; }
.demo-box {
  margin-top: 1.5rem; padding: 1rem 1rem; background: #f7faf9; border: 1px solid #e6eeeb; border-radius: 12px;
}
.demo-title { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #68807a; margin-bottom: 0.6rem; }
.demo-line { display: flex; justify-content: space-between; gap: 1rem; font-size: 0.84rem; padding: 0.2rem 0; color: var(--ink-muted); }
.demo-line code { font-family: 'DM Sans', sans-serif; color: var(--ink); font-weight: 500; }
.auth-alt { margin-top: 1.25rem; font-size: 0.88rem; color: var(--ink-muted); text-align: center; }
.auth-alt a { font-weight: 600; }

@media (max-width: 980px) {
  .auth-shell { grid-template-columns: 1fr; gap: 2rem; max-width: 700px; }
  .auth-card { justify-self: stretch; max-width: none; }
  .info-grid { max-width: none; }
}
@media (max-width: 640px) {
  .auth-shell { width: min(1160px, calc(100% - 32px)); }
  .auth-card { padding: 1.5rem; }
  .info-grid { grid-template-columns: 1fr; gap: 0; }
}
</style>
