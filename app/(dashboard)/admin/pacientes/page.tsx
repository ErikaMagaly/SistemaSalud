import { PacienteFormSheet } from "@/components/admin/paciente-form-sheet"
import { DeleteAction } from "@/components/admin/table-actions"
import { createClient } from "@supabase/supabase-js"
import { Users, Search } from "lucide-react"

export default async function PacientesAdminPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: pacientes } = await supabaseAdmin
    .from("paciente")
    .select("*")
    .order("primer_apellido")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600 size-6" />
            Listado Global de Pacientes
          </h1>
          <p className="text-slate-500">Acceso administrativo a toda la base de datos de pacientes.</p>
        </div>
        <PacienteFormSheet />
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2 bg-slate-50/50">
          <Search className="text-slate-400 size-4" />
          <input 
            type="text" 
            placeholder="Buscar por DNI o Nombre..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-6 py-3">Documento (DNI)</th>
                <th className="px-6 py-3">Apellidos y Nombres</th>
                <th className="px-6 py-3">F. Nacimiento</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700">
              {pacientes && pacientes.length > 0 ? (
                pacientes.map((p) => (
                  <tr key={p.paciente_id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono font-medium">{p.documento_identidad}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {p.primer_apellido} {p.segundo_apellido} {p.nombres}
                    </td>
                    <td className="px-6 py-4">{new Date(p.fecha_nacimiento).toLocaleDateString()}</td>
                    <td className="px-6 py-4 flex items-center justify-end gap-4">
                      <PacienteFormSheet paciente={p} />
                      <DeleteAction id={p.paciente_id} type="paciente" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    No hay pacientes registrados en la tabla 'paciente'.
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
