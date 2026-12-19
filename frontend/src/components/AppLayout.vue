<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getSession, logout } from '../services/authService'

const route = useRoute()
const router = useRouter()
const session = computed(() => getSession())

const nav = [
  { to: '/app', label: 'Proyectos', name: 'dashboard', icon: 'grid' },
  { to: '/app/projects/new', label: 'Nuevo proyecto', name: 'project-new', icon: 'plus' }
]

function isActive(item) {
  if (item.name === 'dashboard') return route.name === 'dashboard'
  return route.name === item.name
}

function handleLogout() {
  logout()
  router.push('/login')
}

const initials = computed(() => {
  const name = session.value?.user?.name || 'U'
  return name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase()
})
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-top">
        <router-link class="brand" to="/app">
          <span class="brand-name">Qalibra</span>
        </router-link>

        <p class="sidebar-caption">Análisis cuantitativo</p>

        <nav class="nav">
          <router-link
            v-for="item in nav"
            :key="item.name"
            :to="item.to"
            class="nav-item"
            :class="{ active: isActive(item) }"
          >
            <span class="nav-icon" aria-hidden="true">
              <svg v-if="item.icon === 'grid'" viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" stroke="currentColor" stroke-width="1.6"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </span>
            <span>{{ item.label }}</span>
          </router-link>
        </nav>
      </div>

      <div class="sidebar-bottom">
        <div class="workspace-card">
          <p class="workspace-label">Espacio</p>
          <p class="workspace-name">{{ session?.user?.company || 'Mi empresa' }}</p>
        </div>
        <div class="user-row">
          <div class="avatar" aria-hidden="true">{{ initials }}</div>
          <div class="user-meta">
            <p class="user-name">{{ session?.user?.name || 'Usuario' }}</p>
            <p class="user-email">{{ session?.user?.email || '' }}</p>
          </div>
          <button class="logout-btn" @click="handleLogout" title="Cerrar sesión" aria-label="Cerrar sesión">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </aside>

    <div class="main-wrap">
      <header class="topbar">
        <div class="topbar-left">
          <p class="topbar-breadcrumb">
            <span class="crumb-root">Qalibra</span>
            <span class="crumb-sep">/</span>
            <span class="crumb-current">{{ route.name === 'dashboard' ? 'Proyectos' : route.name === 'project-new' ? 'Nuevo proyecto' : route.name === 'project-results' ? 'Resultados' : 'Editor de proyecto' }}</span>
          </p>
        </div>
        <div class="topbar-right">
          <span class="workspace-pill">{{ session?.user?.company || 'Espacio de trabajo' }}</span>
        </div>
      </header>

      <main class="page-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
}
.sidebar {
  background: #fbfdfc;
  border-right: 1px solid var(--line);
  padding: 1.5rem 1.1rem 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  position: sticky;
  top: 0;
  height: 100vh;
}
.brand {
  display: inline-block;
  color: var(--ink);
  text-decoration: none;
  margin-bottom: 0.35rem;
}
.brand-name {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.sidebar-caption {
  color: var(--ink-muted);
  font-size: 0.82rem;
  margin: 0 0 1.6rem 0.1rem;
}
.nav { display: flex; flex-direction: column; gap: 0.35rem; }
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 0.9rem;
  border-radius: 10px;
  color: #49605a;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
}
.nav-item:hover { background: #f0f6f4; color: var(--ink); text-decoration: none; }
.nav-item.active {
  background: var(--brand-soft);
  color: var(--brand-dark);
}
.nav-icon { display: flex; color: inherit; opacity: 0.9; }

.sidebar-bottom { display: flex; flex-direction: column; gap: 1rem; }
.workspace-card {
  padding: 0.9rem 1rem;
  background: #f3f8f6;
  border: 1px solid #e3ece9;
  border-radius: 12px;
}
.workspace-label {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  margin-bottom: 0.25rem;
}
.workspace-name { font-weight: 600; font-size: 0.9rem; color: var(--ink); }
.user-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.25rem;
}
.avatar {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #e6efe9;
  color: var(--brand-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.78rem;
  flex-shrink: 0;
}
.user-meta { min-width: 0; flex: 1; }
.user-name {
  font-size: 0.86rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-email {
  font-size: 0.74rem;
  color: var(--ink-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.logout-btn {
  color: #7a8d89;
  padding: 0.5rem;
  border-radius: 8px;
  display: flex;
}
.logout-btn:hover { background: #f6ecea; color: #b45445; }

.main-wrap { min-width: 0; display: flex; flex-direction: column; }
.topbar {
  height: 68px;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #e3ece9;
  background: rgba(247, 250, 249, 0.9);
  position: sticky;
  top: 0;
  z-index: 5;
}
.topbar-breadcrumb { font-size: 0.88rem; color: var(--ink-muted); }
.crumb-root { color: #6a7f7a; }
.crumb-sep { margin: 0 0.5rem; color: #a8b8b4; }
.crumb-current { color: var(--ink); font-weight: 600; }
.workspace-pill {
  display: inline-flex;
  align-items: center;
  font-size: 0.76rem;
  font-weight: 600;
  color: #5f7470;
  background: #fff;
  border: 1px solid var(--line);
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
}
.page-content { padding: 2rem; flex: 1; }

@media (max-width: 980px) {
  .app-shell { grid-template-columns: 1fr; }
  .sidebar {
    position: static;
    height: auto;
    border-right: none;
    border-bottom: 1px solid var(--line);
    padding: 1rem 1.25rem;
  }
  .nav { flex-direction: row; flex-wrap: wrap; }
  .sidebar-bottom { flex-direction: row; align-items: center; justify-content: space-between; flex-wrap: wrap; }
  .workspace-card { display: none; }
  .topbar { padding: 0 1.25rem; }
  .page-content { padding: 1.25rem; }
}
@media (max-width: 600px) {
  .topbar-right { display: none; }
  .user-email { display: none; }
}
</style>
