import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"
 
export async function POST(request: Request) {
  try {
    // Cliente admin con Service Role Key (inicializado dentro para asegurar variables de entorno)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    
    const body = await request.json()
    // Adaptado para usar establecimiento_id en lugar de carrera
    const { email, password, nombre_completo, rol, establecimiento_id } = body
 
    // ─── Validación básica ───
    if (!email || !password || !nombre_completo || !rol) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben completarse" },
        { status: 400 }
      )
    }
 
    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres" },
        { status: 400 }
      )
    }
 
    // Adaptado a los roles de la base de datos de salud
    const rolesValidos = ["Administrador", "Personal de Salud", "Auditor"]
    if (!rolesValidos.includes(rol)) {
      return NextResponse.json(
        { error: "Rol no válido para el sistema hospitalario" },
        { status: 400 }
      )
    }
 
    // ─── 1. Crear usuario en Supabase Auth ───
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // Auto-confirmar el email para que puedan iniciar sesión de inmediato
      })
 
    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      )
    }
 
    // ─── 2. Crear perfil en la tabla usuario (Hospital) ───
    const { error: profileError } = await supabaseAdmin
      .from("usuario")
      .insert({
        usuario_id: authData.user.id, // Mismo UUID que auth.users
        email: email, // Requerido en la tabla Usuario
        password_hash: "[MANAGED_BY_SUPABASE_AUTH]", // Placeholder ya que la auth real la maneja Supabase
        nombre_completo,
        rol,
        establecimiento_id: establecimiento_id || null,
        activo: true
      })
 
    if (profileError) {
      // Si falla el perfil, eliminar el usuario de Auth para no dejar datos huérfanos
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id)
 
      return NextResponse.json(
        { error: "Error al crear el perfil de usuario: " + profileError.message },
        { status: 500 }
      )
    }
 
    // ─── 3. Respuesta exitosa ───
    return NextResponse.json(
      {
        message: "Personal registrado exitosamente",
        user: { id: authData.user.id, email },
      },
      { status: 201 }
    )
  } catch (err) {
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
