import { createClient } from "@supabase/supabase-js"
import { Users, Plus, Search } from "lucide-react"
import { UserActions } from "@/components/admin/user-actions"

export default async function UsuariosAdminPage() {
  // Usamos el cliente Admin para bypasear RLS y poder ver a todos los usuarios
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  // Obtener usuarios
  const { data: usuarios } = await supabaseAdmin
    .from("usuario")
    .select("*")
    .order("creado_en", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600 size-6" />
            Personal del Sistema
          </h1>
          <p className="text-slate-500">Gestiona médicos, enfermeras y auditores.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
          <Plus className="size-4" /> Nuevo Personal
        </button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2 bg-slate-50/50">
          <Search className="text-slate-400 size-4" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o correo..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-6 py-3">Nombre Completo</th>
                <th className="px-6 py-3">Correo Institucional</th>
                <th className="px-6 py-3">Rol</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700">
              {usuarios && usuarios.length > 0 ? (
                usuarios.map((u) => (
                  <tr key={u.usuario_id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium">{u.nombre_completo}</td>
                    <td className="px-6 py-4">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        u.rol === 'Administrador' ? 'bg-purple-100 text-purple-700' :
                        u.rol === 'Auditor' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {u.rol}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1.5 font-medium ${u.activo ? 'text-emerald-600' : 'text-slate-400'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${u.activo ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                        {u.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <UserActions usuario={u} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    No hay personal registrado aún.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
