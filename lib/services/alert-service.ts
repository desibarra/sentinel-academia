import { createClient } from "@/lib/supabase/client"

export type FiscalAlert = {
    id: string
    title: string
    description: string
    content: string
    severity: "info" | "warning" | "critical"
    category: "sat" | "efos" | "jurisprudencia" | "reforma" | "general"
    is_published: boolean
    published_at: string
    expires_at: string | null
    is_premium: boolean
}

export const alertService = {
    async getActiveAlerts() {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("fiscal_alerts")
            .select("*")
            .eq("is_published", true)
            .order("published_at", { ascending: false })
            .limit(5)

        if (error) {
            console.error("Error fetching alerts:", error)
            return []
        }
        return data as FiscalAlert[]
    },

    async getCriticalAlerts() {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("fiscal_alerts")
            .select("*")
            .eq("is_published", true)
            .eq("severity", "critical")
            .order("published_at", { ascending: false })

        if (error) return []
        return data as FiscalAlert[]
    },

    async getAlertsByCategory(category: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("fiscal_alerts")
            .select("*")
            .eq("is_published", true)
            .eq("category", category)
            .order("published_at", { ascending: false })

        if (error) return []
        return data as FiscalAlert[]
    }
}
