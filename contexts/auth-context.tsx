"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface DummyUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  createdAt: string
}

interface StoredDummyUser extends DummyUser {
  password: string
}

interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

interface AuthResult {
  success: boolean
  error?: string
}

interface AuthContextType {
  user: DummyUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  register: (data: RegisterPayload) => Promise<AuthResult>
  logout: () => void
}

const USERS_STORAGE_KEY = "NexPhone_dummy_users"
const SESSION_STORAGE_KEY = "NexPhone_dummy_session"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<StoredDummyUser[]>([])
  const [user, setUser] = useState<DummyUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem(USERS_STORAGE_KEY)
      if (storedUsers) {
        const parsed = JSON.parse(storedUsers) as StoredDummyUser[]
        if (Array.isArray(parsed)) {
          setUsers(parsed)
        }
      }

      const storedSession = localStorage.getItem(SESSION_STORAGE_KEY)
      if (storedSession) {
        setUser(JSON.parse(storedSession) as DummyUser)
      }
    } catch {
      // Fallback silencioso en memoria si localStorage no está disponible
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = async (email: string, password: string): Promise<AuthResult> => {
    // Simular latencia de red dummy
    await new Promise((resolve) => setTimeout(resolve, 600))

    const normalizedEmail = email.trim().toLowerCase()
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail)

    if (found) {
      if (found.password !== password) {
        return {
          success: false,
          error: "Contraseña incorrecta. Verifica tus datos e inténtalo de nuevo.",
        }
      }

      const { password: _, ...safeUser } = found
      setUser(safeUser)
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser))
      } catch {
        // Ignorar errores de almacenamiento
      }

      return { success: true }
    }

    // Permitir acceso dummy a cualquier usuario aunque no se haya registrado previamente
    const namePart = normalizedEmail.split("@")[0] || "Usuario"
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1)
    const guestUser: StoredDummyUser = {
      id: `usr-${Date.now()}`,
      firstName: formattedName,
      lastName: "NexPhone",
      email: normalizedEmail,
      phone: "+57 300 000 0000",
      password,
      createdAt: new Date().toISOString().split("T")[0],
    }

    const updatedUsers = [...users, guestUser]
    setUsers(updatedUsers)

    const { password: _, ...safeUser } = guestUser
    setUser(safeUser)
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers))
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser))
    } catch {
      // Ignorar errores de almacenamiento
    }

    return { success: true }
  }

  const register = async (data: RegisterPayload): Promise<AuthResult> => {
    // Simular latencia de red dummy
    await new Promise((resolve) => setTimeout(resolve, 700))

    const normalizedEmail = data.email.trim().toLowerCase()
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail)

    if (exists) {
      return {
        success: false,
        error: "Este correo electrónico ya está registrado. Intenta iniciar sesión.",
      }
    }

    const newUser: StoredDummyUser = {
      id: `usr-${Date.now()}`,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      email: normalizedEmail,
      phone: data.phone.trim() || "+57 300 000 0000",
      password: data.password,
      createdAt: new Date().toISOString().split("T")[0],
    }

    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)

    const { password: _, ...safeUser } = newUser
    setUser(safeUser)

    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers))
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser))
    } catch {
      // Ignorar errores de almacenamiento
    }

    return { success: true }
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY)
    } catch {
      // Ignorar errores de almacenamiento
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de AuthProvider")
  }
  return context
}
