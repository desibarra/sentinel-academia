"use client"

import { useState } from "react"
import { CheckCircle2, PlayCircle, FileText, Download, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { courseService } from "@/lib/services/course-service"
import { toggleLessonCompletion } from "@/app/actions/lesson-actions"
import { trackEvent } from "@/app/actions/analytics-actions"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface LessonContentProps {
    courseId: string
    lesson: {
        id: string
        title: string
        description: string | null
        content_type: string
        video_url?: string | null
        article_content?: string | null
    }
    initialCompleted: boolean
    userId: string
}

export function LessonContent({ courseId, lesson, initialCompleted, userId }: LessonContentProps) {
    const [completed, setCompleted] = useState(initialCompleted)
    const [loading, setLoading] = useState(false)
    const router = useRouter()





    const handleToggleComplete = async () => {
        try {
            setLoading(true)
            const newStatus = !completed

            // Optimistic update
            setCompleted(newStatus)

            const result = await toggleLessonCompletion(courseId, lesson.id, newStatus)

            if (!result.success) {
                // Revert on failure
                setCompleted(!newStatus)
                toast.error("Error al actualizar progreso")
                return
            }

            if (newStatus) {
                toast.success("Lección completada", {
                    description: "Progreso actualizado correctamente."
                })
                // Fire and forget tracking
                trackEvent('lesson_completed', {
                    lessonId: lesson.id,
                    courseId: courseId,
                    title: lesson.title
                }, window.location.pathname)
            }

            router.refresh()
        } catch (error) {
            setCompleted(!completed) // Revert
            toast.error("Error de conexión")
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Video Player Placeholder */}
            {lesson.content_type === "video" && (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
                    {lesson.video_url ? (
                        <iframe
                            src={lesson.video_url.replace('watch?v=', 'embed/')}
                            className="h-full w-full"
                            allowFullScreen
                            title={lesson.title}
                        />
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center text-white/50 bg-neutral-900 border border-neutral-800">
                            <PlayCircle className="h-16 w-16 mb-4 opacity-50" />
                            <p>Video no disponible en demo</p>
                        </div>
                    )}
                </div>
            )}

            {/* Article Content */}
            <div className="prose prose-neutral dark:prose-invert max-w-none">
                <h1 className="mb-4 text-3xl font-bold">{lesson.title}</h1>

                {lesson.description && (
                    <p className="lead text-xl text-muted-foreground">{lesson.description}</p>
                )}

                {lesson.content_type === "article" && lesson.article_content && (
                    <div dangerouslySetInnerHTML={{ __html: lesson.article_content }} />
                )}

                {lesson.content_type === "downloadable" && (
                    <div className="my-8 rounded-lg border border-border p-8 text-center bg-secondary/10">
                        <FileText className="mx-auto h-12 w-12 text-primary mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Recurso Descargable</h3>
                        <p className="text-muted-foreground mb-6">Este módulo contiene plantillas y documentos esenciales.</p>
                        <Button className="gap-2">
                            <Download className="h-4 w-4" />
                            Descargar Archivos
                        </Button>
                    </div>
                )}
            </div>

            {/* Action Footer */}
            <div className="flex items-center justify-between border-t border-border pt-8 mt-12">
                <div className="flex flex-col gap-1">
                    <span className="text-sm text-muted-foreground">¿Terminaste esta lección?</span>
                    <p className="text-xs text-muted-foreground opacity-70">Marca para avanzar tu progreso</p>
                </div>

                <Button
                    onClick={handleToggleComplete}
                    disabled={loading}
                    size="lg"
                    variant={completed ? "outline" : "default"}
                    className={cn(
                        "gap-2 min-w-[200px] transition-all",
                        completed && "border-green-500/50 text-green-500 hover:text-green-600 bg-green-500/5"
                    )}
                >
                    {loading ? (
                        <RotateCw className="h-4 w-4 animate-spin" />
                    ) : completed ? (
                        <>
                            <CheckCircle2 className="h-5 w-5" />
                            Completada
                        </>
                    ) : (
                        "Marcar como Vista"
                    )}
                </Button>
            </div>
        </div>
    )
}
