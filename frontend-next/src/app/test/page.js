"use client";
import { useEffect, useState } from "react";

export default function TestPacientes() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const API = process.env.NEXT_PUBLIC_API;
    fetch(`${API}/api/pacientes`)
      .then((res) => res.json())
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="min-h-screen p-6 bg-white text-gray-900 dark:bg-neutral-900 dark:text-neutral-100">
      <h1 className="text-2xl font-bold mb-4">Prueba de conexión con Laravel</h1>

      {error && <p className="text-red-600 dark:text-red-400">Error: {error}</p>}

      <div className="overflow-x-auto">
        <table className="min-w-[600px] border border-gray-300 dark:border-neutral-700">
          <thead>
            <tr className="bg-gray-100 dark:bg-neutral-800">
              <th className="p-2 border border-gray-300 dark:border-neutral-700">#</th>
              <th className="p-2 border border-gray-300 dark:border-neutral-700">Nombre</th>
              <th className="p-2 border border-gray-300 dark:border-neutral-700">Documento</th>
              <th className="p-2 border border-gray-300 dark:border-neutral-700">Tipo Paciente</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.id} className="odd:bg-white even:bg-gray-50 dark:odd:bg-neutral-900 dark:even:bg-neutral-800">
                <td className="p-2 border border-gray-300 dark:border-neutral-700">{p.id}</td>
                <td className="p-2 border border-gray-300 dark:border-neutral-700">
                  {p.persona?.first_name} {p.persona?.last_name}
                </td>
                <td className="p-2 border border-gray-300 dark:border-neutral-700">{p.persona?.document}</td>
                <td className="p-2 border border-gray-300 dark:border-neutral-700">{p.tipo_paciente?.tipo ?? '—'}</td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <pre className="mt-6 p-4 rounded bg-gray-100 dark:bg-neutral-800 text-inherit">
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}
