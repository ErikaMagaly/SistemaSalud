"use client"
 
import { useState } from "react"
import Link from "next/link"
 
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
 
export function RegistroForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    nombre_completo: "",
    rol: "Personal de Salud",
    establecimiento_id: "",
  })
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
 
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }
 
  async function handleRegistro(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
 
    try {
      // Llamar a nuestra API Route para crear usuario + perfil en la base de datos de salud
      const response = await fetch("/api/auth/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
 
      const text = await response.text()
      try {
        const data = JSON.parse(text)
        if (!response.ok) {
          setError(data.error || "Error al registrar")
          return
        }
        // Registro exitoso
        setSuccess(true)
      } catch (parseError) {
        // Mostrar el mensaje real de error del servidor (Next.js HTML)
        console.error("El servidor devolvió:", text)
        setError("Error crítico del servidor: " + text.substring(0, 100))
      }
    } catch (e: any) {
      setError("Error de red: " + e.message)
    } finally {
      setLoading(false)
    }
  }
 
  // Si el registro fue exitoso, mostrar mensaje de verificación
  if (success) {
    return (
      <Card className="shadow-2xl shadow-teal-900/5 border-white/50 rounded-2xl backdrop-blur-xl bg-white/80">
        <CardHeader className="text-center pb-8 pt-8">
          <CardTitle className="text-3xl font-extrabold text-emerald-600">
            ¡Registro Exitoso!
          </CardTitle>
          <CardDescription className="text-base text-slate-600 mt-4">
            Hemos enviado un enlace de verificación a tu correo institucional. 
            Por favor, revisa tu bandeja de entrada (y spam) para activar tu cuenta médica.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-center pb-8">
          <Link href="/login">
            <Button variant="outline" className="border-teal-200 text-teal-700 hover:bg-teal-50 shadow-sm">
              Ir a Iniciar Sesión
            </Button>
          </Link>
        </CardFooter>
      </Card>
    )
  }
 
  return (
    <Card className="shadow-2xl shadow-teal-900/5 border-white/50 rounded-2xl backdrop-blur-xl bg-white/80">
      <CardHeader className="text-center space-y-4 pb-6 pt-6">
        <div className="mx-auto bg-teal-50 p-3 rounded-full w-14 h-14 flex items-center justify-center ring-8 ring-teal-50/50">
          <Hospital className="text-teal-600 w-8 h-8" />
        </div>
        <div>
          <CardTitle className="text-3xl font-extrabold text-slate-800">Solicitar Acceso</CardTitle>
          <CardDescription className="text-slate-500 text-base mt-2">
            Registro para personal médico y administrativo
          </CardDescription>
        </div>
      </CardHeader>
      <form onSubmit={handleRegistro}>
        <CardContent className="space-y-4 px-8">
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
              {error}
            </div>
          )}
 
          <div className="space-y-2">
            <Label htmlFor="nombre_completo" className="text-slate-700 font-semibold">Nombre completo</Label>
            <Input
              id="nombre_completo"
              name="nombre_completo"
              placeholder="Dr. Juan Pérez"
              value={formData.nombre_completo}
              onChange={handleChange}
              required
              disabled={loading}
              className="h-11 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
 
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 font-semibold">Correo institucional</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="doctor@hospital.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
              className="h-11 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
 
          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-700 font-semibold">Contraseña Segura</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              disabled={loading}
              className="h-11 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
 
          <div className="space-y-2">
            <Label htmlFor="rol" className="text-slate-700 font-semibold">Rol Asignado</Label>
            <select
              id="rol"
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              disabled={loading}
              className="flex h-11 w-full rounded-md border border-slate-200 bg-white/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <option value="Personal de Salud">Personal de Salud</option>
              <option value="Administrador">Administrador</option>
              <option value="Auditor">Auditor Médico</option>
            </select>
          </div>
 
          <div className="space-y-2">
            <Label htmlFor="establecimiento_id" className="text-slate-700 font-semibold">ID Establecimiento (Opcional)</Label>
            <Input
              id="establecimiento_id"
              name="establecimiento_id"
              placeholder="Ej: EST-LP-0001"
              value={formData.establecimiento_id}
              onChange={handleChange}
              disabled={loading}
              className="h-11 border-slate-200 focus-visible:ring-teal-500 bg-white/50"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 px-8 pb-8 pt-2">
          <Button type="submit" className="w-full h-12 text-md font-semibold bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-md shadow-teal-500/20 rounded-xl border-0" disabled={loading}>
            {loading ? "Procesando Registro..." : "Enviar Solicitud"}
          </Button>
          <p className="text-sm text-slate-500 text-center font-medium">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-teal-600 hover:text-teal-700 hover:underline font-semibold">
              Inicia sesión aquí
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}
