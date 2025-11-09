"use client";
import { useState } from "react";
import Link from "next/link";

/**
 * Soporte:
 * - Botón para solicitar respaldo de la BD
 * - Acceso a manuales de usuario (PDF/links)
 * (Las acciones llaman luego a tu backend)
 */

export default function SoportePage() {
  const [loading, setLoading] = useState(false);

  const respaldar = async () => {
    try {
      setLoading(true);
      // Llama a tu endpoint Laravel que genera y devuelve el backup
      // Ej: const res = await fetch("/api/backup", { method: "POST" });
      // if (!res.ok) throw new Error("Error al respaldar");
      // const blob = await res.blob(); // y descargas

      alert("Respaldo solicitado (pendiente de backend).");
    } catch (e) {
      alert("No se pudo completar el respaldo.");
    } finally {
      setLoading(false);
    }
  };

  const manuales = [
    { titulo: "Manual del Operador — Consultas", href: "/manuales/ManualConsultas.pdf" },
    { titulo: "Manual — Examen Ocupacional", href: "/manuales/ManualOcupacional.pdf" },
    { titulo: "Manual — Inventario", href: "/manuales/ManualInventario.pdf" },
    { titulo: "Guía rápida — Reportes", href: "/manuales/GuiaReportes.pdf" },
  ];

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Soporte</h1>
        <p className="text-gray-600">Herramientas de respaldo y manuales de usuario.</p>
      </div>

      {/* Card: Respaldo de BD */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Respaldo de Base de Datos</h2>
          <p className="text-gray-600 text-sm">Genera un respaldo completo de la información del sistema.</p>
        </div>
        <button
          onClick={respaldar}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {loading ? "Respaldando…" : "Respaldar ahora"}
        </button>
      </div>

      {/* Card: Manuales */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-3">Manuales de Usuario</h2>
        <ul className="space-y-2">
          {manuales.map((m, i) => (
            <li key={i} className="flex items-center justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-800">{m.titulo}</span>
              {/* Coloca los PDFs dentro de /public/manuales/... */}
              <Link
                href={m.href}
                target="_blank"
                className="text-sm px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Abrir
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          Sube los PDF a <code>/public/manuales/</code> para que estén disponibles.
        </p>
      </div>
    </section>
  );
}
