"use client"

import { Search, Bell, MessageSquare } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface HeaderProps {
  userName?: string
  userAvatar?: string
  userTier?: "free" | "protector" | "estratega"
}

export function Header({ 
  userName = "Alex Sterling", 
  userAvatar,
  userTier = "estratega"
}: HeaderProps) {
  const tierLabels = {
    free: "Explorador",
    protector: "Protector",
    estratega: "VIP"
  }
  
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input 
          placeholder="Buscar cursos, mentores o temas..."
          className="pl-10 bg-secondary border-0 focus-visible:ring-primary"
        />
      </div>
      
      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            3
          </span>
        </Button>
        
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <MessageSquare className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-3 pl-2 border-l border-border">
          <Badge 
            variant="outline" 
            className="border-primary/50 bg-primary/10 text-primary font-semibold"
          >
            {tierLabels[userTier]}
          </Badge>
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">{userName}</p>
            <p className="text-xs text-muted-foreground">Miembro Premium</p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-primary/30">
            <AvatarImage src={userAvatar || "/placeholder.svg"} alt={userName} />
            <AvatarFallback className="bg-primary/20 text-primary font-semibold">
              {userName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
