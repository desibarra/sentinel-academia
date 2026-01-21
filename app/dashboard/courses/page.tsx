import { CourseCard } from "@/components/dashboard/course-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase/server"

const categories = [
  { id: "all", label: "Todos" },
  { id: "gobierno_corporativo", label: "Gobierno Corporativo" },
  { id: "blindaje_fiscal", label: "Blindaje Fiscal" },
  { id: "compliance", label: "Compliance" },
  { id: "sucesion", label: "Sucesion" }, // Note: Need to check if this category exists in DB or map it
  { id: "futuro", label: "Futuro Fiscal" }
]

export default async function CoursesPage() {
  const supabase = await createClient()

  // Authenticate (technically handled by middleware/layout, but good practice to get user context for progress)
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch Courses
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .eq("is_published", true)
    .order("order_index")

  if (error) {
    console.error("Error loading courses:", error)
  }

  // Fetch Progress for these courses if user exists
  let courseProgressMap: Record<string, number> = {}
  if (user && courses && courses.length > 0) {
    const { data: progressData } = await supabase
      .from("user_progress")
      .select("course_id, progress_percentage")
      .eq("user_id", user.id)
      .in("course_id", courses.map(c => c.id))

    if (progressData) {
      progressData.forEach(p => {
        courseProgressMap[p.course_id] = p.progress_percentage || 0
      })
    }
  }

  const courseList = courses || []

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mis Cursos</h1>
        <p className="mt-2 text-muted-foreground">
          Explora todos los modulos disponibles para tu plan de suscripcion.
        </p>
      </div>

      {/* Category Filters (Static for now, could be made interactive with search params) */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category, index) => (
          <Badge
            key={category.id}
            variant="outline"
            className={cn(
              "cursor-pointer transition-colors hover:bg-primary/10 hover:text-primary hover:border-primary/30",
              index === 0 && "bg-primary/10 text-primary border-primary/30"
            )}
          >
            {category.label}
          </Badge>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courseList.length > 0 ? (
          courseList.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              thumbnail={course.thumbnail_url || undefined}
              difficulty={course.difficulty as "beginner" | "intermediate" | "advanced"}
              progress={courseProgressMap[course.id] || 0}
              participants={[]} // Placeholder
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-muted-foreground">No se encontraron cursos disponibles en este momento.</p>
          </div>
        )}
      </div>
    </div>
  )
}
