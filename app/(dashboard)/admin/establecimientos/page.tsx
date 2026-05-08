import { EstablecimientoFormSheet } from "@/components/admin/establecimiento-form-sheet"
import { DeleteAction } from "@/components/admin/table-actions"
import { createClient } from "@supabase/supabase-js"
import { Hospital, MapPin } from "lucide-react"

export default async function EstablecimientosAdminPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: establecimientos } = await supabaseAdmin
    .from("establecimiento")
    .select("*, municipio(nombre_municipio)")

  const { data: municipios } = await supabaseAdmin
    .from("municipio")
    .select("*, departamento(departamento_nombre)")
    .order("nombre_municipio")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Hospital className="text-teal-600 size-6" />
            Establecimientos de Salud
          </h1>
          <p className="text-slate-500">Red hospitalaria sincronizada con la base de datos.</p>
        </div>
        <EstablecimientoFormSheet municipios={municipios || []} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {establecimientos && establecimientos.length > 0 ? (
          establecimientos.map((e) => (
            <div key={e.establecimiento_id} className="relative group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-2xl hover:shadow-teal-900/5 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              {/* Decoración geométrica en el fondo de la tarjeta */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-full opacity-80 z-0 transition-transform duration-500 group-hover:scale-125"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-5">
                  <div className="p-3 bg-gradient-to-br from-teal-500 to-emerald-500 text-white rounded-xl shadow-md shadow-teal-500/20 transform group-hover:rotate-3 transition-transform duration-300">
                    <Hospital className="size-6" />
                  </div>
                  <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border ${e.activo ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' : 'bg-red-50 text-red-700 border-red-200/50'}`}>
                    {e.activo ? '● Operativo' : '○ Inactivo'}
                  </span>
                </div>
                
                <h3 className="font-extrabold text-xl text-slate-800 line-clamp-1 group-hover:text-teal-700 transition-colors">
                  {e.nombre_establecimiento}
                </h3>
                
                {e.municipio && (
                  <p className="text-sm text-slate-500 font-medium flex items-center gap-1.5 mt-1">
                    <MapPin className="size-3.5 text-teal-500" /> {e.municipio.nombre_municipio}
                  </p>
                )}
                
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-200/50">
                    {e.tipo_establecimiento}
                  </span>
                  <span className="bg-teal-50 text-teal-700 text-xs font-semibold px-2.5 py-1 rounded-lg border border-teal-100">
                    Nivel {e.nivel_atencion}
                  </span>
                </div>
                
                <div className="mt-6 pt-5 border-t border-slate-100 flex justify-between items-center opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  <EstablecimientoFormSheet establecimiento={e} municipios={municipios || []} />
                  <DeleteAction id={e.establecimiento_id} type="establecimiento" />
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white p-8 rounded-xl border text-center text-slate-500">
            No hay establecimientos registrados en la tabla 'establecimiento'.
          </div>
        )}
      </div>
    </div>
  )
}
