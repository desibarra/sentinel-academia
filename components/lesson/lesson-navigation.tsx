import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface LessonNavigationProps {
    courseId: string
    prevLessonSlug?: string | null
    nextLessonSlug?: string | null
}

export function LessonNavigation({ courseId, prevLessonSlug, nextLessonSlug }: LessonNavigationProps) {
    return (
        <div className="flex items-center justify-between border-t border-border pt-6">
            <Button
                variant="ghost"
                className={cn("gap-2 pl-0 hover:bg-transparent hover:text-primary", !prevLessonSlug && "invisible")}
                asChild={!!prevLessonSlug}
                disabled={!prevLessonSlug}
            >
                {prevLessonSlug ? (
                    <Link href={`/dashboard/courses/${courseId}/lessons/${prevLessonSlug}`}>
                        <ChevronLeft className="h-4 w-4" />
                        <div className="flex flex-col items-start text-left">
                            <span className="text-xs text-muted-foreground font-normal">Anterior</span>
                            <span className="font-semibold">Lección Previa</span>
                        </div>
                    </Link>
                ) : (
                    <span>&nbsp;</span>
                )}
            </Button>

            <Button
                variant="ghost"
                className={cn("gap-2 pr-0 hover:bg-transparent hover:text-primary", !nextLessonSlug && "invisible")}
                asChild={!!nextLessonSlug}
                disabled={!nextLessonSlug}
            >
                {nextLessonSlug ? (
                    <Link href={`/dashboard/courses/${courseId}/lessons/${nextLessonSlug}`}>
                        <div className="flex flex-col items-end text-right">
                            <span className="text-xs text-muted-foreground font-normal">Siguiente</span>
                            <span className="font-semibold">Próxima Lección</span>
                        </div>
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                ) : (
                    <span>&nbsp;</span>
                )}
            </Button>
        </div>
    )
}
