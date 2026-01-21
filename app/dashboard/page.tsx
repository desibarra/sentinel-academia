import { Clock, Play, Award, Star } from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats-card"
import { CourseCard } from "@/components/dashboard/course-card"
import { FiscalAlerts } from "@/components/dashboard/fiscal-alerts"
import { QuickActions } from "@/components/dashboard/quick-actions"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { recommendationService } from "@/lib/services/recommendation-service"
import { alertService } from "@/lib/services/alert-service"
import { DashboardAIWidget } from "@/components/dashboard/ai-widget"
import { FiscalContext } from "@/types/fiscal-ai"

export default async function DashboardPage() {
  const supabase = await createClient()

  // Authenticate User
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Fetch Data in Parallel
  // Added recommendation service call
  const [profileResult, coursesResult, alertsResult, certificatesResult, aiRecommendations, allActiveAlerts] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('courses').select('*').eq('is_published', true).order('order_index').limit(4),
    supabase.from('fiscal_alerts').select('*').eq('is_published', true).order('published_at', { ascending: false }).limit(3),
    supabase.from('certificates').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    recommendationService.getDashboardRecommendationsForUser(user.id),
    alertService.getActiveAlerts()
  ])

  const profile = profileResult.data
  const courses = coursesResult.data || []
  const alerts = alertsResult.data || []
  const certificatesCount = certificatesResult.count || 0

  // Fetch Progress for Courses
  let courseProgressMap: Record<string, number> = {}
  if (courses.length > 0) {
    const { data: progressData } = await supabase
      .from('user_progress')
      .select('course_id, progress_percentage')
      .eq('user_id', user.id)
      .in('course_id', courses.map(c => c.id))

    if (progressData) {
      progressData.forEach(p => {
        courseProgressMap[p.course_id] = p.progress_percentage || 0
      })
    }
  }

  const { count: activeCoursesCount } = await supabase
    .from('user_progress')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', user.id)
    .eq('status', 'in_progress')

  // Prepare Stats Data
  const stats = [
    {
      title: "Tiempo de Aprendizaje",
      value: `${Math.floor((profile?.total_learning_time_minutes || 0) / 60)}h ${(profile?.total_learning_time_minutes || 0) % 60}m`,
      change: "+12.4%", // Placeholder
      changeType: "positive" as const,
      icon: Clock
    },
    {
      title: "Cursos Activos",
      value: (activeCoursesCount || 0).toString().padStart(2, '0'),
      subtitle: "En progreso",
      changeType: "neutral" as const,
      icon: Play
    },
    {
      title: "Certificados",
      value: certificatesCount.toString().padStart(2, '0'),
      change: "+0 nuevos",
      changeType: "neutral" as const,
      icon: Award
    },
    {
      title: "Puntos Comunidad",
      value: (profile?.community_points || 0).toLocaleString(),
      change: "+15.8%",
      changeType: "positive" as const,
      icon: Star
    }
  ]

  // Prepare UI Data Mappers
  const mappedCourses = courses.map(course => ({
    id: course.id,
    title: course.title,
    thumbnail: course.thumbnail_url,
    difficulty: course.difficulty as "beginner" | "intermediate" | "advanced",
    progress: courseProgressMap[course.id] || 0,
    participants: []
  }))

  const mappedAlerts = alerts.map(alert => ({
    id: alert.id,
    title: alert.title,
    time: formatDistanceToNow(new Date(alert.published_at), { addSuffix: true, locale: es }),
    severity: alert.severity as "info" | "warning" | "critical"
  }))

  const firstName = profile?.full_name?.split(" ")[0] || "Estudiante"

  // Construct user profile for AI Widget safely
  const aiUserProfile: FiscalContext['userProfile'] = {
    name: profile?.full_name || "Usuario",
    tier: profile?.subscription_tier || "explorador",
    progress: {
      completedCourses: [], // We'd need to fetch this specifically if we wanted accuracy inside the widget prompt
      ongoingCourses: []
    }
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Hola, {firstName}!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Tu dosis diaria de excelencia te espera. {profile?.community_points ? `Tienes ${profile.community_points} puntos.` : "Empieza a aprender hoy."}
        </p>
      </div>

      {/* AI INTELLIGENCE WIDGET (New) */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            ✨ Inteligencia Fiscal
          </h2>
        </div>
        <DashboardAIWidget
          userProfile={aiUserProfile}
          activeAlerts={allActiveAlerts.map(a => ({
            ...a,
            publishedAt: a.published_at
          }))}
          availableTools={[]} // We fetch tools inside recommendation service mostly, or pass empty for now
          recommendations={aiRecommendations}
          currentDate={new Date().toISOString().split('T')[0]}
        />
      </section>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Courses Section */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              Tus Cursos Disponibles
            </h2>
            <Link
              href="/dashboard/courses"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos los modulos
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {mappedCourses.length > 0 ? (
              mappedCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  thumbnail={course.thumbnail}
                  difficulty={course.difficulty}
                  progress={course.progress}
                  participants={course.participants}
                />
              ))
            ) : (
              <p className="text-muted-foreground col-span-2">No se encontraron cursos activos.</p>
            )}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <FiscalAlerts alerts={mappedAlerts} />
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
