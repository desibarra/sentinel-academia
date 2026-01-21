"use client"

import { VaultDocument } from "@/lib/services/vault-service"
import { FiscalAlert } from "@/lib/services/alert-service"
import { useState, useEffect } from "react"
import { Bot, Sparkles, FileText, Download, ShieldCheck, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockCallAI } from "@/lib/ai/mock-service"
import { buildFiscalAIPrompt } from "@/lib/ai/prompt-builder"
import { FiscalContext } from "@/types/fiscal-ai"
import { cn } from "@/lib/utils"

interface VaultAssistantProps {
    selectedDoc: VaultDocument | null
    userTier: string
    activeAlerts: FiscalAlert[]
}

export function VaultAssistant({ selectedDoc, userTier, activeAlerts }: VaultAssistantProps) {
    const [analysis, setAnalysis] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    // Auto-analyze when a doc is selected
    useEffect(() => {
        if (selectedDoc) {
            handleAnalyzeDoc(selectedDoc)
        } else {
            setAnalysis(null)
        }
    }, [selectedDoc])

    const handleAnalyzeDoc = async (doc: VaultDocument) => {
        setLoading(true)
        // Simulate specific prompt for document analysis
        // In real app we pass the doc metadata to the prompt builder
        await new Promise(r => setTimeout(r, 1500))

        // Mock Responses based on type
        let mockRes = ""
        if (doc.category === 'checklists') {
            mockRes = "Este checklist es fundamental para probar la **materialidad** de las operaciones. Úsalo cada vez que contrates un servicio intangible mayor a $50k. Asegúrate de recabar la evidencia fotográfica que menciona el punto 4."
        } else if (doc.category === 'contratos') {
            mockRes = "Este modelo de contrato incluye cláusulas 'anti-lavado' y de 'fecha cierta'. Es vital que lo firmes ante notario si la operación supera el umbral de actividad vulnerable. Protege especialmente contra presuntivas del 69-B."
        } else {
            mockRes = "Documento estándar para cumplimiento normativo. Verifica que los campos de fechas coincidan con tus CFDI emitidos para evitar discrepancias en una revisión electrónica."
        }

        setAnalysis(mockRes)
        setLoading(false)
    }

    if (!selectedDoc) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-muted-foreground border-2 border-dashed rounded-xl bg-secondary/5">
                <Bot className="h-10 w-10 mb-4 opacity-20" />
                <h3 className="font-semibold text-foreground mb-2">Asistente de Bóveda</h3>
                <p className="text-sm">Selecciona un documento (💡) para entender cuándo y cómo usarlo en tu estrategia.</p>
            </div>
        )
    }

    return (
        <div className="h-full flex flex-col border rounded-xl bg-card shadow-sm overflow-hidden">
            <div className="p-4 bg-secondary/10 border-b flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-white border shadow-sm flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="min-w-0">
                    <h3 className="font-semibold text-sm truncate">{selectedDoc.title}</h3>
                    <p className="text-xs text-muted-foreground capitalize">{selectedDoc.category}</p>
                </div>
            </div>

            <ScrollArea className="flex-1 p-5">
                <div className="space-y-6">
                    {loading ? (
                        <div className="space-y-3 animate-pulse">
                            <div className="h-4 bg-secondary rounded w-3/4"></div>
                            <div className="h-4 bg-secondary rounded w-full"></div>
                            <div className="h-4 bg-secondary rounded w-5/6"></div>
                        </div>
                    ) : (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                            <div className="flex gap-3">
                                <Bot className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                                <div className="text-sm leading-relaxed text-foreground/90 bg-indigo-50 dark:bg-indigo-950/30 p-3 rounded-tr-xl rounded-b-xl rounded-tl-sm border border-indigo-100 dark:border-indigo-900/20">
                                    {analysis}
                                </div>
                            </div>

                            <div className="pl-8 space-y-2">
                                <h4 className="text-xs font-semibold uppercase text-muted-foreground flex items-center gap-1">
                                    <ShieldCheck className="h-3.5 w-3.5" /> Riesgos que cubre
                                </h4>
                                <ul className="text-xs space-y-1 list-disc list-inside text-muted-foreground">
                                    <li>Discrepancia Fiscal</li>
                                    <li>Deducibilidad de facturas (Art 27 LISR)</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <div className="p-4 border-t bg-secondary/5">
                <Button className="w-full gap-2" onClick={() => window.open(selectedDoc.file_url, '_blank')}>
                    <Download className="h-4 w-4" /> Bajar Documento
                </Button>
            </div>
        </div>
    )
}
