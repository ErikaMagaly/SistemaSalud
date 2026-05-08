"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Plus, Hospital, Edit2 } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { saveEstablecimiento } from "@/app/actions/establecimientos"

export function EstablecimientoFormSheet({ establecimiento, municipios = [] }: { establecimiento?: any, municipios?: any[] }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    if (establecimiento) formData.append("establecimiento_id", establecimiento.establecimiento_id)

    const res = await saveEstablecimiento(formData)
    if (res.success) {
      toast.success(establecimiento ? "Establecimiento actualizado" : "Establecimiento registrado")
      setOpen(false)
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {establecimiento ? (
          <button className="text-sm text-teal-600 font-medium hover:underline flex items-center gap-1"><Edit2 className="size-3"/> Editar</button>
        ) : (
          <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
            <Plus className="size-4" /> Nuevo Establecimiento
          </button>
        )}
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Hospital className="text-teal-600" />
            {establecimiento ? "Editar Establecimiento" : "Nuevo Establecimiento"}
          </SheetTitle>
          <SheetDescription>
            Configura el centro de salud en la red hospitalaria.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Nombre del Establecimiento</label>
            <input name="nombre_establecimiento" defaultValue={establecimiento?.nombre_establecimiento} required className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Municipio / Departamento</label>
            <select name="municipio_id" defaultValue={establecimiento?.municipio_id || ""} required className="w-full p-2 border rounded-md bg-white focus-visible:ring-1 focus-visible:ring-teal-500 outline-none">
              <option value="" disabled>Seleccione una ubicación...</option>
              {municipios.map((m) => (
                <option key={m.municipio_id} value={m.municipio_id}>
                  {m.nombre_municipio} — {m.departamento?.departamento_nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Tipo (Hospital, Clínica, Centro)</label>
            <input name="tipo_establecimiento" defaultValue={establecimiento?.tipo_establecimiento} required className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nivel de Atención (1-3)</label>
              <input type="number" min="1" max="3" name="nivel_atencion" defaultValue={establecimiento?.nivel_atencion || 1} required className="w-full p-2 border rounded-md focus-visible:ring-1 focus-visible:ring-teal-500 outline-none" />
            </div>
            <div className="space-y-2 flex flex-col justify-end">
              <label className="flex items-center gap-2 p-2 border rounded-md cursor-pointer hover:bg-slate-50">
                <input type="checkbox" name="activo" value="true" defaultChecked={establecimiento ? establecimiento.activo : true} className="size-4 text-teal-600" />
                <span className="text-sm font-medium">Activo y Operativo</span>
              </label>
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-teal-600 text-white p-2 rounded-md font-medium mt-6 hover:bg-teal-700 disabled:opacity-50">
            {loading ? "Guardando..." : "Guardar Establecimiento"}
          </button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
