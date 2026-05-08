import { Settings, Save, ShieldCheck, Bell } from "lucide-react"

export default function ConfigAdminPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Settings className="text-blue-600 size-6" />
          Configuración del Sistema
        </h1>
        <p className="text-slate-500">Parámetros globales del sistema hospitalario (solo visible para administradores).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 font-medium rounded-lg border border-blue-100 flex items-center gap-3">
            <ShieldCheck className="size-5" /> Seguridad y Acceso
          </button>
          <button className="w-full text-left px-4 py-3 text-slate-600 font-medium rounded-lg hover:bg-slate-50 flex items-center gap-3">
            <Bell className="size-5" /> Notificaciones
          </button>
        </div>

        <div className="md:col-span-2 bg-white rounded-xl border shadow-sm p-6 space-y-6">
          <h3 className="text-lg font-bold text-slate-800 border-b pb-4">Políticas de Seguridad</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-700">Autenticación de Dos Factores (2FA)</h4>
                <p className="text-sm text-slate-500">Exigir 2FA a todo el personal médico por seguridad.</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <h4 className="font-semibold text-slate-700">Auditoría de Registros</h4>
                <p className="text-sm text-slate-500">Guardar historial de quién modifica cada expediente.</p>
              </div>
              <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
              <Save className="size-4" /> Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
