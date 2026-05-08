import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Syringe, Search, Clock, Users, Activity } from "lucide-react"

export default async function PersonalDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // 1. Obtener los últimos registros de vacunación del usuario actual
  const { data: registros } = await supabase
    .from("registro_vacunacion")
    .select("*, paciente(nombres, primer_apellido), vacuna(vacuna_nombre)")
    .eq("usuario_id", user?.id)
    .order("fecha_vacunacion", { ascending: false })
    .limit(5)

  // 2. Obtener una muestra de pacientes
  const { data: pacientes } = await supabase
    .from("paciente")
    .select("*")
    .limit(5)

  return (
    <div className="space-y-8 max-w-7xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Atención Médica y Registro</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Bienvenido al panel de salud. Aquí podrás gestionar los historiales clínicos y los registros del PAI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Columna Izquierda: Acciones y Resumen */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-teal-100 shadow-sm p-8 text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-full opacity-50 z-0"></div>
            <div className="relative z-10">
              <div className="mx-auto bg-gradient-to-br from-teal-500 to-emerald-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-teal-500/20 transform group-hover:scale-110 transition-transform">
                <Syringe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Nueva Vacunación</h3>
              <p className="text-slate-500 mt-2 text-sm">
                Busca al paciente por su documento de identidad para registrar una nueva dosis.
              </p>
              <Link href="/personal/pacientes" className="mt-6 w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-6 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2">
                <Search className="size-4" /> Buscar Paciente
              </Link>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6 flex items-start gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
              <Activity className="size-6" />
            </div>
            <div>
              <h4 className="font-bold text-emerald-900">Actividad de Hoy</h4>
              <p className="text-sm text-emerald-700 mt-1">Has registrado <b>{registros?.length || 0}</b> aplicaciones de vacunas recientemente.</p>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tablas de Datos */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Tabla de Registros Recientes */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Clock className="size-5 text-teal-600" /> Tus Últimos Registros
              </h3>
              <Link href="/personal/vacunacion/historial" className="text-sm text-teal-600 font-semibold hover:underline">Ver todos</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/80 text-slate-500 font-medium border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3">Fecha</th>
                    <th className="px-5 py-3">Paciente</th>
                    <th className="px-5 py-3">Vacuna (Dosis)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {registros && registros.length > 0 ? (
                    registros.map((r) => (
                      <tr key={r.registro_id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-medium">
                          {new Date(r.fecha_vacunacion).toLocaleDateString()}
                        </td>
                        <td className="px-5 py-3">
                          {r.paciente?.nombres} {r.paciente?.primer_apellido}
                        </td>
                        <td className="px-5 py-3">
                          <span className="bg-teal-50 text-teal-700 px-2 py-1 rounded-md text-xs font-bold border border-teal-100">
                            {r.vacuna?.vacuna_nombre}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="px-5 py-8 text-center text-slate-400">
                        Aún no tienes registros de vacunación.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabla de Directorio Rápido */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Users className="size-5 text-teal-600" /> Directorio de Pacientes
              </h3>
              <Link href="/personal/pacientes" className="text-sm text-teal-600 font-semibold hover:underline">Ir al directorio</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/80 text-slate-500 font-medium border-b border-slate-100">
                  <tr>
                    <th className="px-5 py-3">Documento</th>
                    <th className="px-5 py-3">Nombre Completo</th>
                    <th className="px-5 py-3 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {pacientes && pacientes.length > 0 ? (
                    pacientes.map((p) => (
                      <tr key={p.paciente_id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-mono text-slate-500">
                          {p.documento_identidad}
                        </td>
                        <td className="px-5 py-3 font-medium">
                          {p.nombres} {p.primer_apellido}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <Link 
                            href={`/personal/vacunacion/nuevo-registro?dni=${p.documento_identidad}`}
                            className="text-xs font-bold text-teal-600 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-lg transition-colors border border-teal-100"
                          >
                            Vacunar
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="px-5 py-8 text-center text-slate-400">
                        No hay pacientes registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
