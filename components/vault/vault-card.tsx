import { VaultDocument } from "@/lib/services/vault-service"
import { Lock, FileText, Download, Lightbulb, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { trackEvent } from "@/app/actions/analytics-actions"

interface VaultCardProps {
    doc: VaultDocument
    userTier: string
    onSelect: () => void
    isSelected: boolean
}

export function VaultCard({ doc, userTier, onSelect, isSelected }: VaultCardProps) {
    const tiers = ["explorador", "protector", "estratega"]
    const hasAccess = tiers.indexOf(userTier) >= tiers.indexOf(doc.required_tier)

    return (
        <div
            className={cn(
                "group relative flex flex-col justify-between rounded-xl border bg-card p-4 transition-all hover:shadow-md",
                isSelected ? "border-primary ring-1 ring-primary shadow-md" : "border-border",
                !hasAccess && "opacity-80 bg-secondary/20"
            )}
        >
            {/* Top Section */}
            <div>
                <div className="flex items-start justify-between mb-3">
                    <div className={cn(
                        "rounded-lg p-2 transition-colors",
                        isSelected ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground group-hover:bg-primary/5 group-hover:text-primary"
                    )}>
                        {hasAccess ? <FileText className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
                    </div>
                    {doc.is_premium && (
                        <Badge variant="outline" className="text-[10px] uppercase font-semibold border-primary/20 text-primary">
                            {doc.required_tier}
                        </Badge>
                    )}
                </div>

                <h3 className="font-semibold text-sm leading-tight mb-1">{doc.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{doc.description || "Sin descripción disponible."}</p>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-2">
                {hasAccess ? (
                    <>
                        <Button
                            variant="default"
                            size="sm"
                            className="flex-1 h-8 text-xs gap-1"
                            onClick={(e) => {
                                e.stopPropagation();
                                trackEvent('vault_download', { docId: doc.id, title: doc.title, category: doc.category }, '/dashboard/vault');
                                window.open(doc.file_url, '_blank')
                            }}
                        >
                            <Download className="h-3 w-3" /> Descargar
                        </Button>
                        <Button
                            variant={isSelected ? "secondary" : "ghost"}
                            size="icon"
                            className="h-8 w-8 shrink-0 border border-transparent hover:border-border"
                            onClick={onSelect}
                            title="Consultar con IA"
                        >
                            <Lightbulb className={cn("h-4 w-4", isSelected ? "text-primary fill-current" : "text-muted-foreground")} />
                        </Button>
                    </>
                ) : (
                    <Button variant="outline" disabled size="sm" className="w-full h-8 text-xs gap-2">
                        <Lock className="h-3 w-3" /> Bloqueado
                    </Button>
                )}
            </div>
        </div>
    )
}
