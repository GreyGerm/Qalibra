import { mockProjects, getProjectById } from '../data/mockProjects'
import { getResultByProjectId } from '../data/mockResults'

const STORAGE_KEY = 'qalibra_projects'

function load() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProjects))
    return [...mockProjects]
  }
  try {
    return JSON.parse(raw)
  } catch {
    return [...mockProjects]
  }
}

function save(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

export function listProjects() {
  // Mock: reemplazar por GET /projects
  return load()
}

export function getProject(id) {
  // Mock: reemplazar por GET /projects/:id
  return load().find((p) => p.id === Number(id)) || getProjectById(id)
}

export function createProject(payload) {
  // Mock: reemplazar por POST /projects
  const projects = load()
  const nextId = Math.max(0, ...projects.map((p) => p.id)) + 1
  const project = {
    id: nextId,
    status: 'draft',
    createdAt: new Date().toISOString().slice(0, 10),
    updatedAt: new Date().toISOString().slice(0, 10),
    variables: [],
    constraints: [],
    ...payload
  }
  projects.unshift(project)
  save(projects)
  return project
}

export function updateProject(id, payload) {
  // Mock: reemplazar por PUT /projects/:id
  const projects = load()
  const idx = projects.findIndex((p) => p.id === Number(id))
  if (idx === -1) return null
  projects[idx] = { ...projects[idx], ...payload, updatedAt: new Date().toISOString().slice(0, 10) }
  save(projects)
  return projects[idx]
}

export function removeProject(id) {
  // Mock: reemplazar por DELETE /projects/:id
  const projects = load().filter((p) => p.id !== Number(id))
  save(projects)
}

export function getProjectResult(id) {
  // Mock: reemplazar por POST /projects/:id/solve
  return getResultByProjectId(id)
}
