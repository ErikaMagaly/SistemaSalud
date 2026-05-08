"use server"

import { createClient } from "@supabase/supabase-js"
import { revalidatePath } from "next/cache"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function savePaciente(formData: FormData) {
  try {
    const data = {
      documento_identidad: formData.get("documento_identidad") as string,
      nombres: formData.get("nombres") as string,
      primer_apellido: formData.get("primer_apellido") as string,
      segundo_apellido: (formData.get("segundo_apellido") as string) || null,
      genero: formData.get("genero") as string,
      fecha_nacimiento: formData.get("fecha_nacimiento") as string,
      municipio_residencia: (formData.get("municipio_residencia") as string) || null,
    }

    const paciente_id = formData.get("paciente_id") as string

    if (paciente_id) {
      // Editar
      const { error } = await supabaseAdmin.from("paciente").update(data).eq("paciente_id", paciente_id)
      if (error) return { success: false, error: error.message }
    } else {
      // Crear
      // Generar ID simple como PAC-DNI o UUID (aquí simularemos un prefijo simple)
      const new_id = `PAC-${Date.now()}`
      const { error } = await supabaseAdmin.from("paciente").insert({ paciente_id: new_id, ...data })
      if (error) return { success: false, error: error.message }
    }

    revalidatePath("/admin/pacientes")
    revalidatePath("/personal/pacientes")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function deletePaciente(paciente_id: string) {
  try {
    const { error } = await supabaseAdmin.from("paciente").delete().eq("paciente_id", paciente_id)
    if (error) {
      if (error.code === "23503") return { success: false, error: "El paciente ya tiene vacunas registradas. No se puede eliminar." }
      return { success: false, error: error.message }
    }
    revalidatePath("/admin/pacientes")
    revalidatePath("/personal/pacientes")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
