import Link from "next/link"
import { 
  Calculator, 
  FileText, 
  Shield, 
  Calendar,
  ChevronRight 
} from "lucide-react"
import { cn } from "@/lib/utils"

const actions = [
  {
    title: "Calculadora de Riesgo",
    description: "Evalua tu exposicion fiscal",
    href: "/dashboard/tools/risk-calculator",
    icon: Calculator,
    color: "bg-primary/10 text-primary"
  },
  {
    title: "Boveda Digital",
    description: "Accede a tus templates",
    href: "/dashboard/vault",
    icon: FileText,
    color: "bg-blue-500/10 text-blue-400"
  },
  {
    title: "Diagnostico Riesgo",
    description: "Actualiza tu perfil",
    href: "/onboarding/diagnostic",
    icon: Shield,
    color: "bg-amber-500/10 text-amber-400"
  },
  {
    title: "Agendar Asesoria",
    description: "Habla con un experto",
    href: "/dashboard/advisory",
    icon: Calendar,
    color: "bg-purple-500/10 text-purple-400"
  }
]

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <div className={cn("rounded-2xl bg-card border border-border p-5", className)}>
      <h3 className="mb-4 font-semibold text-foreground">Acciones Rapidas</h3>
      
      <div className="space-y-2">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="group flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-secondary"
          >
            <div className={cn("rounded-lg p-2.5", action.color)}>
              <action.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {action.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {action.description}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  )
}
