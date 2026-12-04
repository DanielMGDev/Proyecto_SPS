"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookGrid } from "@/components/book-grid"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

import { PHONES, PHONE_CATEGORIES } from "@/lib/phones"

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const filteredBooks = useMemo(() => {
    return PHONES.filter((phone) => {
      const matchesSearch =
        phone.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phone.brand.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "Todos" || phone.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-foreground">Catálogo de Celulares</h1>
        <p className="text-muted-foreground mb-8">Explora nuestra colección completa de smartphones</p>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Input
              placeholder="Buscar por modelo o marca..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary text-foreground border-none h-12"
            />
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-muted-foreground mb-4">Categorías</h2>
          <div className="flex flex-wrap gap-3">
            {PHONE_CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : "border-border hover:bg-secondary bg-transparent"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div>
          <p className="text-sm text-muted-foreground mb-6">
            Mostrando {filteredBooks.length} de {PHONES.length} celulares
          </p>

          {filteredBooks.length > 0 ? (
            <BookGrid books={filteredBooks} />
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No se encontraron celulares</p>
              <p className="text-sm text-muted-foreground mb-6">Intenta con otros términos de búsqueda o categorías</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("Todos")
                }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Limpiar Filtros
              </Button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
