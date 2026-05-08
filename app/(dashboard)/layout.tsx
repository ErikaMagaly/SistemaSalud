import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
 
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
 
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // 1. Obtener el usuario autenticado
  const supabase = await createClient()
 
  const {
    data: { user },
  } = await supabase.auth.getUser()
 
  // Si no hay usuario, redirigir a login
  if (!user) {
    redirect("/login")
  }
 
  // 2. Obtener el perfil del usuario (rol, nombre) adaptado a la tabla Hospital
  const { data: perfil } = await supabase
    .from("usuario")
    .select("nombre_completo, rol")
    .eq("usuario_id", user.id)
    .single()
 
  if (!perfil) {
    redirect("/login")
  }
 
  return (
    <SidebarProvider>
      <AppSidebar
        rol={perfil.rol}
        nombreUsuario={perfil.nombre_completo}
      />
      <SidebarInset className="bg-slate-50/50">
        {/* ─── Header del contenido ─── */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white px-4 shadow-sm z-10">
          <SidebarTrigger className="-ml-1 text-slate-500 hover:text-blue-600 transition-colors" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-6 bg-slate-200"
          />
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-600 tracking-wide">
              Módulo: {perfil.rol}
            </span>
          </div>
        </header>
 
        {/* ─── Contenido principal ─── */}
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
