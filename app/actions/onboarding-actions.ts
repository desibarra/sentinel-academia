"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { trackEvent } from "./analytics-actions"

export async function completeOnboardingAction() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { success: false }

    try {
        await supabase
            .from("profiles")
            .update({ onboarding_completed: true })
            .eq("id", user.id)

        // Track event
        await trackEvent("onboarding_completed", {}, "/dashboard")

        revalidatePath("/dashboard")
        return { success: true }
    } catch (error) {
        console.error("Error completing onboarding:", error)
        return { success: false }
    }
}
