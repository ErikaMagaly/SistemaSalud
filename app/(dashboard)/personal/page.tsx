export default function PersonalDashboard() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Atención Médica y Registro</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Bienvenido al panel de salud. Aquí podrás gestionar los historiales clínicos y los registros del Programa Ampliado de Inmunizaciones (PAI).
        </p>
      </div>

      <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-8 mt-8 text-center">
        <div className="mx-auto bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800">Registrar Nueva Vacunación</h3>
        <p className="text-slate-500 mt-2 max-w-md mx-auto">
          Comienza buscando al paciente por su número de documento de identidad para registrar una nueva dosis.
        </p>
        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-sm transition-colors">
          Buscar Paciente
        </button>
      </div>
    </div>
  )
}
