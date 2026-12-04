"use client"

import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getPhoneById } from "@/lib/phones"
import { ShoppingCart, Star, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function PhonePage() {
  const { id } = useParams()
  const { addItem } = useCart()
  const phone = getPhoneById(id as string)

  if (!phone) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <p className="text-lg text-muted-foreground">Celular no encontrado</p>
          <Link href="/">
            <Button className="mt-4 bg-primary text-primary-foreground">Volver al Inicio</Button>
          </Link>
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: phone.id,
      title: phone.title,
      brand: phone.brand,
      price: phone.price,
      image: phone.image,
    })
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white rounded-lg overflow-hidden h-[420px] flex items-center justify-center border border-border">
            <img
              src={phone.image || "/placeholder.svg"}
              alt={phone.title}
              className="w-full h-full object-contain p-6"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
                {phone.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">{phone.title}</h1>
              <p className="text-xl text-primary font-medium mb-4">{phone.brand}</p>

              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-bold text-foreground">{phone.rating}</span>
                </div>
                <span className="text-muted-foreground">({phone.reviewCount} reseñas)</span>
              </div>

              <p className="text-foreground leading-relaxed mb-8">{phone.fullDescription}</p>

              <Card className="p-6 mb-8 bg-secondary/50 border-none">
                <h3 className="font-serif font-bold text-lg mb-4">Especificaciones técnicas</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block">Almacenamiento</span>
                    <span className="font-medium text-foreground">{phone.storage}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Memoria RAM</span>
                    <span className="font-medium text-foreground">{phone.ram}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Pantalla</span>
                    <span className="font-medium text-foreground">{phone.screen}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Cámara</span>
                    <span className="font-medium text-foreground">{phone.camera}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">Batería</span>
                    <span className="font-medium text-foreground">{phone.battery}</span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border">
              <span className="text-4xl font-bold text-primary">${phone.price}</span>
              <Button size="lg" onClick={handleAddToCart} className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                <ShoppingCart className="h-5 w-5" />
                Agregar al Carrito
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
