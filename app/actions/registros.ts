"use server"

import { createClient } from "@supabase/supabase-js"
import { revalidatePath } from "next/cache"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function registrarVacunaAplicada(formData: FormData) {
  try {
    const data = {
      paciente_id: formData.get("paciente_id") as string,
      vacuna_id: formData.get("vacuna_id") as string,
      establecimiento_id: (formData.get("establecimiento_id") as string) || null,
      usuario_id: formData.get("usuario_id") as string,
      numero_dosis: parseInt(formData.get("numero_dosis") as string) || 1,
      lote_vacuna: formData.get("lote_vacuna") as string,
      observaciones: formData.get("observaciones") as string,
      fecha_vacunacion: new Date().toISOString(),
    }

    if (!data.paciente_id || !data.vacuna_id) {
      return { success: false, error: "Paciente y Vacuna son obligatorios" }
    }

    const registro_id = `REG-${Date.now()}`
    
    const { error } = await supabaseAdmin.from("registro_vacunacion").insert({ registro_id, ...data })
    
    if (error) return { success: false, error: error.message }

    revalidatePath("/admin/registros")
    revalidatePath("/personal/pacientes")
    return { success: true, id: registro_id }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function buscarPaciente(dni: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from("paciente")
      .select("*, registro_vacunacion(*, vacuna(vacuna_nombre))")
      .eq("documento_identidad", dni)
      .single()

    if (error) return { success: false, error: "Paciente no encontrado" }
    return { success: true, paciente: data }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function deleteRegistro(registro_id: string) {
  try {
    const { error } = await supabaseAdmin.from("registro_vacunacion").delete().eq("registro_id", registro_id)
    if (error) return { success: false, error: error.message }
    revalidatePath("/admin/registros")
    revalidatePath("/personal/pacientes")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
