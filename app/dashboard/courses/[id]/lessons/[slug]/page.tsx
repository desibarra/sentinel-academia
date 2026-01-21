import { createClient } from "@/lib/supabase/server"
import { notFound, redirect } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home, LayoutGrid } from "lucide-react"
import { courseService } from "@/lib/services/course-service"
import { alertService } from "@/lib/services/alert-service"
import { vaultService } from "@/lib/services/vault-service"
import { LessonContent } from "@/components/lesson/lesson-content"
import { LessonNavigation } from "@/components/lesson/lesson-navigation"
import { CourseAIWidget } from "@/components/course/course-ai-widget"
import { LessonLocked } from "@/components/lesson/lesson-locked"
import { FiscalContext } from "@/types/fiscal-ai"

interface PageProps {
    params: Promise<{
        id: string
        slug: string
    }>
}

export default async function LessonPage({ params }: PageProps) {
    const { id: courseId, slug } = await params
    const supabase = await createClient()

    // 1. Authenticate
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        redirect("/auth/login")
    }

    // 2. Fetch Lesson Details + User Context
    const lessonData = await courseService.getLessonDetails(courseId, slug)
    if (!lessonData) {
        notFound()
    }

    const { course } = lessonData

    // 3. Fetch User Profile for Tier Check
    const { data: profile } = await supabase
        .from("profiles")
        .select("subscription_tier, full_name")
        .eq("id", user.id)
        .single()

    // 4. Validate Access
    const userTier = profile?.subscription_tier || "explorador"
    const tiers = ["explorador", "protector", "estratega"]
    const hasAccess = tiers.indexOf(userTier) >= tiers.indexOf(course.required_tier)

    // If lesson is premium AND user doesn't have access -> Block
    const isLocked = lessonData.is_premium && !hasAccess

    // 5. Fetch Progress & Neighbors & Context for AI (Parallel Optimization)
    // We fetch alerts to pass to the Course AI Widget
    const [progressResult, allLessonsResult, activeAlerts, vaultDocs] = await Promise.all([
        courseService.getUserProgress(user.id, courseId),
        courseService.getLessons(courseId),
        alertService.getActiveAlerts(),
        vaultService.getRecommendedDocuments(userTier)
    ])

    const lessonProgress = progressResult.find(p => p.lesson_id === lessonData.id)
    const isCompleted = lessonProgress?.status === 'completed'

    // Find neighbors
    const currentIndex = allLessonsResult.findIndex(l => l.id === lessonData.id)
    const prevLesson = currentIndex > 0 ? allLessonsResult[currentIndex - 1] : null
    const nextLesson = currentIndex < allLessonsResult.length - 1 ? allLessonsResult[currentIndex + 1] : null

    // Prepare Context for AI Widget
    // Simple filter: if course category is broadly related to alerts (mock logic)
    // In real app we map course.category to alert.category
    const relatedAlerts = activeAlerts
        .filter(a => {
            // Mock matching logic: 
            if (course.slug.includes("blindaje") && (a.category === "efos" || a.category === "sat")) return true
            if (course.slug.includes("compliance") && a.category === "reforma") return true
            return false
        })
        .map(a => ({
            id: a.id,
            title: a.title,
            description: a.description || "",
            severity: a.severity as "info" | "warning" | "critical",
            category: a.category as "efos" | "reforma" | "sat" | "jurisprudencia" | "general",
            publishedAt: a.published_at || new Date().toISOString() // Ensure publishedAt exists
        }))

    const relatedTools = vaultDocs.slice(0, 3).map(d => ({
        id: d.id,
        title: d.title,
        type: d.category as any, // 'type' is used in UI, 'category' in types
        category: d.category, // Pass category explicitly
        requiredTier: d.required_tier
    }))

    const aiUserProfile: FiscalContext['userProfile'] = {
        name: profile?.full_name || "Usuario",
        tier: userTier,
        progress: {
            completedCourses: [],
            ongoingCourses: [course.slug] // Current course context is key
        }
    }

    return (
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8 min-h-[calc(100vh-100px)]">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0 space-y-6">
                {/* Breadcrumb */}
                <nav className="flex items-center text-sm text-muted-foreground gap-1 overflow-hidden whitespace-nowrap">
                    <Link href="/dashboard" className="hover:text-primary transition-colors">
                        <Home className="h-4 w-4" />
                    </Link>
                    <ChevronRight className="h-3 w-3 shrink-0" />
                    <Link href={`/dashboard/courses/${courseId}`} className="hover:text-primary transition-colors flex items-center gap-1 truncate">
                        <LayoutGrid className="h-4 w-4" />
                        <span className="truncate max-w-[150px]">{course.title}</span>
                    </Link>
                    <ChevronRight className="h-3 w-3 shrink-0" />
                    <span className="font-medium text-foreground truncate">{lessonData.title}</span>
                </nav>

                {isLocked ? (
                    <LessonLocked title={lessonData.title} requiredTier={course.required_tier} />
                ) : (
                    <>
                        <LessonContent
                            courseId={courseId}
                            lesson={lessonData}
                            initialCompleted={!!isCompleted}
                            userId={user.id}
                        />

                        <LessonNavigation
                            courseId={courseId}
                            prevLessonSlug={prevLesson?.slug}
                            nextLessonSlug={nextLesson?.slug}
                        />
                    </>
                )}
            </div>

            {/* AI Sidebar */}
            <aside className="w-full lg:w-[320px] shrink-0 space-y-6">
                <div className="sticky top-6">
                    <CourseAIWidget
                        courseTitle={course.title}
                        courseCategory={course.slug} // using slug as proxy for category
                        userProfile={aiUserProfile}
                        relatedAlerts={relatedAlerts}
                        relatedTools={relatedTools}
                        currentDate={new Date().toISOString().split('T')[0]}
                        isLessonCompleted={isCompleted}
                    />
                </div>
            </aside>
        </div>
    )
}
