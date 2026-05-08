"use client"
import React, { Suspense } from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Syringe, Save, Search, CheckCircle, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { buscarPaciente, registrarVacunaAplicada } from "@/app/actions/registros"
import { createClient } from "@/lib/supabase/client"
import { PacienteFormSheet } from "@/components/admin/paciente-form-sheet"

function NuevoRegistroVacunaContent() {
  const searchParams = useSearchParams()
  const initialDni = searchParams.get("dni") || ""
  
  const [dni, setDni] = useState(initialDni)
  const [paciente, setPaciente] = useState<any>(null)
  const [vacunas, setVacunas] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [userProfile, setUserProfile] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: perfil } = await supabase.from("usuario").select("*").eq("usuario_id", user.id).single()
        setUserProfile(perfil)
      }
      const { data: v } = await supabase.from("vacuna").select("*")
      if (v) setVacunas(v)
      
      if (initialDni) {
        setLoading(true)
        const res = await buscarPaciente(initialDni)
        if (res.success) setPaciente(res.paciente)
        setLoading(false)
      }
    }
    loadData()
  }, [initialDni])

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await buscarPaciente(dni)
    if (res.success) {
      setPaciente(res.paciente)
      toast.success("Paciente encontrado")
    } else {
      setPaciente(null)
      toast.error(res.error)
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!paciente) return

    setLoading(true)
    const formData = new FormData(e.currentTarget)
    formData.append("paciente_id", paciente.paciente_id)
    formData.append("usuario_id", userProfile.usuario_id)
    if (userProfile.establecimiento_id) {
      formData.append("establecimiento_id", userProfile.establecimiento_id)
    }

    const res = await registrarVacunaAplicada(formData)
    if (res.success) {
      toast.success("Dosis registrada y enviada al PAI correctamente")
      e.currentTarget.reset()
    } else {
      toast.error(res.error)
    }
    setLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Syringe className="text-blue-600 size-6" />
          Registrar Nueva Dosis
        </h1>
        <p className="text-slate-500">Aplica biológicos del PAI. Todo registro queda guardado con tu firma digital.</p>
      </div>

      <form onSubmit={handleBuscar} className="bg-white p-6 rounded-xl border shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-slate-800">1. Identificar Paciente</h3>
          <PacienteFormSheet />
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            placeholder="Ingresa el Documento (DNI)" 
            className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            required
          />
          <button disabled={loading} type="submit" className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-6 font-semibold rounded-lg flex items-center gap-2 transition-colors">
            <Search className="size-4" /> Buscar
          </button>
        </div>
      </form>

      {paciente && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border shadow-sm animate-in fade-in slide-in-from-bottom-4">
          <div className="p-6 border-b flex justify-between items-center bg-blue-50/50 rounded-t-xl">
            <div>
              <h3 className="font-bold text-lg text-blue-900">{paciente.primer_apellido} {paciente.nombres}</h3>
              <p className="text-sm text-blue-700">DNI: {paciente.documento_identidad} • {paciente.genero}</p>
            </div>
            <div className="text-emerald-600 flex items-center gap-1 font-medium bg-emerald-100 px-3 py-1 rounded-full text-sm">
              <CheckCircle className="size-4" /> Paciente Verificado
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Seleccionar Vacuna</label>
                <select name="vacuna_id" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none">
                  <option value="">Seleccione vacuna...</option>
                  {vacunas.map(v => (
                    <option key={v.vacuna_id} value={v.vacuna_id}>{v.vacuna_nombre}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Número de Dosis</label>
                <input type="number" name="numero_dosis" defaultValue={1} min={1} required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Lote</label>
              <input type="text" name="lote_vacuna" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Observaciones (Opcional)</label>
              <textarea name="observaciones" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none min-h-24"></textarea>
            </div>
          </div>
          <div className="p-6 border-t bg-slate-50 flex justify-end rounded-b-xl">
            <button disabled={loading} type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium flex items-center gap-2 shadow-sm disabled:opacity-50">
              <Save className="size-5" /> {loading ? "Procesando..." : "Registrar Aplicación (PAI)"}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default function NuevoRegistroVacunaPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Cargando módulo de vacunación...</div>}>
      <NuevoRegistroVacunaContent />
    </Suspense>
  )
}
