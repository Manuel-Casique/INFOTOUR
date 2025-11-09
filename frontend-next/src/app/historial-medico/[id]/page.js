"use client";
import Link from "next/link";

// Simula fetch por id
const MOCK_PAC = {
  1: {
    id: 1,
    nombre: "Juan Pérez",
    ci: "V-12.345.678",
    edad: 40,
    tipo: "Empleado",
    gerencia: "Operaciones",
    departamento: "Mantenimiento",
    email: "juan.perez@empresa.com",
    tel: "0414-1234567",
  },
};
const MOCK_CONSULTAS = [
  { id: "C-101", fecha: "2025-10-28", tipo: "normal", diagnostico: "Migraña" },
  { id: "C-145", fecha: "2025-11-02", tipo: "ocupacional", subtipo: "prevacacional", diagnostico: "—" },
];

export default function HistorialPaciente({ params }) {
  const pid = Number(params.id);
  const p = MOCK_PAC[pid] || {
    id: pid, nombre: "Paciente", ci: "-", edad: "-", tipo: "-", gerencia: "-", departamento: "-", email: "-", tel: "-",
  };

  return (
    <section className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Historial de {p.nombre}</h1>
          <p className="text-gray-600">{p.ci} • {p.edad} años • {p.tipo}</p>
          <p className="text-gray-600">{p.gerencia} / {p.departamento}</p>
          <p className="text-gray-600">{p.email} • {p.tel}</p>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            href={`/consultas/nueva?tipo=normal&paciente=${encodeURIComponent(p.nombre)}&ci=${encodeURIComponent(p.ci)}`}
            className="px-3 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 text-sm text-center"
          >
            Nueva consulta (normal)
          </Link>
          <Link
            href={`/consultas/nueva?tipo=ocupacional&subtipo=prevacacional&paciente=${encodeURIComponent(p.nombre)}&ci=${encodeURIComponent(p.ci)}`}
            className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 text-sm text-center"
          >
            Examen ocupacional
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl border border-gray-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Fecha</th>
              <th className="text-left px-4 py-3">Tipo</th>
              <th className="text-left px-4 py-3">Diagnóstico</th>
              <th className="text-left px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_CONSULTAS.map((c, i) => (
              <tr key={c.id} className={i % 2 ? "bg-white" : "bg-gray-50"}>
                <td className="px-4 py-3 font-medium">{c.id}</td>
                <td className="px-4 py-3">{c.fecha}</td>
                <td className="px-4 py-3 capitalize">
                  {c.tipo === "ocupacional" ? `Ocupacional (${c.subtipo})` : "Normal"}
                </td>
                <td className="px-4 py-3">{c.diagnostico}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 text-xs rounded-lg bg-gray-900 text-white hover:bg-gray-800">Ver</button>
                    <button className="px-2 py-1 text-xs rounded-lg bg-red-600 text-white hover:bg-red-700">PDF</button>
                  </div>
                </td>
              </tr>
            ))}
            {MOCK_CONSULTAS.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Sin consultas registradas.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
