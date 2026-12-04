"use client"

import type React from "react"
import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Smartphone,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react"

export default function RegisterPage() {
  const { register } = useAuth()
  const router = useRouter()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [generalError, setGeneralError] = useState("")
  const [registeredSuccess, setRegisteredSuccess] = useState(false)

  const passwordStrength = useMemo(() => {
    const pwd = formData.password
    if (!pwd) return { score: 0, label: "", color: "bg-muted" }
    let score = 0
    if (pwd.length >= 6) score++
    if (pwd.length >= 8) score++
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++
    if (/[^A-Za-z0-9]/.test(pwd)) score++

    if (score <= 1) return { score: 1, label: "Débil", color: "bg-destructive" }
    if (score === 2) return { score: 2, label: "Media", color: "bg-amber-500" }
    if (score === 3) return { score: 3, label: "Buena", color: "bg-primary" }
    return { score: 4, label: "Fuerte", color: "bg-green-600" }
  }, [formData.password])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
    if (generalError) setGeneralError("")
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstName.trim()) newErrors.firstName = "Ingresa tu nombre"
    if (!formData.lastName.trim()) newErrors.lastName = "Ingresa tu apellido"
    if (!formData.email.trim()) {
      newErrors.email = "Ingresa tu correo electrónico"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Correo electrónico inválido"
    }
    if (formData.password.length < 6) {
      newErrors.password = "Mínimo 6 caracteres"
    }
    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Las contraseñas no coinciden"
    }
    if (!acceptTerms) {
      newErrors.terms = "Debes aceptar los términos y condiciones"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setGeneralError("")

    if (!validate()) return

    setSubmitting(true)
    const result = await register({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    })
    setSubmitting(false)

    if (!result.success) {
      setGeneralError(result.error || "No se pudo completar el registro.")
      return
    }

    setRegisteredSuccess(true)
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-12 flex items-center justify-center">
        <div className="w-full max-w-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-sm mb-2">
              <Smartphone className="h-7 w-7" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Crear una cuenta</h1>
            <p className="text-muted-foreground">Regístrate en NexPhone en pocos segundos</p>
          </div>



          <Card className="border-border shadow-sm">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="font-serif text-xl">Datos de Registro</CardTitle>
              <CardDescription>Completa el formulario para crear tu perfil simulado</CardDescription>
            </CardHeader>

            <CardContent>
              {registeredSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/15 text-green-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-foreground">¡Cuenta creada con éxito!</h2>
                  <p className="text-muted-foreground text-sm">
                    Bienvenido/a, <strong>{formData.firstName}</strong>. Redirigiendo al catálogo...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {generalError && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-destructive/10 border border-destructive/30 p-3 text-sm text-destructive">
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{generalError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground">
                        Nombre
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="Juan"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={`pl-10 bg-secondary border-none ${errors.firstName ? "ring-2 ring-destructive" : ""}`}
                        />
                      </div>
                      {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground">
                        Apellido
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Pérez"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={`pl-10 bg-secondary border-none ${errors.lastName ? "ring-2 ring-destructive" : ""}`}
                        />
                      </div>
                      {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-medium text-foreground">
                      Correo electrónico
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="juan.perez@correo.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`pl-10 bg-secondary border-none ${errors.email ? "ring-2 ring-destructive" : ""}`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                      Teléfono <span className="text-muted-foreground font-normal">(opcional)</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="+57 300 123 4567"
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 bg-secondary border-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="password" className="block text-sm font-medium text-foreground">
                        Contraseña
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Mín. 6 caracteres"
                          value={formData.password}
                          onChange={handleChange}
                          className={`pl-10 pr-10 bg-secondary border-none ${errors.password ? "ring-2 ring-destructive" : ""}`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground cursor-pointer"
                          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground">
                        Confirmar contraseña
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Repite tu contraseña"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className={`pl-10 bg-secondary border-none ${errors.confirmPassword ? "ring-2 ring-destructive" : ""}`}
                        />
                      </div>
                      {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  {formData.password && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Seguridad de la contraseña:</span>
                        <span className="font-medium text-foreground">{passwordStrength.label}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 h-1.5">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`rounded-full transition-colors ${passwordStrength.score >= level ? passwordStrength.color : "bg-muted"
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="terms"
                        checked={acceptTerms}
                        onCheckedChange={(checked) => {
                          setAcceptTerms(checked === true)
                          if (errors.terms) setErrors((prev) => ({ ...prev, terms: "" }))
                        }}
                        className="mt-0.5"
                      />
                      <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer select-none">
                        Acepto los términos de uso y la política de privacidad de demostración de NexPhone.
                      </label>
                    </div>
                    {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creando cuenta...
                      </>
                    ) : (
                      "Crear Cuenta"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>

            <CardFooter className="flex flex-col space-y-3 border-t border-border pt-5">
              <p className="text-sm text-muted-foreground text-center">
                ¿Ya tienes una cuenta?{" "}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  Inicia sesión aquí
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  )
}
