import { Clock, Play, Award, Star } from "lucide-react"
import { StatsCard } from "@/components/dashboard/stats-card"
import { CourseCard } from "@/components/dashboard/course-card"
import { FiscalAlerts } from "@/components/dashboard/fiscal-alerts"
import { QuickActions } from "@/components/dashboard/quick-actions"
import Link from "next/link"

// Mock data for demonstration
const stats = [
  {
    title: "Tiempo de Aprendizaje",
    value: "45h",
    change: "+12.4%",
    changeType: "positive" as const,
    icon: Clock
  },
  {
    title: "Cursos Activos",
    value: "04",
    subtitle: "Estable",
    changeType: "neutral" as const,
    icon: Play
  },
  {
    title: "Certificados",
    value: "12",
    change: "+2 nuevos",
    changeType: "positive" as const,
    icon: Award
  },
  {
    title: "Puntos Comunidad",
    value: "2.4k",
    change: "+15.8%",
    changeType: "positive" as const,
    icon: Star
  }
]

const activeCourses = [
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
    ]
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
    ]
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
    ]
  }
]

const fiscalAlerts = [
  {
    id: "1",
    title: "Nueva lista EFOS publicada - 43 empresas agregadas",
    time: "Hace 2 horas",
    severity: "warning" as const
  },
  {
    id: "2",
    title: "Miscelanea 2026 - Cambios en Carta Porte obligatorios",
    time: "Ayer",
    severity: "critical" as const
  },
  {
    id: "3",
    title: "SCJN resuelve amparo sobre Art. 69-B favorable a contribuyentes",
    time: "Hace 3 dias",
    severity: "info" as const
  }
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Hola, Alex!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Tu dosis diaria de excelencia te espera. Estas en el top 5% de estudiantes este mes.
        </p>
      </div>
      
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
        {/* Courses Section - Takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              Tus Cursos Activos
            </h2>
            <Link 
              href="/dashboard/courses" 
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Ver todos los modulos
            </Link>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2">
            {activeCourses.map((course) => (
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
        
        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <FiscalAlerts alerts={fiscalAlerts} />
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
