import { createClient } from "@/lib/supabase/client"

export type Course = {
    id: string
    slug: string
    title: string
    description: string | null
    short_description: string | null
    thumbnail_url: string | null
    category: "blindaje_fiscal" | "gobierno_corporativo" | "compliance" | "herramientas" | "casos_estudio"
    difficulty: "beginner" | "intermediate" | "advanced"
    estimated_hours: number
    is_premium: boolean
    required_tier: "explorador" | "protector" | "estratega"
    order_index: number
    is_published: boolean
    created_at: string
    updated_at: string
}

export type Lesson = {
    id: string
    course_id: string
    slug: string
    title: string
    description: string | null
    content_type: "video" | "article" | "quiz" | "interactive_tool" | "downloadable" | "case_study"
    video_url?: string | null
    article_content?: string | null
    duration_minutes: number
    order_index: number
    is_premium: boolean
}

export type UserProgress = {
    lesson_id: string
    course_id?: string
    status: "not_started" | "in_progress" | "completed"
    completed_at: string | null
}

export const courseService = {
    async getCourses() {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("courses")
            .select("*")
            .eq("is_published", true)
            .order("order_index", { ascending: true })

        if (error) {
            console.error("Error fetching courses:", error)
            return []
        }

        return data as Course[]
    },

    async getCourseBySlug(slug: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("courses")
            .select("*")
            .eq("slug", slug)
            .single()

        if (error) return null
        return data as Course
    },

    async getCourseById(id: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("courses")
            .select("*")
            .eq("id", id)
            .single()

        if (error) return null
        return data as Course
    },

    async getLessons(courseId: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("lessons")
            .select("*")
            .eq("course_id", courseId)
            .order("order_index", { ascending: true })

        if (error) {
            console.error("Error fetching lessons:", error)
            return []
        }
        return data as Lesson[]
    },

    async getUserProgress(userId: string, courseId: string) {
        const supabase = createClient()
        const { data, error } = await supabase
            .from("user_progress")
            .select("lesson_id, status, completed_at, course_id")
            .eq("user_id", userId)
            .eq("course_id", courseId)

        if (error) {
            console.error("Error fetching progress:", error)
            return []
        }
        return data as UserProgress[]
    },

    async getLessonDetails(courseId: string, lessonSlug: string) {
        const supabase = createClient()
        // Fetch lesson with course info to validate tier
        const { data, error } = await supabase
            .from("lessons")
            .select(`
        *,
        course:courses (
          id,
          title,
          required_tier,
          slug
        )
      `)
            .eq("course_id", courseId)
            .eq("slug", lessonSlug)
            .single()

        if (error) return null
        return data as Lesson & { course: Pick<Course, "id" | "title" | "required_tier" | "slug"> }
    },

    async updateLessonProgress(userId: string, courseId: string, lessonId: string, completed: boolean) {
        const supabase = createClient()

        // Check if record exists first? upsert handles interaction
        // Note: The schema has UNIQUE(user_id, lesson_id), effectively unique for progress

        const { data, error } = await supabase
            .from("user_progress")
            .upsert({
                user_id: userId,
                course_id: courseId,
                lesson_id: lessonId,
                status: completed ? 'completed' : 'in_progress',
                completed_at: completed ? new Date().toISOString() : null,
                // Upsert needs to know which fields to update if conflict.
                // We really want to update status and completed_at.
            }, {
                onConflict: 'user_id, lesson_id'
            })
            .select()
            .single()

        if (error) throw error
        return data as UserProgress
    }
}
