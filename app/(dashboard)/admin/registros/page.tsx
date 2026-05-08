import { createClient } from "@supabase/supabase-js"
import { Syringe, Calendar } from "lucide-react"
import { DeleteAction } from "@/components/admin/table-actions"

export default async function RegistrosAdminPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: registros } = await supabaseAdmin
    .from("registro_vacunacion")
    .select(`
      *,
      paciente(nombres, primer_apellido),
      vacuna(vacuna_nombre),
      establecimiento(nombre_establecimiento)
    `)
    .order("fecha_vacunacion", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Syringe className="text-blue-600 size-6" />
          Registros de Vacunación PAI
        </h1>
        <p className="text-slate-500">Historial transaccional global de todas las vacunas aplicadas en la red.</p>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-6 py-3">Fecha</th>
                <th className="px-6 py-3">Paciente</th>
                <th className="px-6 py-3">Vacuna</th>
                <th className="px-6 py-3">Dosis</th>
                <th className="px-6 py-3">Establecimiento</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700">
              {registros && registros.length > 0 ? (
                registros.map((r) => (
                  <tr key={r.registro_id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 flex items-center gap-2 font-medium text-slate-600">
                      <Calendar className="size-4 text-slate-400" />
                      {new Date(r.fecha_vacunacion).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {r.paciente?.nombres} {r.paciente?.primer_apellido}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 font-semibold rounded-md">
                        {r.vacuna?.vacuna_nombre}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">Dosis #{r.numero_dosis}</td>
                    <td className="px-6 py-4 text-slate-600">{r.establecimiento?.nombre_establecimiento}</td>
                    <td className="px-6 py-4 flex justify-end">
                      <DeleteAction id={r.registro_id} type="registro" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    <Syringe className="size-10 text-slate-300 mx-auto mb-3" />
                    <p>La tabla 'registro_vacunacion' está vacía.</p>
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
