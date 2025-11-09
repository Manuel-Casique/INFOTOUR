"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function NuevaConsultaPage() {
  const qs = useSearchParams();

  // tipoAtencion: "normal" | "ocupacional"
  const [tipoAtencion, setTipoAtencion] = useState("normal");
  // subtipo: solo aplica si es "ocupacional" -> "prevacacional" | "postvacacional" | "preempleo"
  const [subtipo, setSubtipo] = useState("prevacacional");

  // Datos base del paciente (prefill desde query)
  const [paciente, setPaciente] = useState({
    nombre: "",
    ci: "",
  });

  useEffect(() => {
    const p = qs.get("paciente") || "";
    const ci = qs.get("ci") || "";
    const t = qs.get("tipo");       // "normal" | "ocupacional"
    const st = qs.get("subtipo");   // "prevacacional" | "postvacacional" | "preempleo"
    setPaciente((s) => ({ ...s, nombre: p, ci: ci }));
    if (t === "ocupacional") setTipoAtencion("ocupacional");
    if (t === "normal") setTipoAtencion("normal");
    if (st === "postvacacional" || st === "preempleo" || st === "prevacacional") setSubtipo(st);
  }, [qs]);

  return (
    <>
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        Registrar atención
      </h1>

      {/* Selector del tipo */}
      <div className="max-w-6xl mx-auto mb-4 p-4 bg-white rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-sm text-gray-700 mb-1">Tipo de atención</label>
            <select
              value={tipoAtencion}
              onChange={(e) => setTipoAtencion(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="normal">Consulta normal</option>
              <option value="ocupacional">Examen ocupacional</option>
            </select>
          </div>

          {tipoAtencion === "ocupacional" && (
            <div className="md:col-span-1">
              <label className="block text-sm text-gray-700 mb-1">Subtipo</label>
              <select
                value={subtipo}
                onChange={(e) => setSubtipo(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                <option value="prevacacional">Prevacacional</option>
                <option value="postvacacional">Postvacacional</option>
                <option value="preempleo">Preempleo</option>
              </select>
            </div>
          )}

          {/* Datos base del paciente (prefill) */}
          <div className="md:col-span-1">
            <label className="block text-sm text-gray-700 mb-1">Paciente</label>
            <input
              value={paciente.nombre}
              onChange={(e) => setPaciente({ ...paciente, nombre: e.target.value })}
              placeholder="Nombre y apellido"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm text-gray-700 mb-1">Cédula</label>
            <input
              value={paciente.ci}
              onChange={(e) => setPaciente({ ...paciente, ci: e.target.value })}
              placeholder="V-12.345.678"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
        </div>
      </div>

      {tipoAtencion === "normal" ? (
        <FormConsultaNormal paciente={paciente} />
      ) : (
        <FormOcupacional paciente={paciente} subtipo={subtipo} />
      )}
    </>
  );
}

/* =======================
   1) CONSULTA NORMAL
======================= */
function FormConsultaNormal({ paciente }) {
  const [form, setForm] = useState({
    motivo: "",
    diagnostico: "",
    tratamiento: "",
    fecha: new Date().toISOString().slice(0, 10),
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("CONSULTA NORMAL → payload:", {
      paciente,
      ...form,
      tipo_consulta: "normal",
    });
    alert("Consulta normal preparada (pendiente de enviar al backend).");
  };

  return (
    <div className="max-w-6xl mx-auto p-5 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Consulta normal</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-1">Fecha *</label>
            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={onChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Motivo *</label>
            <input
              name="motivo"
              value={form.motivo}
              onChange={onChange}
              placeholder="Dolor de cabeza, control, etc."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Diagnóstico *</label>
          <textarea
            name="diagnostico"
            value={form.diagnostico}
            onChange={onChange}
            rows={3}
            placeholder="Diagnóstico principal..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Tratamiento / Indicaciones</label>
          <textarea
            name="tratamiento"
            value={form.tratamiento}
            onChange={onChange}
            rows={3}
            placeholder="Tratamiento, reposo, medicamentos…"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <button type="button" className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">
            Cancelar
          </button>
          <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}

/* =======================
   2) EXAMEN OCUPACIONAL
   (prevacacional/postvacacional/preempleo)
======================= */
function FormOcupacional({ paciente, subtipo }) {
  const [trabajador, setTrabajador] = useState({
    apellidos: "",
    nombres: "",
    ci: paciente.ci || "",
    nacimiento: "",
    edad: "",
    nivelAcademico: "",
    estadoCivil: "",
    profesion: "",
    direccion: "",
    telefono: "",
    departamento: "",
    cargo: "",
    antiguedad: "", // ej: "2 años 3 meses"
  });

  const [signos, setSignos] = useState({
    peso: "",
    talla: "",
    imc: "",
    pulso: "",
    tensionArterial: "", // mmHg
    fr: "",              // rpm
    spo2: "",            // %
    pr: "",              // bpm
  });

  const [clinico, setClinico] = useState({
    diagnostico: "",
    recomendaciones: ["", "", "", ""], // opcionales
  });

  // IMC automático
  useEffect(() => {
    const p = parseFloat(signos.peso);
    const t = parseFloat(signos.talla) / 100; // talla en cm → m
    if (p > 0 && t > 0) {
      const imc = (p / (t * t)).toFixed(1);
      setSignos((s) => ({ ...s, imc }));
    }
  }, [signos.peso, signos.talla]);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("EXAMEN OCUPACIONAL → payload:", {
      subtipo,
      paciente,
      trabajador,
      signos,
      clinico,
      tipo_consulta: "ocupacional",
    });
    alert("Examen ocupacional preparado (pendiente de enviar al backend).");
  };

  return (
    <div className="max-w-6xl mx-auto p-5 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">
        Examen ocupacional — <span className="capitalize">{subtipo}</span>
      </h2>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* Identificación del trabajador */}
        <fieldset className="p-4 border border-gray-300 rounded-lg">
          <legend className="text-sm font-semibold text-gray-700 px-2">Identificación del trabajador</legend>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <Input label="Apellidos" value={trabajador.apellidos} onChange={(v)=>setTrabajador({...trabajador, apellidos:v})} />
            <Input label="Nombres" value={trabajador.nombres} onChange={(v)=>setTrabajador({...trabajador, nombres:v})} />
            <Input label="Cédula" value={trabajador.ci} onChange={(v)=>setTrabajador({...trabajador, ci:v})} />
            <Input label="Fecha de nacimiento" type="date" value={trabajador.nacimiento} onChange={(v)=>setTrabajador({...trabajador, nacimiento:v})} />
            <Input label="Edad" type="number" value={trabajador.edad} onChange={(v)=>setTrabajador({...trabajador, edad:v})} />
            <Select
              label="Nivel académico"
              value={trabajador.nivelAcademico}
              onChange={(v)=>setTrabajador({...trabajador, nivelAcademico:v})}
              options={["Primaria", "Bachiller", "Técnico", "Universitario", "Postgrado"]}
            />
            <Select
              label="Estado civil"
              value={trabajador.estadoCivil}
              onChange={(v)=>setTrabajador({...trabajador, estadoCivil:v})}
              options={["Soltero(a)", "Casado(a)", "Divorciado(a)", "Viudo(a)", "Unión estable"]}
            />
            <Input label="Profesión" value={trabajador.profesion} onChange={(v)=>setTrabajador({...trabajador, profesion:v})} />
            <Input label="Dirección de domicilio" className="md:col-span-2" value={trabajador.direccion} onChange={(v)=>setTrabajador({...trabajador, direccion:v})} />
            <Input label="Teléfono" value={trabajador.telefono} onChange={(v)=>setTrabajador({...trabajador, telefono:v})} />
            <Input label="Departamento" value={trabajador.departamento} onChange={(v)=>setTrabajador({...trabajador, departamento:v})} />
            <Input label="Cargo" value={trabajador.cargo} onChange={(v)=>setTrabajador({...trabajador, cargo:v})} />
            <Input label="Antigüedad" placeholder="Ej: 2 años 3 meses" value={trabajador.antiguedad} onChange={(v)=>setTrabajador({...trabajador, antiguedad:v})} />
          </div>
        </fieldset>

        {/* Signos y medidas */}
        <fieldset className="p-4 border border-gray-300 rounded-lg">
          <legend className="text-sm font-semibold text-gray-700 px-2">Signos vitales y medidas</legend>
          <div className="grid grid-cols-1 md:grid-cols-8 gap-4 mt-2">
            <Input label="Peso (kg)" type="number" value={signos.peso} onChange={(v)=>setSignos({...signos, peso:v})} />
            <Input label="Talla (cm)" type="number" value={signos.talla} onChange={(v)=>setSignos({...signos, talla:v})} />
            <Input label="IMC" value={signos.imc} readOnly />
            <Input label="Pulso (lpm)" type="number" value={signos.pulso} onChange={(v)=>setSignos({...signos, pulso:v})} />
            <Input label="Tensión arterial (mmHg)" value={signos.tensionArterial} onChange={(v)=>setSignos({...signos, tensionArterial:v})} />
            <Input label="F.R (rpm)" type="number" value={signos.fr} onChange={(v)=>setSignos({...signos, fr:v})} />
            <Input label="SpO₂ (%)" type="number" value={signos.spo2} onChange={(v)=>setSignos({...signos, spo2:v})} />
            <Input label="PR (bpm)" type="number" value={signos.pr} onChange={(v)=>setSignos({...signos, pr:v})} />
          </div>
        </fieldset>

        {/* Diagnóstico, conclusión y recomendaciones */}
        <fieldset className="p-4 border border-gray-300 rounded-lg">
          <legend className="text-sm font-semibold text-gray-700 px-2">Evaluación clínica</legend>

          <div className="grid grid-cols-1 gap-4 mt-2">
            <TextArea
              label="Diagnóstico / Otras situaciones específicas"
              rows={3}
              value={clinico.diagnostico}
              onChange={(v)=>setClinico({...clinico, diagnostico:v})}
            />
          </div>

          <div className="mt-4">
            <p className="text-xs text-gray-500 mb-2">
              Recomendaciones (opcional)
            </p>
            <div className="grid grid-cols-1 gap-3">
              {[0,1,2,3].map((i)=>(
                <Input
                  key={i}
                  label={`Recomendación ${i+1} (opcional)`}
                  value={clinico.recomendaciones[i]}
                  onChange={(v)=>{
                    const arr = [...clinico.recomendaciones]; arr[i]=v;
                    setClinico({...clinico, recomendaciones:arr});
                  }}
                />
              ))}
            </div>
          </div>
        </fieldset>



        <div className="flex items-center justify-end gap-3">
          <button type="button" className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">
            Cancelar
          </button>
          <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}

// Helpers
function Input({ label, className="", type="text", value, onChange, readOnly=false, placeholder="" }) {
  return (
    <div className={className}>
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(e)=>onChange && onChange(e.target.value)}
        className={`w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 ${readOnly ? "bg-gray-100 text-gray-600" : ""}`}
      />
    </div>
  );
}
function Select({ label, value, onChange, options, className="" }) {
  const opts = Array.isArray(options)
    ? options.map((o) => (typeof o === "string" ? { value: o, label: o } : o))
    : [];
  return (
    <div className={className}>
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e)=>onChange && onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
      >
        <option value="">— Seleccionar —</option>
        {opts.map((o)=>(
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
function TextArea({ label, value, onChange, rows=3, className="" }) {
  return (
    <div className={className}>
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <textarea
        value={value}
        rows={rows}
        onChange={(e)=>onChange && onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
      />
    </div>
  );
}
