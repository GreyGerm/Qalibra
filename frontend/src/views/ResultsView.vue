<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getProject } from '../services/projectService'
import { getResultByProjectId } from '../data/mockResults'

const props = defineProps({ id: { type: String, default: '' } })
const route = useRoute()
const projectId = computed(() => Number(props.id || route.params.id || 0))
const project = computed(() => getProject(projectId.value))
const result = computed(() => getResultByProjectId(projectId.value))

const activeTab = ref('summary')
const tabs = [
  { id: 'summary', label: 'Resumen' },
  { id: 'simplex', label: 'Método Simplex' },
  { id: 'duality', label: 'Dualidad' },
  { id: 'recommendations', label: 'Recomendaciones' }
]

function fmt(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '—'
  const num = Number(n)
  return Math.abs(num % 1) < 0.0001 ? String(Math.round(num)) : num.toFixed(2)
}
function fmtSigned(n) {
  const num = Number(n)
  if (Number.isNaN(num)) return '—'
  const s = num > 0 ? '+' : ''
  return s + fmt(num)
}
function actionLabel(action) {
  return { increase: 'Aumentar', decrease: 'Reducir', keep: 'Mantener' }[action] || 'Revisar'
}
function actionPill(action) {
  return { increase: 'pill-ok', decrease: 'pill-danger', keep: 'pill-muted' }[action] || 'pill-muted'
}
function impactLabel(impact) {
  return { positive: 'Efectivo', negative: 'Negativo', neutral: 'Poco efectivo' }[impact] || impact
}
function impactPill(impact) {
  return { positive: 'pill-ok', negative: 'pill-danger', neutral: 'pill-warn' }[impact] || 'pill-muted'
}
function statusLabel(status) {
  return status === 'binding' ? 'Activa (cuello de botella)' : 'No activa (holgura)'
}
</script>

<template>
  <div class="page" v-if="project">
    <div class="page-head">
      <div>
        <p class="eyebrow">Resultados del modelo</p>
        <h1>{{ project.name }}</h1>
        <p>Solución, análisis simplex, dualidad y recomendaciones basadas en los valores presentes de la empresa.</p>
      </div>
      <div class="page-actions actions-row">
        <router-link :to="`/app/projects/${project.id}`" class="btn btn-secondary">Editar proyecto</router-link>
        <router-link to="/app" class="btn btn-ghost">Volver al panel</router-link>
      </div>
    </div>

    <div v-if="!result" class="card no-result">
      <div class="no-result-inner">
        <div class="no-result-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M9 17H7A5 5 0 0 1 7 7h1m7 10h2a5 5 0 0 0 0-10h-1M8 12h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
        </div>
        <h2>Aún no hay resultados para este proyecto</h2>
        <p>Este proyecto no tiene una corrida de optimización de prueba. Abre el editor y usa “Resolver y ver resultados”, o selecciona uno de los proyectos de demostración (Planta Norte / Turnos de atención).</p>
        <router-link :to="`/app/projects/${project.id}`" class="btn btn-primary">Ir al editor</router-link>
      </div>
    </div>

    <template v-else>
      <div class="kpi-grid">
        <div class="card kpi">
          <p class="kpi-label">Estado</p>
          <p class="kpi-value good" style="font-size:1.35rem;">{{ result.status === 'optimal' ? 'Óptimo' : result.status }}</p>
          <p class="kpi-note">{{ result.message }}</p>
        </div>
        <div class="card kpi">
          <p class="kpi-label">Valor óptimo (Z)</p>
          <p class="kpi-value good">{{ fmt(result.optimalValue) }}</p>
          <p class="kpi-note">Objetivo: {{ result.objective === 'max' ? 'Maximizar' : 'Minimizar' }}</p>
        </div>
        <div class="card kpi">
          <p class="kpi-label">Iteraciones simplex</p>
          <p class="kpi-value">{{ result.iterations }}</p>
          <p class="kpi-note">Pasos hasta converger</p>
        </div>
        <div class="card kpi">
          <p class="kpi-label">Variables / Restricciones</p>
          <p class="kpi-value">{{ result.variableResults.length }} / {{ result.constraints.length }}</p>
          <p class="kpi-note">Elementos del modelo</p>
        </div>
      </div>

      <div class="tabs card">
        <button
          v-for="t in tabs" :key="t.id"
          class="tab"
          :class="{ active: activeTab === t.id }"
          @click="activeTab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- RESUMEN -->
      <div v-show="activeTab === 'summary'" class="tab-panel">
        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Comparación: valor presente vs. recomendado</h2>
              <p>Contraste entre lo que la empresa hace actualmente y lo que el modelo óptimo recomienda para cada variable.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Variable</th>
                  <th class="num">Valor presente</th>
                  <th class="num">Valor óptimo</th>
                  <th class="num">Diferencia</th>
                  <th class="num">% cambio</th>
                  <th>Recomendación</th>
                  <th>Motivo</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="v in result.variableResults" :key="v.name">
                  <td>
                    <div class="var-name">
                      <strong>{{ v.name }}</strong>
                      <span class="muted">{{ v.unit }}</span>
                    </div>
                  </td>
                  <td class="num">{{ fmt(v.currentValue) }}</td>
                  <td class="num"><strong>{{ fmt(v.optimalValue) }}</strong></td>
                  <td class="num" :class="v.delta > 0 ? 'val-pos' : v.delta < 0 ? 'val-neg' : ''">{{ fmtSigned(v.delta) }}</td>
                  <td class="num" :class="v.delta > 0 ? 'val-pos' : v.delta < 0 ? 'val-neg' : ''">{{ fmtSigned(v.deltaPercent) }}%</td>
                  <td><span class="pill" :class="actionPill(v.action)">{{ actionLabel(v.action) }}</span></td>
                  <td class="reason-cell">{{ v.reason }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Estado de restricciones (recursos)</h2>
              <p>Identifica cuellos de botella (restricciones activas) y recursos con holgura.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Restricción</th>
                  <th class="num">Disponible (RHS)</th>
                  <th class="num">Uso óptimo</th>
                  <th class="num">Holgura</th>
                  <th class="num">Precio sombra</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in result.constraints" :key="c.name">
                  <td>
                    <div class="var-name">
                      <strong>{{ c.name }}</strong>
                      <span class="muted">{{ c.unit }}</span>
                    </div>
                  </td>
                  <td class="num">{{ fmt(c.rhs) }}</td>
                  <td class="num">{{ fmt(c.used) }}</td>
                  <td class="num" :class="c.slack > 0 ? 'val-muted' : ''">{{ fmt(c.slack) }}</td>
                  <td class="num"><strong>{{ fmt(c.shadowPrice) }}</strong></td>
                  <td>
                    <span class="pill" :class="c.status === 'binding' ? 'pill-warn' : 'pill-muted'">
                      {{ statusLabel(c.status) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <!-- SIMPLEX -->
      <div v-show="activeTab === 'simplex'" class="tab-panel">
        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Método Simplex</h2>
              <p>{{ result.simplex.method }}. Se muestran las tablas por iteración hasta alcanzar la condición de optimalidad.</p>
            </div>
            <span class="pill pill-brand">{{ result.simplex.iterations.length }} iteración(es)</span>
          </div>

          <div class="iterations">
            <article v-for="it in result.simplex.iterations" :key="it.iteration" class="iteration">
              <div class="iteration-head">
                <div class="iteration-title">
                  <span class="iteration-badge">{{ it.iteration }}</span>
                  <div>
                    <h3>{{ it.label }}</h3>
                    <p class="muted">Base: {{ it.basic.join(', ') }}</p>
                  </div>
                </div>
                <div class="iteration-meta" v-if="it.entering || it.leaving">
                  <span v-if="it.entering" class="meta-chip in">Entra: {{ it.entering }}</span>
                  <span v-if="it.leaving" class="meta-chip out">Sale: {{ it.leaving }}</span>
                </div>
              </div>

              <div class="table-wrap">
                <table class="data-table simplex-table">
                  <thead>
                    <tr>
                      <th>Base</th>
                      <th v-for="col in it.columns" :key="col" class="num">{{ col }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in it.rows" :key="row.base" :class="{ 'z-row': row.isObjective }">
                      <td class="base-cell">{{ row.base }}</td>
                      <td v-for="(val, idx) in row.values" :key="idx" class="num" :class="{ 'pivot-hint': !row.isObjective && it.entering && it.columns[idx] === it.entering }">
                        {{ fmt(val) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="iteration-note">
                <span class="note-label">Interpretación:</span> {{ it.note }}
              </p>
            </article>
          </div>
        </section>
      </div>

      <!-- DUALIDAD -->
      <div v-show="activeTab === 'duality'" class="tab-panel">
        <div class="duality-grid">
          <section class="card panel">
            <div class="panel-head">
              <div>
                <h2>Problema primal</h2>
                <p>Formulación original del modelo.</p>
              </div>
              <span class="pill pill-brand">{{ result.duality.primalObjective === 'max' ? 'Maximización' : 'Minimización' }}</span>
            </div>
            <div class="formula-block">
              <p class="formula-label">Función objetivo</p>
              <p class="formula">{{ result.duality.primal.objective }}</p>
            </div>
            <div class="formula-block">
              <p class="formula-label">Sujeto a</p>
              <ul class="formula-list">
                <li v-for="(c, i) in result.duality.primal.constraints" :key="i">{{ c }}</li>
              </ul>
            </div>
          </section>

          <section class="card panel">
            <div class="panel-head">
              <div>
                <h2>Problema dual</h2>
                <p>Formulación dual asociada (precios sombra).</p>
              </div>
              <span class="pill pill-warn">{{ result.duality.dualObjective === 'min' ? 'Minimización' : 'Maximización' }}</span>
            </div>
            <div class="formula-block">
              <p class="formula-label">Función objetivo</p>
              <p class="formula">{{ result.duality.dual.objective }}</p>
            </div>
            <div class="formula-block">
              <p class="formula-label">Sujeto a</p>
              <ul class="formula-list">
                <li v-for="(c, i) in result.duality.dual.constraints" :key="i">{{ c }}</li>
              </ul>
            </div>
          </section>
        </div>

        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Precios sombra (variables duales)</h2>
              <p>Indican cuánto mejora el valor óptimo si se incrementa en una unidad el recurso correspondiente.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Variable dual</th>
                  <th>Restricción asociada</th>
                  <th class="num">Valor (precio sombra)</th>
                  <th>Interpretación</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sp in result.duality.shadowPrices" :key="sp.variable">
                  <td><strong class="mono">{{ sp.variable }}</strong></td>
                  <td>{{ sp.constraint }}</td>
                  <td class="num"><strong class="val-brand">{{ fmt(sp.value) }}</strong></td>
                  <td class="reason-cell">{{ sp.meaning }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="interpretation-box">
            <p class="interpretation-label">Interpretación económica</p>
            <p>{{ result.duality.economicInterpretation }}</p>
          </div>
        </section>
      </div>

      <!-- RECOMENDACIONES -->
      <div v-show="activeTab === 'recommendations'" class="tab-panel">
        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Recomendaciones por variable</h2>
              <p>Acción sugerida para cada variable de decisión comparando el valor presente con el óptimo.</p>
            </div>
          </div>
          <div class="rec-list">
            <article v-for="v in result.variableResults" :key="v.name" class="rec-item">
              <div class="rec-icon" :class="'rec-' + v.action" aria-hidden="true">
                <svg v-if="v.action === 'increase'" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 19V5m0 0-5 5m5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                <svg v-else-if="v.action === 'decrease'" viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 5v14m0 0-5-5m5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              </div>
              <div class="rec-body">
                <div class="rec-top">
                  <div>
                    <h3>{{ v.name }}</h3>
                    <p class="rec-meta">Presente: <strong>{{ fmt(v.currentValue) }}</strong> {{ v.unit }} → Óptimo: <strong>{{ fmt(v.optimalValue) }}</strong> {{ v.unit }} ({{ fmtSigned(v.delta) }})</p>
                  </div>
                  <span class="pill" :class="actionPill(v.action)">{{ actionLabel(v.action) }}</span>
                </div>
                <p class="rec-reason">{{ v.reason }}</p>
              </div>
            </article>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Impacto en servicios y recursos</h2>
              <p>Qué acciones serían más efectivas o negativas según el modelo (precios sombra, holguras y variación respecto al óptimo).</p>
            </div>
          </div>
          <div class="impact-list">
            <div v-for="(item, idx) in result.serviceImpact" :key="idx" class="impact-item">
              <div class="impact-main">
                <div class="impact-top">
                  <span class="impact-label">{{ item.label }}</span>
                  <span class="pill" :class="impactPill(item.impact)">{{ impactLabel(item.impact) }}</span>
                </div>
                <p class="impact-detail">{{ item.detail }}</p>
                <div class="impact-bar-track" aria-hidden="true">
                  <div class="impact-bar" :class="'bar-' + item.impact" :style="{ width: item.score + '%' }"></div>
                </div>
              </div>
              <div class="impact-score">{{ item.score }}<span>/100</span></div>
            </div>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-head">
            <div>
              <h2>Recomendaciones por recurso</h2>
              <p>Lectura operativa de cada restricción según su holgura y precio sombra.</p>
            </div>
          </div>
          <div class="resource-recs">
            <div v-for="c in result.constraints" :key="c.name" class="resource-rec">
              <div class="resource-rec-head">
                <strong>{{ c.name }}</strong>
                <span class="pill" :class="c.status === 'binding' ? 'pill-warn' : 'pill-muted'">
                  {{ c.status === 'binding' ? 'Crítico' : 'Con holgura' }}
                </span>
              </div>
              <p>{{ c.recommendation }}</p>
            </div>
          </div>
        </section>
      </div>
    </template>
  </div>

  <div v-else class="page">
    <div class="card no-result"><div class="no-result-inner"><h2>Proyecto no encontrado</h2><p>El proyecto solicitado no existe en los datos de prueba.</p><router-link to="/app" class="btn btn-primary">Ir al panel</router-link></div></div>
  </div>
</template>

<style scoped>
.actions-row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }
.no-result { padding: 2rem; }
.no-result-inner { max-width: 640px; margin: 1rem auto; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.8rem; }
.no-result-icon { width: 64px; height: 64px; border-radius: 16px; background: var(--brand-soft); color: var(--brand); display: flex; align-items: center; justify-content: center; margin-bottom: 0.5rem; }
.no-result-inner h2 { font-size: 1.35rem; }
.no-result-inner p { color: var(--ink-muted); line-height: 1.7; margin-bottom: 0.5rem; }

.tabs {
  margin-top: 1.5rem;
  padding: 0.4rem;
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
}
.tab {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.88rem;
  color: var(--ink-muted);
  transition: all var(--transition);
}
.tab:hover { color: var(--ink); background: #f6f9f8; }
.tab.active { background: var(--brand-soft); color: var(--brand-dark); }
.tab-panel { margin-top: 1rem; display: flex; flex-direction: column; gap: 1.25rem; }

.panel { padding: 1.25rem; }
.panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
.panel-head h2 { font-size: 1.1rem; margin-bottom: 0.2rem; }
.panel-head p { color: var(--ink-muted); font-size: 0.86rem; max-width: 760px; }

.var-name { display: flex; flex-direction: column; gap: 0.1rem; }
.var-name .muted { font-size: 0.78rem; }
.reason-cell { min-width: 260px; color: #4a5f5b; font-size: 0.86rem; line-height: 1.6; }
.val-pos { color: #1f7a5c; font-weight: 700; }
.val-neg { color: #b45445; font-weight: 700; }
.val-muted { color: #7a8d89; }
.val-brand { color: var(--brand); }

/* simplex */
.iterations { display: flex; flex-direction: column; gap: 1.25rem; }
.iteration { padding: 1rem; border: 1px solid #e6eeeb; border-radius: 12px; background: #fbfdfc; }
.iteration-head { display: flex; justify-content: space-between; gap: 1rem; align-items: flex-start; margin-bottom: 0.9rem; flex-wrap: wrap; }
.iteration-title { display: flex; gap: 0.85rem; align-items: flex-start; }
.iteration-badge {
  width: 32px; height: 32px; border-radius: 9px; background: var(--brand-soft); color: var(--brand-dark);
  display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.84rem; flex-shrink: 0;
}
.iteration-title h3 { font-size: 0.98rem; margin-bottom: 0.15rem; }
.iteration-meta { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.meta-chip { padding: 0.3rem 0.65rem; border-radius: 8px; font-size: 0.75rem; font-weight: 700; }
.meta-chip.in { background: #e8f5f1; color: #1f6a53; }
.meta-chip.out { background: #fbf2e3; color: #8a6820; }
.simplex-table .base-cell { font-weight: 700; color: var(--ink); }
.simplex-table .z-row td { background: #f6faf8; font-weight: 700; color: var(--brand-dark); }
.simplex-table .pivot-hint { background: #f0f8f5; }
.iteration-note { margin-top: 0.85rem; font-size: 0.84rem; color: #526764; line-height: 1.65; }
.note-label { font-weight: 700; color: var(--ink); }

/* duality */
.duality-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
.formula-block { margin-bottom: 1rem; }
.formula-block:last-child { margin-bottom: 0; }
.formula-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #6a7f7a; margin-bottom: 0.5rem; }
.formula {
  font-family: ui-monospace, 'SF Mono', monospace; font-size: 0.95rem; color: var(--ink);
  background: #f7faf9; border: 1px solid #e6eeeb; padding: 0.85rem 1rem; border-radius: 10px;
}
.formula-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.45rem; }
.formula-list li {
  font-family: ui-monospace, 'SF Mono', monospace; font-size: 0.86rem; color: #3f5954;
  padding: 0.65rem 0.9rem; background: #f7faf9; border: 1px solid #e6eeeb; border-radius: 8px;
}
.mono { font-family: ui-monospace, 'SF Mono', monospace; }
.interpretation-box { margin-top: 1rem; padding: 1rem 1.1rem; background: #f6faf8; border: 1px solid #dbeae5; border-radius: 12px; }
.interpretation-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--brand-dark); margin-bottom: 0.4rem; }
.interpretation-box p:last-child { color: #3f5a55; line-height: 1.7; font-size: 0.92rem; }

/* recommendations */
.rec-list { display: flex; flex-direction: column; gap: 0.85rem; }
.rec-item { display: flex; gap: 1rem; padding: 1rem; border: 1px solid #e7eeec; border-radius: 12px; background: #fbfdfc; }
.rec-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.rec-increase { background: #e8f5f1; color: #1f7a5c; }
.rec-decrease { background: #fdebea; color: #b45445; }
.rec-keep { background: #f0f4f3; color: #607370; }
.rec-body { flex: 1; min-width: 0; }
.rec-top { display: flex; justify-content: space-between; gap: 1rem; align-items: flex-start; margin-bottom: 0.4rem; flex-wrap: wrap; }
.rec-top h3 { font-size: 1rem; margin-bottom: 0.2rem; }
.rec-meta { font-size: 0.84rem; color: var(--ink-muted); }
.rec-meta strong { color: var(--ink); }
.rec-reason { color: #4a5f5b; font-size: 0.88rem; line-height: 1.65; }

.impact-list { display: flex; flex-direction: column; gap: 1rem; }
.impact-item { display: flex; gap: 1rem; align-items: flex-start; padding: 0.25rem 0; }
.impact-main { flex: 1; min-width: 0; }
.impact-top { display: flex; justify-content: space-between; gap: 1rem; align-items: center; margin-bottom: 0.3rem; flex-wrap: wrap; }
.impact-label { font-weight: 600; font-size: 0.92rem; color: var(--ink); }
.impact-detail { font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 0.6rem; line-height: 1.55; }
.impact-bar-track { height: 8px; background: #edf2f0; border-radius: 999px; overflow: hidden; }
.impact-bar { height: 100%; border-radius: 999px; transition: width 0.4s ease; }
.bar-positive { background: linear-gradient(90deg, #5fb79f, #2f8f72); }
.bar-negative { background: linear-gradient(90deg, #e3a096, #c85d4a); }
.bar-neutral { background: linear-gradient(90deg, #e6d59a, #d2b055); }
.impact-score { font-family: 'Space Grotesk', sans-serif; font-weight: 700; color: var(--ink); font-size: 1rem; white-space: nowrap; padding-top: 0.2rem; min-width: 52px; text-align: right; }
.impact-score span { color: #8a9a96; font-size: 0.78rem; font-weight: 500; }

.resource-recs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.resource-rec { padding: 1rem; border: 1px solid #e7eeec; border-radius: 12px; background: #fbfdfc; }
.resource-rec-head { display: flex; justify-content: space-between; gap: 0.75rem; align-items: center; margin-bottom: 0.55rem; flex-wrap: wrap; }
.resource-rec p { font-size: 0.86rem; color: #4a5f5b; line-height: 1.65; }

@media (max-width: 1000px) {
  .duality-grid { grid-template-columns: 1fr; }
  .resource-recs { grid-template-columns: 1fr; }
}
@media (max-width: 700px) {
  .rec-item { flex-direction: column; }
  .impact-item { flex-direction: column; gap: 0.35rem; }
  .impact-score { text-align: left; }
}
</style>
