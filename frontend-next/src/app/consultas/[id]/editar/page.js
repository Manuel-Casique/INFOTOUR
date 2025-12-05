"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { getChequeo, updateChequeo, getInsumos } from "@/lib/api";

function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-lg shadow border border-gray-200 ${className}`}
    >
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

export default function EditarConsultaPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [ficha, setFicha] = useState(null);
  const [tipoAtencion, setTipoAtencion] = useState("normal");

  // para consultas normales (usa chequeos_comunes_detalles)
  const [formNormal, setFormNormal] = useState({
    fecha: "",
    motivo: "",
    diagnostico: "",
    tratamiento: "",
  });

  // para ocupacionales (usa chequeos_especiales_detalles)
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

  // Estado para insumos
  const [insumosDisponibles, setInsumosDisponibles] = useState([]);
  const [insumosSeleccionados, setInsumosSeleccionados] = useState([]);

  // helper para recalcular IMC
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

  // helper para mostrar "tipo" cuando puede venir como objeto { id, tipo } o como string
  const renderTipo = (t) => {
    if (!t && t !== "") return "—";
    if (typeof t === "object") return t.tipo ?? String(t.id ?? "");
    return String(t);
  };

  // cargar info del chequeo e insumos
  useEffect(() => {
    if (!id) return;

    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");

        // Cargar chequeo e insumos disponibles en paralelo
        const [data, insumosData] = await Promise.all([
          getChequeo(id),
          getInsumos()
        ]);

        if (!mounted) return;

        setTipoAtencion(data.tipo_atencion || "normal");

        setFormNormal({
          fecha: data.fecha || (data.fecha_hora || "").slice(0, 10),
          motivo: data.motivo || "",
          diagnostico: data.diagnostico || "",
          tratamiento: data.tratamiento || "",
        });

        if (data.ocupacional) {
          const o = data.ocupacional;
          setFormOcupacional({
            antiguedad: o.antiguedad || "",
            peso: o.peso ?? "",
            talla: o.talla ?? "",
            imc: o.imc ?? "",
            pulso: o.pulso ?? "",
            t_arterial: o.t_arterial || "",
            fr: o.fr ?? "",
            spo2_prbpm: o.spo2_prbpm || "",
            observaciones: o.observaciones || "",
            otras_observacion: o.otras_observacion || "",
            conclusion: o.conclusion || "",
            recomendaciones: o.recomendaciones || "",
          });
        }

        if (data.paciente && data.paciente.persona) {
          setFicha(data.paciente);
        }

        // Cargar insumos disponibles
        if (insumosData && insumosData.data) {
          setInsumosDisponibles(insumosData.data);
        } else if (Array.isArray(insumosData)) {
           setInsumosDisponibles(insumosData);
        }

        // Cargar insumos ya asociados al chequeo
        if (data.insumos && Array.isArray(data.insumos)) {
          setInsumosSeleccionados(
            data.insumos.map(ins => ({
              insumo_id: ins.insumo_id,
              cantidad_usada: ins.cantidad_usada || ins.cantidad || 0
            }))
          );
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Error cargando la consulta.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  // Funciones para manejar insumos
  const agregarInsumo = () => {
    setInsumosSeleccionados([...insumosSeleccionados, { insumo_id: "", cantidad_usada: 1 }]);
  };

  const actualizarInsumo = (index, field, value) => {
    const nuevos = [...insumosSeleccionados];
    nuevos[index][field] = value;
    setInsumosSeleccionados(nuevos);
  };

  const eliminarInsumo = (index) => {
    setInsumosSeleccionados(insumosSeleccionados.filter((_, i) => i !== index));
  };

  // guardar consulta normal
  const onSubmitNormal = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await updateChequeo(id, {
        fecha: formNormal.fecha,
        motivo: formNormal.motivo,
        diagnostico: formNormal.diagnostico,
        tratamiento: formNormal.tratamiento,
        tipo_atencion: "normal",
        insumos: insumosSeleccionados.filter(ins => ins.insumo_id && ins.cantidad_usada > 0)
      });

      Swal.fire({
        icon: "success",
        title: "Cambios guardados",
        text: "La consulta fue actualizada correctamente.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/consultas");
      });
    } catch (err) {
      console.error(err);
      setError(err.message || "Error actualizando la consulta.");
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error actualizando la consulta.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setSaving(false);
    }
  };

  // guardar examen ocupacional (SOLO campos de cheq. especial)
  const onSubmitOcupacional = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await updateChequeo(id, {
        fecha: formNormal.fecha, // solo la fecha general

        tipo_atencion: "ocupacional",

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
        insumos: insumosSeleccionados.filter(ins => ins.insumo_id && ins.cantidad_usada > 0)
      });

      Swal.fire({
        icon: "success",
        title: "Cambios guardados",
        text: "El examen ocupacional fue actualizado correctamente.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/consultas");
      });
    } catch (err) {
      console.error(err);
      setError(err.message || "Error actualizando el examen ocupacional.");
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Error actualizando el examen ocupacional.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto py-10">
        <p className="text-center text-gray-600">Cargando consulta…</p>
      </section>
    );
  }

  if (!ficha && error) {
    return (
      <section className="max-w-4xl mx-auto py-10">
        <p className="text-center text-red-600">{error}</p>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto space-y-5">
      <h1 className="text-3xl font-bold text-gray-800 text-center">
        Editar consulta #{id}
      </h1>

      {error && (
        <div className="px-4 py-2 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* FICHA PACIENTE */}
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
            <Field label="Tipo de paciente" value={renderTipo(ficha.tipo_paciente)} />
            <Field label="Profesión" value={ficha.persona?.profesion} />
          </div>
        </Card>
      )}

      {/* Tipo de atención (solo lectura) */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Tipo de atención
            </label>
            <select
              value={tipoAtencion}
              disabled
              className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-100 text-gray-700"
            >
              <option value="normal">Consulta normal</option>
              <option value="ocupacional">Examen ocupacional</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              El tipo de atención no se modifica desde aquí.
            </p>
          </div>
        </div>
      </Card>

      {/* FORM NORMAL */}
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
                    setFormNormal((f) => ({ ...f, fecha: e.target.value }))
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
                    setFormNormal((f) => ({ ...f, motivo: e.target.value }))
                  }
                  required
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
                  setFormNormal((f) => ({
                    ...f,
                    diagnostico: e.target.value,
                  }))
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
                  setFormNormal((f) => ({
                    ...f,
                    tratamiento: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>

            {/* Sección de Insumos */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">Insumos utilizados</h3>
                <button
                  type="button"
                  onClick={agregarInsumo}
                  className="px-3 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                >
                  + Agregar insumo
                </button>
              </div>

              {insumosSeleccionados.length === 0 ? (
                <p className="text-sm text-gray-500">No hay insumos registrados</p>
              ) : (
                <div className="space-y-2">
                  {insumosSeleccionados.map((insumo, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-7">
                        <select
                          value={insumo.insumo_id}
                          onChange={(e) => actualizarInsumo(index, 'insumo_id', e.target.value)}
                          className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                          required
                        >
                          <option value="">Seleccionar insumo...</option>
                          {insumosDisponibles.map((ins) => (
                            <option key={ins.id} value={ins.id}>
                              {ins.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          min="1"
                          value={insumo.cantidad_usada}
                          onChange={(e) => actualizarInsumo(index, 'cantidad_usada', parseInt(e.target.value) || 0)}
                          className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                          placeholder="Cantidad"
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <button
                          type="button"
                          onClick={() => eliminarInsumo(index)}
                          className="w-full px-2 py-1 text-xs rounded bg-red-100 text-red-700 hover:bg-red-200"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => router.push("/consultas")}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {saving ? "Guardando…" : "Guardar cambios"}
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* FORM OCUPACIONAL SIN motivo/diagnóstico/tratamiento */}
      {tipoAtencion === "ocupacional" && (
        <Card className="p-5">
          <h2 className="text-xl font-semibold mb-4">Examen ocupacional</h2>
          <form onSubmit={onSubmitOcupacional} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm mb-1">Fecha *</label>
                <input
                  type="date"
                  value={formNormal.fecha}
                  onChange={(e) =>
                    setFormNormal((f) => ({ ...f, fecha: e.target.value }))
                  }
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
            </div>

            <div className="space-y-3 border rounded-lg p-3">
              <h3 className="font-semibold text-sm">
                Datos del examen ocupacional
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium">
                    Antigüedad en el cargo
                  </label>
                  <input
                    type="text"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.antiguedad}
                    onChange={(e) =>
                      updateOcupacional("antiguedad", e.target.value)
                    }
                    placeholder="Ej: 2 años"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">Peso (kg)</label>
                  <input
                    type="number"
                    step="0.01"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.peso}
                    onChange={(e) =>
                      updateOcupacional("peso", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    Talla (m)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.talla}
                    onChange={(e) =>
                      updateOcupacional("talla", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">IMC</label>
                  <input
                    type="number"
                    step="0.01"
                    readOnly
                    className="border rounded px-2 py-1 w-full text-sm bg-gray-100"
                    value={formOcupacional.imc}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    Pulso (lpm)
                  </label>
                  <input
                    type="number"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.pulso}
                    onChange={(e) =>
                      updateOcupacional("pulso", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    Frecuencia respiratoria (rpm)
                  </label>
                  <input
                    type="number"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.fr}
                    onChange={(e) =>
                      updateOcupacional("fr", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    Tensión arterial
                  </label>
                  <input
                    type="text"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.t_arterial}
                    onChange={(e) =>
                      updateOcupacional("t_arterial", e.target.value)
                    }
                    placeholder="Ej: 120/80"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium">
                    SpO₂ / PR bpm
                  </label>
                  <input
                    type="text"
                    className="border rounded px-2 py-1 w-full text-sm"
                    value={formOcupacional.spo2_prbpm}
                    onChange={(e) =>
                      updateOcupacional("spo2_prbpm", e.target.value)
                    }
                    placeholder="Ej: 98% / 80 bpm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium">
                  Observaciones
                </label>
                <textarea
                  rows={2}
                  className="border rounded px-2 py-1 w-full text-sm"
                  value={formOcupacional.observaciones}
                  onChange={(e) =>
                    updateOcupacional("observaciones", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-medium">
                  Otras observaciones
                </label>
                <textarea
                  rows={2}
                  className="border rounded px-2 py-1 w-full text-sm"
                  value={formOcupacional.otras_observacion}
                  onChange={(e) =>
                    updateOcupacional("otras_observacion", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-medium">
                  Conclusión
                </label>
                <textarea
                  rows={2}
                  className="border rounded px-2 py-1 w-full text-sm"
                  value={formOcupacional.conclusion}
                  onChange={(e) =>
                    updateOcupacional("conclusion", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-medium">
                  Recomendaciones específicas
                </label>
                <textarea
                  rows={2}
                  className="border rounded px-2 py-1 w-full text-sm"
                  value={formOcupacional.recomendaciones}
                  onChange={(e) =>
                    updateOcupacional("recomendaciones", e.target.value)
                  }
                />
              </div>
            </div>

            {/* Sección de Insumos */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm">Insumos utilizados</h3>
                <button
                  type="button"
                  onClick={agregarInsumo}
                  className="px-3 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                >
                  + Agregar insumo
                </button>
              </div>

              {insumosSeleccionados.length === 0 ? (
                <p className="text-sm text-gray-500">No hay insumos registrados</p>
              ) : (
                <div className="space-y-2">
                  {insumosSeleccionados.map((insumo, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-7">
                        <select
                          value={insumo.insumo_id}
                          onChange={(e) => actualizarInsumo(index, 'insumo_id', e.target.value)}
                          className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                          required
                        >
                          <option value="">Seleccionar insumo...</option>
                          {insumosDisponibles.map((ins) => (
                            <option key={ins.id} value={ins.id}>
                              {ins.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          min="1"
                          value={insumo.cantidad_usada}
                          onChange={(e) => actualizarInsumo(index, 'cantidad_usada', parseInt(e.target.value) || 0)}
                          className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                          placeholder="Cantidad"
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <button
                          type="button"
                          onClick={() => eliminarInsumo(index)}
                          className="w-full px-2 py-1 text-xs rounded bg-red-100 text-red-700 hover:bg-red-200"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => router.push("/consultas")}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {saving ? "Guardando…" : "Guardar cambios"}
              </button>
            </div>
          </form>
        </Card>
      )}
    </section>
  );
}