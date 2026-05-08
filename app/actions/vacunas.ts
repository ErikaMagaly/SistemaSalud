"use server"

import { createClient } from "@supabase/supabase-js"
import { revalidatePath } from "next/cache"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function saveVacuna(formData: FormData) {
  try {
    const data = {
      vacuna_nombre: formData.get("vacuna_nombre") as string,
      enfermedad_previene: formData.get("enfermedad_previene") as string,
      grupo_pai: formData.get("grupo_pai") as string,
      numero_dosis: parseInt(formData.get("numero_dosis") as string) || 1,
      dosis_ml: parseFloat(formData.get("dosis_ml") as string) || 0.5,
    }

    const vacuna_id = formData.get("vacuna_id") as string

    if (vacuna_id) {
      const { error } = await supabaseAdmin.from("vacuna").update(data).eq("vacuna_id", vacuna_id)
      if (error) return { success: false, error: error.message }
    } else {
      const new_id = `VAC-${Date.now().toString().slice(-6)}`
      const { error } = await supabaseAdmin.from("vacuna").insert({ vacuna_id: new_id, ...data })
      if (error) return { success: false, error: error.message }
    }

    revalidatePath("/admin/vacunas")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function deleteVacuna(vacuna_id: string) {
  try {
    const { error } = await supabaseAdmin.from("vacuna").delete().eq("vacuna_id", vacuna_id)
    if (error) {
      if (error.code === "23503") return { success: false, error: "La vacuna ya ha sido aplicada a pacientes. No se puede eliminar." }
      return { success: false, error: error.message }
    }
    revalidatePath("/admin/vacunas")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
