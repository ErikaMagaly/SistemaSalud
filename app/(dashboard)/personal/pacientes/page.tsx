import { createClient } from "@/lib/supabase/server"
import { Users, Search, Syringe } from "lucide-react"
import { PacienteFormSheet } from "@/components/admin/paciente-form-sheet"
import Link from "next/link"

export default async function PacientesPersonalPage() {
  const supabase = await createClient()

  // El personal de salud también puede ver a todos los pacientes para buscar su historial
  // Traemos los pacientes y cruzamos con sus registros de vacunación para mostrar qué vacunas tienen
  const { data: pacientes } = await supabase
    .from("paciente")
    .select(`
      *,
      registro_vacunacion (
        vacuna (vacuna_nombre)
      )
    `)
    .order("primer_apellido")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600 size-6" />
            Directorio de Pacientes
          </h1>
          <p className="text-slate-500">Busca pacientes para consultar su historial o añade nuevos al sistema.</p>
        </div>
        {/* Usamos el mismo componente Sheet que creamos para crear pacientes reales */}
        <PacienteFormSheet />
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2 bg-slate-50/50">
          <Search className="text-slate-400 size-4" />
          <input 
            type="text" 
            placeholder="Escribe para filtrar pacientes..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
              <tr>
                <th className="px-6 py-3">Documento (DNI)</th>
                <th className="px-6 py-3">Apellidos y Nombres</th>
                <th className="px-6 py-3">Esquema Aplicado</th>
                <th className="px-6 py-3">F. Nacimiento</th>
                <th className="px-6 py-3 text-right">Acción Médica</th>
              </tr>
            </thead>
            <tbody className="divide-y text-slate-700">
              {pacientes && pacientes.length > 0 ? (
                pacientes.map((p) => (
                  <tr key={p.paciente_id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-slate-600">{p.documento_identidad}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {p.primer_apellido} {p.segundo_apellido} {p.nombres}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {p.registro_vacunacion && p.registro_vacunacion.length > 0 ? (
                          p.registro_vacunacion.map((reg: any, idx: number) => (
                            <span key={idx} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-full">
                              {reg.vacuna?.vacuna_nombre}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic">Sin vacunas</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">{new Date(p.fecha_nacimiento).toLocaleDateString()}</td>
                    <td className="px-6 py-4 flex items-center justify-end gap-3">
                      <PacienteFormSheet paciente={p} />
                      <Link 
                        href={`/personal/vacunacion/nuevo-registro?dni=${p.documento_identidad}`}
                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Syringe className="size-3.5" /> Aplicar Vacuna
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <Users className="mx-auto size-12 text-slate-300 mb-3" />
                    <p>No hay pacientes registrados en el sistema.</p>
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
