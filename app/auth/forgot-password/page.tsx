"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Loader2, ArrowLeft, Mail } from "lucide-react"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    const router = useRouter()
    const supabase = createBrowserClient()

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/auth/reset-password`,
        })

        if (error) {
            setError(error.message)
            setLoading(false)
            return
        }

        setSuccess(true)
        setLoading(false)
    }

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background p-4">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

                <Card className="relative w-full max-w-md border-border/50 bg-card/80 backdrop-blur-sm">
                    <CardHeader className="text-center space-y-4">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                            <Mail className="h-7 w-7 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-bold text-foreground">
                                Revisa tu correo
                            </CardTitle>
                            <CardDescription className="text-muted-foreground mt-2">
                                Hemos enviado un enlace de recuperación a <span className="text-foreground font-medium">{email}</span>
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="text-center">
                        <p className="text-sm text-muted-foreground">
                            Haz clic en el enlace del correo para restablecer tu contraseña. El enlace expirará en 1 hora.
                        </p>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-3">
                        <Button
                            variant="outline"
                            className="w-full border-border hover:bg-muted bg-transparent"
                            onClick={() => router.push("/auth/login")}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Volver al inicio de sesión
                        </Button>
                        <p className="text-xs text-muted-foreground text-center">
                            ¿No recibiste el correo?{" "}
                            <button
                                onClick={() => setSuccess(false)}
                                className="text-primary hover:underline font-medium"
                            >
                                Intentar de nuevo
                            </button>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

            <Card className="relative w-full max-w-md border-border/50 bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                        <Shield className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl font-bold text-foreground">
                            Recuperar contraseña
                        </CardTitle>
                        <CardDescription className="text-muted-foreground mt-1">
                            Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña
                        </CardDescription>
                    </div>
                </CardHeader>

                <form onSubmit={handleResetPassword}>
                    <CardContent className="space-y-4">
                        {error && (
                            <div className="p-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-foreground">
                                Correo electrónico
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="tu@empresa.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-background/50 border-border focus:border-primary"
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4">
                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Enviando...
                                </>
                            ) : (
                                <>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Enviar enlace de recuperación
                                </>
                            )}
                        </Button>

                        <Link
                            href="/auth/login"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Volver al inicio de sesión
                        </Link>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
