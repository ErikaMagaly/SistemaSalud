"use client"
 
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Hospital } from "lucide-react"
 
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar"
 
import { navigationConfig, type NavGroup } from "@/lib/navigation"
 
interface AppSidebarProps {
  rol: string
  nombreUsuario: string
}
 
export function AppSidebar({ rol, nombreUsuario }: AppSidebarProps) {
  const pathname = usePathname()
 
  // Determinar la llave de navegación basada en el rol de la base de datos
  let navKey = "paciente"
  if (rol === "Administrador" || rol === "Auditor") {
    navKey = "admin"
  } else if (rol === "Personal de Salud") {
    navKey = "personal"
  }
 
  // Obtener los grupos de navegación según el rol
  const navGroups: NavGroup[] = navigationConfig[navKey] || []
 
  return (
    <Sidebar collapsible="icon" className="border-r border-teal-100">
      {/* ─── Header del sidebar: Logo + nombre ─── */}
      <SidebarHeader className="bg-slate-50 pt-4 pb-2 border-b border-teal-50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-teal-50 transition-colors">
              <Link href={`/${navKey}`}>
                <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-sm shadow-teal-600/20">
                  <Hospital className="size-6" />
                </div>
                <div className="flex flex-col gap-1 leading-none ml-2">
                  <span className="font-bold text-slate-800 text-sm tracking-wide">Sistema Salud</span>
                  <span className="text-xs font-semibold text-teal-600">
                    {rol}
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
 
      {/* ─── Contenido: grupos de navegación ─── */}
      <SidebarContent className="bg-slate-50">
        {navGroups.map((group) => (
          <SidebarGroup key={group.label} className="mt-2">
            <SidebarGroupLabel className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.url || pathname.startsWith(item.url + "/")
                  return (
                    <SidebarMenuItem key={item.url} className="mt-1">
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        className="data-[active=true]:bg-teal-50 data-[active=true]:text-teal-800 data-[active=true]:font-bold text-slate-600 hover:bg-teal-50/50 hover:text-teal-700 transition-colors rounded-lg"
                      >
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className={`size-5 ${isActive ? 'text-teal-700' : 'text-slate-400'}`} />
                          <span className="text-[14px]">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
 
      {/* ─── Footer: nombre del usuario ─── */}
      <SidebarFooter className="bg-slate-50 border-t border-teal-50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="hover:bg-teal-50 transition-colors">
              <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-teal-100 text-teal-800 shadow-sm border border-teal-200">
                <span className="text-md font-bold">
                  {nombreUsuario.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex flex-col gap-1 leading-none ml-2">
                <span className="text-sm font-bold text-slate-700 truncate">{nombreUsuario}</span>
                <span className="text-xs font-medium text-slate-500 truncate">{rol}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
 
      <SidebarRail />
    </Sidebar>
  )
}
