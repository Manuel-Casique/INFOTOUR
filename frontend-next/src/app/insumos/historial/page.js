"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMovimientosInsumos } from "@/lib/api";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export default function HistorialMovimientosPage() {
  const [movimientos, setMovimientos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    loadMovimientos(page);
  }, [page]);

  const loadMovimientos = async (p = 1) => {
    setLoading(true);
    setErr("");
    try {
      const data = await getMovimientosInsumos(p);
      setMovimientos(Array.isArray(data.data) ? data.data : []);
      setMeta({
        current: data.current_page,
        last: data.last_page,
        total: data.total,
        perPage: data.per_page,
      });
    } catch (e) {
      console.error(e);
      setErr(e.message || "Error cargando movimientos.");
      setMovimientos([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Historial de Movimientos</h1>
          <p className="text-gray-600">Registro de todos los movimientos de insumos del inventario.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/insumos"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
          >
            ← Volver a Insumos
          </Link>
        </div>
      </div>

      {err && (
        <Card className="p-4 border-red-200 bg-red-50">
          <p className="text-sm text-red-700">{err}</p>
        </Card>
      )}

      {/* Tabla de movimientos */}
      <Card className="overflow-x-auto">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800">
            Movimientos de Insumos
          </h2>
          <span className="text-xs text-gray-500">
            {meta
              ? `Mostrando ${movimientos.length} de ${meta.total} movimiento(s)`
              : `${movimientos.length} movimiento(s)`}
          </span>
        </div>

        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Fecha</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Insumo</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Tipo</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Cantidad</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Paciente</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Consulta</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">Cargando movimientos…</td>
              </tr>
            ) : err ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-red-500">Error: {err}</td>
              </tr>
            ) : movimientos.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">No hay movimientos registrados.</td>
              </tr>
            ) : (
              movimientos.map((mov, i) => (
                <tr key={mov.id} className={i % 2 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-3 border-b border-gray-100">
                    {mov.fecha ? new Date(mov.fecha).toLocaleString('es-ES') : "—"}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">
                    {mov.insumo}
                    {mov.insumo_descripcion && (
                      <span className="block text-xs text-gray-500">{mov.insumo_descripcion}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
                      {mov.tipo_movimiento}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 text-red-600 font-semibold">
                    -{mov.cantidad_usada}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100">{mov.paciente}</td>
                  <td className="px-4 py-3 border-b border-gray-100">
                    {mov.chequeo_id ? (
                      <Link
                        href={`/consultas/${mov.chequeo_id}/editar`}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Ver consulta #{mov.chequeo_id}
                      </Link>
                    ) : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {meta && meta.last > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
            <button
              type="button"
              disabled={meta.current === 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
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
              onClick={() => setPage((prev) => Math.min(meta.last, prev + 1))}
              className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 text-sm"
            >
              Siguiente →
            </button>
          </div>
        )}
      </Card>
    </section>
  );
}
