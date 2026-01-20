import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface CourseCardProps {
  id: string
  title: string
  thumbnail?: string
  difficulty: "beginner" | "intermediate" | "advanced"
  progress: number
  participants?: { name: string; avatar?: string }[]
  className?: string
}

export function CourseCard({ 
  id,
  title, 
  thumbnail, 
  difficulty, 
  progress, 
  participants = [],
  className 
}: CourseCardProps) {
  const difficultyConfig = {
    beginner: { 
      label: "PRINCIPIANTE", 
      className: "bg-primary/20 text-primary border-primary/30" 
    },
    intermediate: { 
      label: "INTERMEDIO", 
      className: "bg-amber-500/20 text-amber-400 border-amber-500/30" 
    },
    advanced: { 
      label: "AVANZADO", 
      className: "bg-purple-500/20 text-purple-400 border-purple-500/30" 
    }
  }
  
  const config = difficultyConfig[difficulty]
  
  return (
    <div className={cn(
      "group overflow-hidden rounded-2xl bg-card border border-border transition-all hover:border-primary/30",
      className
    )}>
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        {thumbnail ? (
          <Image 
            src={thumbnail || "/placeholder.svg"} 
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
            <div className="text-6xl font-bold text-primary/20">
              {title.charAt(0)}
            </div>
          </div>
        )}
        <Badge 
          variant="outline" 
          className={cn(
            "absolute right-3 top-3 text-[10px] font-bold",
            config.className
          )}
        >
          {config.label}
        </Badge>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="mb-4 text-lg font-semibold leading-tight text-foreground line-clamp-2 min-h-[3.5rem]">
          {title}
        </h3>
        
        {/* Progress */}
        <div className="mb-4 flex items-center gap-3">
          <Progress value={progress} className="h-1.5 flex-1" />
          <span className="text-sm font-semibold text-primary">{progress}%</span>
        </div>
        
        {/* Footer */}
        <div className="flex items-center justify-between">
          {/* Participants */}
          <div className="flex -space-x-2">
            {participants.slice(0, 3).map((participant, index) => (
              <Avatar 
                key={index} 
                className="h-7 w-7 border-2 border-card"
              >
                <AvatarImage src={participant.avatar || "/placeholder.svg"} alt={participant.name} />
                <AvatarFallback className="bg-secondary text-xs text-muted-foreground">
                  {participant.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            ))}
            {participants.length > 3 && (
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-secondary text-xs font-medium text-muted-foreground">
                +{participants.length - 3}
              </div>
            )}
          </div>
          
          <Button 
            asChild
            size="sm" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
          >
            <Link href={`/dashboard/courses/${id}`}>
              CONTINUAR
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
