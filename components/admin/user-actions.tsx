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
    <DropdownMenu>
      <DropdownMenuTrigger className="p-2 rounded-md hover:bg-slate-100 transition-colors" disabled={loading}>
        <MoreHorizontal className="size-4 text-slate-500" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <DropdownMenuItem onClick={handleToggleEstado} className="cursor-pointer">
          {usuario.activo ? (
            <><PowerOff className="size-4 mr-2 text-red-500" /> Desactivar cuenta</>
          ) : (
            <><Power className="size-4 mr-2 text-emerald-500" /> Activar cuenta</>
          )}
        </DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="cursor-pointer">
            <ShieldAlert className="size-4 mr-2 text-blue-500" />
            Cambiar Rol
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup value={usuario.rol} onValueChange={handleRolChange}>
              <DropdownMenuRadioItem value="Administrador" className="cursor-pointer">Administrador</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Personal de Salud" className="cursor-pointer">Personal de Salud</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Auditor" className="cursor-pointer">Auditor</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDelete} className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50">
          <Trash2 className="size-4 mr-2" /> Eliminar usuario
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
