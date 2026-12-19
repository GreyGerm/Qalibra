<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../services/authService'

const router = useRouter()
const form = reactive({ name: '', company: '', email: '', password: '', confirm: '' })
const error = ref('')
const loading = ref(false)

function submit() {
  error.value = ''
  if (form.password.length < 6) { error.value = 'La contraseña debe tener al menos 6 caracteres.'; return }
  if (form.password !== form.confirm) { error.value = 'Las contraseñas no coinciden.'; return }
  loading.value = true
  setTimeout(() => {
    const res = register({ name: form.name, company: form.company, email: form.email, password: form.password })
    loading.value = false
    if (!res.ok) { error.value = res.error || 'No se pudo crear la cuenta.'; return }
    router.push('/app')
  }, 350)
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-shell">
      <section class="auth-panel">
        <p class="panel-kicker">Qalibra</p>
        <h1>Crea tu espacio de análisis.</h1>
        <p class="lead">
          Configura una cuenta para comenzar a evaluar decisiones operativas con un enfoque profesional.
          Qalibra te permite centralizar proyectos, estructurar la información clave de tu operación y
          obtener resultados que respalden la planificación.
        </p>
        <p class="lead secondary">
          Cada proyecto puede incluir variables, restricciones y valores presentes de la empresa, lo que
          facilita comparar la situación actual con la recomendación óptima y priorizar acciones con
          mayor impacto.
        </p>

        <div class="info-blocks">
          <div class="info-block">
            <p class="info-block-title">Gestión por proyectos</p>
            <p class="info-block-text">Organiza escenarios por área, servicio o proceso y mantén un historial claro de evaluación.</p>
          </div>
          <div class="info-block">
            <p class="info-block-title">Datos alineados a la operación</p>
            <p class="info-block-text">Trabaja con parámetros reales para obtener recomendaciones útiles para la gestión.</p>
          </div>
          <div class="info-block">
            <p class="info-block-title">Decisiones con fundamento</p>
            <p class="info-block-text">Respalda cada ajuste con resultados de simplex, dualidad e interpretación de recursos.</p>
          </div>
        </div>
      </section>

      <section class="auth-card card">
        <div class="auth-card-head">
          <p class="card-kicker">Registro</p>
          <h2>Crear cuenta</h2>
          <p>Completa tus datos para habilitar tu espacio de trabajo.</p>
        </div>

        <form class="form" @submit.prevent="submit">
          <div class="field">
            <label for="name">Nombre completo</label>
            <input id="name" v-model="form.name" type="text" autocomplete="name" placeholder="Ej. Ana Morales" required />
          </div>
          <div class="field">
            <label for="company">Empresa / organización</label>
            <input id="company" v-model="form.company" type="text" placeholder="Ej. Operaciones Nova S.A." />
          </div>
          <div class="field">
            <label for="email">Correo electrónico</label>
            <input id="email" v-model="form.email" type="email" autocomplete="email" placeholder="tu@empresa.com" required />
          </div>
          <div class="field-row">
            <div class="field">
              <label for="password">Contraseña</label>
              <input id="password" v-model="form.password" type="password" autocomplete="new-password" placeholder="Mínimo 6 caracteres" required />
            </div>
            <div class="field">
              <label for="confirm">Confirmar contraseña</label>
              <input id="confirm" v-model="form.confirm" type="password" autocomplete="new-password" placeholder="Repite la contraseña" required />
            </div>
          </div>

          <p v-if="error" class="form-error" role="alert">{{ error }}</p>

          <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
            {{ loading ? 'Creando cuenta…' : 'Crear cuenta' }}
          </button>
        </form>

        <p class="auth-alt">
          ¿Ya tienes cuenta?
          <router-link to="/login">Iniciar sesión</router-link>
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
    radial-gradient(ellipse 55% 60% at 100% 0%, rgba(31, 122, 100, 0.14) 0%, transparent 65%),
    radial-gradient(ellipse 35% 45% at 0% 100%, rgba(217, 164, 65, 0.14) 0%, transparent 65%),
    linear-gradient(135deg, #f7f9f7 0%, #eef5f2 45%, #f4f8f6 100%);
}
.auth-shell {
  width: min(1160px, calc(100% - 48px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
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
  font-size: clamp(2rem, 3.8vw, 3rem);
  line-height: 1.15;
  margin-bottom: 1.25rem;
  max-width: 600px;
  color: #17312b;
}
.lead {
  color: #4a6360;
  font-size: 1rem;
  max-width: 580px;
  line-height: 1.85;
  margin-bottom: 1rem;
}
.lead.secondary { margin-bottom: 2rem; color: #56706b; }
.info-blocks { display: flex; flex-direction: column; gap: 0; max-width: 560px; }
.info-block {
  padding: 1rem 0;
  border-top: 1px solid #cfe0da;
}
.info-block-title {
  font-weight: 700;
  font-size: 0.9rem;
  color: #17312b;
  margin-bottom: 0.25rem;
}
.info-block-text {
  font-size: 0.84rem;
  color: #5f7470;
  line-height: 1.7;
}

.auth-card { padding: 2.25rem; max-width: 540px; width: 100%; justify-self: end; }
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
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-error { background: var(--danger-soft); color: #a84435; border: 1px solid #f2d3ce; padding: 0.75rem 0.9rem; border-radius: 10px; font-size: 0.86rem; }
.btn-block { width: 100%; justify-content: center; padding: 0.9rem 1rem; margin-top: 0.25rem; }
.auth-alt { margin-top: 1.25rem; font-size: 0.88rem; color: var(--ink-muted); text-align: center; }
.auth-alt a { font-weight: 600; }

@media (max-width: 980px) {
  .auth-shell { grid-template-columns: 1fr; gap: 2rem; max-width: 700px; }
  .auth-card { justify-self: stretch; max-width: none; }
}
@media (max-width: 640px) {
  .auth-shell { width: min(1160px, calc(100% - 32px)); }
  .auth-card { padding: 1.5rem; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
