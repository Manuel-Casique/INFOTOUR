"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  getPacienteSelect,
  getPaciente,
  createPaciente,
  createChequeo,
  getInsumosAll, // 👈 NUEVO
  apiFetch, // 👈 AGREGADO
} from "@/lib/api";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-lg shadow border border-gray-200 ${className}`}>
      {children}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value ?? "—"}</p>
    </div>
  );
}

export default function NuevaConsultaPage() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [modoPaciente, setModoPaciente] = useState("nuevo");

  // ============================
  // FORM — PACIENTE NUEVO
  // ============================
  const [pForm, setPForm] = useState({
    tipo_documento_id: "",
    document: "",
    first_name: "",
    last_name: "",
    gender: "",
    birthdate: "",
    nivel_universitario: "",
    estado_civil: "",
    profesion: "",
    direccion: "",
    tipo_paciente_id: "",
    departamento_id: "", // ya lo tenías
  });

  const onPChange = (e) =>
    setPForm({
      ...pForm,
      [e.target.name]: e.target.value,
    });

  const tipoDocumentoOpts = [
    { id: 1, label: "V" },
    { id: 2, label: "E" },
  ];

  const tipoPacienteOpts = [
    { id: 1, label: "Empleado" },
    { id: 2, label: "Huesped" },
    { id: 3, label: "Pasante" },
    { id: 4, label: "Externo" },
  ];

  const [departamentos, setDepartamentos] = useState([]);

  // cargar departamentos (rutas privadas con token)
  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch('/api/departamentos');
        console.log('Departamentos recibidos:', data);
        setDepartamentos(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error cargando departamentos", err);
      }
    })();
  }, []);

  const [savingPaciente, setSavingPaciente] = useState(false);

  const savePacienteNuevo = async (e) => {
    e.preventDefault();
    if (
      !pForm.tipo_documento_id ||
      !pForm.document ||
      !pForm.first_name ||
      !pForm.last_name ||
      !pForm.tipo_paciente_id
    ) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Completa: Tipo de documento, Cédula, Nombres, Apellidos y Tipo de paciente.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // si es Empleado, obligamos departamento
    if (Number(pForm.tipo_paciente_id) === 1 && !pForm.departamento_id) {
      Swal.fire({
        icon: "warning",
        title: "Departamento requerido",
        text: "Para los empleados debes seleccionar un departamento.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Validaciones de formato
    // 1. Cédula: solo números (permitimos guiones si se quiere, pero el user dijo "no letras")
    //    Vamos a ser estrictos: solo dígitos.
    if (!/^\d+$/.test(pForm.document)) {
      Swal.fire({
        icon: "warning",
        title: "Formato inválido",
        text: "La cédula solo debe contener números.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // 2. Nombres y Apellidos: solo letras y espacios (no números)
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(pForm.first_name)) {
      Swal.fire({
        icon: "warning",
        title: "Formato inválido",
        text: "El nombre no debe contener números ni caracteres especiales.",
        confirmButtonColor: "#d33",
      });
      return;
    }
    if (!nameRegex.test(pForm.last_name)) {
      Swal.fire({
        icon: "warning",
        title: "Formato inválido",
        text: "El apellido no debe contener números ni caracteres especiales.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    try {
      setSavingPaciente(true);
      const payload = { ...pForm };
      const nuevo = await createPaciente(payload);
      setFicha(nuevo);
      setStep(1);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error creando paciente.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setSavingPaciente(false);
    }
  };

  // ============================
  // PACIENTE EXISTENTE
  // ============================
  const [listaPacientes, setListaPacientes] = useState([]);
  const [loadingPacientes, setLoadingPacientes] = useState(false);
  const [pacienteSelId, setPacienteSelId] = useState("");
  const [loadingPacienteExistente, setLoadingPacienteExistente] = useState(false);
  const [filtroPac, setFiltroPac] = useState(""); // filtro local para la tabla

  useEffect(() => {
    if (modoPaciente === "existente") {
      (async () => {
        try {
          setLoadingPacientes(true);
          const rows = await getPacienteSelect();
          setListaPacientes(rows || []);
        } catch (err) {
          console.error(err);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: err.message || "Error cargando pacientes.",
            confirmButtonColor: "#d33",
          });
        } finally {
          setLoadingPacientes(false);
        }
      })();
    }
  }, [modoPaciente]);

  const usarPacienteExistente = async (e) => {
    e.preventDefault();
    if (!pacienteSelId) {
      Swal.fire({
        icon: "warning",
        title: "Selecciona un paciente",
        confirmButtonColor: "#d33",
      });
      return;
    }
    await cargarFichaPaciente(pacienteSelId);
  };

  const usarPacienteExistenteDirecto = async (id) => {
    setPacienteSelId(id);
    await cargarFichaPaciente(id);
  };

  const cargarFichaPaciente = async (id) => {
    try {
      setLoadingPacienteExistente(true);
      const p = await getPaciente(id);
      setFicha(p);
      setStep(1);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error cargando datos del paciente.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoadingPacienteExistente(false);
    }
  };

  // ============================
  // FICHA SELECCIONADA
  // ============================
  const [ficha, setFicha] = useState(null);

  // ============================
  // FORM — CHEQUEO / CONSULTA
  // ============================
  const [tipoAtencion, setTipoAtencion] = useState("normal");
  const [subtipo, setSubtipo] = useState("prevacacional");

  const [formNormal, setFormNormal] = useState({
    fecha: new Date().toISOString().slice(0, 10),
    motivo: "",
    diagnostico: "",
    tratamiento: "",
  });

  // ============================
  // INSUMOS USADOS (solo normal)
  // ============================
  const [insumosOpts, setInsumosOpts] = useState([]);
  const [insumosUsados, setInsumosUsados] = useState([
    { insumo_id: "", cantidad_usada: "" },
  ]);

  // cargar insumos para el combo
  useEffect(() => {
    (async () => {
      try {
        const rows = await getInsumosAll();
        // Filtrar solo insumos con stock disponible (cantidad_actual > 0)
        const insumosConStock = (Array.isArray(rows) ? rows : []).filter(
          (insumo) => Number(insumo.cantidad_actual) > 0
        );
        setInsumosOpts(insumosConStock);
      } catch (err) {
        console.error("Error cargando insumos", err);
      }
    })();
  }, []);

  const updateInsumoRow = (index, field, value) => {
    setInsumosUsados((prev) => {
      const clone = [...prev];
      clone[index] = { ...clone[index], [field]: value };
      return clone;
    });
  };

  const addInsumoRow = () => {
    setInsumosUsados((prev) => [...prev, { insumo_id: "", cantidad_usada: "" }]);
  };

  const removeInsumoRow = (index) => {
    setInsumosUsados((prev) => prev.filter((_, i) => i !== index));
  };

  // ============================
  // FORM — EXAMEN OCUPACIONAL
  // ============================
  const [formOcupacional, setFormOcupacional] = useState({
    antiguedad: "",
    peso: "",
    talla: "",
    imc: "",
    pulso: "",
    t_arterial: "",
    fr: "",
    spo2_prbpm: "",
    observaciones: "",
    otras_observacion: "",
    conclusion: "",
    recomendaciones: "",
  });

  const updateOcupacional = (field, rawValue) => {
    setFormOcupacional((prev) => {
      const next = { ...prev, [field]: rawValue };

      const peso = parseFloat(next.peso);
      const talla = parseFloat(next.talla);

      if (peso > 0 && talla > 0) {
        const imc = peso / (talla * talla);
        next.imc = imc.toFixed(2);
      } else {
        next.imc = "";
      }

      return next;
    });
  };

  // ============================
  // SUBMIT — CONSULTA NORMAL
  // ============================
  const onSubmitNormal = async (e) => {
    e.preventDefault();
    if (!ficha?.id) {
      Swal.fire({
        icon: "warning",
        title: "Paciente requerido",
        text: "Primero selecciona o registra un paciente.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Validaciones adicionales
    const errors = [];
    if (!formNormal.fecha) errors.push("Fecha");
    if (!formNormal.motivo) errors.push("Motivo");
    if (!formNormal.diagnostico) errors.push("Diagnóstico");

    if (errors.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        html: `Por favor completa los siguientes campos obligatorios:<br/><b>${errors.join(", ")}</b>`,
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Validar stock disponible antes de guardar
    for (const row of insumosUsados) {
      if (row.insumo_id && Number(row.cantidad_usada) > 0) {
        const insumo = insumosOpts.find(ins => Number(ins.id) === Number(row.insumo_id));
        if (insumo) {
          const cantidadDisponible = Number(insumo.cantidad_actual) || 0;
          const cantidadSolicitada = Number(row.cantidad_usada) || 0;
          
          if (cantidadSolicitada > cantidadDisponible) {
            Swal.fire({
              icon: "error",
              title: "Stock insuficiente",
              html: `No hay suficiente stock de <b>${insumo.nombre}</b>.<br/>Disponible: ${cantidadDisponible}<br/>Solicitado: ${cantidadSolicitada}`,
              confirmButtonColor: "#d33",
            });
            return;
          }
        }
      }
    }

    // preparar insumos limpios
    const insumosPayload = insumosUsados
      .filter((row) => row.insumo_id && Number(row.cantidad_usada) > 0)
      .map((row) => ({
        insumo_id: Number(row.insumo_id),
        cantidad_usada: Number(row.cantidad_usada),
      }));

    try {
      await createChequeo({
        paciente_id: ficha.id,
        fecha: formNormal.fecha,
        motivo: formNormal.motivo,
        diagnostico: formNormal.diagnostico,
        tratamiento: formNormal.tratamiento,
        tipo_chequeo: "Consulta normal",
        insumos: insumosPayload,
      });

      Swal.fire({
        icon: "success",
        title: "¡Chequeo guardado!",
        text: "La consulta fue registrada exitosamente.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/consultas");
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error guardando el chequeo.",
        confirmButtonColor: "#d33",
      });
    }
  };

  // ============================
  // SUBMIT — EXAMEN OCUPACIONAL
  // ============================
  const onSubmitOcupacional = async (e) => {
    e.preventDefault();
    if (!ficha?.id) {
      Swal.fire({
        icon: "warning",
        title: "Paciente requerido",
        text: "Primero selecciona o registra un paciente.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Validaciones Examen Ocupacional
    const errors = [];
    if (!formNormal.fecha) errors.push("Fecha");
    // Validar signos vitales y antropometría
    if (!formOcupacional.peso) errors.push("Peso");
    if (!formOcupacional.talla) errors.push("Talla");
    if (!formOcupacional.pulso) errors.push("Pulso");
    if (!formOcupacional.t_arterial) errors.push("T. Arterial");
    if (!formOcupacional.fr) errors.push("F. Respiratoria");
    if (!formOcupacional.spo2_prbpm) errors.push("SpO2");
    
    // Validar resultados (al menos observaciones o conclusión)
    if (!formOcupacional.observaciones && !formOcupacional.conclusion) {
      errors.push("Observaciones o Conclusión");
    }

    if (errors.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        html: `Por favor completa los siguientes campos obligatorios:<br/><b>${errors.join(", ")}</b>`,
        confirmButtonColor: "#d33",
      });
      return;
    }

    try {
      await createChequeo({
        paciente_id: ficha.id,
        fecha: formNormal.fecha,
        motivo: formNormal.motivo || null,
        diagnostico: formNormal.diagnostico || null,
        tratamiento: formNormal.tratamiento || null,
        tipo_chequeo: "Examen ocupacional",
        subtipo: subtipo,
        antiguedad: formOcupacional.antiguedad || null,
        peso: formOcupacional.peso || null,
        talla: formOcupacional.talla || null,
        imc: formOcupacional.imc || null,
        pulso: formOcupacional.pulso || null,
        t_arterial: formOcupacional.t_arterial || null,
        fr: formOcupacional.fr || null,
        spo2_prbpm: formOcupacional.spo2_prbpm || null,
        observaciones: formOcupacional.observaciones || null,
        otras_observacion: formOcupacional.otras_observacion || null,
        conclusion: formOcupacional.conclusion || null,
        recomendaciones: formOcupacional.recomendaciones || null,
      });

      Swal.fire({
        icon: "success",
        title: "Examen ocupado guardado",
        text: "El examen ocupacional fue registrado correctamente.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/consultas");
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error guardando el examen ocupacional.",
        confirmButtonColor: "#d33",
      });
    }
  };

  // ===================================================================
  // RENDER
  // ===================================================================
  return (
    <section className="max-w-6xl mx-auto space-y-5">
      <h1 className="text-3xl font-bold text-gray-800 text-center">
        Nueva consulta / chequeo
      </h1>

      {/* PASO 0: PACIENTE */}
      {step === 0 && (
        <Card className="p-5 space-y-5">
          <h2 className="text-lg font-semibold mb-2">
            1) Seleccionar o registrar paciente
          </h2>

          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => setModoPaciente("nuevo")}
              className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                modoPaciente === "nuevo"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Paciente nuevo
            </button>
            <button
              type="button"
              onClick={() => setModoPaciente("existente")}
              className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                modoPaciente === "existente"
                  ? "bg-red-600 text-white border-red-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Paciente existente
            </button>
          </div>

          {/* PACIENTE NUEVO */}
          {modoPaciente === "nuevo" && (
            <form onSubmit={savePacienteNuevo} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Tipo doc */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Tipo de documento *
                  </label>
                  <select
                    name="tipo_documento_id"
                    value={pForm.tipo_documento_id}
                    onChange={onPChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option value="">— Seleccionar —</option>
                    {tipoDocumentoOpts.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cédula */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Cédula *
                  </label>
                  <input
                    name="document"
                    value={pForm.document}
                    onChange={onPChange}
                    placeholder="Ej: 12345678"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                </div>

                {/* Nombres */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Nombres *
                  </label>
                  <input
                    name="first_name"
                    value={pForm.first_name}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                </div>

                {/* Apellidos */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Apellidos *
                  </label>
                  <input
                    name="last_name"
                    value={pForm.last_name}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    required
                  />
                </div>

                {/* Género */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Género
                  </label>
                  <select
                    name="gender"
                    value={pForm.gender}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option value="">—</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                  </select>
                </div>

                {/* Fecha nacimiento */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Fecha de nacimiento
                  </label>
                  <input
                    type="date"
                    name="birthdate"
                    value={pForm.birthdate}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                {/* Tipo paciente */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Tipo de paciente *
                  </label>
                  <select
                    name="tipo_paciente_id"
                    value={pForm.tipo_paciente_id}
                    onChange={onPChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option value="">— Seleccionar —</option>
                    {tipoPacienteOpts.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Departamento (solo si Empleado) */}
                {Number(pForm.tipo_paciente_id) === 1 && (
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">
                      Departamento
                    </label>
                    <select
                      name="departamento_id"
                      value={pForm.departamento_id}
                      onChange={onPChange}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    >
                      <option value="">— Seleccionar —</option>
                      {(() => {
                        console.log('Renderizando departamentos:', departamentos);
                        return departamentos.map((d) => {
                          console.log('Departamento:', d);
                          return (
                            <option key={d.id} value={d.id}>
                              {d.nombre || d.nombre_departamento || 'Sin nombre'}
                            </option>
                          );
                        });
                      })()}
                    </select>
                  </div>
                )}

                {/* Nivel educativo */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Nivel educativo
                  </label>
                  <select
                    name="nivel_universitario"
                    value={pForm.nivel_universitario}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option value="">— Seleccionar —</option>
                    <option value="Bachiller">Bachiller</option>
                    <option value="Técnico Superior">Técnico Superior</option>
                    <option value="Universitario">Universitario</option>
                    <option value="Postgrado">Postgrado</option>
                  </select>
                </div>

                {/* Estado civil */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Estado civil
                  </label>
                  <select
                    name="estado_civil"
                    value={pForm.estado_civil}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option value="">— Seleccionar —</option>
                    <option value="Soltero/a">Soltero/a</option>
                    <option value="Casado/a">Casado/a</option>
                    <option value="Divorciado/a">Divorciado/a</option>
                    <option value="Viudo/a">Viudo/a</option>
                  </select>
                </div>

                {/* Profesión */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Profesión
                  </label>
                  <input
                    name="profesion"
                    value={pForm.profesion}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                {/* Dirección */}
                <div className="md:col-span-4">
                  <label className="block text-sm text-gray-700 mb-1">
                    Dirección
                  </label>
                  <input
                    name="direccion"
                    value={pForm.direccion}
                    onChange={onPChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  disabled={savingPaciente}
                  className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {savingPaciente ? "Guardando…" : "Guardar y continuar"}
                  
                </button>
              </div>
            </form>
          )}

          {/* PACIENTE EXISTENTE */}
          {modoPaciente === "existente" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Buscar paciente (Nombre o Cédula)
                </label>
                <input
                  placeholder="Escribe para filtrar..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  onChange={(e) => {
                    const val = e.target.value.toLowerCase();
                    // Filtrar listaPacientes localmente
                    // (Si la lista es muy grande, lo ideal sería filtrar en backend, pero por ahora local)
                    // OJO: listaPacientes ya tiene todos los del select (limitado a 200 en backend)
                    // Si necesitas más, habría que hacer búsqueda real en backend.
                    // Asumimos que listaPacientes se usa para filtrar visualmente.
                    // Pero aquí vamos a usar un estado local para el filtro visual.
                  }}
                  onInput={(e) => {
                     // Un hack rápido para filtrar la tabla visualmente sin crear otro estado complejo:
                     // Vamos a filtrar sobre la marcha en el render o crear un estado derivado.
                     // Mejor creamos un estado local de filtro.
                     setFiltroPac(e.target.value);
                  }}
                />
              </div>

              <div className="border rounded-lg overflow-hidden">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Nombre</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Cédula</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Tipo</th>
                      <th className="px-4 py-2 text-center font-medium text-gray-700">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {listaPacientes
                      .filter(p => {
                        if (!filtroPac) return true;
                        const f = filtroPac.toLowerCase();
                        return (
                          (p.nombre || "").toLowerCase().includes(f) ||
                          (p.cedula || "").toLowerCase().includes(f)
                        );
                      })
                      .slice(0, 5) // Mostrar solo los primeros 5 para no saturar
                      .map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">{p.nombre}</td>
                        <td className="px-4 py-2">{p.cedula}</td>
                        <td className="px-4 py-2">{p.tipo}</td>
                        <td className="px-4 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => {
                               setPacienteSelId(p.id);
                               // Auto-submit o solo seleccionar?
                               // El usuario pidió "seleccionar".
                               // Vamos a simular el submit para cargar la ficha.
                               usarPacienteExistenteDirecto(p.id);
                            }}
                            className="px-3 py-1 rounded bg-gray-900 text-white text-xs hover:bg-gray-800"
                          >
                            Seleccionar
                          </button>
                        </td>
                      </tr>
                    ))}
                    {listaPacientes.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-4 py-4 text-center text-gray-500">
                          No hay pacientes cargados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-500">
                * Se muestran los primeros 5 resultados coincidentes.
              </p>
            </div>
          )}
        </Card>
      )}

      {/* PASO 1: FORMULARIO DE CHEQUEO */}
      {step === 1 && (
        <>
          {ficha && (
            <Card className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <Field
                  label="Paciente"
                  value={
                    ficha.persona
                      ? `${ficha.persona.first_name} ${ficha.persona.last_name}`
                      : "—"
                  }
                />
                <Field label="Documento" value={ficha.persona?.document} />
                <Field label="Tipo" value={ficha.tipo_paciente} />
                <Field label="Profesión" value={ficha.persona?.profesion} />
              </div>
            </Card>
          )}

          <Card className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Tipo de atención
                </label>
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
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Subtipo
                  </label>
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
            </div>
          </Card>

          {/* CONSULTA NORMAL */}
          {tipoAtencion === "normal" && (
            <Card className="p-5">
              <h2 className="text-xl font-semibold mb-4">Consulta normal</h2>
              <form onSubmit={onSubmitNormal} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-1">Fecha *</label>
                    <input
                      type="date"
                      value={formNormal.fecha}
                      onChange={(e) =>
                        setFormNormal({
                          ...formNormal,
                          fecha: e.target.value,
                        })
                      }
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">Motivo *</label>
                    <input
                      value={formNormal.motivo}
                      onChange={(e) =>
                        setFormNormal({
                          ...formNormal,
                          motivo: e.target.value,
                        })
                      }
                      required
                      placeholder="Dolor de cabeza, control, etc."
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-1">Diagnóstico *</label>
                  <textarea
                    rows={3}
                    required
                    value={formNormal.diagnostico}
                    onChange={(e) =>
                      setFormNormal({
                        ...formNormal,
                        diagnostico: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">
                    Tratamiento / Indicaciones
                  </label>
                  <textarea
                    rows={3}
                    value={formNormal.tratamiento}
                    onChange={(e) =>
                      setFormNormal({
                        ...formNormal,
                        tratamiento: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>

                {/* 💊 INSUMOS UTILIZADOS */}
                <div className="space-y-2 border rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm">Insumos utilizados</h3>
                    <button
                      type="button"
                      onClick={addInsumoRow}
                      className="px-2 py-1 text-xs rounded-lg bg-gray-200 hover:bg-gray-300"
                    >
                      + Agregar insumo
                    </button>
                  </div>

                  <div className="space-y-2">
                    {insumosUsados.map((row, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center"
                      >
                        <div className="md:col-span-2">
                          <label className="block text-xs text-gray-600 mb-1">
                            Insumo
                          </label>
                          <select
                            value={row.insumo_id}
                            onChange={(e) =>
                              updateInsumoRow(idx, "insumo_id", e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                          >
                            <option value="">— Seleccionar —</option>
                            {insumosOpts.map((ins) => {
                              const cantidad = Number(ins.cantidad_actual) || 0;
                              const isLowStock = cantidad > 0 && cantidad <= 10;
                              return (
                                <option key={ins.id} value={ins.id}>
                                  {ins.nombre} (disp: {ins.cantidad_actual}){isLowStock ? " ⚠️" : ""}
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1">
                            <label className="block text-xs text-gray-600 mb-1">
                              Cantidad usada
                            </label>
                            <input
                              type="number"
                              min={1}
                              value={row.cantidad_usada}
                              onChange={(e) =>
                                updateInsumoRow(
                                  idx,
                                  "cantidad_usada",
                                  e.target.value
                                )
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                            />
                          </div>

                          {insumosUsados.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeInsumoRow(idx)}
                              className="mt-5 px-2 py-1 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                            >
                              Quitar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                  >
                    Volver
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                  >
                    Guardar chequeo
                  </button>
                </div>
              </form>
            </Card>
          )}

          {/* EXAMEN OCUPACIONAL */}
          {tipoAtencion === "ocupacional" && (
            <Card className="p-5">
              <h2 className="text-xl font-semibold mb-4">Examen Ocupacional</h2>
              <form onSubmit={onSubmitOcupacional} className="space-y-4">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-1">Fecha *</label>
                    <input
                      type="date"
                      value={formNormal.fecha}
                      onChange={(e) =>
                        setFormNormal({
                          ...formNormal,
                          fecha: e.target.value,
                        })
                      }
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Antigüedad</label>
                    <input
                      value={formOcupacional.antiguedad}
                      onChange={(e) => updateOcupacional("antiguedad", e.target.value)}
                      placeholder="Ej: 2 años"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>

                <h3 className="font-medium text-gray-700 border-b pb-1">Signos Vitales y Antropometría</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm mb-1">Peso (kg)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formOcupacional.peso}
                      onChange={(e) => updateOcupacional("peso", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Talla (m)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formOcupacional.talla}
                      onChange={(e) => updateOcupacional("talla", e.target.value)}
                      placeholder="Ej: 1.75"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">IMC</label>
                    <input
                      value={formOcupacional.imc}
                      readOnly
                      className="w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2 text-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Pulso (lpm)</label>
                    <input
                      value={formOcupacional.pulso}
                      onChange={(e) => updateOcupacional("pulso", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">T. Arterial</label>
                    <input
                      value={formOcupacional.t_arterial}
                      onChange={(e) => updateOcupacional("t_arterial", e.target.value)}
                      placeholder="Ej: 120/80"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">F. Respiratoria</label>
                    <input
                      value={formOcupacional.fr}
                      onChange={(e) => updateOcupacional("fr", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">SpO2 (%)</label>
                    <input
                      value={formOcupacional.spo2_prbpm}
                      onChange={(e) => updateOcupacional("spo2_prbpm", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>

                <h3 className="font-medium text-gray-700 border-b pb-1">Resultados</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm mb-1">Observaciones</label>
                    <textarea
                      rows={2}
                      value={formOcupacional.observaciones}
                      onChange={(e) => updateOcupacional("observaciones", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Otras observaciones</label>
                    <textarea
                      rows={2}
                      value={formOcupacional.otras_observacion}
                      onChange={(e) => updateOcupacional("otras_observacion", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Conclusión</label>
                    <textarea
                      rows={2}
                      value={formOcupacional.conclusion}
                      onChange={(e) => updateOcupacional("conclusion", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Recomendaciones</label>
                    <textarea
                      rows={3}
                      value={formOcupacional.recomendaciones}
                      onChange={(e) => updateOcupacional("recomendaciones", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                </div>

                {/* 💊 INSUMOS UTILIZADOS (Reutilizamos el mismo bloque) */}
                <div className="space-y-2 border rounded-lg p-3 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm">Insumos utilizados</h3>
                    <button
                      type="button"
                      onClick={addInsumoRow}
                      className="px-2 py-1 text-xs rounded-lg bg-gray-200 hover:bg-gray-300"
                    >
                      + Agregar insumo
                    </button>
                  </div>

                  <div className="space-y-2">
                    {insumosUsados.map((row, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center"
                      >
                        <div className="md:col-span-2">
                          <label className="block text-xs text-gray-600 mb-1">
                            Insumo
                          </label>
                          <select
                            value={row.insumo_id}
                            onChange={(e) =>
                              updateInsumoRow(idx, "insumo_id", e.target.value)
                            }
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                          >
                            <option value="">— Seleccionar —</option>
                            {insumosOpts.map((ins) => (
                              <option key={ins.id} value={ins.id}>
                                {ins.nombre} (disp: {ins.cantidad_actual})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1">
                            <label className="block text-xs text-gray-600 mb-1">
                              Cantidad usada
                            </label>
                            <input
                              type="number"
                              min={1}
                              value={row.cantidad_usada}
                              onChange={(e) =>
                                updateInsumoRow(
                                  idx,
                                  "cantidad_usada",
                                  e.target.value
                                )
                              }
                              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                            />
                          </div>

                          {insumosUsados.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeInsumoRow(idx)}
                              className="mt-5 px-2 py-1 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                            >
                              Quitar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                  >
                    Volver
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                  >
                    Guardar examen
                  </button>
                </div>
              </form>
            </Card>
          )}
        </>
      )}
    </section>
  );
}
