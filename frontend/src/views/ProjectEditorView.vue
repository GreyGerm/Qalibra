<script setup>
import { computed, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { createProject, getProject, updateProject } from '../services/projectService'

const props = defineProps({ id: { type: String, default: '' } })
const route = useRoute()
const router = useRouter()

const isNew = computed(() => !props.id && route.name === 'project-new')
const projectId = computed(() => Number(props.id || route.params.id || 0))

function emptyVariable() {
  return { id: Date.now() + Math.random(), name: '', unit: 'unidades', coefficient: 0, currentValue: 0 }
}
function emptyConstraint(varCount = 2) {
  return { id: Date.now() + Math.random(), name: '', coefficients: Array(varCount).fill(0), operator: '<=', rhs: 0, unit: 'unidades' }
}

const form = reactive({
  name: '',
  description: '',
  objective: 'max',
  status: 'draft',
  variables: [emptyVariable(), emptyVariable()],
  constraints: [emptyConstraint(2)]
})

const notice = reactive({ type: '', text: '' })

function load() {
  notice.text = ''
  if (isNew.value) {
    form.name = ''
    form.description = ''
    form.objective = 'max'
    form.status = 'draft'
    form.variables = [
      { id: 1, name: 'Producto A', unit: 'unidades', coefficient: 0, currentValue: 0 },
      { id: 2, name: 'Producto B', unit: 'unidades', coefficient: 0, currentValue: 0 }
    ]
    form.constraints = [
      { id: 1, name: 'Recurso 1', coefficients: [0, 0], operator: '<=', rhs: 0, unit: 'unidades' }
    ]
    return
  }
  const p = getProject(projectId.value)
  if (!p) {
    notice.type = 'error'
    notice.text = 'No se encontró el proyecto solicitado.'
    return
  }
  form.name = p.name
  form.description = p.description || ''
  form.objective = p.objective || 'max'
  form.status = p.status || 'draft'
  form.variables = (p.variables || []).map(v => ({ ...v }))
  form.constraints = (p.constraints || []).map(c => ({ ...c, coefficients: [...(c.coefficients || [])] }))
  syncConstraintCoefficients()
}

function syncConstraintCoefficients() {
  const n = form.variables.length
  form.constraints.forEach(c => {
    const current = Array.isArray(c.coefficients) ? [...c.coefficients] : []
    if (current.length < n) {
      while (current.length < n) current.push(0)
    } else if (current.length > n) {
      current.length = n
    }
    c.coefficients = current
  })
}

watch(() => form.variables.length, () => syncConstraintCoefficients())
watch(() => [route.name, route.params.id], () => load(), { immediate: true })

function addVariable() {
  form.variables.push(emptyVariable())
  syncConstraintCoefficients()
}
function removeVariable(index) {
  if (form.variables.length <= 1) return
  form.variables.splice(index, 1)
  syncConstraintCoefficients()
}
function addConstraint() {
  form.constraints.push(emptyConstraint(form.variables.length))
}
function removeConstraint(index) {
  if (form.constraints.length <= 1) return
  form.constraints.splice(index, 1)
}

function validate() {
  if (!form.name.trim()) return 'El nombre del proyecto es obligatorio.'
  if (form.variables.some(v => !v.name.trim())) return 'Todas las variables deben tener nombre.'
  if (form.constraints.some(c => !c.name.trim())) return 'Todas las restricciones deben tener nombre.'
  if (form.variables.length < 1) return 'Debe existir al menos una variable.'
  if (form.constraints.length < 1) return 'Debe existir al menos una restricción.'
  return ''
}

function buildPayload() {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    objective: form.objective,
    status: form.status,
    variables: form.variables.map((v, i) => ({
      id: v.id || i + 1,
      name: v.name.trim(),
      unit: v.unit || 'unidades',
      coefficient: Number(v.coefficient) || 0,
      currentValue: Number(v.currentValue) || 0
    })),
    constraints: form.constraints.map((c, i) => ({
      id: c.id || i + 1,
      name: c.name.trim(),
      coefficients: form.variables.map((_, idx) => Number(c.coefficients[idx]) || 0),
      operator: c.operator,
      rhs: Number(c.rhs) || 0,
      unit: c.unit || 'unidades'
    }))
  }
}

function saveProject() {
  const err = validate()
  if (err) { notice.type = 'error'; notice.text = err; return null }
  const payload = buildPayload()
  if (isNew.value) {
    const created = createProject(payload)
    notice.type = 'ok'
    notice.text = 'Proyecto creado correctamente.'
    return created
  }
  const updated = updateProject(projectId.value, payload)
  notice.type = 'ok'
  notice.text = 'Cambios guardados.'
  return updated
}

function handleSave() {
  const saved = saveProject()
  if (saved && isNew.value) {
    router.replace(`/app/projects/${saved.id}`)
  }
}

function handleSolve() {
  const saved = saveProject()
  const id = saved?.id || projectId.value
  if (!id) return
  // Mock: en la integración real esto llamará a POST /projects/:id/solve
  updateProject(id, { status: 'optimized' })
  router.push(`/app/projects/${id}/results`)
}

const objectiveHint = computed(() =>
  form.objective === 'max'
    ? 'Maximizar: busca la mayor utilidad/beneficio posible (ej. ganancias, producción, tickets resueltos).'
    : 'Minimizar: busca el menor costo/uso posible (ej. costos operativos, tiempos, desperdicio).'
)
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <p class="eyebrow">{{ isNew ? 'Nuevo modelo' : 'Editor de proyecto' }}</p>
        <h1>{{ isNew ? 'Crear proyecto' : (form.name || 'Proyecto') }}</h1>
        <p>Define el objetivo, las variables de decisión y las restricciones. Los datos se guardan localmente como prueba (aislados del backend).</p>
      </div>
      <div class="page-actions actions-row">
        <router-link to="/app" class="btn btn-secondary">Volver</router-link>
        <button class="btn btn-secondary" @click="handleSave">Guardar</button>
        <button class="btn btn-primary" @click="handleSolve">Resolver y ver resultados</button>
      </div>
    </div>

    <div v-if="notice.text" class="notice" :class="notice.type === 'error' ? 'notice-error' : 'notice-ok'">
      {{ notice.text }}
    </div>

    <div class="editor-grid">
      <section class="card panel">
        <div class="panel-head">
          <div>
            <h2>Información general</h2>
            <p>Datos base del modelo de optimización.</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="field field-span-2">
            <label for="pname">Nombre del proyecto</label>
            <input id="pname" v-model="form.name" type="text" placeholder="Ej. Mezcla de producción - Planta Norte" />
          </div>
          <div class="field">
            <label for="objective">Objetivo</label>
            <select id="objective" v-model="form.objective">
              <option value="max">Maximizar (utilidad / beneficio)</option>
              <option value="min">Minimizar (costo / uso)</option>
            </select>
            <span class="field-hint">{{ objectiveHint }}</span>
          </div>
          <div class="field">
            <label>Estado</label>
            <div class="status-display">
              <span class="pill" :class="form.status === 'optimized' ? 'pill-ok' : 'pill-warn'">
                {{ form.status === 'optimized' ? 'Optimizado' : 'Borrador' }}
              </span>
              <span class="field-hint">El estado cambia a "Optimizado" al resolver.</span>
            </div>
          </div>
          <div class="field field-span-2">
            <label for="pdesc">Descripción</label>
            <textarea id="pdesc" v-model="form.description" rows="3" placeholder="Describe brevemente el contexto operativo y qué se busca decidir."></textarea>
          </div>
        </div>
      </section>

      <section class="card panel">
        <div class="panel-head">
          <div>
            <h2>Variables de decisión</h2>
            <p>Define qué puede ajustar la empresa. El <strong>valor presente</strong> es el nivel actual real (se compara contra el óptimo).</p>
          </div>
          <button class="btn btn-secondary btn-sm" @click="addVariable">+ Agregar variable</button>
        </div>
        <div class="table-wrap">
          <table class="data-table editor-table">
            <thead>
              <tr>
                <th style="width:28%">Nombre</th>
                <th style="width:14%">Unidad</th>
                <th style="width:18%">Coeficiente objetivo</th>
                <th style="width:18%">Valor presente (empresa)</th>
                <th style="width:14%">Rol</th>
                <th style="width:8%"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(v, idx) in form.variables" :key="v.id">
                <td><input v-model="v.name" type="text" :placeholder="`Variable ${idx + 1}`" /></td>
                <td><input v-model="v.unit" type="text" placeholder="unidades" /></td>
                <td><input v-model.number="v.coefficient" type="number" step="any" placeholder="0" /></td>
                <td><input v-model.number="v.currentValue" type="number" step="any" min="0" placeholder="0" /></td>
                <td class="muted mono">x{{ idx + 1 }}</td>
                <td class="cell-action">
                  <button class="icon-btn danger" :disabled="form.variables.length <= 1" @click="removeVariable(idx)" title="Quitar variable" aria-label="Quitar variable">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="table-footnote">El coeficiente objetivo representa la ganancia (max) o costo (min) por unidad. El valor presente es el dato real actual de la empresa.</p>
      </section>

      <section class="card panel">
        <div class="panel-head">
          <div>
            <h2>Restricciones</h2>
            <p>Limites operativos reales: disponibilidad de recursos, capacidad, demanda mínima/máxima, presupuestos, etc.</p>
          </div>
          <button class="btn btn-secondary btn-sm" @click="addConstraint">+ Agregar restricción</button>
        </div>
        <div class="table-wrap">
          <table class="data-table editor-table constraints-table">
            <thead>
              <tr>
                <th class="sticky-col" style="min-width:180px">Restricción</th>
                <th v-for="(v, idx) in form.variables" :key="'h-'+idx" class="coef-col">
                  {{ v.name || `x${idx+1}` }} <span class="th-sub">(x{{ idx+1 }})</span>
                </th>
                <th style="min-width:110px">Tipo</th>
                <th style="min-width:120px">RHS (límite)</th>
                <th style="min-width:110px">Unidad</th>
                <th style="width:56px"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(c, cIdx) in form.constraints" :key="c.id">
                <td class="sticky-col"><input v-model="c.name" type="text" :placeholder="`Restricción ${cIdx + 1}`" /></td>
                <td v-for="(v, vIdx) in form.variables" :key="'c-'+cIdx+'-'+vIdx" class="coef-col">
                  <input v-model.number="c.coefficients[vIdx]" type="number" step="any" class="coef-input" placeholder="0" />
                </td>
                <td>
                  <select v-model="c.operator">
                    <option value="<=">&le; (máximo)</option>
                    <option value=">=">&ge; (mínimo)</option>
                    <option value="=">= (igual)</option>
                  </select>
                </td>
                <td><input v-model.number="c.rhs" type="number" step="any" placeholder="0" /></td>
                <td><input v-model="c.unit" type="text" placeholder="unidades" /></td>
                <td class="cell-action">
                  <button class="icon-btn danger" :disabled="form.constraints.length <= 1" @click="removeConstraint(cIdx)" title="Quitar restricción" aria-label="Quitar restricción">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="table-footnote">Cada coeficiente indica cuánto consume/aporta la variable a esa restricción. RHS es el valor disponible o la meta requerida.</p>
      </section>
    </div>

    <div class="bottom-actions">
      <p class="muted">Consejo: guarda antes de resolver. El botón "Resolver" usa datos de prueba del frontend hasta conectar el backend.</p>
      <div class="actions-row">
        <button class="btn btn-secondary" @click="handleSave">Guardar cambios</button>
        <button class="btn btn-primary" @click="handleSolve">Resolver y ver resultados</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.actions-row { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; }
.notice {
  padding: 0.9rem 1rem; border-radius: 10px; margin-bottom: 1rem; font-size: 0.9rem; border: 1px solid transparent;
}
.notice-ok { background: var(--ok-soft); color: #1f6a53; border-color: #cfe8de; }
.notice-error { background: var(--danger-soft); color: #a84435; border-color: #f2d3ce; }
.editor-grid { display: flex; flex-direction: column; gap: 1.25rem; }
.panel { padding: 1.25rem; }
.panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
.panel-head h2 { font-size: 1.1rem; margin-bottom: 0.2rem; }
.panel-head p { color: var(--ink-muted); font-size: 0.86rem; max-width: 760px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.field-span-2 { grid-column: span 2; }
.status-display { display: flex; flex-direction: column; gap: 0.5rem; align-items: flex-start; padding-top: 0.25rem; }
.editor-table td, .editor-table th { padding: 0.65rem 0.6rem; }
.editor-table input, .editor-table select { padding: 0.6rem 0.7rem; font-size: 0.86rem; }
.coef-col { min-width: 110px; }
.coef-input { text-align: right; }
.th-sub { color: #8a9a96; font-weight: 500; }
.mono { font-family: ui-monospace, 'SF Mono', monospace; font-size: 0.82rem; }
.cell-action { text-align: center; width: 56px; }
.icon-btn {
  width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 8px; color: #7a8d89; border: 1px solid transparent; transition: all var(--transition);
}
.icon-btn:hover:not(:disabled) { background: #f6ecea; color: #b45445; border-color: #f2deda; }
.icon-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.table-footnote { margin-top: 0.85rem; font-size: 0.8rem; color: var(--ink-muted); }
.bottom-actions {
  margin-top: 1.5rem; padding: 1rem 0; display: flex; justify-content: space-between; gap: 1rem; align-items: center; flex-wrap: wrap;
}
@media (max-width: 900px) {
  .form-grid { grid-template-columns: 1fr; }
  .field-span-2 { grid-column: span 1; }
}
</style>
