"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Lock,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { RiskResult } from "@/types/diagnostic"

export default function ResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<RiskResult | null>(null)
  const [animatedScore, setAnimatedScore] = useState(0)
  
  useEffect(() => {
    const stored = sessionStorage.getItem("diagnosticResult")
    if (stored) {
      const parsed = JSON.parse(stored) as RiskResult
      setResult(parsed)
      
      // Animate score counter
      let current = 0
      const target = parsed.totalScore
      const duration = 2000
      const increment = target / (duration / 16)
      
      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          setAnimatedScore(target)
          clearInterval(timer)
        } else {
          setAnimatedScore(Math.round(current))
        }
      }, 16)
      
      return () => clearInterval(timer)
    } else {
      router.push("/onboarding/diagnostic")
    }
  }, [router])
  
  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }
  
  const riskConfig = {
    bajo: {
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary",
      icon: CheckCircle2,
      label: "BAJO",
      message: "Tu empresa tiene buenas practicas de blindaje fiscal."
    },
    medio: {
      color: "text-amber-400",
      bgColor: "bg-amber-400/10",
      borderColor: "border-amber-400",
      icon: AlertTriangle,
      label: "MEDIO",
      message: "Tu empresa presenta algunas vulnerabilidades que debes atender."
    },
    alto: {
      color: "text-red-400",
      bgColor: "bg-red-400/10",
      borderColor: "border-red-400",
      icon: AlertCircle,
      label: "CRITICO",
      message: "Tu empresa presenta vulnerabilidades significativas que requieren atencion urgente."
    }
  }
  
  const config = riskConfig[result.riskLevel]
  const RiskIcon = config.icon
  
  const breakdownItems = [
    { label: "Documentacion de Materialidad", value: result.breakdown.materialidad, key: "materialidad" },
    { label: "Razon de Negocios (Art. 5-A)", value: result.breakdown.razonNegocios, key: "razonNegocios" },
    { label: "Gobierno Corporativo", value: result.breakdown.gobierno, key: "gobierno" },
    { label: "Preparacion para Auditoria", value: result.breakdown.auditoria, key: "auditoria" }
  ]
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">Sentinel Academia</h1>
            <p className="text-xs text-muted-foreground">Resultados del Diagnostico</p>
          </div>
        </div>
      </header>
      
      <main className="px-6 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Score Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className={cn("mb-8 border-2", config.borderColor, config.bgColor)}>
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <Badge variant="outline" className={cn("mb-4", config.color, config.borderColor)}>
                    <RiskIcon className="mr-1 h-3 w-3" />
                    NIVEL DE RIESGO {config.label}
                  </Badge>
                  
                  <div className="mb-4">
                    <span className={cn("text-7xl font-bold", config.color)}>
                      {animatedScore}
                    </span>
                    <span className="text-2xl text-muted-foreground">/100</span>
                  </div>
                  
                  <p className="max-w-md text-muted-foreground">
                    {config.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          {/* Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Desglose por Dimension
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {breakdownItems.map((item) => (
                <Card key={item.key} className="bg-card">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        {item.label}
                      </span>
                      <span className={cn(
                        "text-lg font-bold",
                        item.value >= 70 ? "text-primary" : 
                        item.value >= 40 ? "text-amber-400" : "text-red-400"
                      )}>
                        {item.value}/100
                      </span>
                    </div>
                    <Progress 
                      value={item.value} 
                      className="h-2"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
          
          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              Tu Hoja de Ruta de Blindaje
            </h2>
            
            <div className="space-y-4">
              {result.recommendations.map((rec, index) => {
                const phaseConfig = {
                  urgente: { 
                    label: "URGENTE", 
                    className: "bg-red-400/10 text-red-400 border-red-400/30",
                    locked: false
                  },
                  corto_plazo: { 
                    label: "30 DIAS", 
                    className: "bg-amber-400/10 text-amber-400 border-amber-400/30",
                    locked: index > 0
                  },
                  mediano_plazo: { 
                    label: "90 DIAS", 
                    className: "bg-blue-400/10 text-blue-400 border-blue-400/30",
                    locked: true
                  }
                }
                
                const phase = phaseConfig[rec.phase]
                
                return (
                  <Card 
                    key={index} 
                    className={cn(
                      "border transition-all",
                      phase.locked ? "opacity-60" : "hover:border-primary/50"
                    )}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <Badge variant="outline" className={phase.className}>
                          {phase.label}
                        </Badge>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">
                            {rec.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {rec.description}
                          </p>
                          {phase.locked ? (
                            <Button variant="outline" size="sm" disabled>
                              <Lock className="mr-2 h-3 w-3" />
                              Requiere cuenta Protector
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm" className="text-primary border-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                              <Download className="mr-2 h-3 w-3" />
                              {rec.action}
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </motion.div>
          
          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30">
              <CardHeader>
                <CardTitle className="text-center">
                  Elige como quieres resolver esto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  {/* Free Tier */}
                  <Card className="bg-card border-border">
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-foreground mb-2">Explorador</h3>
                      <p className="text-2xl font-bold text-foreground mb-4">GRATIS</p>
                      <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          1 modulo completo
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          3 templates basicos
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          Alertas semanales
                        </li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/dashboard">
                          Comenzar Gratis
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                  
                  {/* Protector Tier */}
                  <Card className="bg-card border-primary relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">MAS POPULAR</Badge>
                    </div>
                    <CardContent className="p-5 pt-6">
                      <h3 className="font-semibold text-foreground mb-2">Protector</h3>
                      <p className="text-2xl font-bold text-foreground mb-1">$499<span className="text-sm font-normal text-muted-foreground">/mes</span></p>
                      <p className="text-xs text-primary mb-4">50% OFF primer mes</p>
                      <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          5 modulos completos
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          50+ templates
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          Comunidad con respuesta 48h
                        </li>
                      </ul>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Actualizar Ahora
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                  
                  {/* Estratega Tier */}
                  <Card className="bg-card border-border">
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-foreground mb-2">Estratega</h3>
                      <p className="text-2xl font-bold text-foreground mb-1">$1,299<span className="text-sm font-normal text-muted-foreground">/mes</span></p>
                      <p className="text-xs text-muted-foreground mb-4">Sesion inicial GRATIS</p>
                      <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          Todo de Protector
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          Asesoria 1-1 trimestral
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          Respuesta prioritaria 24h
                        </li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        Hablar con un Experto
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
