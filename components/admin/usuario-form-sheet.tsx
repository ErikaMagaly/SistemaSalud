"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Plus, Users } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function UsuarioFormSheet() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    const payload = {
      nombre_completo: formData.get("nombre_completo"),
      email: formData.get("email"),
      password: formData.get("password"),
      rol: formData.get("rol"),
      establecimiento_id: formData.get("establecimiento_id") || null,
    }

    try {
      const response = await fetch("/api/auth/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      
      const text = await response.text()
      let data
      try {
        data = JSON.parse(text)
      } catch (e) {
        throw new Error("Error del servidor: " + text.substring(0, 100))
      }

      if (response.ok) {
        toast.success("Personal registrado correctamente")
        setOpen(false)
        router.refresh()
      } else {
        toast.error(data.error || "Error al registrar personal")
      }
    } catch (e: any) {
      toast.error(e.message || "Error de conexión")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
          <Plus className="size-4" /> Nuevo Personal
        </button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Users className="text-teal-600" />
            Nuevo Personal
          </SheetTitle>
          <SheetDescription>
            Registra a un nuevo médico, enfermera o administrador.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Nombre Completo</label>
            <input name="nombre_completo" required placeholder="Dr. Juan Pérez" className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Correo Institucional</label>
            <input name="email" type="email" required placeholder="usuario@hospital.com" className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Contraseña Inicial</label>
            <input name="password" type="password" required placeholder="Mínimo 6 caracteres" minLength={6} className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Rol</label>
            <select name="rol" required className="w-full p-2 border rounded-md bg-white focus-visible:ring-1 focus-visible:ring-teal-500 outline-none">
              <option value="Personal de Salud">Personal de Salud</option>
              <option value="Administrador">Administrador</option>
              <option value="Auditor">Auditor Médico</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">ID Establecimiento (Opcional)</label>
            <input name="establecimiento_id" placeholder="Ej: EST-LP-0001" className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-teal-600 text-white p-2 rounded-md font-medium mt-6 hover:bg-teal-700 disabled:opacity-50">
            {loading ? "Guardando..." : "Registrar Personal"}
          </button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
