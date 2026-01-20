"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  FileBox, 
  Settings,
  LogOut,
  Shield,
  TrendingUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mis Cursos", href: "/dashboard/courses", icon: BookOpen },
  { name: "Mentores", href: "/dashboard/mentors", icon: Users },
  { name: "Recursos", href: "/dashboard/resources", icon: FileBox },
  { name: "Configuracion", href: "/dashboard/settings", icon: Settings },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  
  return (
    <aside className={cn(
      "flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border",
      className
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <Shield className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground">Sentinel</h1>
          <p className="text-xs font-medium text-primary">ACADEMIA FISCAL</p>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5",
                isActive ? "text-primary" : "text-muted-foreground"
              )} />
              {item.name}
            </Link>
          )
        })}
      </nav>
      
      {/* Progress Widget */}
      <div className="mx-3 mb-4 rounded-xl bg-surface-elevated p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Progreso Total
          </span>
          <span className="text-xs font-semibold text-primary">+5.2%</span>
        </div>
        <div className="mb-3 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-foreground">78%</span>
        </div>
        <Progress value={78} className="h-2 mb-4" />
        <Button 
          variant="outline" 
          className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
        >
          <TrendingUp className="mr-2 h-4 w-4" />
          Ver Analiticas
        </Button>
      </div>
      
      {/* Sign Out */}
      <div className="border-t border-sidebar-border p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground">
          <LogOut className="h-5 w-5" />
          Cerrar Sesion
        </button>
      </div>
    </aside>
  )
}
