<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { listProjects, removeProject } from '../services/projectService'

const router = useRouter()
const query = ref('')
const projects = ref(listProjects())
const activeTab = ref('todos')

const tabs = [
  { id: 'todos', label: 'Todos' },
  { id: 'optimized', label: 'Optimizados' },
  { id: 'draft', label: 'Borradores' }
]

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return projects.value.filter(p => {
    const matchTab = activeTab.value === 'todos' ? true
      : activeTab.value === 'optimized' ? p.status === 'optimized'
      : p.status !== 'optimized'
    const matchQuery = !q || [p.name, p.description, p.objective].some(v => (v || '').toLowerCase().includes(q))
    return matchTab && matchQuery
  })
})

function countByTab(id) {
  if (id === 'todos') return projects.value.length
  if (id === 'optimized') return projects.value.filter(p => p.status === 'optimized').length
  return projects.value.filter(p => p.status !== 'optimized').length
}

function statusLabel(status) {
  return status === 'optimized' ? 'Optimizado' : 'Borrador'
}
function statusClass(status) {
  return status === 'optimized' ? 'pill-ok' : 'pill-warn'
}
function objectiveLabel(obj) {
  return obj === 'max' ? 'Maximizar' : 'Minimizar'
}
function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
}

function openProject(p) { router.push(`/app/projects/${p.id}`) }
function openResults(p) { router.push(`/app/projects/${p.id}/results`) }

function handleDelete(p) {
  const ok = window.confirm(`¿Eliminar el proyecto "${p.name}"?`)
  if (!ok) return
  removeProject(p.id)
  projects.value = listProjects()
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <div>
        <p class="eyebrow">Panel principal</p>
        <h1>Proyectos</h1>
        <p>Gestiona los modelos de optimización de tu empresa y consulta las recomendaciones generadas para cada escenario.</p>
      </div>
      <div class="page-actions">
        <router-link to="/app/projects/new" class="btn btn-primary">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          Nuevo proyecto
        </router-link>
      </div>
    </div>

    <div class="card workspace-card-main">
      <div class="card-top">
        <div class="tabs">
          <button
            v-for="t in tabs"
            :key="t.id"
            class="tab"
            :class="{ active: activeTab === t.id }"
            @click="activeTab = t.id"
          >
            <span class="tab-label">{{ t.label }}</span>
            <span class="tab-count">{{ countByTab(t.id) }}</span>
          </button>
        </div>

        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
          <input v-model="query" type="search" class="search-input" placeholder="Buscar proyecto..." />
        </div>
      </div>

      <div v-if="projects.length === 0" class="empty-wrap">
        <div class="empty-state">
          <div class="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
              <path d="M9 13h6m-3-3v6M5 4h10l4 4v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </div>
          <strong>Aún no has creado proyectos</strong>
          <p>Crea tu primer proyecto para definir variables, restricciones y obtener recomendaciones de optimización.</p>
          <div style="margin-top: 1.25rem;">
            <router-link to="/app/projects/new" class="btn btn-primary">Crear proyecto</router-link>
          </div>
        </div>
      </div>

      <div v-else-if="filtered.length === 0" class="empty-wrap">
        <div class="empty-state">
          <strong>No se encontraron proyectos</strong>
          <p>No hay proyectos que coincidan con la búsqueda o el filtro seleccionado.</p>
        </div>
      </div>

      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Proyecto</th>
              <th>Objetivo</th>
              <th>Variables</th>
              <th>Restricciones</th>
              <th>Estado</th>
              <th>Actualizado</th>
              <th class="actions-col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in filtered" :key="p.id" class="row-click" @click="openProject(p)">
              <td>
                <div class="project-name-cell">
                  <span class="project-name">{{ p.name }}</span>
                  <span class="project-desc">{{ p.description }}</span>
                </div>
              </td>
              <td>
                <span class="objective-chip" :class="p.objective === 'max' ? 'obj-max' : 'obj-min'">
                  {{ objectiveLabel(p.objective) }}
                </span>
              </td>
              <td class="num">{{ p.variables?.length || 0 }}</td>
              <td class="num">{{ p.constraints?.length || 0 }}</td>
              <td><span class="pill" :class="statusClass(p.status)">{{ statusLabel(p.status) }}</span></td>
              <td class="muted">{{ formatDate(p.updatedAt) }}</td>
              <td class="actions-col" @click.stop>
                <div class="row-actions">
                  <button class="btn btn-ghost btn-sm" @click="openProject(p)">Editar</button>
                  <button class="btn btn-secondary btn-sm" @click="openResults(p)">Resultados</button>
                  <button class="icon-btn danger" title="Eliminar" aria-label="Eliminar" @click="handleDelete(p)">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.workspace-card-main { padding: 0; overflow: hidden; }
.card-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem 0;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.tabs {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}
.tab {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 0.9rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #607472;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  background: transparent;
}
.tab:hover { color: var(--ink); }
.tab.active {
  color: var(--brand-dark);
  border-bottom-color: var(--brand);
}
.tab-count {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background: #eef3f1;
  color: #5f7470;
  line-height: 1.4;
}
.tab.active .tab-count {
  background: var(--brand-soft);
  color: var(--brand-dark);
}
.search-wrap { position: relative; width: min(320px, 100%); padding-bottom: 0.85rem; }
.search-icon { position: absolute; left: 0.85rem; top: calc(50% - 0.425rem); transform: translateY(-50%); color: #7a8e89; pointer-events: none; }
.search-input { padding-left: 2.5rem; }

.empty-wrap { padding: 2rem 1.25rem 2.25rem; }
.empty-state { padding: 3rem 1.5rem; }
.empty-icon {
  width: 58px; height: 58px; border-radius: 14px;
  background: #eef5f2; color: var(--brand);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1rem;
}
.empty-state p { margin-top: 0.35rem; max-width: 420px; margin-left: auto; margin-right: auto; line-height: 1.7; }

.row-click { cursor: pointer; }
.project-name-cell { display: flex; flex-direction: column; gap: 0.2rem; min-width: 260px; }
.project-name { font-weight: 600; color: var(--ink); }
.project-desc {
  font-size: 0.8rem; color: var(--ink-muted);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  max-width: 520px; line-height: 1.45;
}
.objective-chip {
  display: inline-block; padding: 0.28rem 0.6rem; border-radius: 8px;
  font-size: 0.78rem; font-weight: 600; white-space: nowrap;
}
.obj-max { background: #ecf6f2; color: #1f6a53; }
.obj-min { background: #f5f1e8; color: #7a5e1a; }
.actions-col { white-space: nowrap; }
.row-actions { display: flex; align-items: center; gap: 0.35rem; justify-content: flex-end; }
.icon-btn {
  width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: 8px; color: #7a8d89; border: 1px solid transparent; background: transparent;
}
.icon-btn:hover { background: #f6ecea; color: #b45445; border-color: #f2deda; }

@media (max-width: 900px) {
  .project-name-cell { min-width: 200px; }
  .card-top { align-items: flex-start; }
  .search-wrap { width: 100%; padding-bottom: 1rem; }
}
</style>
