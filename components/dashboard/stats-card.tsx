import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  subtitle?: string
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon?: LucideIcon
  className?: string
}

export function StatsCard({ 
  title, 
  value, 
  subtitle,
  change, 
  changeType = "neutral",
  icon: Icon,
  className 
}: StatsCardProps) {
  const changeIcons = {
    positive: TrendingUp,
    negative: TrendingDown,
    neutral: Minus
  }
  
  const ChangeIcon = changeIcons[changeType]
  
  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl bg-card border border-border p-6 transition-all hover:border-primary/30",
      className
    )}>
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        {Icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        )}
      </div>
      
      <div className="mt-3">
        <span className="text-4xl font-bold tracking-tight text-foreground">
          {value}
        </span>
      </div>
      
      <div className="mt-2 flex items-center gap-2">
        {change && (
          <div className={cn(
            "flex items-center gap-1 text-sm font-medium",
            changeType === "positive" && "text-primary",
            changeType === "negative" && "text-destructive",
            changeType === "neutral" && "text-muted-foreground"
          )}>
            <ChangeIcon className="h-3 w-3" />
            <span>{change}</span>
          </div>
        )}
        {subtitle && (
          <span className="text-sm text-muted-foreground">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  )
}
