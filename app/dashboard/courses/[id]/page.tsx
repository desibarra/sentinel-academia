"use client"

import { use, useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  Play, 
  CheckCircle2, 
  Clock, 
  Users, 
  Award,
  FileText,
  Lock,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Mock course data
const coursesData: Record<string, CourseDetail> = {
  "1": {
    id: "1",
    title: "Blindaje Fiscal 360: Documentacion de Materialidad",
    description: "Aprende a documentar tus operaciones de manera que resistan cualquier revision del SAT. Este curso te ensena el Framework del Triangulo de Materialidad y como implementarlo en tu empresa.",
    difficulty: "advanced",
    totalHours: 12,
    completedHours: 9,
    progress: 75,
    totalStudents: 1240,
    rating: 4.9,
    lessons: [
      { id: "l1", title: "Introduccion a la Materialidad de Operaciones", duration: 15, completed: true, type: "video" },
      { id: "l2", title: "El Triangulo de Materialidad: Contrato + Entregables + Medios de Pago", duration: 25, completed: true, type: "video" },
      { id: "l3", title: "Casos reales de presuncion SAT", duration: 20, completed: true, type: "video" },
      { id: "l4", title: "Plantilla: Matriz de Materialidad por Proveedor", duration: 10, completed: true, type: "downloadable" },
      { id: "l5", title: "Razon de Negocios (Art. 5-A CFF)", duration: 30, completed: true, type: "video" },
      { id: "l6", title: "Metodologia de documentacion de beneficio economico", duration: 25, completed: false, type: "video" },
      { id: "l7", title: "Template: Memorandum ejecutivo de justificacion", duration: 15, completed: false, type: "downloadable", premium: true },
      { id: "l8", title: "Arquitectura de Carpetas Digitales", duration: 35, completed: false, type: "video" },
      { id: "l9", title: "Sistema de respaldo para recuperacion en 48 horas", duration: 20, completed: false, type: "interactive" },
      { id: "l10", title: "Evaluacion Final y Certificado", duration: 30, completed: false, type: "quiz", premium: true }
    ]
  },
  "2": {
    id: "2",
    title: "Gobierno Corporativo Estrategico para PyMEs",
    description: "Transforma tu empresa de una operacion dependiente del fundador a una organizacion institucionalizada con procesos claros y delegacion efectiva.",
    difficulty: "intermediate",
    totalHours: 8,
    completedHours: 3.5,
    progress: 42,
    totalStudents: 890,
    rating: 4.8,
    lessons: [
      { id: "l1", title: "Senales de alarma: Cuando tu empresa no puede operar sin ti", duration: 20, completed: true, type: "video" },
      { id: "l2", title: "Del control total al liderazgo estrategico", duration: 25, completed: true, type: "video" },
      { id: "l3", title: "Framework de delegacion efectiva", duration: 30, completed: true, type: "video" },
      { id: "l4", title: "Evaluador de Madurez Corporativa", duration: 15, completed: false, type: "interactive" },
      { id: "l5", title: "Diseno de tu primer Consejo Consultivo", duration: 35, completed: false, type: "video" },
      { id: "l6", title: "Plantilla de acta constitutiva", duration: 10, completed: false, type: "downloadable", premium: true },
      { id: "l7", title: "KPIs para medir la institucionalizacion", duration: 25, completed: false, type: "video" }
    ]
  },
  "3": {
    id: "3",
    title: "Compliance Corporativo y Oficial de Cumplimiento",
    description: "Implementa sistemas de prevencion de fraude interno y riesgo penal empresarial, incluso con recursos limitados.",
    difficulty: "beginner",
    totalHours: 6,
    completedHours: 5.3,
    progress: 88,
    totalStudents: 650,
    rating: 4.7,
    lessons: [
      { id: "l1", title: "Responsabilidad Penal de las Personas Morales", duration: 20, completed: true, type: "video" },
      { id: "l2", title: "Tu empresa puede ir a la carcel?", duration: 15, completed: true, type: "video" },
      { id: "l3", title: "Diseno del rol de Oficial de Cumplimiento", duration: 25, completed: true, type: "video" },
      { id: "l4", title: "Sistema de Denuncias Anonimas con bajo presupuesto", duration: 20, completed: true, type: "video" },
      { id: "l5", title: "Generador de Codigo de Etica", duration: 30, completed: true, type: "interactive" },
      { id: "l6", title: "Auditoria de riesgos penales", duration: 25, completed: false, type: "video" },
      { id: "l7", title: "Template: Codigo de Etica (15 paginas)", duration: 10, completed: false, type: "downloadable", premium: true }
    ]
  }
}

interface Lesson {
  id: string
  title: string
  duration: number
  completed: boolean
  type: "video" | "downloadable" | "interactive" | "quiz"
  premium?: boolean
}

interface CourseDetail {
  id: string
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  totalHours: number
  completedHours: number
  progress: number
  totalStudents: number
  rating: number
  lessons: Lesson[]
}

export default function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const course = coursesData[id]
  const [currentLesson, setCurrentLesson] = useState<string | null>(null)
  
  if (!course) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-muted-foreground">Curso no encontrado</p>
      </div>
    )
  }
  
  const difficultyConfig = {
    beginner: { label: "Principiante", className: "bg-primary/20 text-primary border-primary/30" },
    intermediate: { label: "Intermedio", className: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    advanced: { label: "Avanzado", className: "bg-purple-500/20 text-purple-400 border-purple-500/30" }
  }
  
  const typeIcons = {
    video: Play,
    downloadable: Download,
    interactive: FileText,
    quiz: Award
  }
  
  const config = difficultyConfig[course.difficulty]
  
  // Find current lesson (first incomplete)
  const activeLesson = currentLesson || course.lessons.find(l => !l.completed)?.id || course.lessons[0].id
  
  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <Link 
        href="/dashboard" 
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al Dashboard
      </Link>
      
      {/* Course Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <Badge variant="outline" className={config.className}>
              {config.label}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Award className="h-4 w-4 text-amber-400" />
              <span>{course.rating}</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-3">
            {course.title}
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            {course.description}
          </p>
        </div>
        
        <Card className="w-full lg:w-72 shrink-0">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Tu Progreso</span>
              <span className="text-lg font-bold text-primary">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2 mb-4" />
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Clock className="h-4 w-4" />
                </div>
                <p className="text-lg font-semibold text-foreground">{course.completedHours}h</p>
                <p className="text-xs text-muted-foreground">de {course.totalHours}h</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Users className="h-4 w-4" />
                </div>
                <p className="text-lg font-semibold text-foreground">{course.totalStudents.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">estudiantes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Lessons List */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Contenido del Curso
        </h2>
        <div className="space-y-2">
          {course.lessons.map((lesson, index) => {
            const Icon = typeIcons[lesson.type]
            const isActive = lesson.id === activeLesson
            const isLocked = lesson.premium && !lesson.completed
            
            return (
              <button
                key={lesson.id}
                onClick={() => !isLocked && setCurrentLesson(lesson.id)}
                disabled={isLocked}
                className={cn(
                  "w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                  isActive && !isLocked
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card hover:border-primary/30",
                  isLocked && "opacity-60 cursor-not-allowed"
                )}
              >
                {/* Status Indicator */}
                <div className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  lesson.completed 
                    ? "bg-primary/20" 
                    : isActive 
                      ? "bg-primary" 
                      : "bg-secondary"
                )}>
                  {lesson.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : isLocked ? (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <span className={cn(
                      "text-sm font-semibold",
                      isActive ? "text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {index + 1}
                    </span>
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={cn(
                      "font-medium truncate",
                      lesson.completed ? "text-muted-foreground" : "text-foreground"
                    )}>
                      {lesson.title}
                    </h3>
                    {lesson.premium && (
                      <Badge variant="outline" className="text-xs border-primary/30 text-primary shrink-0">
                        PREMIUM
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Icon className="h-3 w-3" />
                      {lesson.type === "video" ? "Video" : 
                       lesson.type === "downloadable" ? "Descargable" :
                       lesson.type === "interactive" ? "Interactivo" : "Evaluacion"}
                    </span>
                    <span>{lesson.duration} min</span>
                  </div>
                </div>
                
                {/* Action */}
                {!lesson.completed && !isLocked && (
                  <Button 
                    size="sm" 
                    variant={isActive ? "default" : "outline"}
                    className={cn(
                      isActive 
                        ? "bg-primary text-primary-foreground" 
                        : "text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                    )}
                  >
                    {isActive ? "Continuar" : "Iniciar"}
                  </Button>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
