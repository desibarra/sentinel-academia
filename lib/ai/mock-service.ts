import { FiscalAIResponse } from "@/types/fiscal-ai"

export async function mockCallAI(prompt: string): Promise<FiscalAIResponse> {
    // Simulate network delay to feel like a real LLM
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Determine context from prompt content to give a relevant mock response
    let response: FiscalAIResponse

    if (prompt.includes("Carta Porte")) {
        response = {
            analysis: "Se detecta un riesgo operativo crítico por la entrada en vigor de la Carta Porte 3.1. Su perfil indica operaciones logísticas que deben auditarse inmediatamente.",
            recommendations: [
                {
                    type: "action",
                    title: "Auditoría de Sistemas de Facturación",
                    description: "Verifique con su departamento de TI que los CFDI de traslado incluyan georeferencia.",
                    priority: "high"
                },
                {
                    type: "course",
                    referenceId: "compliance-oficial-cumplimiento",
                    title: "Módulo de Actualización Logística",
                    description: "Capacitación rápida para su equipo operativo sobre los nuevos requisitos.",
                    priority: "medium"
                }
            ],
            diagnosticQuestions: [
                "¿Utiliza flota propia o subcontrata servicios de transporte?",
                "¿Sus mercancías transitan por tramos federales mayores a 30km?"
            ]
        }
    } else if (prompt.includes("EFOS") || prompt.includes("Lista Negra")) {
        response = {
            analysis: "La publicación de nuevas empresas en el listado 69-B del SAT eleva su riesgo de deducibilidad. Es urgente validar su cadena de suministro.",
            recommendations: [
                {
                    type: "vault",
                    title: "Checklist de Materialidad",
                    description: "Herramienta obligatoria para documentar la 'fecha cierta' de sus servicios recibidos.",
                    priority: "high"
                },
                {
                    type: "course",
                    title: "Blindaje Fiscal 360",
                    description: "Aprenda a defender sus deducciones ante una revisión profunda.",
                    priority: "high"
                }
            ],
            diagnosticQuestions: [
                "¿Ha descargado su Opinión de Cumplimiento actualizada este mes?",
                "¿Tiene expedientes físicos que integren contratos y entregables de sus proveedores clave?"
            ]
        }
    } else {
        // Default / Generic Response
        response = {
            analysis: "Su perfil muestra un buen nivel de cumplimiento general, aunque se sugieren mejoras en la documentación de la Razón de Negocios para justificar inversiones futuras.",
            recommendations: [
                {
                    type: "vault",
                    title: "Plantilla: Acta de Asamblea",
                    description: "Formalice sus decisiones corporativas para darles validez legal.",
                    priority: "medium"
                },
                {
                    type: "course",
                    title: "Gobierno Corporativo para PyMEs",
                    description: "Estructure su empresa para crecer sin riesgos legales.",
                    priority: "low"
                }
            ],
            diagnosticQuestions: [
                "¿Cuenta con libros corporativos actualizados al año en curso?",
                "¿Sus socios tienen roles definidos mediante contratos de servicios o nómina?"
            ]
        }
    }

    return response
}
