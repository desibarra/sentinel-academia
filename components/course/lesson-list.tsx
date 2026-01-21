"use client"

import { Play, FileText, Download, Award, CheckCircle2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Lesson, UserProgress } from "@/lib/services/course-service"
import Link from "next/link"

interface LessonListProps {
    courseId: string
    lessons: Lesson[]
    progress: UserProgress[]
    userTier: string
    courseTier: string
    onLessonClick?: (lessonId: string) => void
}

const tiers = ["explorador", "protector", "estratega"]

export function LessonList({ courseId, lessons, progress, userTier, courseTier }: LessonListProps) {
    const typeIcons = {
        video: Play,
        downloadable: Download,
        interactive_tool: FileText,
        quiz: Award,
        article: FileText,
        case_study: FileText
    }

    const userTierIndex = tiers.indexOf(userTier)
    const courseTierIndex = tiers.indexOf(courseTier)
    const hasCourseAccess = userTierIndex >= courseTierIndex

    // Helper to check if lesson is completed
    const isCompleted = (lessonId: string) => {
        return progress.some(p => p.lesson_id === lessonId && p.status === "completed")
    }

    // Calculate locks based on sequential progress and tier access
    // For now, we only enforce Tier Access. 
    // Sequential enforcement can be added if 'order_index' matters strictly.

    return (
        <div className="space-y-4">
            {lessons.map((lesson, index) => {
                const Icon = typeIcons[lesson.content_type] || FileText
                const completed = isCompleted(lesson.id)

                // Locked if: (Premium AND No Course Access)
                // We could also add sequential locking: index > 0 && !isCompleted(lessons[index-1].id)
                const isLocked = (lesson.is_premium && !hasCourseAccess)

                return (
                    <div
                        key={lesson.id}
                        className={cn(
                            "group relative flex items-center gap-4 rounded-xl border p-4 transition-all hover:border-primary/30",
                            completed ? "bg-secondary/20" : "bg-card",
                            isLocked && "opacity-75 bg-secondary/10"
                        )}
                    >
                        {/* Status Icon */}
                        <div className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
                            completed
                                ? "bg-green-500/10 text-green-500"
                                : isLocked
                                    ? "bg-secondary text-muted-foreground"
                                    : "bg-primary/10 text-primary"
                        )}>
                            {completed ? (
                                <CheckCircle2 className="h-5 w-5" />
                            ) : isLocked ? (
                                <Lock className="h-5 w-5" />
                            ) : (
                                <span className="text-sm font-bold">{index + 1}</span>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className={cn(
                                    "font-medium truncate",
                                    completed ? "text-muted-foreground" : "text-foreground"
                                )}>
                                    {lesson.title}
                                </h3>
                                {lesson.is_premium && (
                                    <Badge variant="outline" className="text-[10px] uppercase border-amber-500/30 text-amber-500 shrink-0">
                                        Premium
                                    </Badge>
                                )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Icon className="h-3 w-3" />
                                    {lesson.content_type.replace('_', ' ').toUpperCase()}
                                </span>
                                <span>{lesson.duration_minutes} min</span>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="shrink-0">
                            {isLocked ? (
                                <Button size="sm" variant="ghost" disabled className="gap-2">
                                    <Lock className="h-4 w-4" />
                                    <span className="hidden sm:inline">Bloqueado</span>
                                </Button>
                            ) : (
                                <Button
                                    size="sm"
                                    variant={completed ? "outline" : "default"}
                                    className={cn(completed && "text-muted-foreground")}
                                    asChild
                                >
                                    <Link href={`/dashboard/courses/${courseId}/lessons/${lesson.slug}`}>
                                        {completed ? "Repasar" : "Iniciar"}
                                    </Link>
                                </Button>
                            )}
                        </div>

                        {/* Upgrade Overlay for Locked Items (Optional, keeps it clean for now) */}
                    </div>
                )
            })}

            {!hasCourseAccess && (
                <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-6 text-center">
                    <h3 className="text-lg font-semibold text-amber-500 mb-2">Contenido Exclusivo {courseTier.toUpperCase()}</h3>
                    <p className="text-muted-foreground mb-4">
                        Sube tu nivel de suscripción para acceder a este curso completo y desbloquear todas las herramientas.
                    </p>
                    <Button className="bg-amber-500 text-black hover:bg-amber-400 font-bold">
                        Mejorar mi Plan
                    </Button>
                </div>
            )}
        </div>
    )
}
