import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, Award, PlayCircle } from "lucide-react"

interface CourseHeaderProps {
    title: string
    description: string | null
    difficulty: string
    rating?: number
    stats: {
        totalHours: number
        completedHours: number
        progressPercentage: number
        totalStudents?: number
    }
}

export function CourseHeader({ title, description, difficulty, rating = 4.9, stats }: CourseHeaderProps) {
    const difficultyConfig: Record<string, { label: string, className: string }> = {
        beginner: { label: "Principiante", className: "bg-primary/20 text-primary border-primary/30" },
        intermediate: { label: "Intermedio", className: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
        advanced: { label: "Avanzado", className: "bg-purple-500/20 text-purple-400 border-purple-500/30" }
    }

    const config = difficultyConfig[difficulty] || difficultyConfig.intermediate

    return (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                    <Badge variant="outline" className={config.className}>
                        {config.label}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Award className="h-4 w-4 text-amber-400" />
                        <span>{rating}</span>
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-3 leading-tight">
                    {title}
                </h1>
                <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
                    {description}
                </p>
            </div>

            <Card className="w-full lg:w-80 shrink-0 border-border bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-foreground">Tu Progreso</span>
                        <span className="text-2xl font-bold text-primary">{stats.progressPercentage}%</span>
                    </div>
                    <Progress value={stats.progressPercentage} className="h-2 mb-6" />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-secondary/30">
                            <Clock className="h-5 w-5 text-muted-foreground mb-1" />
                            <p className="text-lg font-bold text-foreground">{stats.completedHours}h</p>
                            <p className="text-xs text-muted-foreground">de {stats.totalHours}h</p>
                        </div>
                        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-secondary/30">
                            <Users className="h-5 w-5 text-muted-foreground mb-1" />
                            <p className="text-lg font-bold text-foreground">{(stats.totalStudents || 1200).toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">estudiantes</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
