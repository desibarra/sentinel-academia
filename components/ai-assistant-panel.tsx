"use client"

import { Bot, Sparkles, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface AIAssistantPanelProps {
    courseId: string
    context?: string // e.g., 'general', 'lesson-1', etc.
}

export function AIAssistantPanel({ courseId, context = "course-general" }: AIAssistantPanelProps) {
    return (
        <Card className="flex h-full flex-col overflow-hidden border-border bg-card">
            <CardHeader className="border-b border-border px-4 py-3 bg-secondary/30">
                <CardTitle className="flex items-center gap-2 text-base font-medium">
                    <Bot className="h-4 w-4 text-primary" />
                    <span>Asistente Fiscal IA</span>
                    <span className="ml-auto flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col p-0">
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        {/* Welcome Message */}
                        <div className="flex gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                                <Sparkles className="h-4 w-4 text-primary" />
                            </div>
                            <div className="rounded-lg bg-secondary p-3 text-sm text-foreground space-y-2">
                                <p>Hola. Soy tu asistente experto en este curso.</p>
                                <p>Puedo ayudarte a resumir conceptos, resolver dudas sobre materialidad o generar ejemplos de documentos.</p>
                                <p className="text-xs text-muted-foreground mt-2 opacity-70">
                                    Contexto activo: {context} (ID: {courseId})
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <div className="border-t border-border p-3 bg-secondary/10">
                    <div className="flex gap-2">
                        <Input
                            placeholder="Haz una pregunta sobre el curso..."
                            className="bg-background text-sm"
                        />
                        <Button size="icon" className="shrink-0 bg-primary/90 hover:bg-primary">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
