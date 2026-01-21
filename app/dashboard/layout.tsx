import React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ProductTour } from "@/components/onboarding/product-tour"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  // 1. Auth check
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  // 2. Fetch Profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden relative">
        {/* Onboarding Tour Overlay */}
        <ProductTour
          show={profile?.onboarding_completed === false} // Explicit check
          userName={profile?.full_name?.split(" ")[0] || "Usuario"}
        />

        <Header
          userName={profile?.full_name || user.email?.split('@')[0] || "Usuario"}
          userAvatar={profile?.avatar_url}
          userTier={profile?.subscription_tier || "explorador"}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
