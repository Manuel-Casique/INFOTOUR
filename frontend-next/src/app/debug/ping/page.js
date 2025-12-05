"use client";

import { useEffect, useState } from "react";

export default function DebugPingPage() {
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    const API = process.env.NEXT_PUBLIC_API;

    async function test() {
      setErr("");
      setResult(null);

      try {
        const url = `${API}/api/ping`;
        console.log("Probando PING →", url);

        const res = await fetch(url, { cache: "no-store" });
        const ct = res.headers.get("content-type") || "";
        const data = ct.includes("application/json")
          ? await res.json().catch(() => null)
          : await res.text().catch(() => null);

        if (!res.ok) {
          setErr(`HTTP ${res.status} - ${JSON.stringify(data)}`);
        } else {
          setResult(data);
        }
      } catch (e) {
        console.error("Error en ping:", e);
        setErr(e.message || "Error desconocido");
      }
    }

    test();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-lg w-full bg-white rounded-xl shadow p-6 border border-gray-200">
        <h1 className="text-xl font-bold text-gray-800 mb-4">
          Debug: PING API
        </h1>

        <p className="text-sm text-gray-600 mb-4">
          Probando conexión a <code className="font-mono">NEXT_PUBLIC_API/api/ping</code>
        </p>

        {err && (
          <div className="mb-4 text-sm text-red-700 bg-red-100 border border-red-300 rounded-md px-3 py-2">
            Error: {err}
          </div>
        )}

        {result && (
          <pre className="text-xs bg-gray-900 text-gray-100 rounded-md p-3 overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        )}

        {!err && !result && (
          <p className="text-sm text-gray-500">Cargando…</p>
        )}
      </div>
    </main>
  );
}
