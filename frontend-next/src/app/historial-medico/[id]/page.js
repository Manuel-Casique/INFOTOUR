"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getPaciente, getHistorialPaciente, apiFetch } from "@/lib/api";
import Swal from "sweetalert2";

function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-900">
        {value ?? "—"}
      </p>
    </div>
  );
}

const parseDate = (s) => {
  if (!s) return null;
  const d = new Date(s.replace(" ", "T")); // "2025-11-17 00:00:00" → "2025-11-17T00:00:00"
  return isNaN(d.getTime()) ? null : d;
};

const getTipoChequeoLabel = (row) => {
  if (!row) return "—";

  if (
    row.tipo_chequeo &&
    typeof row.tipo_chequeo === "string" &&
    row.tipo_chequeo.trim() !== ""
  ) {
    return row.tipo_chequeo;
  }

  if (row.tipo_atencion === "ocupacional") return "Examen ocupacional";
  if (row.tipo_atencion === "normal") return "Consulta normal";

  return "—";
};

export default function HistorialMedicoPacientePage() {
  const params = useParams();
  const id = params?.id;

  const [paciente, setPaciente] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // paginación
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let mounted = true;

    const loadData = async (p = 1) => {
      try {
        setLoading(true);
        setErr("");

        // Cargamos paciente + historial de esa página
        const [pData, hData] = await Promise.all([
          getPaciente(id),
          getHistorialPaciente(id, p),
        ]);

        if (!mounted) return;

        setPaciente(pData || null);

        // La API devuelve un array simple, no un objeto paginado
        const items = Array.isArray(hData) ? hData : (hData.data || []);
        setHistorial(items);

        // Si viene paginación, usarla; si no, crear metadata básica
        setMeta(hData.current_page ? {
          current: hData.current_page,
          last: hData.last_page,
          total: hData.total,
          perPage: hData.per_page,
        } : null);
      } catch (e) {
        console.error(e);
        if (mounted) {
          setErr(e.message || "Error cargando historial médico.");
          setPaciente(null);
          setHistorial([]);
          setMeta(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadData(page);

    return () => {
      mounted = false;
    };
  }, [id, page]);

  const eliminarChequeo = async (chequeoId, tipoChequeo) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar consulta?",
      html: `¿Estás seguro de eliminar esta consulta de <b>${tipoChequeo}</b>? Esta acción es irreversible.`,
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!result.isConfirmed) return;
    try {
      await apiFetch(`/api/chequeos/${chequeoId}`, { method: "DELETE" });
      Swal.fire({
        icon: "success",
        title: "Consulta eliminada",
        text: "La consulta ha sido eliminada correctamente.",
        confirmButtonColor: "#3085d6",
      });
      // Recargar el historial
      const hData = await getHistorialPaciente(id, page);
      const items = Array.isArray(hData) ? hData : (hData.data || []);
      setHistorial(items);
    } catch (e) {
      console.error(e);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: e.message || "No se pudo eliminar la consulta.",
        confirmButtonColor: "#d33",
      });
    }
  };

  const sorted = useMemo(
    () =>
      [...historial].sort((a, b) => {
        const ta = parseDate(a.fecha || a.fecha_hora)?.getTime() ?? 0;
        const tb = parseDate(b.fecha || b.fecha_hora)?.getTime() ?? 0;
        return tb - ta;
      }),
    [historial]
  );

  const tituloPaciente =
    paciente && paciente.persona
      ? `${paciente.persona.first_name} ${paciente.persona.last_name}`
      : "Paciente";

  if (!id) {
    return (
      <section className="max-w-6xl mx-auto py-10">
        <p className="text-center text-red-600 text-sm">
          No se indicó un paciente. Vuelve al listado de historial médico.
        </p>
        <div className="text-center mt-3">
          <Link
            href="/historial-medico"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm hover:bg-gray-800"
          >
            ← Volver al listado
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Historial médico — {tituloPaciente}
          </h1>
          <p className="text-gray-600 text-sm">
            Consultas y chequeos registrados para este paciente.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/historial-medico"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
          >
            ← Volver al listado
          </Link>
          <Link
            href="/consultas"
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700"
          >
            Ir a consultas
          </Link>
        </div>
      </div>

      {err && (
        <Card className="p-4 border-red-200 bg-red-50">
          <p className="text-sm text-red-700">{err}</p>
        </Card>
      )}

      {loading && (
        <Card className="p-4">
          <p className="text-sm text-gray-600">Cargando historial…</p>
        </Card>
      )}

      {/* Ficha del paciente */}
      {paciente && (
        <>
        <Card className="p-4">
          <h2 className="text-base font-semibold text-gray-800 mb-3">
            Datos del paciente
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <Field label="Paciente" value={tituloPaciente} />
            <Field label="Documento" value={paciente.persona?.document} />
            <Field label="Tipo de paciente" value={paciente.tipo_paciente} />
            <Field label="Profesión" value={paciente.persona?.profesion} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3">
            <Field label="Género" value={paciente.persona?.gender} />
            <Field
              label="Fecha de nacimiento"
              value={paciente.persona?.birthdate}
            />
            <Field
              label="Nivel educativo"
              value={paciente.persona?.nivel_universitario}
            />
            <Field
              label="Estado civil"
              value={paciente.persona?.estado_civil}
            />
          </div>
        </Card>
        <div className="mt-4 flex justify-end">
          <Link href={`/historial-medico/${id}/editar`} className="px-3 py-1 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            Editar datos
          </Link>
        </div>
        </>
      )}

      {!loading && (
        <Card className="overflow-x-auto">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-800">
              Historial de chequeos
            </h2>
            <span className="text-xs text-gray-500">
              {meta
                ? `Mostrando ${sorted.length} de ${meta.total} registro(s)`
                : `${sorted.length} registro(s)`}
            </span>
          </div>

          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                  Fecha
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                  Tipo de chequeo
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                  Médico
                </th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row, i) => {
                const fechaSolo = row.fecha || row.fecha_hora?.slice(0, 10) || "—";
                const tipoLabel = getTipoChequeoLabel(row);
                const medico = row.profesional || row.medico || "—";

                return (
                  <tr
                    key={row.id}
                    className={i % 2 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-4 py-3 border-b border-gray-100">
                      {fechaSolo}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      {tipoLabel}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      {medico}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          href={`/consultas/${encodeURIComponent(
                            row.id
                          )}/editar`}
                          className="px-3 py-1 rounded-lg text-xs bg-gray-900 text-white hover:bg-gray-800"
                        >
                          Editar
                        </Link>
                        <button
                          type="button"
                          onClick={() => eliminarChequeo(row.id, tipoLabel)}
                          className="px-3 py-1 rounded-lg text-xs bg-red-600 text-white hover:bg-red-700"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {!err && sorted.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No hay chequeos registrados para este paciente.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Controles de paginación */}
          {meta && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
              <button
                type="button"
                disabled={meta.current === 1}
                onClick={() =>
                  setPage((prev) => Math.max(1, prev - 1))
                }
                className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 text-sm"
              >
                ← Anterior
              </button>

              <span className="text-sm text-gray-600">
                Página {meta.current} de {meta.last}
              </span>

              <button
                type="button"
                disabled={meta.current === meta.last}
                onClick={() =>
                  setPage((prev) =>
                    meta ? Math.min(meta.last, prev + 1) : prev + 1
                  )
                }
                className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 text-sm"
              >
                Siguiente →
              </button>
            </div>
          )}
        </Card>
      )}
    </section>
  );
}
