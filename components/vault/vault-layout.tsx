"use client"

import { useState } from "react"
import { VaultDocument } from "@/lib/services/vault-service"
import { FiscalAlert } from "@/lib/services/alert-service"
import { VaultCard } from "./vault-card"
import { VaultAssistant } from "./vault-assistant"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"

interface VaultLayoutProps {
    docs: VaultDocument[]
    userTier: string
    activeAlerts: FiscalAlert[]
}

export function VaultLayout({ docs, userTier, activeAlerts }: VaultLayoutProps) {
    const [selectedDoc, setSelectedDoc] = useState<VaultDocument | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")

    // Filter Logic
    const filteredDocs = docs.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.description?.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter
        return matchesSearch && matchesCategory
    })

    // Group categories
    const categories = ["all", "checklists", "contratos", "formatos", "guias", "actas"]

    return (
        <div className="flex flex-col lg:flex-row h-full gap-6">
            <div className="flex-1 flex flex-col min-w-0">

                {/* Filters Bar */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6 sticky top-0 bg-background z-10 py-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar documentos..."
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Tabs value={categoryFilter} onValueChange={setCategoryFilter} className="w-auto">
                        <TabsList className="w-full sm:w-auto overflow-x-auto justify-start">
                            <TabsTrigger value="all">Todos</TabsTrigger>
                            <TabsTrigger value="checklists">Checklists</TabsTrigger>
                            <TabsTrigger value="contratos">Contratos</TabsTrigger>
                            <TabsTrigger value="formatos">Formatos</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                {/* Grid */}
                <ScrollArea className="flex-1 h-[calc(100vh-250px)]">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-10">
                        {filteredDocs.length > 0 ? filteredDocs.map(doc => (
                            <VaultCard
                                key={doc.id}
                                doc={doc}
                                userTier={userTier}
                                onSelect={() => setSelectedDoc(doc)}
                                isSelected={selectedDoc?.id === doc.id}
                            />
                        )) : (
                            <div className="col-span-full text-center py-20 text-muted-foreground">
                                No se encontraron documentos con estos filtros.
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </div>

            {/* Sidebar Assistant */}
            <aside className="hidden lg:block w-[340px] shrink-0 border-l pl-6">
                <VaultAssistant
                    selectedDoc={selectedDoc}
                    userTier={userTier}
                    activeAlerts={activeAlerts}
                />
            </aside>
        </div>
    )
}
