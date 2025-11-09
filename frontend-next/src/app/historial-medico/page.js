"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

// ===== MOCK de ejemplo (ajústalo luego con datos reales del backend) =====
const MOCK = [
  {
    id: 1,
    nombre: "Juan Pérez",
    ci: "V-12.345.678",
    email: "juan.perez@empresa.com",
    tel: "0414-1234567",
    edad: 40,
    tipo: "Empleado",              // Empleado | Visitante | Estudiante
    ultimaAtencion: "2025-10-28",  // ISO (YYYY-MM-DD)
  },
  {
    id: 2,
    nombre: "María García",
    ci: "V-8.765.432",
    email: "maria.garcia@empresa.com",
    tel: "0412-9876543",
    edad: 34,
    tipo: "Visitante",
    ultimaAtencion: "2025-11-02",
  },
  {
    id: 3,
    nombre: "Carlos Rivas",
    ci: "E-4.321.000",
    email: "carlos.rivas@mail.com",
    tel: "0416-1112233",
    edad: 19,
    tipo: "Estudiante",
    ultimaAtencion: "2025-09-15",
  },
];

// ===== Helpers =====
const norm = (s) =>
  (s || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

const parseISO = (s) => {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
};

export default function HistorialMedicoIndex() {
  // -------- Filtros --------
  const [q, setQ] = useState("");           // búsqueda global: nombre/ci/email/tel
  const [tipo, setTipo] = useState("");     // Empleado | Visitante | Estudiante
  const [edadMin, setEdadMin] = useState(""); // num opcional
  const [edadMax, setEdadMax] = useState(""); // num opcional
  const [fDesde, setFDesde] = useState("");   // fecha ISO (YYYY-MM-DD)
  const [fHasta, setFHasta] = useState("");   // fecha ISO (YYYY-MM-DD)

  // -------- Orden & paginación --------
  const [sortBy, setSortBy] = useState("nombre"); // nombre | ci | edad | tipo | ultimaAtencion
  const [asc, setAsc] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = 10;

  // -------- Filtrado --------
  const filtered = useMemo(() => {
    const nq = norm(q);
    const dDesde = parseISO(fDesde);
    const dHasta = parseISO(fHasta);
    const min = Number.isFinite(+edadMin) && edadMin !== "" ? parseInt(edadMin, 10) : null;
    const max = Number.isFinite(+edadMax) && edadMax !== "" ? parseInt(edadMax, 10) : null;

    return MOCK.filter((r) => {
      // Búsqueda global
      const okQ =
        !nq ||
        norm(r.nombre).includes(nq) ||
        norm(r.ci).includes(nq) ||
        norm(r.email).includes(nq) ||
        norm(r.tel).includes(nq);

      // Tipo
      const okTipo = !tipo || r.tipo === tipo;

      // Edad (rango)
      const okEdadMin = min === null || r.edad >= min;
      const okEdadMax = max === null || r.edad <= max;

      // Fecha por "Última atención" (rango)
      let okFecha = true;
      const dReg = parseISO(r.ultimaAtencion);
      if (dDesde && (!dReg || dReg < dDesde)) okFecha = false;
      if (dHasta && (!dReg || dReg > dHasta)) okFecha = false;

      return okQ && okTipo && okEdadMin && okEdadMax && okFecha;
    });
  }, [q, tipo, edadMin, edadMax, fDesde, fHasta]);

  // -------- Orden --------
  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      let A = a[sortBy];
      let B = b[sortBy];

      // Fechas: convertir a timestamp
      if (sortBy === "ultimaAtencion") {
        const tA = parseISO(A)?.getTime() ?? 0;
        const tB = parseISO(B)?.getTime() ?? 0;
        return asc ? tA - tB : tB - tA;
      }

      // Strings: normalizar
      if (typeof A === "string") A = norm(A);
      if (typeof B === "string") B = norm(B);

      if (A < B) return asc ? -1 : 1;
      if (A > B) return asc ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sortBy, asc]);

  // -------- Paginación --------
  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const pageSafe = Math.min(page, totalPages);
  const slice = sorted.slice((pageSafe - 1) * perPage, pageSafe * perPage);

  // -------- UI helpers --------
  const Th = ({ field, children, align = "left" }) => (
    <th className={`px-4 py-3 bg-gray-100 text-${align} text-xs font-semibold text-gray-700`}>
      <button
        onClick={() => {
          if (sortBy === field) {
            setAsc(!asc);
          } else {
            setSortBy(field);
            setAsc(true);
          }
        }}
        className="inline-flex items-center gap-1"
      >
        {children}
        <span className="text-[11px] text-gray-500">
          {sortBy === field ? (asc ? "▲" : "▼") : ""}
        </span>
      </button>
    </th>
  );

  const reset = () => {
    setQ("");
    setTipo("");
    setEdadMin("");
    setEdadMax("");
    setFDesde("");
    setFHasta("");
    setSortBy("nombre");
    setAsc(true);
    setPage(1);
  };

  return (
    <section className="max-w-7xl mx-auto space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Historial Médico</h1>
        <p className="text-gray-600">
          Lista unificada de pacientes. Busca por nombre, documento, edad o fecha de última atención; filtra por tipo de paciente.
        </p>
      </div>

      {/* Filtros */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {/* Búsqueda global */}
          <div className="md:col-span-3">
            <label className="block text-xs text-gray-600 mb-1">
              Buscar (Nombre / C.I. / Email / Tel.)
            </label>
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Ej: Juan Pérez, V-12.345.678…"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* Tipo de paciente */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Tipo de paciente</label>
            <select
              value={tipo}
              onChange={(e) => { setTipo(e.target.value); setPage(1); }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="">Todos</option>
              <option value="Empleado">Empleado</option>
              <option value="Visitante">Visitante</option>
              <option value="Estudiante">Estudiante</option>
            </select>
          </div>

          {/* Edad (rango) */}
          <div>
            <label className="block text-xs text-gray-600 mb-1">Edad mín.</label>
            <input
              type="number"
              value={edadMin}
              onChange={(e) => { setEdadMin(e.target.value); setPage(1); }}
              placeholder="Ej: 18"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Edad máx.</label>
            <input
              type="number"
              value={edadMax}
              onChange={(e) => { setEdadMax(e.target.value); setPage(1); }}
              placeholder="Ej: 60"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* Fecha (rango) por última atención */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Fecha desde</label>
              <input
                type="date"
                value={fDesde}
                onChange={(e) => { setFDesde(e.target.value); setPage(1); }}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Fecha hasta</label>
              <input
                type="date"
                value={fHasta}
                onChange={(e) => { setFHasta(e.target.value); setPage(1); }}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <button onClick={reset} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm">Limpiar</button>
          <div className="ml-auto text-sm text-gray-500">{filtered.length} resultado(s)</div>
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto bg-white rounded-xl border border-gray-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr>
              <Th field="nombre">Nombre</Th>
              <Th field="ci">Documento</Th>
              <th className="px-4 py-3 bg-gray-100 text-left text-xs font-semibold text-gray-700">Correo</th>
              <th className="px-4 py-3 bg-gray-100 text-left text-xs font-semibold text-gray-700">Teléfono</th>
              <Th field="edad" align="center">Edad</Th>
              <Th field="tipo" align="center">Tipo</Th>
              <Th field="ultimaAtencion" align="center">Última atención</Th>
              <th className="px-4 py-3 bg-gray-100 text-center text-xs font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((r, i) => (
              <tr key={r.id} className={i % 2 ? "bg-white" : "bg-gray-50"}>
                <td className="px-4 py-3 font-medium text-gray-900">{r.nombre}</td>
                <td className="px-4 py-3">{r.ci}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">{r.tel}</td>
                <td className="px-4 py-3 text-center">{r.edad}</td>
                <td className="px-4 py-3 text-center">{r.tipo}</td>
                <td className="px-4 py-3 text-center">
                  {r.ultimaAtencion || "—"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <Link href={`/historial-medico/${r.id}`} className="px-2 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800">
                      Ver historial
                    </Link>
                    <Link
                      href={`/consultas/nueva?tipo=normal&paciente=${encodeURIComponent(r.nombre)}&ci=${encodeURIComponent(r.ci)}`}
                      className="px-2 py-1 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700"
                    >
                      Nueva consulta
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {slice.length === 0 && (
              <tr><td colSpan={8} className="px-6 py-8 text-center text-gray-500">No hay resultados.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="flex items-center justify-between text-sm">
        <div className="text-gray-600">
          Página <span className="font-semibold">{pageSafe}</span> de <span className="font-semibold">{totalPages}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={pageSafe === 1}
            className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Anterior
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={pageSafe === totalPages}
            className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      </div>
    </section>
  );
}
