"use client"

import { useState, useEffect } from "react"
import { Bot, Sparkles, AlertTriangle, FileText, ArrowRight, PlayCircle, Loader2, Info, CheckCircle2, ShieldCheck, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { DashboardRecommendations } from "@/lib/services/recommendation-service"
import { FiscalAIResponse, FiscalContext } from "@/types/fiscal-ai"
import { mockCallAI } from "@/lib/ai/mock-service"
import { buildFiscalAIPrompt } from "@/lib/ai/prompt-builder"
import { toast } from "sonner"
import { trackEvent } from "@/app/actions/analytics-actions"

interface DashboardAIWidgetProps {
    userProfile: FiscalContext['userProfile']
    activeAlerts: FiscalContext['activeAlerts']
    availableTools: FiscalContext['availableTools']
    recommendations: DashboardRecommendations
    currentDate: string
}

export function DashboardAIWidget({
    userProfile,
    activeAlerts,
    availableTools,
    recommendations,
    currentDate
}: DashboardAIWidgetProps) {
    const [aiState, setAiState] = useState<"idle" | "loading" | "ready">("idle")
    const [aiResponse, setAiResponse] = useState<FiscalAIResponse | null>(null)
    const [loadingText, setLoadingText] = useState("Iniciando análisis...")

    // Dynamic loading text effect
    useEffect(() => {
        if (aiState === 'loading') {
            const texts = [
                "Consultando normativa vigente...",
                "Cruzando perfil con listas negras...",
                "Generando estrategia de blindaje...",
                "Finalizando diagnóstico..."
            ]
            let i = 0
            const interval = setInterval(() => {
                setLoadingText(texts[i % texts.length])
                i++
            }, 800)
            return () => clearInterval(interval)
        }
    }, [aiState])

    const handleConsultAI = async () => {
        setAiState("loading")
        try {
            const context: FiscalContext = { userProfile, activeAlerts, availableTools, currentDate }
            const prompt = buildFiscalAIPrompt(context)
            const response = await mockCallAI(prompt)
            setAiResponse(response)
            setAiState("ready")
            toast.success("Diagnóstico completado correctamente")
            trackEvent('ai_consultation', { context: 'dashboard' }, '/dashboard')
        } catch (error) {
            console.error(error)
            toast.error("No pudimos contactar a Sentinel AI")
            setAiState("idle")
        }
    }

    const primaryRec = recommendations.primaryCourseRecommendation
    const hasCriticalRisks = activeAlerts.some(a => a.severity === 'critical')
    const isAllClear = activeAlerts.length === 0 && !primaryRec

    return (
        <Card className="overflow-hidden border-border/60 shadow-sm bg-gradient-to-b from-card to-background">
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border/60">

                {/* LEFT COLUMN: Context & Quick Actions (7 cols) */}
                <div className="lg:col-span-7 p-6 space-y-6">

                    {/* Header Section */}
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="font-semibold text-lg flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-primary" />
                                Monitor de Riesgos
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                {isAllClear
                                    ? "Tu situación fiscal se ve estable hoy."
                                    : "Detectamos eventos que requieren tu atención."}
                            </p>
                        </div>
                        {hasCriticalRisks ? (
                            <Badge variant="destructive" className="bg-red-500/10 text-red-600 hover:bg-red-500/20 border-red-200">
                                <AlertTriangle className="h-3 w-3 mr-1" /> Atención Requerida
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                                <CheckCircle2 className="h-3 w-3 mr-1" /> Sistema Nominal
                            </Badge>
                        )}
                    </div>

                    {/* Critical Alerts Stack */}
                    {activeAlerts.length > 0 ? (
                        <div className="space-y-3">
                            {activeAlerts.slice(0, 2).map((alert) => (
                                <div
                                    key={alert.id}
                                    className={cn(
                                        "group flex gap-4 p-4 rounded-xl border transition-all hover:shadow-md",
                                        alert.severity === 'critical'
                                            ? "bg-red-50 dark:bg-red-950/10 border-red-100 dark:border-red-900/30"
                                            : "bg-amber-50 dark:bg-amber-950/10 border-amber-100 dark:border-amber-900/30"
                                    )}
                                >
                                    <div className={cn(
                                        "p-2 rounded-lg shrink-0 h-fit",
                                        alert.severity === 'critical' ? "bg-white text-red-600" : "bg-white text-amber-600"
                                    )}>
                                        <AlertTriangle className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className={cn("font-medium text-sm", alert.severity === 'critical' ? "text-red-900 dark:text-red-200" : "text-amber-900 dark:text-amber-200")}>
                                            {alert.title}
                                        </h4>
                                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                            {alert.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-6 rounded-xl border border-dashed border-border bg-secondary/5 text-center">
                            <p className="text-sm text-muted-foreground">No hay alertas críticas activas. Es buen momento para capacitarse.</p>
                        </div>
                    )}

                    {/* Action Cards (Grid) */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2">
                        {/* Recommended Course */}
                        {primaryRec ? (
                            <div className="flex flex-col justify-between p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
                                <div className="space-y-3">
                                    <Badge variant="secondary" className="text-xs font-normal">Sugerencia de hoy</Badge>
                                    <div>
                                        <h4 className="font-medium text-sm line-clamp-1">{primaryRec.title}</h4>
                                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{primaryRec.description}</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="default" className="w-full mt-4 gap-2 h-8 text-xs font-medium" asChild>
                                    <Link href={primaryRec.actionUrl || "#"}>
                                        <PlayCircle className="h-3.5 w-3.5" /> Estudiar Ahora
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            // Empty State Recommendation
                            <div className="flex flex-col justify-between p-4 rounded-xl bg-secondary/10 border border-transparent">
                                <div className="space-y-2">
                                    <h4 className="font-medium text-sm">Todo al día</h4>
                                    <p className="text-xs text-muted-foreground">Explora el catálogo completo para seguir avanzando.</p>
                                </div>
                                <Button size="sm" variant="ghost" className="w-full mt-4 h-8 text-xs" asChild>
                                    <Link href="/dashboard/courses">Ver Catálogo</Link>
                                </Button>
                            </div>
                        )}

                        {/* Vault Shortcut */}
                        <div className="flex flex-col justify-between p-4 rounded-xl bg-card border border-border/60 hover:border-primary/30 transition-colors">
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <FileText className="h-4 w-4" />
                                    <span className="text-xs font-medium">Bóveda Digital</span>
                                </div>
                                <div>
                                    <h4 className="font-medium text-sm">
                                        {recommendations.suggestedVaultDocs[0]?.title || "Plantillas y Contratos"}
                                    </h4>
                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                        {recommendations.suggestedVaultDocs[0]?.description || "Documentación legal lista para usar."}
                                    </p>
                                </div>
                            </div>
                            <Button size="sm" variant="outline" className="w-full mt-4 gap-2 h-8 text-xs" asChild>
                                <Link href="/dashboard/vault">
                                    Acceder <ArrowRight className="h-3 w-3" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: AI Analysis (5 cols) */}
                <div className="lg:col-span-5 bg-secondary/5 p-6 flex flex-col h-full min-h-[400px]">
                    {/* AI Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="relative">
                            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                                <Bot className="h-5 w-5" />
                            </div>
                            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500 border-2 border-white"></span>
                            </span>
                        </div>
                        <div>
                            <h3 className="font-semibold text-base text-indigo-900 dark:text-indigo-100">Sentinel AI</h3>
                            <p className="text-xs text-indigo-600/80 dark:text-indigo-300 font-medium">Auditoría en tiempo real</p>
                        </div>
                    </div>

                    {/* AI Content Area */}
                    <div className="flex-1 flex flex-col">
                        {aiState === 'idle' && (
                            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-5 py-4">
                                <div className="h-20 w-20 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center">
                                    <Sparkles className="h-8 w-8 text-indigo-400" />
                                </div>
                                <div className="space-y-2 max-w-[240px]">
                                    <p className="text-sm font-medium text-foreground">¿Dudas sobre tu riesgo?</p>
                                    <p className="text-xs text-muted-foreground">
                                        Solicita un diagnóstico profundo basado en tus alertas activas y progreso de cursos.
                                    </p>
                                </div>
                                <Button
                                    onClick={handleConsultAI}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/10 transition-all hover:shadow-lg"
                                >
                                    <Zap className="h-4 w-4 mr-2 fill-current" /> Analizar mi Situación
                                </Button>
                            </div>
                        )}

                        {aiState === 'loading' && (
                            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in duration-500">
                                <div className="relative">
                                    <div className="h-16 w-16 rounded-full border-4 border-indigo-100 border-t-indigo-500 animate-spin"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Bot className="h-6 w-6 text-indigo-600" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-foreground">{loadingText}</p>
                                    <p className="text-xs text-muted-foreground">Esto tomará unos segundos...</p>
                                </div>
                            </div>
                        )}

                        {aiState === 'ready' && aiResponse && (
                            <div className="flex-1 flex flex-col space-y-4 animate-in slide-in-from-bottom-4 duration-500">
                                <ScrollArea className="flex-1 pr-4 -mr-4 max-h-[300px]">
                                    <div className="space-y-4">
                                        {/* Analysis Bubble */}
                                        <div className="bg-white dark:bg-secondary rounded-lg p-4 shadow-sm border border-indigo-100 dark:border-indigo-900/20 relative">
                                            <div className="absolute -left-2 top-4 w-4 h-4 bg-white dark:bg-secondary border-b border-l border-indigo-100 dark:border-indigo-900/20 transform rotate-45"></div>
                                            <p className="text-sm leading-relaxed text-foreground/90">{aiResponse.analysis}</p>
                                        </div>

                                        {/* Divider */}
                                        <div className="flex items-center gap-2">
                                            <div className="h-px flex-1 bg-border"></div>
                                            <span className="text-[10px] font-semibold text-muted-foreground tracking-wider uppercase">Recomendaciones</span>
                                            <div className="h-px flex-1 bg-border"></div>
                                        </div>

                                        {/* Action Items */}
                                        <div className="space-y-2">
                                            {aiResponse.recommendations.map((rec, i) => (
                                                <div key={i} className="flex gap-3 text-xs bg-card p-2 rounded-md border border-border/50">
                                                    <span className="text-lg leading-none">{rec.type === 'action' ? '⚡' : '📘'}</span>
                                                    <div>
                                                        <span className="font-semibold block mb-0.5">{rec.title}</span>
                                                        <span className="text-muted-foreground">{rec.description}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </ScrollArea>

                                <Button variant="outline" size="sm" onClick={() => setAiState('idle')} className="w-full text-xs text-muted-foreground hover:text-foreground">
                                    Nueva Consulta
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    )
}
