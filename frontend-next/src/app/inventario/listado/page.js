"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

// MOCK temporal
const MOCK = [
  { id: 1, codigo: "EQ-001", nombre: "Tensiómetro Aneroide", categoria: "Equipos", stock: 4, um: "unid", ubicacion: "Consultorio 1", estado: "Operativo" },
  { id: 2, codigo: "INS-010", nombre: "Guantes Nitrilo M", categoria: "Insumos", stock: 120, um: "pares", ubicacion: "Depósito", estado: "—" },
  { id: 3, codigo: "MED-022", nombre: "Paracetamol 500mg", categoria: "Medicamentos", stock: 60, um: "tabs", ubicacion: "Farmacia", estado: "—" },
];

const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

export default function InventarioListado() {
  const [q, setQ] = useState("");
  const [categoria, setCategoria] = useState("");
  const [minStock, setMinStock] = useState("");
  const [maxStock, setMaxStock] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(() => {
    const nq = norm(q);
    const min = minStock === "" ? null : parseInt(minStock, 10);
    const max = maxStock === "" ? null : parseInt(maxStock, 10);
    return MOCK.filter((r) => {
      const okQ = !q || norm(r.nombre).includes(nq) || norm(r.codigo).includes(nq) || norm(r.categoria).includes(nq) || norm(r.ubicacion).includes(nq);
      const okCat = !categoria || r.categoria === categoria;
      const okMin = min === null || r.stock >= min;
      const okMax = max === null || r.stock <= max;
      return okQ && okCat && okMin && okMax;
    });
  }, [q, categoria, minStock, maxStock]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageSafe = Math.min(page, totalPages);
  const slice = filtered.slice((pageSafe - 1) * perPage, pageSafe * perPage);

  const reset = () => { setQ(""); setCategoria(""); setMinStock(""); setMaxStock(""); setPage(1); };

  return (
    <section className="max-w-7xl mx-auto space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Inventario</h1>
          <p className="text-gray-600">Listado general de insumos.</p>
        </div>
        <Link href="/inventario/agregar" className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 text-sm">Agregar ítem</Link>
      </div>

      {/* Filtros */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <div className="md:col-span-3">
            <label className="block text-xs text-gray-600 mb-1">Buscar (nombre / código / ubicación)</label>
            <input value={q} onChange={(e)=>{setQ(e.target.value); setPage(1);}} placeholder="Ej: Tensiómetro, MED-022…" className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"/>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Categoría</label>
            <select value={categoria} onChange={(e)=>{setCategoria(e.target.value); setPage(1);}} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900">
              <option value="">Todas</option>
              <option value="Equipos">Equipos</option>
              <option value="Insumos">Insumos</option>
              <option value="Medicamentos">Medicamentos</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Stock mín.</label>
            <input type="number" value={minStock} onChange={(e)=>{setMinStock(e.target.value); setPage(1);}} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"/>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Stock máx.</label>
            <input type="number" value={maxStock} onChange={(e)=>{setMaxStock(e.target.value); setPage(1);}} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"/>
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
            <tr className="bg-gray-100 text-gray-700">
              <th className="text-left px-4 py-3 text-xs font-semibold">Código</th>
              <th className="text-left px-4 py-3 text-xs font-semibold">Nombre</th>
              <th className="text-left px-4 py-3 text-xs font-semibold">Categoría</th>
              <th className="text-center px-4 py-3 text-xs font-semibold">Stock</th>
              <th className="text-left px-4 py-3 text-xs font-semibold">U.M.</th>
              <th className="text-left px-4 py-3 text-xs font-semibold">Ubicación</th>
              <th className="text-left px-4 py-3 text-xs font-semibold">Estado</th>
              <th className="text-center px-4 py-3 text-xs font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((r,i)=>(
              <tr key={r.id} className={i%2 ? "bg-white" : "bg-gray-50"}>
                <td className="px-4 py-3 font-medium">{r.codigo}</td>
                <td className="px-4 py-3">{r.nombre}</td>
                <td className="px-4 py-3">{r.categoria}</td>
                <td className="px-4 py-3 text-center">{r.stock}</td>
                <td className="px-4 py-3">{r.um}</td>
                <td className="px-4 py-3">{r.ubicacion}</td>
                <td className="px-4 py-3">{r.estado}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <button className="px-2 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800">Editar</button>
                    <button className="px-2 py-1 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700">Salida</button>
                  </div>
                </td>
              </tr>
            ))}
            {slice.length===0 && (<tr><td colSpan={8} className="px-6 py-8 text-center text-gray-500">Sin resultados.</td></tr>)}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="flex items-center justify-between text-sm">
        <div className="text-gray-600">Página <span className="font-semibold">{pageSafe}</span> de <span className="font-semibold">{totalPages}</span></div>
        <div className="flex items-center gap-2">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={pageSafe===1} className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50">Anterior</button>
          <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={pageSafe===totalPages} className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50">Siguiente</button>
        </div>
      </div>
    </section>
  );
}
