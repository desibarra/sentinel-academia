"use client"

import { useState } from "react"
import { Bot, Sparkles, Zap, ArrowRight, Lightbulb, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { FiscalAIResponse, FiscalContext } from "@/types/fiscal-ai"
import { mockCallAI } from "@/lib/ai/mock-service"
import { buildFiscalAIPrompt } from "@/lib/ai/prompt-builder"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface CourseAIWidgetProps {
    courseTitle: string
    courseCategory: string
    userProfile: FiscalContext['userProfile']
    relatedAlerts: FiscalContext['activeAlerts']
    relatedTools: FiscalContext['availableTools']
    currentDate: string
    isLessonCompleted?: boolean
}

export function CourseAIWidget({
    courseTitle,
    courseCategory,
    userProfile,
    relatedAlerts,
    relatedTools,
    currentDate,
    isLessonCompleted = false
}: CourseAIWidgetProps) {
    const [state, setState] = useState<"idle" | "loading" | "ready">("idle")
    const [response, setResponse] = useState<FiscalAIResponse | null>(null)

    const handleAnalyze = async () => {
        setState("loading")
        try {
            // Create a focused prompt for this course context
            const context: FiscalContext = {
                userProfile,
                activeAlerts: relatedAlerts,
                availableTools: relatedTools,
                currentDate
            }

            const basePrompt = buildFiscalAIPrompt(context)
            const focus = isLessonCompleted
                ? `FOCUS: EL USUARIO YA COMPLETÓ LA LECCIÓN. Sugiérele "Pasos siguientes para implementar lo aprendido" o ir a la siguiente lección.`
                : `FOCUS: APLICACIÓN PRÁCTICA DEL CURSO "${courseTitle}". Ayuda a entender los puntos clave.`

            const coursePrompt = `${focus}\n${basePrompt}`

            const res = await mockCallAI(coursePrompt)
            setResponse(res)
            setState("ready")
            toast.success(isLessonCompleted ? "Siguientes pasos generados" : "Estrategia generada")
        } catch (e) {
            console.error(e)
            toast.error("Error al conectar con el asistente")
            setState("idle")
        }
    }

    const hasAlerts = relatedAlerts.length > 0

    return (
        <Card className="h-full border-l-4 border-l-primary/60 border-y border-r border-border shadow-sm flex flex-col">
            <CardHeader className="pb-3 bg-secondary/5">
                <div className="flex items-center gap-2 mb-1">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Bot className="h-4 w-4" />
                    </div>
                    <div>
                        <CardTitle className="text-sm font-semibold">Tutor del Curso</CardTitle>
                        <CardDescription className="text-xs">Inteligencia Aplicada</CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="flex-1 p-4 flex flex-col gap-4">
                {/* Context Summary Box */}
                {state === 'idle' && (
                    <div className="space-y-4">
                        <div className="bg-secondary/10 rounded-lg p-3 text-xs space-y-2">
                            <p className="font-medium text-muted-foreground uppercase tracking-wider text-[10px]">Contexto Detectado</p>
                            {hasAlerts ? (
                                <div className="flex items-start gap-2 text-amber-600 dark:text-amber-400">
                                    <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0" />
                                    <span>{relatedAlerts.length} alertas relevantes activas para este tema.</span>
                                </div>
                            ) : (
                                <div className="flex items-start gap-2 text-green-600 dark:text-green-400">
                                    <CheckCircle2 className="h-3 w-3 mt-0.5 shrink-0" />
                                    <span>Tema sin riesgos urgentes activos. Oportunidad de optimización.</span>
                                </div>
                            )}
                            <div className="flex items-start gap-2 text-blue-600 dark:text-blue-400">
                                <BookOpen className="h-3 w-3 mt-0.5 shrink-0" />
                                <span>42% de avance promedio en usuarios de tu industria.</span>
                            </div>
                        </div>

                        <div className="text-center space-y-3 py-4">
                            <p className="text-sm font-medium text-foreground">
                                ¿Cómo aplico "{courseTitle}" en mi empresa?
                            </p>
                            <Button onClick={handleAnalyze} className="w-full gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white border-0 shadow-md">
                                <Zap className="h-4 w-4" /> Generar Plan de Acción
                            </Button>
                        </div>
                    </div>
                )}

                {state === 'loading' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-8 animate-in fade-in">
                        <div className="relative h-12 w-12">
                            <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                            <Bot className="absolute inset-0 m-auto h-5 w-5 text-primary" />
                        </div>
                        <p className="text-xs text-muted-foreground animate-pulse">
                            Analizando contenido del curso<br />y cruzando con tus alertas...
                        </p>
                    </div>
                )}

                {state === 'ready' && response && (
                    <div className="flex-1 flex flex-col space-y-4 animate-in slide-in-from-bottom-2">
                        <ScrollArea className="flex-1 -mx-2 px-2 max-h-[400px]">
                            <div className="space-y-4">
                                <div className="bg-indigo-50 dark:bg-indigo-950/20 rounded-lg p-3 text-xs leading-relaxed border border-indigo-100 dark:border-indigo-900/30">
                                    <span className="font-semibold block mb-1 text-indigo-700 dark:text-indigo-300">Análisis:</span>
                                    {response.analysis}
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                                        <Lightbulb className="h-3 w-3" /> Acciones Sugeridas
                                    </h4>
                                    {response.recommendations.slice(0, 3).map((rec, i) => (
                                        <div key={i} className="bg-card border rounded-md p-2.5 text-xs shadow-sm">
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <Badge variant="outline" className={cn("text-[9px] px-1 py-0 h-4 font-normal",
                                                    rec.priority === 'high' ? "text-red-500 border-red-200 bg-red-50" : "text-blue-500 border-blue-200 bg-blue-50"
                                                )}>
                                                    {rec.priority === 'high' ? 'PRIORIDAD' : 'RECOMENDADO'}
                                                </Badge>
                                            </div>
                                            <p className="font-medium mb-0.5">{rec.title}</p>
                                            <p className="text-muted-foreground leading-tight">{rec.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollArea>
                        <Button variant="outline" size="sm" onClick={() => setState('idle')} className="w-full text-xs">
                            Nueva Consulta
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
