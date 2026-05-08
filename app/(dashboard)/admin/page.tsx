export default function AdminDashboard() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Dashboard Administrador</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Bienvenido al panel de administración central. Aquí gestionarás al personal médico, los establecimientos y el catálogo del sistema.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Tarjetas de resumen rápido */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Personal Activo</h3>
          <p className="text-3xl font-bold text-slate-800 mt-2">124</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Establecimientos</h3>
          <p className="text-3xl font-bold text-slate-800 mt-2">12</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Lotes de Vacunas</h3>
          <p className="text-3xl font-bold text-slate-800 mt-2">8</p>
        </div>
      </div>
    </div>
  )
}
