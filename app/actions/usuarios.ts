"use server"

import { createClient } from "@supabase/supabase-js"
import { revalidatePath } from "next/cache"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function toggleEstadoUsuario(usuario_id: string, currentStatus: boolean) {
  try {
    const { error } = await supabaseAdmin
      .from("usuario")
      .update({ activo: !currentStatus })
      .eq("usuario_id", usuario_id)
      
    if (error) return { success: false, error: error.message }
    
    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function updateRolUsuario(usuario_id: string, rol: string) {
  try {
    const { error } = await supabaseAdmin
      .from("usuario")
      .update({ rol })
      .eq("usuario_id", usuario_id)
      
    if (error) return { success: false, error: error.message }
    
    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function deleteUsuario(usuario_id: string) {
  try {
    // Intentar eliminar primero de la tabla usuario
    const { error: dbError } = await supabaseAdmin
      .from("usuario")
      .delete()
      .eq("usuario_id", usuario_id)

    if (dbError) {
      if (dbError.code === "23503") {
        return { success: false, error: "No se puede eliminar porque este usuario ya tiene registros vinculados. Mejor desactívalo." }
      }
      return { success: false, error: dbError.message }
    }
    
    // Si se pudo borrar de la tabla, lo borramos de Supabase Auth
    const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(usuario_id)
    if (authError) return { success: false, error: authError.message }

    revalidatePath("/admin/usuarios")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
