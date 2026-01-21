import { createClient } from "@/lib/supabase/server"
import { FiscalAIRecommendation } from "@/types/fiscal-ai"
import { alertService } from "./alert-service"
import { vaultService } from "./vault-service"

export interface DashboardRecommendations {
    primaryCourseRecommendation?: FiscalAIRecommendation
    secondaryCourseRecommendations: FiscalAIRecommendation[]
    suggestedVaultDocs: FiscalAIRecommendation[]
    suggestedActions: FiscalAIRecommendation[]
}

// This service runs on the SERVER
export const recommendationService = {
    async getDashboardRecommendationsForUser(userId: string): Promise<DashboardRecommendations> {
        const supabase = await createClient()

        // 1. Fetch User Context in Parallel
        const [profileResult, alertsResult, progressResult] = await Promise.all([
            supabase.from("profiles").select("*").eq("id", userId).single(),
            alertService.getActiveAlerts(),
            supabase.from("user_progress").select("*, course:courses(slug)").eq("user_id", userId)
        ])

        const profile = profileResult.data
        const alerts = alertsResult || []
        const progress = progressResult.data || []

        if (!profile) {
            return {
                secondaryCourseRecommendations: [],
                suggestedVaultDocs: [],
                suggestedActions: []
            }
        }

        const userTier = profile.subscription_tier || "explorador"
        const suggestedActions: FiscalAIRecommendation[] = []
        const courseRecs: FiscalAIRecommendation[] = []
        const vaultRecs: FiscalAIRecommendation[] = []

        // ---------------------------------------------------------
        // RULE 1: CRITICAL REFORMA (Carte Porte)
        // ---------------------------------------------------------
        const reformaAlert = alerts.find(a => a.severity === "critical" && a.category === "reforma" && a.title.includes("Carta Porte"))
        if (reformaAlert) {
            suggestedActions.push({
                type: "action",
                title: "Auditoría de Carta Porte 2026",
                description: "Verifica que tus transportistas cumplan con los nuevos campos de georeferencia.",
                priority: "high",
                actionLabel: "Ver Guía Oficial",
                actionUrl: "/dashboard/resources/carta-porte"
            })
            // Recommend related course/lesson
            // Assuming we have one, or generic compliance
            courseRecs.push({
                type: "course",
                referenceId: "compliance-oficial-cumplimiento", // Best fit available
                title: "Actualización Normativa: Compliance",
                description: "Revisa el módulo de cumplimiento para entender el impacto de Carta Porte.",
                priority: "high",
                actionUrl: "/dashboard/courses/compliance-oficial-cumplimiento"
            })
        }

        // ---------------------------------------------------------
        // RULE 2: EFOS / SAT WARNING
        // ---------------------------------------------------------
        const efosAlert = alerts.find(a => a.category === "efos" || (a.category === "sat" && a.severity === "warning"))
        if (efosAlert) {
            courseRecs.push({
                type: "course",
                referenceId: "blindaje-fiscal-360",
                title: "Protégete de EFOS",
                description: "Alerta EFOS activa. La documentación de materialidad es tu mejor defensa.",
                priority: "high",
                actionLabel: "Blindar mi Empresa",
                actionUrl: "/dashboard/courses/blindaje-fiscal-360"
            })

            const checklistDoc = await vaultService.getRecommendedDocuments(userTier).then(docs => docs.find(d => d.category === "checklists"))
            if (checklistDoc) {
                vaultRecs.push({
                    type: "vault",
                    referenceId: checklistDoc.id,
                    title: checklistDoc.title,
                    description: "Usa este checklist para validar proveedores sospechosos.",
                    priority: "high",
                    actionUrl: "/dashboard/vault"
                })
            }
        }

        // ---------------------------------------------------------
        // RULE 3: RECURRING LOSSES (Simulated Flag)
        // ---------------------------------------------------------
        // Assume we might have a flag in profile, or implied by specific alerts
        const hasLossesRisk = alerts.some(a => a.category === "sat" && a.title.includes("pérdidas")) // Matches seed data
        if (hasLossesRisk) {
            courseRecs.push({
                type: "course",
                referenceId: "razon-negocios-sat",
                title: "Justifica tus Pérdidas",
                description: "El SAT está revisando pérdidas recurrentes. Aprende a documentar Razón de Negocios.",
                priority: "high",
                actionUrl: "/dashboard/courses/razon-negocios-sat"
            })

            // Suggest Materiality or Business Reason template
            vaultRecs.push({
                type: "vault",
                title: "Estudio de Razón de Negocios",
                description: "Plantilla esencial para defender la rentabilidad de tu negocio.",
                priority: "medium",
                actionUrl: "/dashboard/vault"
            })
        }

        // ---------------------------------------------------------
        // RULE 4: GENERAL PROGRESS (Fallback)
        // ---------------------------------------------------------
        // If no high priority course rec, suggest next logical step
        if (courseRecs.length === 0) {
            const hasStartedBlindaje = progress.some(p => p.course?.slug === "blindaje-fiscal-360")
            if (!hasStartedBlindaje) {
                courseRecs.push({
                    type: "course",
                    title: "Comienza con Blindaje Fiscal",
                    description: "El curso fundamental para proteger tu patrimonio.",
                    priority: "medium",
                    actionUrl: "/dashboard/courses/blindaje-fiscal-360"
                })
            }
        }

        // Organize Result
        const primaryCourseRecommendation = courseRecs.find(r => r.priority === 'high') || courseRecs[0]
        const secondaryCourseRecommendations = courseRecs.filter(r => r !== primaryCourseRecommendation)

        return {
            primaryCourseRecommendation,
            secondaryCourseRecommendations,
            suggestedVaultDocs: vaultRecs,
            suggestedActions: suggestedActions
        }
    }
}
