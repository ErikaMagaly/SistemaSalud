import { UserCircle, Key } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { LogoutButton } from "@/components/dashboard/logout-button"

export default async function PersonalPerfilPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  const { data: perfil } = await supabase
    .from("usuario")
    .select("*, Establecimiento(nombre)")
    .eq("usuario_id", user?.id)
    .single()

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <UserCircle className="text-blue-600 size-6" />
          Mi Perfil
        </h1>
        <p className="text-slate-500">Administra tus datos personales y credenciales de acceso.</p>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white shadow-md">
            {perfil?.nombre_completo?.charAt(0) || "U"}
          </div>
          <div className="space-y-1 flex-1">
            <h2 className="text-2xl font-bold text-slate-800">{perfil?.nombre_completo}</h2>
            <p className="text-slate-500">{perfil?.email}</p>
            <div className="mt-3 inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {perfil?.rol}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-700">Datos Hospitalarios</h3>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase">Establecimiento Asignado</label>
              <p className="text-sm text-slate-800 font-medium bg-slate-50 p-2 rounded border mt-1">
                {perfil?.Establecimiento?.nombre || perfil?.establecimiento_id || "No asignado (Global)"}
              </p>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase">ID Usuario</label>
              <p className="font-mono text-xs text-slate-500 mt-1">{perfil?.usuario_id}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-slate-700">Seguridad</h3>
            <button className="w-full bg-slate-50 hover:bg-slate-100 border text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
              <Key className="size-4" /> Cambiar Contraseña
            </button>
            <div className="pt-2">
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
