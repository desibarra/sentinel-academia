"use server"

import { createClient } from "@/lib/supabase/server"

export async function trackEvent(
    eventName: string,
    eventData: Record<string, any> = {},
    pathName: string = "/"
) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) return { success: false, error: "Unauthorized" }

        const { error } = await supabase
            .from("analytics_events")
            .insert({
                user_id: user.id,
                event_name: eventName,
                event_data: eventData,
                path_name: pathName
            })

        if (error) {
            console.error("Error tracking event:", error.message)
            return { success: false, error: error.message }
        }

        return { success: true }
    } catch (err) {
        console.error("Tracking exception:", err)
        return { success: false, error: "Unknown error" }
    }
}
