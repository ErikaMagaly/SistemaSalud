export default function PacienteDashboard() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Mi Historial de Salud</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Bienvenido a tu panel personal. Aquí podrás consultar tus vacunas registradas en el PAI.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">
        <p className="text-slate-500 text-center">Todavía no tienes vacunas registradas en esta campaña.</p>
      </div>
    </div>
  )
}
