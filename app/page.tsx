import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
 
export default async function Home() {
  const supabase = await createClient()
 
  const {
    data: { user },
  } = await supabase.auth.getUser()
 
  if (!user) {
    redirect("/login")
  }
 
  // Si hay usuario, obtener su rol de la tabla usuario y redirigir
  const { data: perfil } = await supabase
    .from("usuario")
    .select("rol")
    .eq("usuario_id", user.id)
    .single()
 
  if (perfil) {
    switch (perfil.rol) {
      case "Personal de Salud":
        redirect("/personal")
        break
      case "Administrador":
      case "Auditor":
        redirect("/admin")
        break
      default:
        redirect("/paciente") // Si llegara a existir un paciente
    }
  }
 
  redirect("/login")
}
