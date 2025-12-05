"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getInsumos } from "@/lib/api";
import StockBadge from "@/components/StockBadge";
import Pagination from "@/components/Pagination";

function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

// Helper para obtener el ID real del insumo desde el JSON
const getInsumoId = (r) => {
  return r.id ?? r.insumo_id ?? r.id_insumo ?? null;
};

export default function InventarioPage() {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const loadData = async (opts = {}) => {
    setLoading(true);
    setErr("");

    const params = {
      q,
      page,
      ...opts,
    };

    try {
      const data = await getInsumos(params);
      // data viene del paginate() → { data: [...], current_page, last_page, ... }
      setRows(Array.isArray(data.data) ? data.data : []);
      setMeta({
        current_page: data.current_page,
        last_page: data.last_page,
        per_page: data.per_page,
        total: data.total,
      });
    } catch (e) {
      console.error(e);
      setErr(e.message || "Error cargando inventario.");
      setRows([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, page]);

  const onChangePage = (newPage) => {
    setPage(newPage);
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Inventario de insumos
          </h1>
          <p className="text-gray-600">
            Consulta y gestiona los insumos registrados.
          </p>
        </div>

        <Link
          href="/inventario/nuevo"
          className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700"
        >
          + Nuevo insumo
        </Link>
      </div>

      {/* Filtros */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs text-gray-600 mb-1">
              Buscar (Nombre / Descripción)
            </label>
            <input
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Ej: Gasas, Guantes, Alcohol..."
            />
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            onClick={() => {
              setQ("");
              setPage(1);
            }}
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
              ? `${meta.total} insumo(s)`
              : "Sin datos"}
          </span>
        </div>
      </Card>

      {/* Tabla */}
      <Card className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Nombre
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                Descripción
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">
                Cantidad
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">
                Estado
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700">
                Acciones
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r, i) => {
              const insumoId = getInsumoId(r);

              // Por si acaso, ayuda para debug
              if (!insumoId) {
                console.warn("Insumo sin id válido:", r);
              }

              return (
                <tr
                  key={insumoId ?? `row-${i}`}
                  className={i % 2 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-4 py-3 border-b border-gray-100 font-medium text-gray-900">
                    {r.nombre}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 max-w-xs truncate">
                    {r.descripcion || "—"}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 text-right">
                    {r.cantidad_actual}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-100 text-center">
                    <StockBadge cantidad={r.cantidad_actual} />
                  </td>

                  <td className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center justify-center gap-2">
                      {insumoId && (
                        <Link
                          href={`/inventario/${r.id}/editar/`}
                          className="px-2 py-1 text-xs rounded-lg border border-gray-400 text-gray-800 hover:bg-gray-100"
                        >
                          Editar
                        </Link>

                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {!loading && !err && rows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-gray-500"
                >
                  No hay insumos registrados.
                </td>
              </tr>
            )}

            {err && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-red-600"
                >
                  {err}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>

      {/* Paginación */}
      {meta && meta.last_page > 1 && (
        <Pagination
          currentPage={meta.current_page}
          totalPages={meta.last_page}
          onPageChange={onChangePage}
        />
      )}
    </section>
  );
}
