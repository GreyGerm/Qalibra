import { createRouter, createWebHistory } from 'vue-router'
import { isAuthenticated } from '../services/authService'
import LandingView from '../views/LandingView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AppLayout from '../components/AppLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import ProjectEditorView from '../views/ProjectEditorView.vue'
import ResultsView from '../views/ResultsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'landing', component: LandingView, meta: { guest: true } },
    { path: '/login', name: 'login', component: LoginView, meta: { guest: true } },
    { path: '/register', name: 'register', component: RegisterView, meta: { guest: true } },
    {
      path: '/app',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'dashboard', component: DashboardView },
        { path: 'projects/new', name: 'project-new', component: ProjectEditorView },
        { path: 'projects/:id', name: 'project-edit', component: ProjectEditorView, props: true },
        { path: 'projects/:id/results', name: 'project-results', component: ResultsView, props: true }
      ]
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

router.beforeEach((to) => {
  const authed = isAuthenticated()
  if (to.meta.requiresAuth && !authed) return { name: 'login' }
  if (to.meta.guest && authed && to.name !== 'landing') return { name: 'dashboard' }
})

export default router
