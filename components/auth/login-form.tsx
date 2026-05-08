"use client"
 
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
 
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Hospital } from "lucide-react"
 
export function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
 
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
 
    try {
      const supabase = createClient()
 
      // 1. Autenticar con Supabase
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
 
      if (authError) {
        setError(authError.message)
        return
      }
 
      // 2. Obtener el perfil del usuario para saber su rol
      const { data: { user } } = await supabase.auth.getUser()
 
      if (!user) {
        setError("No se pudo obtener el usuario")
        return
      }
 
      // ADAPTACIÓN: Consultamos la tabla 'usuario' usando 'usuario_id'
      const { data: perfil, error: perfilError } = await supabase
        .from("usuario")
        .select("rol")
        .eq("usuario_id", user.id)
        .single()
 
      // 3. Redirigir según el rol del hospital
      if (perfil) {
        switch (perfil.rol) {
          case "Personal de Salud":
            router.push("/personal")
            break
          case "Administrador":
          case "Auditor":
            router.push("/admin")
            break
          default:
            router.push("/")
        }
        router.refresh()
      } else {
        setError("Tu cuenta existe, pero no estás registrado en la tabla del Hospital. Solicita acceso creando una cuenta nueva.")
        // Cerramos la sesión fantasma para evitar conflictos
        await supabase.auth.signOut()
      }
 
    } catch {
      setError("Error inesperado. Intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }
 
  return (
    <Card className="shadow-2xl shadow-teal-900/5 border-white/50 rounded-2xl backdrop-blur-xl bg-white/80">
      <CardHeader className="text-center space-y-4 pb-8 pt-8">
        <div className="mx-auto bg-teal-50 p-3 rounded-full w-14 h-14 flex items-center justify-center ring-8 ring-teal-50/50">
          <Hospital className="text-teal-600 w-8 h-8" />
        </div>
        <div>
          <CardTitle className="text-3xl font-extrabold text-slate-800">Bienvenido</CardTitle>
          <CardDescription className="text-slate-500 text-base mt-2">
            Ingresa tus credenciales médicas o administrativas
          </CardDescription>
        </div>
      </CardHeader>
      <form onSubmit={handleLogin}>
        <CardContent className="space-y-5 px-8">
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 font-semibold">Correo Institucional</Label>
            <Input
              id="email"
              type="email"
              placeholder="doctor@hospital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="h-12 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-slate-700 font-semibold">Contraseña</Label>
              <Link href="#" className="text-sm font-medium text-teal-600 hover:text-teal-500">¿Olvidaste tu contraseña?</Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              disabled={loading}
              className="h-12 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 px-8 pb-8 pt-4">
          <Button type="submit" className="w-full h-12 text-md font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-md shadow-teal-500/20 rounded-xl border-0" disabled={loading}>
            {loading ? "Verificando Credenciales..." : "Iniciar Sesión"}
          </Button>
          <p className="text-sm text-center text-slate-500 font-medium">
            ¿Nuevo en el hospital?{" "}
            <Link href="/registro" className="text-teal-600 hover:text-teal-700 hover:underline font-semibold">
              Solicitar acceso
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
