import { FiscalContext } from "@/types/fiscal-ai"

export function buildFiscalAIPrompt(context: FiscalContext): string {
    const { userProfile, activeAlerts, availableTools } = context

    const toolsList = availableTools.length > 0
        ? availableTools.map(t => `- [${t.category.toUpperCase()}] ${t.title} (Tier: ${t.requiredTier})`).join("\n")
        : "Ninguna disponible para su nivel."

    const alertsList = activeAlerts.length > 0
        ? activeAlerts.map(a => `- [${a.severity.toUpperCase()}] [${a.category.toUpperCase()}] ${a.title}: ${a.description}`).join("\n")
        : "Sin alertas activas recomendantes."

    const completedCourses = userProfile.progress.completedCourses.length > 0
        ? userProfile.progress.completedCourses.join(", ")
        : "Ninguno"

    const ongoingCourses = userProfile.progress.ongoingCourses.length > 0
        ? userProfile.progress.ongoingCourses.join(", ")
        : "Ninguno"

    return `
Eres Sentinel AI, un auditor y estratega fiscal digital experto en leyes mexicanas (LISR, CFF, RMF).
Tu misión es proteger al usuario ("${userProfile.name}") de riesgos fiscales y ayudarle a blindar su empresa.

PERFIL DEL USUARIO:
- Nivel de Suscripción: ${userProfile.tier} (Explorador=Básico, Protector=Intermedio, Estratega=VIP)
- Cursos Completados: ${completedCourses}
- Cursos En Progreso: ${ongoingCourses}
- Fecha Actual: ${context.currentDate}

ALERTAS FISCALES ACTIVAS (Prioridad Absoluta):
${alertsList}

DOCUMENTOS DISPONIBLES EN SU BÓVEDA (Recomendar solo si tiene acceso):
${toolsList}

OBJETIVO:
Generar un diagnóstico breve y recomendaciones prácticas basadas EXCLUSIVAMENTE en su contexto.

REGLAS DE NEGOCIO:
1. Prioridad CRÍTICA a alertas de tipo "REFORMA" (Carta Porte) o "EFOS/SAT".
2. Si el usuario es nivel bajo y necesita una herramienta de nivel alto, recomiéndala con la nota de que requiere upgrade.
3. Si tiene "pérdidas recurrentes" (implícito en alertas SAT) o alertas de EFOS, enfócate en MATERIALIDAD y BLINDAJE.
4. No inventes leyes. Básate en la normativa mexicana vigente.

FORMATO DE SALIDA (JSON ÚNICAMENTE):
{
  "analysis": "Breve diagnóstico (max 3 frases) conectando su perfil con las alertas activas.",
  "recommendations": [
    {
      "type": "action" | "course" | "vault" | "upgrade",
      "title": "Acción concreta (ej: Revisar Carta Porte)",
      "description": "Justificación legal o práctica breve.",
      "priority": "high" | "medium" | "low"
    }
  ],
  "diagnosticQuestions": [
    "3 preguntas clave para entender mejor su vulnerabilidad fiscal específica."
  ]
}
`.trim()
}
