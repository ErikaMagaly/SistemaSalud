import { UserCircle, Key, ShieldCheck, Hospital, Lock } from "lucide-react"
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
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
          <UserCircle className="text-teal-600 size-8" />
          Mi Perfil
        </h1>
        <p className="text-slate-500 mt-1 text-lg">Administra tus datos personales y credenciales de acceso.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-teal-900/5 overflow-hidden relative">
        {/* Banner Decorativo */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-400 relative">
          <div className="absolute inset-0 bg-white/10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
        </div>

        <div className="px-6 sm:px-10 pb-10">
          {/* Cabecera con Avatar Flotante */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-16 sm:-mt-20 mb-10 relative z-10">
            <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-full p-2 shadow-xl shadow-slate-200/50 relative">
              <div className="w-full h-full bg-gradient-to-br from-teal-100 to-emerald-50 text-teal-600 rounded-full flex items-center justify-center text-5xl font-black border border-teal-100">
                {perfil?.nombre_completo?.charAt(0) || "U"}
              </div>
              <div className="absolute bottom-3 right-3 w-7 h-7 bg-emerald-500 border-4 border-white rounded-full shadow-sm" title="Cuenta Activa"></div>
            </div>
            
            <div className="flex-1 text-center sm:text-left space-y-1 mb-2">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">{perfil?.nombre_completo}</h2>
              <p className="text-slate-500 font-medium text-lg">{perfil?.email}</p>
            </div>
            
            <div className="mb-4 sm:mb-2">
              <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-5 py-2.5 rounded-2xl text-sm font-bold uppercase tracking-wider border border-teal-200/50 shadow-sm">
                <ShieldCheck className="size-5" />
                {perfil?.rol}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tarjeta de Datos */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-5">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Hospital className="size-5 text-teal-600" /> Datos Hospitalarios
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Establecimiento Asignado</label>
                  <p className="font-medium text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-200 mt-1.5 shadow-sm break-all">
                    {perfil?.Establecimiento?.nombre || perfil?.establecimiento_id || "No asignado (Global)"}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estado de la cuenta</label>
                  <div className="mt-1.5 flex items-center gap-2 bg-emerald-50 text-emerald-700 w-fit px-4 py-2 rounded-xl border border-emerald-100 font-semibold text-sm">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span> Activo y Autenticado
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de Seguridad */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-5">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-200 pb-3">
                <Lock className="size-5 text-teal-600" /> Seguridad y Acceso
              </h3>
              
              <div className="space-y-3 pt-2">
                <button className="w-full bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-200 text-slate-700 hover:text-teal-700 px-4 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm">
                  <Key className="size-5" /> Cambiar Contraseña Segura
                </button>
                <div className="pt-2">
                  <LogoutButton />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
