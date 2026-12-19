<script setup>
</script>

<template>
  <div class="landing">
    <header class="landing-header">
      <div class="container header-inner">
        <div class="brand-name">Qalibra</div>
        <nav class="header-nav">
          <router-link to="/login" class="nav-link">Iniciar sesión</router-link>
          <router-link to="/register" class="nav-link nav-link-primary">Crear cuenta</router-link>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="hero-bg" aria-hidden="true"></div>
        <div class="container hero-inner">
          <p class="hero-kicker">Plataforma de análisis cuantitativo</p>
          <h1>Decisiones operativas con respaldo matemático.</h1>
          <p class="hero-lead">
            Qalibra ayuda a las organizaciones a transformar sus datos operativos en decisiones claras.
            Permite modelar escenarios de negocio, evaluar restricciones reales y obtener recomendaciones
            concretas para mejorar el uso de recursos, servicios y capacidad.
          </p>
          <div class="hero-actions">
            <router-link to="/register" class="btn btn-primary">Comenzar</router-link>
            <router-link to="/login" class="btn btn-secondary">Ya tengo una cuenta</router-link>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-intro">
            <p class="section-kicker">Qué permite hacer</p>
            <h2>Una visión gerencial basada en optimización</h2>
            <p class="section-lead">
              La plataforma está diseñada para apoyar la toma de decisiones en contextos donde se deben
              balancear objetivos de negocio con límites reales de operación.
            </p>
          </div>

          <div class="feature-grid">
            <article class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Modelado de proyectos</h3>
              <p>
                Crea proyectos por área o servicio, define variables de decisión, restricciones y valores
                presentes de la empresa para representar la operación real.
              </p>
            </article>

            <article class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                  <path d="M4 19h16M7 16V9m5 7V5m5 11v-7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Optimización con rigor</h3>
              <p>
                Calcula la solución óptima mediante el método simplex y presenta la dualidad para
                comprender el valor económico de cada recurso.
              </p>
            </article>

            <article class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                  <path d="M12 3v18M7 8l5-5 5 5M7 14h10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                </svg>
              </div>
              <h3>Recomendaciones accionables</h3>
              <p>
                Identifica qué variables conviene aumentar, reducir o mantener, y qué recursos generan mayor
                impacto positivo o negativo en los resultados.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="section section-soft">
        <div class="container two-col">
          <div class="panel-text">
            <p class="section-kicker">Enfoque gerencial</p>
            <h2>Claridad para decidir, no solo para calcular</h2>
            <p>
              Qalibra traduce el resultado matemático a un lenguaje útil para la gestión. Cada proyecto
              muestra la comparación entre la situación actual y la recomendada, permitiendo priorizar acciones
              con base en evidencia.
            </p>
            <ul class="check-list">
              <li>Visibilidad del valor óptimo y del estado de cada restricción.</li>
              <li>Interpretación de precios sombra para decisiones de inversión o capacidad.</li>
              <li>Recomendaciones por variable y por recurso, alineadas al objetivo del negocio.</li>
            </ul>
          </div>
          <div class="panel-card">
            <div class="panel-card-inner">
              <p class="panel-card-label">Resultado esperado</p>
              <h3>Mejor asignación de recursos</h3>
              <p class="panel-card-text">
                Una base confiable para decidir dónde invertir, qué ajustar y qué mantener, con trazabilidad
                desde los datos hasta la recomendación.
              </p>
              <div class="mini-metrics">
                <div class="mini-metric">
                  <span class="mini-metric-label">Modelo</span>
                  <span class="mini-metric-value">Variables + Restricciones</span>
                </div>
                <div class="mini-metric">
                  <span class="mini-metric-label">Análisis</span>
                  <span class="mini-metric-value">Simplex + Dualidad</span>
                </div>
                <div class="mini-metric">
                  <span class="mini-metric-label">Salida</span>
                  <span class="mini-metric-value">Recomendación por variable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container closing">
          <p class="section-kicker">Comience con su primer proyecto</p>
          <h2>Convierta la información de su operación en un plan óptimo.</h2>
          <p class="section-lead">
            Cree un proyecto, cargue los datos clave de su empresa y obtenga una recomendación clara para la toma
            de decisiones.
          </p>
          <router-link to="/register" class="btn btn-primary">Crear cuenta</router-link>
        </div>
      </section>
    </main>

    <footer class="landing-footer">
      <div class="container footer-inner">
        <p class="footer-brand">Qalibra</p>
        <p class="footer-note">Análisis cuantitativo y optimización operativa para la toma de decisiones empresariales.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  min-height: 100vh;
  background: #f6f9f8;
  color: #17312b;
}
.container {
  width: min(1180px, calc(100% - 48px));
  margin: 0 auto;
}
.landing-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(246, 249, 248, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #dbe7e3;
}
.header-inner {
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.brand-name {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: 1.7rem;
  font-weight: 700;
  color: #17312b;
  letter-spacing: -0.02em;
}
.header-nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.nav-link {
  color: #3f5a55;
  font-weight: 600;
  font-size: 0.92rem;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  text-decoration: none;
}
.nav-link:hover { color: #17312b; text-decoration: none; }
.nav-link-primary {
  background: #1f7a64;
  color: #fff;
}
.nav-link-primary:hover { background: #155a4a; color: #fff; }

.hero {
  position: relative;
  overflow: hidden;
  padding: 5.5rem 0 4.5rem;
  border-bottom: 1px solid #dbe7e3;
  background: linear-gradient(180deg, #f8fbfa 0%, #eef5f2 100%);
}
.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 10% 20%, rgba(31, 122, 100, 0.18) 0%, transparent 70%),
    radial-gradient(ellipse 45% 55% at 85% 25%, rgba(217, 164, 65, 0.16) 0%, transparent 70%),
    linear-gradient(135deg, rgba(31, 122, 100, 0.06) 0%, rgba(255,255,255,0) 45%, rgba(217, 164, 65, 0.06) 100%);
  pointer-events: none;
}
.hero-inner {
  position: relative;
  max-width: 860px;
}
.hero-kicker, .section-kicker {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #1f7a64;
  margin-bottom: 1rem;
}
.hero h1 {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: clamp(2rem, 4.8vw, 3.5rem);
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin: 0 0 1.25rem;
  max-width: 820px;
  color: #17312b;
}
.hero-lead {
  font-size: 1.08rem;
  line-height: 1.85;
  color: #4a6360;
  max-width: 760px;
  margin-bottom: 2rem;
}
.hero-actions {
  display: flex;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.section {
  padding: 4.5rem 0;
}
.section-soft {
  background: linear-gradient(180deg, #edf4f1 0%, #f6f9f8 100%);
  border-top: 1px solid #dbe7e3;
  border-bottom: 1px solid #dbe7e3;
}
.section-intro {
  max-width: 720px;
  margin-bottom: 2rem;
}
.section-intro h2, .panel-text h2, .closing h2 {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.35rem);
  line-height: 1.2;
  margin: 0 0 1rem;
  color: #17312b;
}
.section-lead, .panel-text p {
  font-size: 1rem;
  line-height: 1.85;
  color: #4a6360;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}
.feature-card {
  background: linear-gradient(180deg, #ffffff 0%, #f9fcfb 100%);
  border: 1px solid #d8e5e1;
  border-radius: 16px;
  padding: 1.75rem;
  box-shadow: 0 8px 24px rgba(23, 49, 43, 0.05);
}
.feature-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: linear-gradient(180deg, #eaf5f2 0%, #dfeeea 100%);
  color: #1f7a64;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.1rem;
}
.feature-card h3 {
  font-size: 1.1rem;
  margin: 0 0 0.65rem;
  color: #17312b;
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
}
.feature-card p {
  color: #56706b;
  line-height: 1.75;
  font-size: 0.94rem;
  margin: 0;
}

.two-col {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2.5rem;
  align-items: start;
}
.panel-text p { margin-bottom: 1rem; }
.check-list {
  list-style: none;
  padding: 0;
  margin: 1.25rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.check-list li {
  position: relative;
  padding-left: 1.4rem;
  color: #405b57;
  line-height: 1.7;
}
.check-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6rem;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #1f7a64;
}
.panel-card {
  background: linear-gradient(180deg, #1f6e5c 0%, #2a8672 100%);
  border-radius: 20px;
  padding: 1.25rem;
  box-shadow: 0 16px 36px rgba(23, 49, 43, 0.12);
}
.panel-card-inner {
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 14px;
  padding: 1.75rem;
  color: #f3f8f7;
}
.panel-card-label {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #cfe5de;
  margin-bottom: 0.75rem;
}
.panel-card-inner h3 {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: 1.6rem;
  margin: 0 0 0.75rem;
  color: #fff;
}
.panel-card-text {
  color: #dcebe7;
  line-height: 1.75;
  margin-bottom: 1.5rem;
}
.mini-metrics { display: flex; flex-direction: column; gap: 0.75rem; }
.mini-metric {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 0;
  border-top: 1px solid rgba(255,255,255,0.16);
  font-size: 0.9rem;
}
.mini-metric-label { color: #cfe2dc; }
.mini-metric-value { color: #fff; font-weight: 600; text-align: right; }

.closing {
  max-width: 760px;
}
.closing .section-lead { margin-bottom: 1.5rem; }

.landing-footer {
  border-top: 1px solid #dbe7e3;
  padding: 2rem 0 2.5rem;
  background: #f3f7f6;
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  align-items: flex-start;
  flex-wrap: wrap;
}
.footer-brand {
  font-family: 'Space Grotesk', 'DM Sans', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #17312b;
}
.footer-note {
  color: #607472;
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 520px;
  margin: 0;
}

@media (max-width: 980px) {
  .feature-grid { grid-template-columns: 1fr; }
  .two-col { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .container { width: min(1180px, calc(100% - 32px)); }
  .hero { padding: 3.5rem 0 3rem; }
  .section { padding: 3rem 0; }
  .header-inner { flex-wrap: wrap; padding: 0.75rem 0; }
}
</style>
