import { EstablecimientoFormSheet } from "@/components/admin/establecimiento-form-sheet"
import { DeleteAction } from "@/components/admin/table-actions"
import { createClient } from "@supabase/supabase-js"
import { Hospital } from "lucide-react"

export default async function EstablecimientosAdminPage() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: establecimientos } = await supabaseAdmin
    .from("establecimiento")
    .select("*, municipio(nombre_municipio)")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Hospital className="text-blue-600 size-6" />
            Establecimientos de Salud
          </h1>
          <p className="text-slate-500">Red hospitalaria sincronizada con la base de datos.</p>
        </div>
        <EstablecimientoFormSheet />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {establecimientos && establecimientos.length > 0 ? (
          establecimientos.map((e) => (
            <div key={e.establecimiento_id} className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Hospital className="size-5" />
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${e.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                  {e.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <h3 className="mt-4 font-bold text-lg text-slate-800 line-clamp-1">{e.nombre_establecimiento}</h3>
              <p className="text-slate-500 text-sm mt-1">{e.tipo_establecimiento} - Nivel {e.nivel_atencion}</p>
              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <EstablecimientoFormSheet establecimiento={e} />
                <DeleteAction id={e.establecimiento_id} type="establecimiento" />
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
