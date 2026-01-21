"use server"

import { courseService } from "@/lib/services/course-service"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function toggleLessonCompletion(courseId: string, lessonId: string, newStatus: boolean) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error("Unauthorized")
    }

    try {
        await courseService.updateLessonProgress(user.id, courseId, lessonId, newStatus)
        revalidatePath(`/dashboard/courses/${courseId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to update lesson progress", error)
        return { success: false, error }
    }
}
