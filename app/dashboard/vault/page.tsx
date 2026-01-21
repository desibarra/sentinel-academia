import { createClient } from "@/lib/supabase/server"
import { vaultService } from "@/lib/services/vault-service"
import { alertService } from "@/lib/services/alert-service"
import { VaultLayout } from "@/components/vault/vault-layout"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Bóveda Digital | Sentinel Academia",
    description: "Herramientas, contratos y plantillas para el blindaje fiscal de tu empresa."
}

export default async function VaultPage() {
    const supabase = await createClient()

    // 1. Auth & Profile
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data: profile } = await supabase
        .from("profiles")
        .select("subscription_tier")
        .eq("id", user.id)
        .single()

    const userTier = profile?.subscription_tier || "explorador"

    // 2. Fetch Data Parallel
    const [allDocs, activeAlerts] = await Promise.all([
        vaultService.getDocuments(),
        alertService.getActiveAlerts()
    ])

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col">
            <div className="mb-6 shrink-0">
                <h1 className="text-3xl font-bold tracking-tight">Bóveda Digital</h1>
                <p className="text-muted-foreground mt-2">
                    Tu arsenal de herramientas legales y fiscales.
                    <span className="ml-2 inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                        Nivel Actual: {userTier.charAt(0).toUpperCase() + userTier.slice(1)}
                    </span>
                </p>
            </div>

            <div className="flex-1 min-h-0">
                <VaultLayout
                    docs={allDocs}
                    userTier={userTier}
                    activeAlerts={activeAlerts}
                />
            </div>
        </div>
    )
}
