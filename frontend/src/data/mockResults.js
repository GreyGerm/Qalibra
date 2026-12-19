// Datos de prueba de resultado del solver. Aislados para reemplazarlos por la respuesta real del backend.
export const mockResultsByProjectId = {
  1: {
    status: 'optimal',
    objective: 'max',
    optimalValue: 2400,
    iterations: 2,
    message: 'Solución óptima encontrada.',
    variableResults: [
      {
        name: 'Producto A',
        unit: 'lotes',
        currentValue: 20,
        optimalValue: 30,
        delta: 10,
        deltaPercent: 50,
        reducedCost: 0,
        recommendation: 'Aumentar',
        action: 'increase',
        reason: 'El modelo recomienda aumentar la producción de A: aporta $40 por lote y aún hay margen en la materia prima.'
      },
      {
        name: 'Producto B',
        unit: 'lotes',
        currentValue: 30,
        optimalValue: 40,
        delta: 10,
        deltaPercent: 33.3,
        reducedCost: 0,
        recommendation: 'Aumentar',
        action: 'increase',
        reason: 'Conviene llevar B al máximo permitido por la demanda (40 lotes) porque su contribución es positiva ($30 por lote).'
      }
    ],
    constraints: [
      {
        name: 'Mano de obra',
        unit: 'horas',
        rhs: 100,
        used: 100,
        slack: 0,
        shadowPrice: 20,
        status: 'binding',
        recommendation: 'Recurso crítico (cuello de botella). Cada hora adicional aumenta la utilidad en $20; es prioritario ampliar capacidad.'
      },
      {
        name: 'Materia prima',
        unit: 'kg',
        rhs: 80,
        used: 70,
        slack: 10,
        shadowPrice: 0,
        status: 'non-binding',
        recommendation: 'Hay holgura de 10 kg. No es un cuello de botella: comprar más materia prima no mejoraría la utilidad ahora.'
      },
      {
        name: 'Demanda máxima B',
        unit: 'lotes',
        rhs: 40,
        used: 40,
        slack: 0,
        shadowPrice: 10,
        status: 'binding',
        recommendation: 'Límite activo. Ampliar la demanda/mercado de B tendría impacto positivo ($10 por lote adicional permitido).'
      }
    ],
    simplex: {
      method: 'Simplex primal (forma estándar con holguras)',
      iterations: [
        {
          iteration: 0,
          label: 'Tabla inicial',
          basic: ['s1', 's2', 's3'],
          columns: ['x1', 'x2', 's1', 's2', 's3', 'RHS'],
          rows: [
            { base: 's1', values: [2, 1, 1, 0, 0, 100] },
            { base: 's2', values: [1, 1, 0, 1, 0, 80] },
            { base: 's3', values: [0, 1, 0, 0, 1, 40] },
            { base: 'Z', values: [-40, -30, 0, 0, 0, 0], isObjective: true }
          ],
          entering: 'x1',
          leaving: 's1',
          note: 'Entra x1 (coeficiente más negativo en Z: -40). Sale s1 por razón mínima (100/2 = 50).'
        },
        {
          iteration: 1,
          label: 'Iteración 1',
          basic: ['x1', 's2', 's3'],
          columns: ['x1', 'x2', 's1', 's2', 's3', 'RHS'],
          rows: [
            { base: 'x1', values: [1, 0.5, 0.5, 0, 0, 50] },
            { base: 's2', values: [0, 0.5, -0.5, 1, 0, 30] },
            { base: 's3', values: [0, 1, 0, 0, 1, 40] },
            { base: 'Z', values: [0, -10, 20, 0, 0, 2000], isObjective: true }
          ],
          entering: 'x2',
          leaving: 's2',
          note: 'Entra x2 (-10). Razones: 50/0.5=100, 30/0.5=60, 40/1=40. Sale s3 (mínima razón 40).'
        },
        {
          iteration: 2,
          label: 'Iteración 2 (óptima)',
          basic: ['x1', 's2', 'x2'],
          columns: ['x1', 'x2', 's1', 's2', 's3', 'RHS'],
          rows: [
            { base: 'x1', values: [1, 0, 0.5, 0, -0.5, 30] },
            { base: 's2', values: [0, 0, -0.5, 1, -0.5, 10] },
            { base: 'x2', values: [0, 1, 0, 0, 1, 40] },
            { base: 'Z', values: [0, 0, 20, 0, 10, 2400], isObjective: true }
          ],
          entering: null,
          leaving: null,
          note: 'No hay coeficientes negativos en la fila Z. Solución óptima: x1=30, x2=40, Z=2400.'
        }
      ]
    },
    duality: {
      primalObjective: 'max',
      dualObjective: 'min',
      primal: {
        objective: 'Max Z = 40x1 + 30x2',
        constraints: [
          '2x1 + 1x2 <= 100  (Mano de obra)',
          '1x1 + 1x2 <= 80   (Materia prima)',
          '0x1 + 1x2 <= 40   (Demanda máx. B)',
          'x1, x2 >= 0'
        ]
      },
      dual: {
        objective: 'Min W = 100y1 + 80y2 + 40y3',
        constraints: [
          '2y1 + 1y2 + 0y3 >= 40  (Producto A)',
          '1y1 + 1y2 + 1y3 >= 30  (Producto B)',
          'y1, y2, y3 >= 0'
        ]
      },
      shadowPrices: [
        { variable: 'y1', constraint: 'Mano de obra', value: 20, meaning: 'Por cada hora extra de mano de obra, Z aumenta en $20 (máximo impacto).' },
        { variable: 'y2', constraint: 'Materia prima', value: 0, meaning: 'Hay holgura; aumentar materia prima no mejora Z en el óptimo actual.' },
        { variable: 'y3', constraint: 'Demanda máxima B', value: 10, meaning: 'Por cada lote adicional permitido de B, Z aumenta en $10.' }
      ],
      economicInterpretation: 'El valor óptimo primal (2400) coincide con el dual (2400), cumpliendo la dualidad fuerte. Conviene priorizar inversión en mano de obra (precio sombra 20) y en ampliar mercado de B (10); la materia prima no es limitante (precio sombra 0).'
    },
    serviceImpact: [
      { label: 'Aumentar mano de obra', impact: 'positive', detail: 'Más efectivo: mayor precio sombra (+20 por hora).', score: 95 },
      { label: 'Ampliar demanda de Producto B', impact: 'positive', detail: 'Efectivo: permite capturar más utilidad (+10 por lote).', score: 72 },
      { label: 'Aumentar materia prima', impact: 'neutral', detail: 'Poco efectivo ahora: el recurso tiene holgura de 10 kg (precio sombra 0).', score: 35 },
      { label: 'Reducir Producto A por debajo del óptimo', impact: 'negative', detail: 'Negativo: se pierde utilidad al bajar de 30 lotes.', score: 28 },
      { label: 'Reducir Producto B por debajo del óptimo', impact: 'negative', detail: 'Negativo: se pierde utilidad al bajar de 40 lotes.', score: 25 }
    ]
  },
  3: {
    status: 'optimal',
    objective: 'max',
    optimalValue: 294,
    iterations: 2,
    message: 'Solución óptima encontrada.',
    variableResults: [
      {
        name: 'Turno mañana',
        unit: 'turnos',
        currentValue: 8,
        optimalValue: 12,
        delta: 4,
        deltaPercent: 50,
        reducedCost: 0,
        recommendation: 'Aumentar',
        action: 'increase',
        reason: 'El turno mañana tiene mayor rendimiento (18 tickets). Conviene aumentar hasta el nivel óptimo.'
      },
      {
        name: 'Turno tarde',
        unit: 'turnos',
        currentValue: 10,
        optimalValue: 6,
        delta: -4,
        deltaPercent: -40,
        reducedCost: 0,
        recommendation: 'Reducir',
        action: 'decrease',
        reason: 'El turno tarde es menos eficiente dado el presupuesto; reducirlo libera recursos para turnos mañana.'
      }
    ],
    constraints: [
      { name: 'Presupuesto semanal', unit: 'USD', rhs: 1800, used: 1800, slack: 0, shadowPrice: 0.1, status: 'binding', recommendation: 'Presupuesto agotado. Cada USD adicional mejora el resultado marginalmente (0.1 tickets).' },
      { name: 'Personal disponible', unit: 'turnos', rhs: 18, used: 18, slack: 0, shadowPrice: 6, status: 'binding', recommendation: 'Cuello de botella principal. Un turno adicional de personal disponible aumenta 6 tickets resueltos.' },
      { name: 'Mínimo turno mañana', unit: 'turnos', rhs: 5, used: 12, slack: 7, shadowPrice: 0, status: 'non-binding', recommendation: 'Holgura de 7 turnos. La restricción no limita la solución actual; no es prioritario modificarla.' }
    ],
    simplex: {
      method: 'Simplex primal (dos fases / forma estándar)',
      iterations: [
        {
          iteration: 0,
          label: 'Tabla inicial',
          basic: ['s1', 's2', 'a1'],
          columns: ['x1', 'x2', 's1', 's2', 's3', 'a1', 'RHS'],
          rows: [
            { base: 's1', values: [120, 90, 1, 0, 0, 0, 1800] },
            { base: 's2', values: [1, 1, 0, 1, 0, 0, 18] },
            { base: 'a1', values: [1, 0, 0, 0, -1, 1, 5] },
            { base: 'Z', values: [-18, -15, 0, 0, 0, 0, 0], isObjective: true }
          ],
          entering: 'x1',
          leaving: 'a1',
          note: 'Entra x1 por mayor contribución. Se prioriza satisfacer el mínimo de turno mañana.'
        },
        {
          iteration: 1,
          label: 'Iteración óptima',
          basic: ['x1', 'x2', 's3'],
          columns: ['x1', 'x2', 's1', 's2', 's3', 'RHS'],
          rows: [
            { base: 'x1', values: [1, 0, 0, 1, 0, 12] },
            { base: 'x2', values: [0, 1, 0, 1, 1, 6] },
            { base: 's1', values: [0, 0, 1, -210, -90, 0] },
            { base: 'Z', values: [0, 0, 0, 6, 0, 294], isObjective: true }
          ],
          entering: null,
          leaving: null,
          note: 'No hay coeficientes negativos en Z. Solución óptima alcanzada (x1=12, x2=6, Z=294).'
        }
      ]
    },
    duality: {
      primalObjective: 'max',
      dualObjective: 'min',
      primal: {
        objective: 'Max Z = 18x1 + 15x2',
        constraints: [
          '120x1 + 90x2 <= 1800  (Presupuesto)',
          '1x1 + 1x2 <= 18       (Personal)',
          '1x1 + 0x2 >= 5        (Mínimo mañana)',
          'x1, x2 >= 0'
        ]
      },
      dual: {
        objective: 'Min W = 1800y1 + 18y2 + 5y3',
        constraints: [
          '120y1 + 1y2 + 1y3 >= 18',
          '90y1 + 1y2 + 0y3 >= 15',
          'y1, y2 >= 0, y3 <= 0'
        ]
      },
      shadowPrices: [
        { variable: 'y1', constraint: 'Presupuesto semanal', value: 0.1, meaning: 'Cada USD adicional aporta 0.1 tickets resueltos.' },
        { variable: 'y2', constraint: 'Personal disponible', value: 6, meaning: 'Cada turno extra de personal aporta 6 tickets (más efectivo).' },
        { variable: 'y3', constraint: 'Mínimo turno mañana', value: 0, meaning: 'No es restrictiva; no aporta mejora en el óptimo actual.' }
      ],
      economicInterpretation: 'La dualidad confirma el óptimo en 294. El recurso más valioso es el personal disponible (precio sombra 6), no el presupuesto.'
    },
    serviceImpact: [
      { label: 'Aumentar personal disponible', impact: 'positive', detail: 'Más efectivo: +6 tickets por turno adicional.', score: 92 },
      { label: 'Reasignar tarde -> mañana', impact: 'positive', detail: 'Mejora el rendimiento total dentro del mismo presupuesto.', score: 78 },
      { label: 'Aumentar presupuesto', impact: 'neutral', detail: 'Efecto bajo (+0.1 por USD) comparado con añadir personal.', score: 45 },
      { label: 'Eliminar mínimo de turno mañana', impact: 'neutral', detail: 'No cambia la solución: la restricción ya no es activa.', score: 40 },
      { label: 'Aumentar turnos tarde por encima del óptimo', impact: 'negative', detail: 'Negativo: reduce tickets totales por menor eficiencia.', score: 25 }
    ]
  }
}

export function getResultByProjectId(id) {
  return mockResultsByProjectId[Number(id)] || null
}
