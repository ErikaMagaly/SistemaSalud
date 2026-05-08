import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
 
export async function proxy(request: NextRequest) {
  // 1. Crear una respuesta inicial que pasa el request original
  let supabaseResponse = NextResponse.next({
    request,
  })
 
  // 2. Crear cliente Supabase con manejo de cookies
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          )
        },
      },
    }
  )
 
  // 3. Verificar el usuario actual
  const {
    data: { user },
  } = await supabase.auth.getUser()
 
  // 4. Definir rutas públicas
  const publicRoutes = ["/login", "/registro", "/auth", "/api/auth"]
  const isPublicRoute = publicRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  )
 
  // 5. Si no hay usuario y la ruta NO es pública
  if (!user && !isPublicRoute && request.nextUrl.pathname !== "/") {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    return NextResponse.redirect(url)
  }
 
  // 6. Si hay usuario y está en ruta de auth, redirigir a su dashboard
  if (user && isPublicRoute) {
    // Consultar el rol del usuario en la tabla del Hospital
    const { data: perfil } = await supabase
      .from("usuario")
      .select("rol")
      .eq("usuario_id", user.id)
      .single()
 
    if (perfil) {
      const url = request.nextUrl.clone()
      switch (perfil.rol) {
        case "Personal de Salud":
          url.pathname = "/personal"
          break
        case "Administrador":
        case "Auditor":
          url.pathname = "/admin"
          break
        default:
          url.pathname = "/paciente"
      }
      return NextResponse.redirect(url)
    }
    
    // Si hay usuario pero NO hay perfil (ej. cookies viejas de otro proyecto), 
    // lo dejamos continuar a /login para que inicie sesión con una cuenta válida.
  }
 
  // 7. Retornar la respuesta con cookies actualizadas
  return supabaseResponse
}
 
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
