export const mockProjects = [
  {
    id: 1,
    name: 'Mezcla de producción - Planta Norte',
    description: 'Optimizar la mezcla de dos líneas de producto para maximizar la utilidad mensual respetando capacidad de mano de obra, materia prima y almacenamiento.',
    objective: 'max',
    status: 'optimized',
    updatedAt: '2026-04-08',
    createdAt: '2026-03-20',
    variables: [
      { id: 1, name: 'Producto A', unit: 'lotes', coefficient: 40, currentValue: 20 },
      { id: 2, name: 'Producto B', unit: 'lotes', coefficient: 30, currentValue: 30 }
    ],
    constraints: [
      { id: 1, name: 'Mano de obra', coefficients: [2, 1], operator: '<=', rhs: 100, unit: 'horas' },
      { id: 2, name: 'Materia prima', coefficients: [1, 1], operator: '<=', rhs: 80, unit: 'kg' },
      { id: 3, name: 'Demanda máxima B', coefficients: [0, 1], operator: '<=', rhs: 40, unit: 'lotes' }
    ]
  },
  {
    id: 2,
    name: 'Plan de servicios logísticos',
    description: 'Minimizar el costo operativo semanal asignando horas entre servicio estándar y servicio express, cumpliendo contratos y capacidad.',
    objective: 'min',
    status: 'draft',
    updatedAt: '2026-04-10',
    createdAt: '2026-04-02',
    variables: [
      { id: 1, name: 'Servicio estándar', unit: 'horas', coefficient: 25, currentValue: 60 },
      { id: 2, name: 'Servicio express', unit: 'horas', coefficient: 45, currentValue: 20 },
      { id: 3, name: 'Soporte en sitio', unit: 'horas', coefficient: 30, currentValue: 15 }
    ],
    constraints: [
      { id: 1, name: 'Cobertura contractual', coefficients: [1, 1, 1], operator: '>=', rhs: 90, unit: 'horas' },
      { id: 2, name: 'Capacidad de personal', coefficients: [1, 2, 1], operator: '<=', rhs: 140, unit: 'horas' },
      { id: 3, name: 'Mínimo express', coefficients: [0, 1, 0], operator: '>=', rhs: 15, unit: 'horas' }
    ]
  },
  {
    id: 3,
    name: 'Asignación de turnos de atención',
    description: 'Maximizar tickets resueltos distribuyendo turnos mañana y tarde según presupuesto y personal disponible.',
    objective: 'max',
    status: 'optimized',
    updatedAt: '2026-04-05',
    createdAt: '2026-03-28',
    variables: [
      { id: 1, name: 'Turno mañana', unit: 'turnos', coefficient: 18, currentValue: 8 },
      { id: 2, name: 'Turno tarde', unit: 'turnos', coefficient: 15, currentValue: 10 }
    ],
    constraints: [
      { id: 1, name: 'Presupuesto semanal', coefficients: [120, 90], operator: '<=', rhs: 1800, unit: 'USD' },
      { id: 2, name: 'Personal disponible', coefficients: [1, 1], operator: '<=', rhs: 18, unit: 'turnos' },
      { id: 3, name: 'Mínimo turno mañana', coefficients: [1, 0], operator: '>=', rhs: 5, unit: 'turnos' }
    ]
  }
]

export function getProjectById(id) {
  return mockProjects.find((p) => p.id === Number(id)) || null
}
