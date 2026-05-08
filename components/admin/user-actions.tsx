"use client"

import { useState } from "react"
import { MoreHorizontal, ShieldAlert, Trash2, PowerOff, Power } from "lucide-react"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import { toggleEstadoUsuario, updateRolUsuario, deleteUsuario } from "@/app/actions/usuarios"

export function UserActions({ usuario }: { usuario: any }) {
  const [loading, setLoading] = useState(false)

  const handleToggleEstado = async () => {
    setLoading(true)
    const res = await toggleEstadoUsuario(usuario.usuario_id, usuario.activo)
    if (res.success) {
      toast.success(`Usuario ${usuario.activo ? 'desactivado' : 'activado'} correctamente`)
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  const handleRolChange = async (rol: string) => {
    setLoading(true)
    const res = await updateRolUsuario(usuario.usuario_id, rol)
    if (res.success) {
      toast.success(`Rol cambiado a ${rol}`)
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este usuario de forma permanente?")) return
    
    setLoading(true)
    const res = await deleteUsuario(usuario.usuario_id)
    if (res.success) {
      toast.success("Usuario eliminado completamente")
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  return (
    <div className="flex items-center justify-end gap-2">
      {/* Botón Suspender/Activar */}
      <button 
        onClick={handleToggleEstado} 
        disabled={loading}
        title={usuario.activo ? "Suspender acceso" : "Reactivar acceso"}
        className={`p-2 rounded-lg transition-colors border ${
          usuario.activo 
            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 border-rose-100' 
            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-100'
        }`}
      >
        {usuario.activo ? <PowerOff className="size-4" /> : <Power className="size-4" />}
      </button>

      {/* Menú exclusivo para cambiar el rol (ya que son varias opciones) */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button 
            disabled={loading}
            title="Cambiar nivel de rol"
            className="p-2 rounded-lg bg-teal-50 text-teal-600 hover:bg-teal-100 border border-teal-100 transition-colors"
          >
            <ShieldAlert className="size-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52 backdrop-blur-xl bg-white/95 border border-teal-100/50 shadow-xl shadow-teal-900/10 rounded-xl p-2 animate-in zoom-in-95 duration-200">
          <DropdownMenuLabel className="font-bold text-slate-400 text-[10px] uppercase tracking-wider px-2 py-1">
            Asignar Rol
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={usuario.rol} onValueChange={handleRolChange}>
            <DropdownMenuRadioItem value="Administrador" className="cursor-pointer rounded-md focus:bg-teal-50 font-medium text-sm">Administrador</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Personal de Salud" className="cursor-pointer rounded-md focus:bg-teal-50 font-medium text-sm">Personal de Salud</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="Auditor" className="cursor-pointer rounded-md focus:bg-teal-50 font-medium text-sm">Auditor Médico</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Botón Eliminar */}
      <button 
        onClick={handleDelete} 
        disabled={loading}
        title="Eliminar de la red"
        className="p-2 rounded-lg bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-600 border border-slate-200 hover:border-rose-200 transition-colors"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  )
}
