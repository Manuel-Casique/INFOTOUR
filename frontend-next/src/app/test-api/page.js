"use client";
import { useState } from "react";

export default function TestApiPage() {
  const [log, setLog] = useState("");

  const callPing = async () => {
    setLog("Llamando /api/ping…");
    try {
      const r = await fetch("http://localhost:8000/api/ping", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const text = await r.text();
      setLog(`Status: ${r.status}\nBody: ${text}`);
    } catch (e) {
      setLog(`Error: ${e.message}`);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Test API</h1>
      <button
        onClick={callPing}
        className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-gray-800"
      >
        Probar /api/ping
      </button>
      <pre className="mt-4 p-3 bg-gray-100 rounded">{log}</pre>
    </div>
  );
}
