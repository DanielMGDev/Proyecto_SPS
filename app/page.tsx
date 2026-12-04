import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BookGrid } from "@/components/book-grid"
import { Footer } from "@/components/footer"
import { PHONES } from "@/lib/phones"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <section id="featured" className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-foreground">Celulares Destacados</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Selección de nuestros smartphones más solicitados
            </p>
          </div>
          <Link href="/browse">
            <Button variant="outline" className="border-primary text-primary hover:bg-secondary bg-transparent">
              Ver Catálogo Completo
            </Button>
          </Link>
        </div>
        <BookGrid books={PHONES} />
      </section>
      <Footer />
    </main>
  )
}
