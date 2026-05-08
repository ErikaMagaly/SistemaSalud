export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* Lado izquierdo con diseño hospitalario */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-900 flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-indigo-900 opacity-90 z-0"></div>
        
        {/* Decoración sutil */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent z-0"></div>

        <div className="relative z-10 text-white text-center max-w-lg space-y-6">
          <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-2xl backdrop-blur-md mb-4 border border-white/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-100"><path d="M12 2v20"/><path d="M2 12h20"/></svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Sistema de Salud Integral</h1>
          <p className="text-blue-100 text-lg leading-relaxed">
            Plataforma segura y eficiente para la gestión de establecimientos médicos, registro del PAI (Programa Ampliado de Inmunizaciones) y control de pacientes.
          </p>
        </div>
      </div>

      {/* Lado derecho con el formulario */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
