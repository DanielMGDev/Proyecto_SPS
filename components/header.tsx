"use client"

import type React from "react"

import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShoppingCart, Search, Smartphone, User, LogOut, UserPlus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

export function Header() {
  const { itemCount } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const [searchInput, setSearchInput] = useState("")

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/browse?search=${encodeURIComponent(query)}`)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(searchInput)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Smartphone className="text-primary-foreground font-bold text-lg" size={24} />
            </div>
            <span className="hidden sm:inline font-serif text-xl font-bold text-foreground">NexPhone</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Input
                placeholder="Buscar celulares..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 bg-secondary text-foreground border-none"
              />
              <button
                onClick={() => handleSearch(searchInput)}
                className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/browse">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Catálogo
              </Button>
            </Link>

            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {user.firstName.charAt(0).toUpperCase()}
                    </span>
                    <span className="hidden sm:inline max-w-[110px] truncate">{user.firstName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <p className="font-semibold text-sm truncate">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs font-normal text-muted-foreground truncate">{user.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/profile")} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Mi Perfil</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      logout()
                      router.push("/")
                    }}
                    className="text-destructive focus:text-destructive cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Cerrar Sesión</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="gap-1.5">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Iniciar Sesión</span>
                  </Button>
                </Link>
                <Link href="/register" className="hidden md:inline-block">
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                    <UserPlus className="h-4 w-4" />
                    <span>Registrarse</span>
                  </Button>
                </Link>
              </div>
            )}

            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative bg-transparent">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Input
              placeholder="Buscar celulares..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-10 bg-secondary text-foreground border-none"
            />
            <button
              onClick={() => handleSearch(searchInput)}
              className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
