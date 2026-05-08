"use server"

import { createClient } from "@supabase/supabase-js"
import { revalidatePath } from "next/cache"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function saveEstablecimiento(formData: FormData) {
  try {
    const data = {
      nombre_establecimiento: formData.get("nombre_establecimiento") as string,
      tipo_establecimiento: formData.get("tipo_establecimiento") as string,
      nivel_atencion: parseInt(formData.get("nivel_atencion") as string) || 1,
      municipio_id: (formData.get("municipio_id") as string) || null,
      activo: formData.get("activo") === "true",
    }

    const establecimiento_id = formData.get("establecimiento_id") as string

    if (establecimiento_id) {
      const { error } = await supabaseAdmin.from("establecimiento").update(data).eq("establecimiento_id", establecimiento_id)
      if (error) return { success: false, error: error.message }
    } else {
      const new_id = `EST-${Date.now().toString().slice(-6)}`
      const { error } = await supabaseAdmin.from("establecimiento").insert({ establecimiento_id: new_id, ...data })
      if (error) return { success: false, error: error.message }
    }

    revalidatePath("/admin/establecimientos")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function deleteEstablecimiento(establecimiento_id: string) {
  try {
    const { error } = await supabaseAdmin.from("establecimiento").delete().eq("establecimiento_id", establecimiento_id)
    if (error) {
      if (error.code === "23503") return { success: false, error: "El establecimiento tiene usuarios o registros vinculados. Mejor desactívalo." }
      return { success: false, error: error.message }
    }
    revalidatePath("/admin/establecimientos")
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
