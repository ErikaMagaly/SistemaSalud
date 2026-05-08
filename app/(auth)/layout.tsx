export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 p-4 relative overflow-hidden">
      {/* Decoración geométrica suave de fondo */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-teal-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-70"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-emerald-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-70"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[40rem] h-[40rem] bg-cyan-200/30 rounded-full mix-blend-multiply filter blur-[80px] opacity-70"></div>
      
      <div className="relative w-full max-w-[420px] z-10">
        {children}
      </div>
    </div>
  )
}
