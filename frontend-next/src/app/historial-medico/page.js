"use client"

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getPacientes, apiFetch } from "@/lib/api";
import Swal from "sweetalert2";
import Pagination from "@/components/Pagination";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

const norm = (s) =>
  (s || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

// por si tipo_paciente viene como objeto { id, tipo }
const getTipoPacienteLabel = (tipo_paciente) => {
  if (!tipo_paciente) return "";
  if (typeof tipo_paciente === "object") {
    return tipo_paciente.tipo ?? "";
  }
  return tipo_paciente;
};

const parseDate = (s) => {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
};

const calcAge = (birthdate) => {
  if (!birthdate) return null;
  const d = parseDate(birthdate);
  if (!d) return null;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) {
    age--;
  }
  return age;
};

export default function HistorialMedicoListadoPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // paginación
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  // filtros temporales (lo que el usuario escribe)
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("");
  const [tipoDoc, setTipoDoc] = useState("");
  const [genero, setGenero] = useState("");
  const [edadMin, setEdadMin] = useState("");
  const [edadMax, setEdadMax] = useState("");

  // filtros aplicados (los que se envían al backend)
  const [filtrosAplicados, setFiltrosAplicados] = useState({
    q: "",
    tipo: "",
    tipoDoc: "",
    genero: "",
    edadMin: "",
    edadMax: ""
  });

  const loadPacientes = async (p = 1, filters = filtrosAplicados) => {
    setLoading(true);
    setErr("");
    try {
      // Construir objeto de filtros desde los filtros aplicados
      const apiFilters = {};
      if (filters.q) apiFilters.q = filters.q;
      if (filters.tipo) apiFilters.tipo_paciente = filters.tipo;
      if (filters.tipoDoc) apiFilters.tipo_documento = filters.tipoDoc;
      if (filters.genero) apiFilters.genero = filters.genero;
      if (filters.edadMin) apiFilters.edad_min = filters.edadMin;
      if (filters.edadMax) apiFilters.edad_max = filters.edadMax;

      const data = await getPacientes(p, apiFilters);
      setRows(Array.isArray(data.data) ? data.data : []);
      setMeta({
        current: data.current_page,
        last: data.last_page,
        total: data.total,
        perPage: data.per_page,
      });
    } catch (e) {
      console.error(e);
      setErr(e.message || "Error cargando pacientes.");
      setRows([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  };

  // Función para eliminar un paciente
  const eliminarPaciente = async (id, nombre) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar paciente?",
      html: `¿Estás seguro de eliminar a <b>${nombre}</b>? Esta acción es irreversible.`,
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!result.isConfirmed) return;
    try {
      // Utilizamos apiFetch que ya incluye la URL base y manejo de errores
      await apiFetch(`/api/pacientes/${id}`, { method: "DELETE" });
      Swal.fire({
        icon: "success",
        title: "Paciente eliminado",
        text: `${nombre} ha sido borrado correctamente.`,
        confirmButtonColor: "#3085d6",
      });
      loadPacientes(page);
    } catch (e) {
      console.error(e);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: e.message || "No se pudo eliminar el paciente.",
        confirmButtonColor: "#d33",
      });
    }
  };

  // Cargar inicial y cuando cambia la página
  useEffect(() => {
    loadPacientes(page, filtrosAplicados);
  }, [page, filtrosAplicados]);

  // Aplicar filtros
  const aplicarFiltros = () => {
    setFiltrosAplicados({
      q,
      tipo,
      tipoDoc,
      genero,
      edadMin,
      edadMax
    });
    // Reiniciar a página 1
    if (page !== 1) {
      setPage(1);
    }
  };

  // Los datos ya vienen filtrados del backend, solo calculamos la edad para mostrar
  const datosConEdad = useMemo(() => {
    return rows.map((p) => {
      const persona = p.persona || {};
      const edad = calcAge(persona.birthdate);
      return { ...p, _edad: edad };
    });
  }, [rows]);

  const limpiarFiltros = () => {
    setQ("");
    setTipo("");
    setTipoDoc("");
    setGenero("");
    setEdadMin("");
    setEdadMax("");
    setFiltrosAplicados({
      q: "",
      tipo: "",
      tipoDoc: "",
      genero: "",
      edadMin: "",
      edadMax: ""
    });
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Historial médico — Pacientes</h1>
          <p className="text-gray-600">Selecciona un paciente para ver sus consultas y chequeos.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/consultas" className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800">
            ← Volver a consultas
          </Link>
        </div>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <h2 className="text-sm font-semibold text-gray-800 mb-3">Filtros de búsqueda</h2>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {/* Buscar */}
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-600 mb-1">Buscar (Nombre / Documento / Tipo de paciente)</label>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Ej: Juan Pérez, 12345678…"
            />
          </div>
          {/* Tipo de documento */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Nacionalidad</label>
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
          {/* Tipo de paciente */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Tipo de paciente</label>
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
          {/* Género */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Género</label>
            <select
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="">Todos</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
          {/* Edad mínima */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Edad mínima</label>
            <input
              type="number"
              min="0"
              value={edadMin}
              onChange={(e) => setEdadMin(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          {/* Edad máxima */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Edad máxima</label>
            <input
              type="number"
              min="0"
              value={edadMax}
              onChange={(e) => setEdadMax(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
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
              ? `Mostrando ${rows.length} de ${meta.total} paciente(s)`
              : `${rows.length} paciente(s)`}
          </span>
        </div>
        {err && (
          <p className="mt-2 text-sm text-red-600">{err}</p>
        )}
      </Card>

      {/* Tabla de pacientes */}
      <Card className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Paciente</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Documento</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Tipo</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Tipo de paciente</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Género</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Edad</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">Cargando pacientes…</td>
              </tr>
            ) : err ? (
              <tr>
                <td colSpan={7} className="text-center py-4 text-red-500">Error: {err}</td>
              </tr>
            ) : datosConEdad.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">No se encontraron pacientes.</td>
              </tr>
            ) : (
              datosConEdad.map((p, i) => {
                const persona = p.persona || {};
                const nombre = `${persona.first_name || ""} ${persona.last_name || ""}`.trim();
                const tipoLabel = getTipoPacienteLabel(p.tipo_paciente) || "—";
                const generoVal = persona.gender || "—";
                const edadVal = p._edad !== null && p._edad !== undefined ? p._edad : "—";
                return (
                  <tr key={p.id} className={i % 2 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">{nombre}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{persona.document || "—"}</td>
                    <td className="px-4 py-3 border-b border-gray-100">
                      {persona.tipo_documento?.tipo ? (
                        persona.tipo_documento.tipo.toLowerCase() === "venezolano"
                          ? "V"
                          : persona.tipo_documento.tipo.toLowerCase() === "extranjero"
                          ? "E"
                          : persona.tipo_documento.tipo.charAt(0)
                      ) : "—"}
                    </td>
                    <td className="px-4 py-3 border-b border-gray-100">{tipoLabel}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{generoVal}</td>
                    <td className="px-4 py-3 border-b border-gray-100">{edadVal}</td>
                    <td className="px-4 py-3 border-b border-gray-100 text-center flex items-center gap-2 justify-center">
                      <Link
                        href={`/historial-medico/${encodeURIComponent(p.id)}`}
                        className="px-3 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800"
                      >
                        Ver historial
                      </Link>
                      <button
                        type="button"
                        onClick={() => eliminarPaciente(p.id, nombre)}
                        className="px-3 py-1 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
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
