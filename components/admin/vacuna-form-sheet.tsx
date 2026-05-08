"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Plus, Activity, Edit2 } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { saveVacuna } from "@/app/actions/vacunas"

export function VacunaFormSheet({ vacuna }: { vacuna?: any }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    if (vacuna) formData.append("vacuna_id", vacuna.vacuna_id)

    const res = await saveVacuna(formData)
    if (res.success) {
      toast.success(vacuna ? "Vacuna actualizada" : "Vacuna registrada")
      setOpen(false)
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {vacuna ? (
          <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium"><Edit2 className="size-4"/> Editar</button>
        ) : (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
            <Plus className="size-4" /> Agregar Vacuna
          </button>
        )}
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Activity className="text-blue-600" />
            {vacuna ? "Editar Vacuna" : "Nueva Vacuna"}
          </SheetTitle>
          <SheetDescription>
            Configura los parámetros del biológico para el sistema PAI.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Biológico (Nombre)</label>
            <input name="vacuna_nombre" defaultValue={vacuna?.vacuna_nombre} required className="w-full p-2 border rounded-md" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Enfermedad que previene</label>
            <input name="enfermedad_previene" defaultValue={vacuna?.enfermedad_previene} required className="w-full p-2 border rounded-md" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Grupo PAI (Ej: Menores 1 año)</label>
            <input name="grupo_pai" defaultValue={vacuna?.grupo_pai} className="w-full p-2 border rounded-md" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Núm. Dosis Totales</label>
              <input type="number" name="numero_dosis" defaultValue={vacuna?.numero_dosis || 1} required className="w-full p-2 border rounded-md" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Volumen (ml)</label>
              <input type="number" step="0.1" name="dosis_ml" defaultValue={vacuna?.dosis_ml || 0.5} required className="w-full p-2 border rounded-md" />
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white p-2 rounded-md font-medium mt-6 hover:bg-blue-700 disabled:opacity-50">
            {loading ? "Guardando..." : "Guardar Vacuna"}
          </button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
