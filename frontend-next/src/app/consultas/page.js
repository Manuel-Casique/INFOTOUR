import Link from "next/link";

export default function ConsultasHome() {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { t: "Consultas de hoy", v: "—" },
          { t: "Pendientes", v: "—" },
          { t: "Prioritarias", v: "—" },
        ].map((k, i) => (
          <div key={i} className="bg-gray-100 rounded-2xl p-4">
            <div className="text-sm text-gray-500">{k.t}</div>
            <div className="text-3xl font-bold mt-2">{k.v}</div>
          </div>
        ))}
      </div>

      <div className="bg-gray-100 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Acciones rápidas</h3>
          <Link href="/consultas/nueva" className="px-3 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 text-sm">
            Nueva consulta
          </Link>
        </div>
        <p className="text-gray-600 mt-2">Conectaremos estos datos al backend luego.</p>
      </div>
    </div>
  );
}
