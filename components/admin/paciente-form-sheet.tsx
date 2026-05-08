"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Plus, User, Edit2 } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { savePaciente } from "@/app/actions/pacientes"

export function PacienteFormSheet({ paciente }: { paciente?: any }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    if (paciente) formData.append("paciente_id", paciente.paciente_id)

    const res = await savePaciente(formData)
    if (res.success) {
      toast.success(paciente ? "Paciente actualizado" : "Paciente registrado")
      setOpen(false)
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {paciente ? (
          <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"><Edit2 className="size-4"/> Editar</button>
        ) : (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
            <Plus className="size-4" /> Registrar Paciente
          </button>
        )}
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <User className="text-blue-600" />
            {paciente ? "Editar Paciente" : "Nuevo Paciente"}
          </SheetTitle>
          <SheetDescription>
            Ingresa los datos demográficos. El DNI debe ser único.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Documento de Identidad</label>
            <input name="documento_identidad" defaultValue={paciente?.documento_identidad} required className="w-full p-2 border rounded-md" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Nombres</label>
            <input name="nombres" defaultValue={paciente?.nombres} required className="w-full p-2 border rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Primer Apellido</label>
              <input name="primer_apellido" defaultValue={paciente?.primer_apellido} required className="w-full p-2 border rounded-md" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Segundo Apellido</label>
              <input name="segundo_apellido" defaultValue={paciente?.segundo_apellido} className="w-full p-2 border rounded-md" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Género</label>
              <select name="genero" defaultValue={paciente?.genero || "F"} className="w-full p-2 border rounded-md">
                <option value="F">Femenino</option>
                <option value="M">Masculino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">F. Nacimiento</label>
              <input type="date" name="fecha_nacimiento" defaultValue={paciente?.fecha_nacimiento} required className="w-full p-2 border rounded-md" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Municipio Residencia</label>
            <input name="municipio_residencia" defaultValue={paciente?.municipio_residencia} className="w-full p-2 border rounded-md" />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white p-2 rounded-md font-medium mt-6 hover:bg-blue-700 disabled:opacity-50">
            {loading ? "Guardando..." : "Guardar Paciente"}
          </button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
