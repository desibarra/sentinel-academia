"use client"

import { useState } from "react"
import { Bot, Send, Sparkles, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Message {
    id: string
    role: "user" | "assistant"
    content: string
}

interface LessonAIAssistantProps {
    courseId: string
    lessonId: string
    lessonTitle: string
}

export function LessonAIAssistant({ lessonTitle }: LessonAIAssistantProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            content: `Hola. Estoy analizando la lección "${lessonTitle}". ¿Tienes alguna duda sobre este tema fiscal?`
        }
    ])
    const [input, setInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim() || isLoading) return

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input
        }

        setMessages(prev => [...prev, userMsg])
        setInput("")
        setIsLoading(true)

        // Simulate AI delay
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: `Esta es una respuesta simulada sobre: "${userMsg.content}". En la versión final, aquí te daré asesoría fiscal contextual basada en la Ley del ISR y el CFF.`
            }
            setMessages(prev => [...prev, aiResponse])
            setIsLoading(false)
        }, 1500)
    }

    return (
        <Card className="flex h-[600px] flex-col border-border bg-card">
            <CardHeader className="border-b border-border bg-secondary/10 px-4 py-3">
                <CardTitle className="flex items-center gap-2 text-sm font-medium">
                    <Bot className="h-4 w-4 text-primary" />
                    Tutor Fiscal IA
                </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col p-0">
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        {messages.map((m) => (
                            <div
                                key={m.id}
                                className={cn(
                                    "flex gap-3 text-sm",
                                    m.role === "user" ? "flex-row-reverse" : "flex-row"
                                )}
                            >
                                <div className={cn(
                                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                                    m.role === "user"
                                        ? "bg-primary border-primary text-primary-foreground"
                                        : "bg-secondary border-border text-primary"
                                )}>
                                    {m.role === "user" ? "Tú" : <Sparkles className="h-4 w-4" />}
                                </div>
                                <div className={cn(
                                    "rounded-lg px-3 py-2 max-w-[85%]",
                                    m.role === "user"
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary text-foreground"
                                )}>
                                    <p>{m.content}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3 text-sm">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-secondary border-border text-primary">
                                    <Sparkles className="h-4 w-4 animate-pulse" />
                                </div>
                                <div className="rounded-lg bg-secondary px-3 py-2">
                                    <span className="flex gap-1">
                                        <span className="animate-bounce">.</span>
                                        <span className="animate-bounce delay-100">.</span>
                                        <span className="animate-bounce delay-200">.</span>
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                <div className="border-t border-border p-3">
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Pregunta sobre la lección..."
                            className="bg-background"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={isLoading}
                            className="bg-primary hover:bg-primary/90"
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                    <div className="mt-2 flex items-center justify-center gap-1 opacity-50">
                        <AlertCircle className="h-3 w-3 text-muted-foreground" />
                        <p className="text-[10px] text-muted-foreground">La IA puede cometer errores. Verifica la información.</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
