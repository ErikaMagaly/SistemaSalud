import {
  Syringe,
  FileText,
  Activity,
  LayoutDashboard,
  Settings,
  Users,
  UserCircle,
  Hospital
} from "lucide-react"
 
export type NavItem = {
  title: string
  url: string
  icon: typeof LayoutDashboard
}
 
export type NavGroup = {
  label: string
  items: NavItem[]
}
 
// Navegación para cada rol del Hospital
export const navigationConfig: Record<string, NavGroup[]> = {
  paciente: [
    {
      label: "Principal",
      items: [
        { title: "Dashboard", url: "/paciente", icon: LayoutDashboard },
        { title: "Mi Historial", url: "/paciente/historial", icon: FileText },
        {
          title: "Mis Vacunas (PAI)",
          url: "/paciente/vacunacion",
          icon: Syringe,
        },
      ],
    },
    {
      label: "Cuenta",
      items: [
        { title: "Mi Perfil", url: "/paciente/perfil", icon: UserCircle },
      ],
    },
  ],
  personal: [ // Equivalente a 'Personal de Salud'
    {
      label: "Atención Médica",
      items: [
        { title: "Dashboard", url: "/personal", icon: LayoutDashboard },
        { title: "Lista de Pacientes", url: "/personal/pacientes", icon: Users },
        { title: "Nuevo Reg. Vacuna", url: "/personal/vacunacion/nuevo-registro", icon: Syringe },
      ],
    },
    {
      label: "Cuenta",
      items: [
        { title: "Mi Perfil", url: "/personal/perfil", icon: UserCircle },
      ],
    },
  ],
  admin: [
    {
      label: "Gestión Hospitalaria",
      items: [
        { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
        { title: "Usuarios (Personal)", url: "/admin/usuarios", icon: Users },
        { title: "Pacientes", url: "/admin/pacientes", icon: UserCircle },
        { title: "Establecimientos", url: "/admin/establecimientos", icon: Hospital },
        { title: "Catálogo Vacunas", url: "/admin/vacunas", icon: Activity },
        { title: "Registros (PAI)", url: "/admin/registros", icon: Syringe },
      ],
    },
    {
      label: "Sistema",
      items: [
        { title: "Configuración", url: "/admin/config", icon: Settings },
      ],
    },
    {
      label: "Cuenta",
      items: [
        { title: "Mi Perfil", url: "/admin/perfil", icon: UserCircle },
      ],
    },
  ],
}
