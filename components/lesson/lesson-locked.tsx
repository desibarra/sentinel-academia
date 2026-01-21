import { Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface LessonLockedProps {
    title: string
    requiredTier: string
}

export function LessonLocked({ title, requiredTier }: LessonLockedProps) {
    return (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border p-8 text-center bg-card">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary mb-6">
                <Lock className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">
                {title}
            </h2>
            <p className="text-muted-foreground max-w-[400px] mb-8">
                Esta lección es exclusiva para miembros <span className="font-semibold text-primary capitalize">{requiredTier}</span> o superior. Sube de nivel para acceder a todo el contenido.
            </p>

            <div className="flex flex-col gap-3 w-full max-w-xs">
                <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold border-0">
                    Obtener Acceso {requiredTier}
                </Button>
                <Button variant="ghost" asChild>
                    <Link href="/dashboard">
                        Volver al Dashboard
                    </Link>
                </Button>
            </div>
        </div>
    )
}
