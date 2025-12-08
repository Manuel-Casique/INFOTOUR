"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getChequeos } from "@/lib/api";
import Pagination from "@/components/Pagination";

const norm = (s) =>
  (s || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

// Soporta "2025-11-17 00:00:00"
const parseISO = (s) => {
  if (!s) return null;
  const d = new Date(s.replace(" ", "T"));
  return isNaN(d.getTime()) ? null : d;
};

function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export default function ConsultasIndexPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // 🔹 paginación
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  // filtros temporales (lo que el usuario escribe)
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState(""); // tipo_paciente
  const [tipoDoc, setTipoDoc] = useState(""); // tipo_documento (V, E, etc.)
  const [tChequeo, setTChequeo] = useState(""); // "Consulta normal" | "Examen ocupacional"
  const [fDesde, setFDesde] = useState("");
  const [fHasta, setFHasta] = useState("");

  // filtros aplicados (los que se envían al backend)
  const [filtrosAplicados, setFiltrosAplicados] = useState({
    q: "",
    tipo: "",
    tipoDoc: "",
    tChequeo: "",
    fDesde: "",
    fHasta: ""
  });

  const loadChequeos = async (p = 1, filters = filtrosAplicados) => {
    setLoading(true);
    setErr("");

    try {
      // Construir objeto de filtros desde los filtros aplicados
      const apiFilters = {};
      if (filters.q) apiFilters.q = filters.q;
      if (filters.tipo) apiFilters.tipo_paciente = filters.tipo;
      if (filters.tipoDoc) apiFilters.tipo_documento = filters.tipoDoc;
      if (filters.tChequeo) apiFilters.tipo_chequeo = filters.tChequeo;
      if (filters.fDesde) apiFilters.fecha_desde = filters.fDesde;
      if (filters.fHasta) apiFilters.fecha_hasta = filters.fHasta;

      const data = await getChequeos({ page: p, filters: apiFilters });

      // Laravel paginate() → { data:[...], current_page, last_page, total, per_page }
      const items = Array.isArray(data.data) ? data.data : [];

      setRows(items);
      setMeta({
        current: data.current_page,
        last: data.last_page,
        total: data.total,
        perPage: data.per_page,
      });
    } catch (e) {
      console.error(e);
      setErr(e.message || "Error cargando chequeos.");
      setRows([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  };

  // Cargar inicial y cuando cambia la página o filtros aplicados
  useEffect(() => {
    loadChequeos(page, filtrosAplicados);
  }, [page, filtrosAplicados]);

  // Aplicar filtros
  const aplicarFiltros = () => {
    setFiltrosAplicados({
      q,
      tipo,
      tipoDoc,
      tChequeo,
      fDesde,
      fHasta
    });
    // Reiniciar a página 1
    if (page !== 1) {
      setPage(1);
    }
  };

  // Los datos ya vienen filtrados del backend, solo ordenamos
  const sorted = useMemo(
    () =>
      [...rows].sort((a, b) => {
        const ta = parseISO(a.fecha_hora)?.getTime() ?? 0;
        const tb = parseISO(b.fecha_hora)?.getTime() ?? 0;
        return tb - ta;
      }),
    [rows]
  );

  const limpiarFiltros = () => {
    setQ("");
    setTipo("");
    setTipoDoc("");
    setTChequeo("");
    setFDesde("");
    setFHasta("");
    setFiltrosAplicados({
      q: "",
      tipo: "",
      tipoDoc: "",
      tChequeo: "",
      fDesde: "",
      fHasta: ""
    });
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      {/* Header / Acciones rápidas */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Consultas médicas
          </h1>
          <p className="text-gray-600">
            Resumen de los chequeos realizados a pacientes. Desde aquí puedes
            crear nuevas consultas y acceder al historial médico.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/consultas/nueva"
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700"
          >
            + Nueva consulta
          </Link>
          <Link
            href="/historial-medico"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
          >
            Ver historial médico
          </Link>
        </div>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <div className="md:col-span-3">
            <label className="block text-xs text-gray-600 mb-1">
              Buscar (Paciente / Documento / Tipo de paciente)
            </label>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Ej: Juan Pérez, 12345678…"
            />
          </div>

          {/* Tipo de documento */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Nacionalidad
            </label>
            <select
              value={tipoDoc}
              onChange={(e) => setTipoDoc(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="">Todos</option>
              <option value="V">Venezolano (V)</option>
              <option value="E">Extranjero (E)</option>
            </select>
          </div>

          {/* Tipo de paciente como combo */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Tipo de paciente
            </label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="">Todos</option>
              <option value="Empleado">Empleado</option>
              <option value="Huesped">Huesped</option>
              <option value="Pasante">Pasante</option>
              <option value="Externo">Externo</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Tipo de chequeo
            </label>
            <select
              value={tChequeo}
              onChange={(e) => setTChequeo(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="">Todos</option>
              <option value="Consulta normal">Consulta normal</option>
              <option value="Examen ocupacional">Examen ocupacional</option>
            </select>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Fecha desde
              </label>
              <input
                type="date"
                value={fDesde}
                onChange={(e) => setFDesde(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Fecha hasta
              </label>
              <input
                type="date"
                value={fHasta}
                onChange={(e) => setFHasta(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            onClick={aplicarFiltros}
            className="px-4 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium"
          >
            🔍 Buscar
          </button>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm border border-gray-300"
          >
            Limpiar filtros
          </button>
          <span className="ml-auto text-sm text-gray-500">
            {loading
              ? "Cargando…"
              : err
              ? "Error al cargar datos"
              : meta
              ? `Mostrando ${rows.length} de ${meta.total} consulta(s)`
              : `${rows.length} consulta(s)`}
          </span>
        </div>
      </Card>

      {/* Tabla de resumen */}
      <Card className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Fecha
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Paciente
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Tipo
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Documento
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Tipo paciente
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">
                Tipo chequeo
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, i) => {
              const fechaSolo = r.fecha_hora ? r.fecha_hora.slice(0, 10) : "—";

              return (
                <tr
                  key={r.id}
                  className={i % 2 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-4 py-3 border-b border-gray-100">
                    {fechaSolo}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">
                    {r.paciente}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    {r.tipo_documento || "—"}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    {r.documento}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    {r.tipo_paciente || "—"}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 text-center">
                    {r.tipo_chequeo || "—"}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/consultas/${r.id}/editar`}
                        className="px-2 py-1 text-xs rounded-lg border border-gray-400 text-gray-800 hover:bg-gray-100"
                      >
                        Editar
                      </Link>
                      <Link
                        href={`/historial-medico/${encodeURIComponent(
                          r.paciente_id
                        )}`}
                        className="px-2 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                      >
                        Ver historial
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}

            {!loading && !err && sorted.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  No hay chequeos registrados.
                </td>
              </tr>
            )}
            {err && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-red-600"
                >
                  {err}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Paginación */}
        {meta && meta.last > 1 && (
          <Pagination
            currentPage={meta.current}
            totalPages={meta.last}
            onPageChange={setPage}
          />
        )}
      </Card>
    </section>
  );
}
