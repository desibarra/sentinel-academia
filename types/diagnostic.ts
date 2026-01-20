export interface DiagnosticQuestion {
  id: string
  question: string
  tooltip?: string
  options: DiagnosticOption[]
  category: "materialidad" | "razon_negocios" | "gobierno" | "auditoria"
}

export interface DiagnosticOption {
  label: string
  value: string
  score: number
  emoji?: string
}

export interface DiagnosticAnswers {
  [questionId: string]: {
    value: string
    score: number
    category: string
  }
}

export interface RiskBreakdown {
  materialidad: number
  razonNegocios: number
  gobierno: number
  auditoria: number
}

export interface RiskResult {
  totalScore: number
  riskLevel: "bajo" | "medio" | "alto"
  breakdown: RiskBreakdown
  recommendations: Recommendation[]
}

export interface Recommendation {
  phase: "urgente" | "corto_plazo" | "mediano_plazo"
  title: string
  description: string
  action?: string
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "q1",
    question: "Cual es la facturacion anual aproximada de tu empresa?",
    category: "materialidad",
    options: [
      { label: "Menos de $3 millones", value: "less_3m", score: 10 },
      { label: "$3 - 10 millones", value: "3m_10m", score: 20 },
      { label: "$10 - 50 millones", value: "10m_50m", score: 30 },
      { label: "Mas de $50 millones", value: "more_50m", score: 40 }
    ]
  },
  {
    id: "q2",
    question: "Tienes CONTRATOS ESCRITOS con todos tus proveedores principales?",
    tooltip: "El SAT puede presumir simulacion si no hay contrato que justifique la operacion (Art. 69-B). Esto invierte la carga de la prueba.",
    category: "materialidad",
    options: [
      { label: "Si, con el 100% de ellos", value: "all", score: 100, emoji: "check" },
      { label: "Solo con algunos (mas del 50%)", value: "some", score: 60, emoji: "warning" },
      { label: "Con pocos (menos del 50%)", value: "few", score: 30, emoji: "x" },
      { label: "No tengo contratos formales", value: "none", score: 0, emoji: "alert" }
    ]
  },
  {
    id: "q3",
    question: "Como documentas la materialidad de tus operaciones con proveedores?",
    tooltip: "La materialidad es la evidencia de que las operaciones realmente ocurrieron.",
    category: "materialidad",
    options: [
      { label: "Contrato + Entregables + Medios de pago documentados", value: "complete", score: 100 },
      { label: "Solo facturas y comprobantes de pago", value: "partial", score: 50 },
      { label: "Solo facturas (CFDI)", value: "minimal", score: 25 },
      { label: "No documento la materialidad", value: "none", score: 0 }
    ]
  },
  {
    id: "q4",
    question: "Puedes justificar la razon de negocios de tus principales gastos?",
    tooltip: "Art. 5-A CFF: Debes poder demostrar que el beneficio economico es mayor que el beneficio fiscal.",
    category: "razon_negocios",
    options: [
      { label: "Si, tengo memorandums de justificacion", value: "documented", score: 100 },
      { label: "Puedo explicarlo verbalmente", value: "verbal", score: 50 },
      { label: "Solo para algunos gastos", value: "partial", score: 25 },
      { label: "No he considerado esto", value: "none", score: 0 }
    ]
  },
  {
    id: "q5",
    question: "Como verificas que tus proveedores no esten en listas EFOS/EDOS?",
    category: "razon_negocios",
    options: [
      { label: "Tengo un proceso de due diligence formal", value: "formal", score: 100 },
      { label: "Verifico manualmente de vez en cuando", value: "occasional", score: 50 },
      { label: "Solo cuando me avisan de un problema", value: "reactive", score: 20 },
      { label: "No verifico las listas del SAT", value: "none", score: 0 }
    ]
  },
  {
    id: "q6",
    question: "Tu empresa puede operar normalmente si tu no estas por 2 semanas?",
    category: "gobierno",
    options: [
      { label: "Si, tengo procesos y equipos establecidos", value: "yes", score: 100 },
      { label: "Parcialmente, algunas cosas se detienen", value: "partial", score: 60 },
      { label: "Solo tareas basicas continuan", value: "minimal", score: 30 },
      { label: "No, todo depende de mi", value: "no", score: 0 }
    ]
  },
  {
    id: "q7",
    question: "Tienes un Codigo de Etica o politicas de compliance?",
    category: "gobierno",
    options: [
      { label: "Si, documentados y comunicados a todo el equipo", value: "complete", score: 100 },
      { label: "Tengo documentos pero no se aplican rigurosamente", value: "partial", score: 50 },
      { label: "Estan en proceso de desarrollo", value: "developing", score: 25 },
      { label: "No tengo politicas formales", value: "none", score: 0 }
    ]
  },
  {
    id: "q8",
    question: "Si el SAT te requiere documentacion MANANA, puedes entregarla en 48 horas?",
    tooltip: "El 68% de las multas SAT son por documentacion incompleta o fuera de tiempo.",
    category: "auditoria",
    options: [
      { label: "Si, todo esta digitalizado y organizado", value: "ready", score: 100, emoji: "check" },
      { label: "Parcialmente, necesitaria buscar algunos documentos", value: "partial", score: 50, emoji: "warning" },
      { label: "No, tendria que pedir copias a terceros", value: "delayed", score: 20, emoji: "x" },
      { label: "No se que documentos me pedirian", value: "unprepared", score: 0, emoji: "alert" }
    ]
  },
  {
    id: "q9",
    question: "Cual es tu sistema de respaldo y organizacion documental?",
    category: "auditoria",
    options: [
      { label: "Sistema digital con estructura por tipo de operacion", value: "digital_organized", score: 100 },
      { label: "Archivos digitales sin estructura clara", value: "digital_messy", score: 50 },
      { label: "Mayormente fisico con algo digital", value: "mixed", score: 30 },
      { label: "Documentos dispersos sin sistema", value: "none", score: 0 }
    ]
  },
  {
    id: "q10",
    question: "Has tenido alguna revision o auditoria del SAT en los ultimos 3 anos?",
    category: "auditoria",
    options: [
      { label: "Si, y resolvimos sin observaciones", value: "clean", score: 100 },
      { label: "Si, con observaciones menores", value: "minor", score: 70 },
      { label: "Si, con observaciones significativas", value: "significant", score: 30 },
      { label: "No he tenido revisiones", value: "none", score: 50 }
    ]
  },
  {
    id: "q11",
    question: "Cual es tu principal preocupacion fiscal actualmente?",
    category: "materialidad",
    options: [
      { label: "Posible rechazo de deducciones", value: "deductions", score: 30 },
      { label: "Proveedores en listas EFOS", value: "efos", score: 20 },
      { label: "Falta de documentacion", value: "documentation", score: 10 },
      { label: "Quiero prevenir problemas futuros", value: "prevention", score: 50 }
    ]
  }
]

export function calculateRiskScore(answers: DiagnosticAnswers): RiskResult {
  const weights = {
    materialidad: 0.35,
    razon_negocios: 0.25,
    gobierno: 0.20,
    auditoria: 0.20
  }
  
  const categoryScores = {
    materialidad: { total: 0, count: 0 },
    razon_negocios: { total: 0, count: 0 },
    gobierno: { total: 0, count: 0 },
    auditoria: { total: 0, count: 0 }
  }
  
  Object.values(answers).forEach((answer) => {
    const category = answer.category as keyof typeof categoryScores
    if (categoryScores[category]) {
      categoryScores[category].total += answer.score
      categoryScores[category].count += 1
    }
  })
  
  const breakdown: RiskBreakdown = {
    materialidad: categoryScores.materialidad.count > 0 
      ? Math.round(categoryScores.materialidad.total / categoryScores.materialidad.count) 
      : 0,
    razonNegocios: categoryScores.razon_negocios.count > 0 
      ? Math.round(categoryScores.razon_negocios.total / categoryScores.razon_negocios.count) 
      : 0,
    gobierno: categoryScores.gobierno.count > 0 
      ? Math.round(categoryScores.gobierno.total / categoryScores.gobierno.count) 
      : 0,
    auditoria: categoryScores.auditoria.count > 0 
      ? Math.round(categoryScores.auditoria.total / categoryScores.auditoria.count) 
      : 0
  }
  
  const totalScore = Math.round(
    breakdown.materialidad * weights.materialidad +
    breakdown.razonNegocios * weights.razon_negocios +
    breakdown.gobierno * weights.gobierno +
    breakdown.auditoria * weights.auditoria
  )
  
  let riskLevel: "bajo" | "medio" | "alto"
  if (totalScore >= 70) riskLevel = "bajo"
  else if (totalScore >= 40) riskLevel = "medio"
  else riskLevel = "alto"
  
  const recommendations = generateRecommendations(riskLevel, breakdown)
  
  return {
    totalScore,
    riskLevel,
    breakdown,
    recommendations
  }
}

function generateRecommendations(riskLevel: string, breakdown: RiskBreakdown): Recommendation[] {
  const recommendations: Recommendation[] = []
  
  if (breakdown.materialidad < 50) {
    recommendations.push({
      phase: "urgente",
      title: "Audita tus 10 proveedores principales",
      description: "Verifica que tengan RFC activo, no esten en listas EFOS/EDOS, y te entreguen comprobantes completos.",
      action: "Descargar checklist de verificacion"
    })
  }
  
  if (breakdown.razonNegocios < 50) {
    recommendations.push({
      phase: "corto_plazo",
      title: "Implementa la Matriz de Materialidad",
      description: "Documenta la razon de negocios de todas las operaciones mayores a $50K.",
      action: "Acceder al template"
    })
  }
  
  if (breakdown.gobierno < 50) {
    recommendations.push({
      phase: "mediano_plazo",
      title: "Crea tu Codigo de Etica",
      description: "Designa un Oficial de Cumplimiento y establece politicas basicas de compliance.",
      action: "Iniciar modulo de Compliance"
    })
  }
  
  if (breakdown.auditoria < 50) {
    recommendations.push({
      phase: "urgente",
      title: "Organiza tu carpeta digital de respaldo",
      description: "Estructura tus documentos para poder entregarlos en 48 horas ante cualquier requerimiento.",
      action: "Ver estructura recomendada"
    })
  }
  
  return recommendations
}
