import { CourseCard } from "@/components/dashboard/course-card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const allCourses = [
  {
    id: "1",
    title: "Blindaje Fiscal 360: Documentacion de Materialidad",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
    difficulty: "advanced" as const,
    progress: 75,
    participants: [
      { name: "Roberto M", avatar: "" },
      { name: "Maria G", avatar: "" },
      { name: "Carlos L", avatar: "" },
      { name: "Ana P", avatar: "" }
    ],
    category: "blindaje"
  },
  {
    id: "2",
    title: "Gobierno Corporativo Estrategico para PyMEs",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop",
    difficulty: "intermediate" as const,
    progress: 42,
    participants: [
      { name: "Luis H", avatar: "" },
      { name: "Sofia R", avatar: "" }
    ],
    category: "gobierno"
  },
  {
    id: "3",
    title: "Compliance Corporativo y Oficial de Cumplimiento",
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop",
    difficulty: "beginner" as const,
    progress: 88,
    participants: [
      { name: "Pedro V", avatar: "" },
      { name: "Elena S", avatar: "" },
      { name: "Jorge M", avatar: "" }
    ],
    category: "compliance"
  },
  {
    id: "4",
    title: "Legado y Sucesion sin Drama",
    thumbnail: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=500&fit=crop",
    difficulty: "intermediate" as const,
    progress: 0,
    participants: [
      { name: "Fernando R", avatar: "" }
    ],
    category: "sucesion"
  },
  {
    id: "5",
    title: "Futuro Fiscal 2026-2027: TaxTech y Ultrafiscalizacion",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    difficulty: "advanced" as const,
    progress: 15,
    participants: [
      { name: "Andrea M", avatar: "" },
      { name: "Ricardo T", avatar: "" }
    ],
    category: "futuro"
  }
]

const categories = [
  { id: "all", label: "Todos" },
  { id: "gobierno", label: "Gobierno Corporativo" },
  { id: "blindaje", label: "Blindaje Fiscal" },
  { id: "compliance", label: "Compliance" },
  { id: "sucesion", label: "Sucesion" },
  { id: "futuro", label: "Futuro Fiscal" }
]

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Mis Cursos</h1>
        <p className="mt-2 text-muted-foreground">
          Explora todos los modulos disponibles para tu plan de suscripcion.
        </p>
      </div>
      
      {/* Category Filters */}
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
        {allCourses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            thumbnail={course.thumbnail}
            difficulty={course.difficulty}
            progress={course.progress}
            participants={course.participants}
          />
        ))}
      </div>
    </div>
  )
}
