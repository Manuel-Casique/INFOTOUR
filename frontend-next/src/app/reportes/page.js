"use client";
import { useMemo, useState } from "react";

/**
 * Reportes — Morbilidad + Insumos consumidos
 * - Rango de fechas simple (desde/hasta) + presets
 * - Exportar: PDF e Imagen (conectar a backend)
 * - Datos MOCK mientras conectas a Laravel
 */

export default function ReportesPage() {
  // --- fechas ---
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  // --- resultados (mock hasta conectar) ---
  const [res, setRes] = useState(null); // métricas de morbilidad
  const [insumos, setInsumos] = useState([]); // insumos consumidos

  // Texto rango para encabezado
  const rangoTexto = useMemo(() => {
    if (!desde && !hasta) return "—";
    if (desde && hasta) return `${desde} al ${hasta}`;
    if (desde) return `Desde ${desde}`;
    return `Hasta ${hasta}`;
  }, [desde, hasta]);

  // Presets de fechas
  const hoy = () => {
    const d = new Date();
    const iso = d.toISOString().slice(0, 10);
    setDesde(iso); setHasta(iso);
  };
  const semana = () => {
    const d = new Date();
    const day = d.getDay() || 7; // lunes=1..domingo=7
    const first = new Date(d); first.setDate(d.getDate() - (day - 1));
    const last = new Date(first); last.setDate(first.getDate() + 6);
    setDesde(first.toISOString().slice(0,10));
    setHasta(last.toISOString().slice(0,10));
  };
  const mesActual = () => {
    const d = new Date();
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    const last  = new Date(d.getFullYear(), d.getMonth()+1, 0);
    setDesde(first.toISOString().slice(0,10));
    setHasta(last.toISOString().slice(0,10));
  };

  // Generar (simulado)
  const generar = () => {
    if (!desde || !hasta) {
      alert("Selecciona un rango válido (Desde y Hasta).");
      return;
    }
    // Aquí llamarás a tu endpoint Laravel con {desde, hasta}
    // Ej: GET /reportes/morbilidad?desde=YYYY-MM-DD&hasta=YYYY-MM-DD
    const mockMorb = {
      total: 301,
      femenino: 159,
      masculino: 142,
      huesped: 39,
      empleados: 206,
      externos: 6,
      pasantes: 54,
      realizadoPor: "Dra. (responsable)",
      fechaEmision: new Date().toISOString().slice(0,10),
    };
    const mockInsumos = [
      { codigo: "MED-022", nombre: "Paracetamol 500mg", categoria: "Medicamentos", cantidad: 48, um: "tabs" },
      { codigo: "INS-010", nombre: "Guantes Nitrilo M", categoria: "Insumos", cantidad: 60, um: "pares" },
      { codigo: "INS-011", nombre: "Jeringas 5ml", categoria: "Insumos", cantidad: 25, um: "unid" },
    ];
    setRes(mockMorb);
    setInsumos(mockInsumos);
  };

  // Exportar
  const exportPDF = () => {
    // Ej: abrir /reportes/morbilidad/pdf?desde=...&hasta=...
    alert("Exportar PDF (conectar al backend).");
  };
  const exportIMG = () => {
    // Puedes usar html2canvas en frontend o generar imagen en backend
    alert("Exportar Imagen (conectar al backend).");
  };

  return (
    <section className="max-w-6xl mx-auto space-y-5">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Reportes</h1>
        <p className="text-gray-600">Morbilidad e Insumos consumidos por rango de fechas.</p>
      </div>

      {/* Filtros súper simples */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Desde</label>
            <input
              type="date"
              value={desde}
              onChange={(e)=>setDesde(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Hasta</label>
            <input
              type="date"
              value={hasta}
              onChange={(e)=>setHasta(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2"
            />
          </div>
          <div className="flex items-end gap-2 md:col-span-3">
            <button onClick={hoy} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm">Hoy</button>
            <button onClick={semana} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm">Esta semana</button>
            <button onClick={mesActual} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm">Este mes</button>
            <div className="ml-auto">
              <button onClick={generar} className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800">Generar</button>
            </div>
          </div>
        </div>
      </div>

      {/* Vista estilo planilla */}
      <div id="reporte-wrapper" className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
        {/* Encabezado */}
        <div className="text-center space-y-0.5">
          <h3 className="text-lg font-semibold">VENETUR</h3>
          <p className="text-gray-700 font-medium">MORBILIDAD — SERVICIO MÉDICO</p>
          <p className="text-gray-600">{rangoTexto !== "—" ? rangoTexto : "Selecciona un rango y haz clic en Generar"}</p>
        </div>

        {/* Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Metric label="TOTAL DE PACIENTES" value={res?.total} bold />
          <Metric label="FEMENINO" value={res?.femenino} />
          <Metric label="MASCULINO" value={res?.masculino} />
          <Metric label="HUÉSPED" value={res?.huesped} />
          <Metric label="EMPLEADOS" value={res?.empleados} />
          <Metric label="EXTERNOS" value={res?.externos} />
          <Metric label="PASANTES" value={res?.pasantes} />
        </div>

        {/* Insumos consumidos */}
        <div className="space-y-2">
          <h4 className="text-lg font-semibold text-gray-800">Insumos consumidos</h4>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="text-left px-4 py-3 text-xs font-semibold">Código</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold">Nombre</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold">Categoría</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold">Cantidad</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold">U.M.</th>
                </tr>
              </thead>
              <tbody>
                {insumos.length > 0 ? insumos.map((i, idx) => (
                  <tr key={idx} className={idx % 2 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 font-medium">{i.codigo}</td>
                    <td className="px-4 py-3">{i.nombre}</td>
                    <td className="px-4 py-3">{i.categoria}</td>
                    <td className="px-4 py-3 text-center">{i.cantidad}</td>
                    <td className="px-4 py-3">{i.um}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="px-6 py-6 text-center text-gray-500">Sin datos. Genera el reporte.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Firmas / emisión */}
        <div className="flex items-center justify-between text-sm text-gray-700">
          <div>
            <p><span className="font-medium">REALIZADO POR:</span> {res?.realizadoPor || "—"}</p>
            <p><span className="font-medium">FIRMA / SELLO:</span> __________________________</p>
          </div>
          <div>
            <p><span className="font-medium">FECHA DE EMISIÓN:</span> {res?.fechaEmision || "—"}</p>
          </div>
        </div>

        {/* Exportar */}
        <div className="flex items-center justify-end gap-2">
          <button onClick={exportPDF} className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 text-sm">Exportar PDF</button>
          <button onClick={exportIMG} className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm">Exportar Imagen</button>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, bold = false }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 text-center">
      <div className="text-xs text-gray-500">{label}</div>
      <div className={`mt-1 ${bold ? "text-3xl font-extrabold" : "text-2xl font-bold"} text-gray-800`}>
        {value ?? "—"}
      </div>
    </div>
  );
}
