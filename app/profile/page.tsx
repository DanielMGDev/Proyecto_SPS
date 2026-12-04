"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, Calendar, Package, LogOut, ShoppingBag, ShieldCheck } from "lucide-react"

const DUMMY_ORDERS = [
  {
    id: "ORD-9042",
    date: "18 Nov 2025",
    item: "iPhone 15 Pro Max - 256GB",
    status: "Entregado",
    total: "$1,199.00",
  },
  {
    id: "ORD-8815",
    date: "02 Nov 2025",
    item: "Samsung Galaxy S24 Ultra",
    status: "En camino",
    total: "$1,299.00",
  },
]

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Cargando sesión...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-16 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <User className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-2">No has iniciado sesión</h1>
          <p className="text-muted-foreground max-w-md mb-6">
            Inicia sesión con tu cuenta o regístrate.
          </p>
          <div className="flex gap-3">
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Iniciar Sesión</Button>
            </Link>
            <Link href="/register">
              <Button variant="outline">Crear Cuenta</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-8 py-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-2xl font-serif font-bold">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-serif font-bold text-foreground">
                  {user.firstName} {user.lastName}
                </h1>
                <Badge variant="secondary" className="text-xs">
                  Cuenta Dummy
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">{user.email}</p>
            </div>
          </div>

          <Button variant="outline" onClick={handleLogout} className="text-destructive hover:text-destructive gap-2">
            <LogOut className="h-4 w-4" />
            Cerrar Sesión
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="font-serif text-lg">Información Personal</CardTitle>
              <CardDescription>Datos almacenados en sesión local</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Correo electrónico</p>
                  <p className="font-medium text-foreground break-all">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Teléfono</p>
                  <p className="font-medium text-foreground">{user.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Miembro desde</p>
                  <p className="font-medium text-foreground">{user.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-border text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-green-600 shrink-0" />
                <span>Sesión simulada activa (sin base de datos)</span>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-serif text-lg">Pedidos Recientes (Demo)</CardTitle>
                <CardDescription>Historial de ejemplo para visualización del módulo</CardDescription>
              </div>
              <Link href="/browse">
                <Button size="sm" variant="outline" className="gap-1.5">
                  <ShoppingBag className="h-4 w-4" />
                  Ir al Catálogo
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {DUMMY_ORDERS.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{order.item}</p>
                      <p className="text-xs text-muted-foreground">
                        Pedido {order.id} • {order.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                    <span className="font-bold text-foreground text-sm">{order.total}</span>
                    <Badge variant={order.status === "Entregado" ? "default" : "secondary"} className="text-xs">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  )
}
