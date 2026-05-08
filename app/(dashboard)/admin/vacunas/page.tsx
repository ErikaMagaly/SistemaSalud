import { VacunaFormSheet } from "@/components/admin/vacuna-form-sheet"
import { DeleteAction } from "@/components/admin/table-actions"
import { createClient } from "@supabase/supabase-js"
import { Activity, Search } from "lucide-react"

export default async function VacunasAdminPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: vacunas } = await supabaseAdmin
    .from("vacuna")
    .select("*")
    .order("vacuna_nombre")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="text-blue-600 size-6" />
            Catálogo de Vacunas (PAI)
          </h1>
          <p className="text-slate-500">Administra los esquemas y lotes de vacunas disponibles en la base de datos.</p>
        </div>
        <VacunaFormSheet />
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2 bg-slate-50/50">
          <Search className="text-slate-400 size-4" />
          <input 
            type="text" 
            placeholder="Buscar por biológico o enfermedad..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-6 py-3">Biológico</th>
                <th className="px-6 py-3">Enfermedad Previene</th>
                <th className="px-6 py-3">Dosis</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700">
              {vacunas && vacunas.length > 0 ? (
                vacunas.map((v) => (
                  <tr key={v.vacuna_id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-bold text-slate-800">{v.vacuna_nombre}</td>
                    <td className="px-6 py-4">{v.enfermedad_previene}</td>
                    <td className="px-6 py-4">{v.numero_dosis} dosis ({v.dosis_ml} ml)</td>
                    <td className="px-6 py-4 flex items-center justify-end gap-4">
                      <VacunaFormSheet vacuna={v} />
                      <DeleteAction id={v.vacuna_id} type="vacuna" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    No hay vacunas registradas en la tabla 'vacuna'.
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
