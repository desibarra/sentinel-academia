import { AlertTriangle, Info, AlertCircle, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Alert {
  id: string
  title: string
  time: string
  severity: "info" | "warning" | "critical"
}

interface FiscalAlertsProps {
  alerts: Alert[]
  className?: string
}

export function FiscalAlerts({ alerts, className }: FiscalAlertsProps) {
  const severityConfig = {
    info: {
      icon: Info,
      className: "text-blue-400 bg-blue-400/10"
    },
    warning: {
      icon: AlertTriangle,
      className: "text-amber-400 bg-amber-400/10"
    },
    critical: {
      icon: AlertCircle,
      className: "text-red-400 bg-red-400/10"
    }
  }
  
  return (
    <div className={cn("rounded-2xl bg-card border border-border p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Alertas Fiscales</h3>
        <Link 
          href="/dashboard/alerts" 
          className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80"
        >
          Ver todas
          <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
      
      <div className="space-y-3">
        {alerts.map((alert) => {
          const config = severityConfig[alert.severity]
          const Icon = config.icon
          
          return (
            <div 
              key={alert.id}
              className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3 transition-colors hover:bg-secondary"
            >
              <div className={cn("rounded-lg p-2", config.className)}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-2">
                  {alert.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {alert.time}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
