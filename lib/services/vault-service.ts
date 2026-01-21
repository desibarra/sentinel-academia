import { createClient } from "@/lib/supabase/client"

export type VaultDocument = {
    id: string
    title: string
    description: string | null
    category: "actas" | "contratos" | "politicas" | "formatos" | "checklists"
    file_url: string
    file_type: string
    is_premium: boolean
    required_tier: "explorador" | "protector" | "estratega"
}

export const vaultService = {
    async getDocuments() {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("vault_documents")
            .select("*")
            .order("created_at", { ascending: false })

        if (error) {
            console.error("Error fetching vault docs:", error)
            return []
        }
        return data as VaultDocument[]
    },

    async getRecommendedDocuments(tier: "explorador" | "protector" | "estratega") {
        const supabase = createClient()
        // Simple logic: return all documents where user tier is >= required tier

        const tiers = ["explorador", "protector", "estratega"]
        const userTierIndex = tiers.indexOf(tier)

        const { data, error } = await supabase
            .from("vault_documents")
            .select("*")

        if (error) return []

        return (data as VaultDocument[]).filter(doc => {
            const docTierIndex = tiers.indexOf(doc.required_tier || "protector")
            return userTierIndex >= docTierIndex
        })
    },

    async getRecommendedDocsForAlertCategory(category: string, tier: string) {
        const supabase = createClient()
        // Map alert category to vault category roughly
        const categoryMap: Record<string, string[]> = {
            "efos": ["checklists", "contratos"],
            "reforma": ["guías", "formatos"], // "guías" is not in enum, assuming mapped to available
            "default": ["checklists"]
        }

        const targetCategories = categoryMap[category] || categoryMap["default"]

        const availableDocs = await this.getRecommendedDocuments(tier as "explorador" | "protector" | "estratega")

        return availableDocs.filter(doc => targetCategories.includes(doc.category))
    }
}
