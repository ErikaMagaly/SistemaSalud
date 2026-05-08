"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { deletePaciente } from "@/app/actions/pacientes"
import { deleteVacuna } from "@/app/actions/vacunas"
import { deleteEstablecimiento } from "@/app/actions/establecimientos"
import { deleteRegistro } from "@/app/actions/registros"

export function DeleteAction({ id, type }: { id: string, type: 'paciente' | 'vacuna' | 'establecimiento' | 'registro' }) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm(`¿Estás seguro de que deseas eliminar este ${type}? Esta acción no se puede deshacer.`)) return
    
    setLoading(true)
    let res;
    if (type === 'paciente') res = await deletePaciente(id)
    else if (type === 'vacuna') res = await deleteVacuna(id)
    else if (type === 'establecimiento') res = await deleteEstablecimiento(id)
    else if (type === 'registro') res = await deleteRegistro(id)
    
    if (res?.success) toast.success(`${type} eliminado correctamente`)
    else toast.error(res?.error)
    
    setLoading(false)
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="text-red-500 hover:text-red-700 flex items-center gap-1 font-medium text-sm disabled:opacity-50"
    >
      <Trash2 className="size-4" /> Eliminar
    </button>
  )
}
