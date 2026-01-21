import { createClient } from "@/lib/supabase/client"

export type Profile = {
    id: string
    email: string
    full_name: string | null
    avatar_url: string | null
    company_name: string | null
    company_size: string | null
    industry: string | null
    role_in_company: string | null
    subscription_tier: "explorador" | "protector" | "estratega"
    subscription_status: "active" | "cancelled" | "past_due" | "trialing"
    onboarding_completed: boolean
    community_points: number
    total_learning_time_minutes: number
    created_at: string
    updated_at: string
}

export const userService = {
    async getUser() {
        const supabase = createClient()
        const { data: { user }, error } = await supabase.auth.getUser()
        if (error) return null
        return user
    },

    async getProfile() {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return null

        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single()

        if (error) {
            console.error("Error fetching profile:", error)
            return null
        }

        return data as Profile
    },

    async updateProfile(updates: Partial<Profile>) {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) throw new Error("No authenticated user")

        const { data, error } = await supabase
            .from("profiles")
            .update(updates)
            .eq("id", user.id)
            .select()
            .single()

        if (error) throw error
        return data as Profile
    }
}
