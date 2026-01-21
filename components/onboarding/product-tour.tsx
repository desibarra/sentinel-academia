"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { completeOnboardingAction } from "@/app/actions/onboarding-actions"
import { Button } from "@/components/ui/button"
import { X, ChevronRight, ShieldCheck, Zap, BookOpen, CheckCircle2 } from "lucide-react"

interface ProductTourProps {
    show: boolean
    userName: string
}

export function ProductTour({ show, userName }: ProductTourProps) {
    const [isVisible, setIsVisible] = useState(show)
    const [step, setStep] = useState(0)

    useEffect(() => {
        setIsVisible(show)
    }, [show])

    if (!isVisible) return null

    const steps = [
        {
            title: `Bienvenido a Sentinel, ${userName}`,
            description: "Has dado el primer paso para blindar tu patrimonio. Sentinel no es solo una academia, es tu sistema de inteligencia fiscal activo.",
            icon: ShieldCheck,
            color: "text-indigo-500"
        },
        {
            title: "Tu Centro de Comando",
            description: "Aquí monitoreamos en tiempo real alertas del SAT, reformas y riesgos críticos para tu empresa. Si algo pasa, te avisaremos aquí.",
            icon: Zap,
            color: "text-amber-500"
        },
        {
            title: "Capacitación Táctica",
            description: "No te damos cursos genéricos. Te recomendamos acciones precisas para resolver los problemas detectados por el sistema.",
            icon: BookOpen,
            color: "text-blue-500"
        },
        {
            title: "Estás listo",
            description: "Explora tu dashboard, consulta a la IA y comienza tu primer curso. Tu blindaje comienza hoy.",
            icon: CheckCircle2,
            color: "text-green-500"
        }
    ]

    const handleNext = async () => {
        if (step < steps.length - 1) {
            setStep(step + 1)
        } else {
            // Finish
            setIsVisible(false)
            await completeOnboardingAction()
        }
    }

    const currentStep = steps[step]
    const Icon = currentStep.icon

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-md bg-card border border-border shadow-2xl rounded-2xl overflow-hidden relative"
                >
                    {/* Progress Bar */}
                    <div className="h-1 bg-secondary w-full">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>

                    <div className="p-8 text-center flex flex-col items-center">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className={`h-20 w-20 rounded-full bg-secondary/30 flex items-center justify-center mb-6 ${currentStep.color}`}
                        >
                            <Icon className="h-10 w-10" />
                        </motion.div>

                        <motion.h2
                            key={`t-${step}`}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl font-bold mb-3"
                        >
                            {currentStep.title}
                        </motion.h2>

                        <motion.p
                            key={`d-${step}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-muted-foreground mb-8 text-sm leading-relaxed"
                        >
                            {currentStep.description}
                        </motion.p>

                        <Button size="lg" className="w-full gap-2" onClick={handleNext}>
                            {step === steps.length - 1 ? "Comenzar a Blindar" : "Siguiente"}
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>


                </motion.div>
            </div>
        </AnimatePresence>
    )
}
