"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, ChevronRight, ChevronLeft, Info, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { 
  diagnosticQuestions, 
  calculateRiskScore,
  type DiagnosticAnswers 
} from "@/types/diagnostic"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export default function DiagnosticPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<DiagnosticAnswers>({})
  const [isCompleting, setIsCompleting] = useState(false)
  
  const question = diagnosticQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / diagnosticQuestions.length) * 100
  const isLastQuestion = currentQuestion === diagnosticQuestions.length - 1
  
  const handleAnswer = (optionValue: string, score: number) => {
    setAnswers(prev => ({
      ...prev,
      [question.id]: {
        value: optionValue,
        score,
        category: question.category
      }
    }))
    
    if (!isLastQuestion) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1)
      }, 300)
    }
  }
  
  const handleComplete = async () => {
    setIsCompleting(true)
    const result = calculateRiskScore(answers)
    
    // Store results in sessionStorage for the results page
    sessionStorage.setItem("diagnosticResult", JSON.stringify(result))
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    router.push("/onboarding/results")
  }
  
  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }
  
  const selectedAnswer = answers[question.id]?.value
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Sentinel Academia</h1>
              <p className="text-xs text-muted-foreground">Diagnostico de Riesgo Fiscal</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">
              Pregunta {currentQuestion + 1} de {diagnosticQuestions.length}
            </p>
            <p className="text-xs text-muted-foreground">~3 minutos restantes</p>
          </div>
        </div>
      </header>
      
      {/* Progress Bar */}
      <div className="px-6 py-3 border-b border-border">
        <div className="mx-auto max-w-3xl">
          <Progress value={progress} className="h-2" />
        </div>
      </div>
      
      {/* Main Content */}
      <main className="flex-1 px-6 py-12">
        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Question */}
              <div className="mb-8">
                <div className="flex items-start gap-2">
                  <h2 className="text-2xl font-bold text-foreground leading-tight">
                    {question.question}
                  </h2>
                  {question.tooltip && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button className="mt-1 text-muted-foreground hover:text-primary transition-colors">
                            <Info className="h-5 w-5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="right" className="max-w-xs">
                          <p className="text-sm">{question.tooltip}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                </div>
              </div>
              
              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option.value
                  
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value, option.score)}
                      className={cn(
                        "w-full flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/50 hover:bg-secondary"
                      )}
                    >
                      <div className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors",
                        isSelected
                          ? "border-primary bg-primary"
                          : "border-muted-foreground"
                      )}>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                        )}
                      </div>
                      <span className={cn(
                        "flex-1 font-medium",
                        isSelected ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {option.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      
      {/* Footer Navigation */}
      <footer className="border-t border-border px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentQuestion === 0}
            className="text-muted-foreground"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>
          
          {isLastQuestion && selectedAnswer ? (
            <Button
              onClick={handleComplete}
              disabled={isCompleting}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isCompleting ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Calculando...
                </>
              ) : (
                <>
                  Ver Mi Score de Riesgo
                  <ChevronRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          ) : (
            <div className="text-sm text-muted-foreground">
              Selecciona una opcion para continuar
            </div>
          )}
        </div>
      </footer>
    </div>
  )
}
