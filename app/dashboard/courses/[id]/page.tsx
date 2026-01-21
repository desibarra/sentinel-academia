import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { CourseHeader } from "@/components/course/course-header"
import { LessonList } from "@/components/course/lesson-list"
import { AIAssistantPanel } from "@/components/ai-assistant-panel"
import { Separator } from "@/components/ui/separator"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  // 1. Get Current User
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  // 2. Fetch Data in Parallel
  const [courseResult, lessonsResult, profileResult, progressResult] = await Promise.all([
    supabase.from("courses").select("*").eq("id", id).single(),
    supabase.from("lessons").select("*").eq("course_id", id).order("order_index", { ascending: true }),
    supabase.from("profiles").select("subscription_tier").eq("id", user.id).single(),
    supabase.from("user_progress").select("*").eq("user_id", user.id).eq("course_id", id)
  ])

  const course = courseResult.data
  const lessons = lessonsResult.data || []
  const profile = profileResult.data
  const progress = progressResult.data || []

  // Handle 404
  if (!course) {
    notFound()
  }

  // 3. Calculate Stats
  const totalLessons = lessons.length

  // Create a set of completed lesson IDs for fast lookup
  const completedLessonIds = new Set(progress.filter(p => p.status === 'completed').map(p => p.lesson_id))
  const completedLessons = completedLessonIds.size

  // Sum duration of completed lessons
  const completedMinutes = lessons
    .filter(l => completedLessonIds.has(l.id))
    .reduce((acc, l) => acc + (l.duration_minutes || 0), 0)

  const completedHours = Math.round((completedMinutes / 60) * 10) / 10

  const progressPercentage = totalLessons > 0
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0

  const userTier = profile?.subscription_tier || "explorador"

  return (
    <div className="min-h-full space-y-8 pb-10">
      {/* Navigation */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Dashboard
        </Link>
      </div>

      {/* Header Section */}
      <CourseHeader
        title={course.title}
        description={course.description}
        difficulty={course.difficulty}
        stats={{
          totalHours: course.estimated_hours || 0,
          completedHours,
          progressPercentage,
          totalStudents: 1240 // Placeholder or separate query
        }}

      />

      <Separator />

      {/* Main Content Layout */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column: Lessons */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Contenido del Curso</h2>
            <span className="text-sm text-muted-foreground">{completedLessons} de {totalLessons} lecciones completadas</span>
          </div>

          <LessonList
            courseId={course.id}
            lessons={lessons as any} // Cast if types slightly mismatch (e.g. nullable vs undefined)
            progress={progress as any}
            userTier={userTier}
            courseTier={course.required_tier || "explorador"}
          />
        </div>

        {/* Right Column: AI & Widgets */}
        <div className="space-y-6">
          {/* AI Panel */}
          <div className="rounded-xl border border-border bg-card shadow-sm h-[500px]">
            <AIAssistantPanel courseId={course.id} />
          </div>

          {/* Additional Info / Resources Placeholder */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-2">Recursos del Curso</h3>
            <p className="text-sm text-muted-foreground">
              Los archivos descargables y plantillas estarán disponibles dentro de cada lección correspondiente.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
