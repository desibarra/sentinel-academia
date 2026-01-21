export interface FiscalContext {
    userProfile: {
        name: string
        tier: "explorador" | "protector" | "estratega"
        companySize?: string
        industry?: string
        progress: {
            completedCourses: string[] // slugs
            ongoingCourses: string[] // slugs
            lastActive?: string
        }
    }
    activeAlerts: {
        id: string
        title: string
        description: string
        severity: "info" | "warning" | "critical"
        category: "sat" | "efos" | "jurisprudencia" | "reforma" | "general"
        publishedAt: string
    }[]
    availableTools: {
        id: string
        title: string
        category: string
        requiredTier: string
    }[]
    currentDate: string
}

export interface FiscalAIRecommendation {
    type: "course" | "vault" | "action"
    referenceId?: string // slug or uuid
    title: string
    description: string
    priority: "high" | "medium" | "low"
    actionLabel?: string
    actionUrl?: string
}

export interface FiscalAIResponse {
    analysis: string
    recommendations: FiscalAIRecommendation[]
    diagnosticQuestions: string[]
}
