// frontend/src/app/login/page.js
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { loginRequest, meRequest } from "../../lib/api"; // ya maneja CSRF
import { ensureCsrfCookie } from "../../lib/api";        // <-- usaremos esto

function EyeIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" strokeWidth="2" />
    </svg>
  );
}
function EyeOffIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        d="M3 3l18 18M10.58 10.58A3 3 0 0012 15a3 3 0 002.42-4.42M9.88 4.26A10.94 10.94 0 0112 4c7 0 11 7 11 7a21.92 21.92 0 01-3.06 3.94M6.61 6.61A21.79 21.79 0 001 12s4 7 11 7a10.86 10.86 0 004.39-.9" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const nextPath = sp.get("next") || "/";

  const [form, setForm] = useState({ user: "", pass: "", show: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1) Precargar cookie CSRF al entrar al login (reduce 419)
  useEffect(() => {
    ensureCsrfCookie().catch(() => {});
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.user || !form.pass) {
      setError("Ingresa usuario y contraseña.");
      return;
    }

    try {
      setLoading(true);

      // 2) POST /login (api.js ya asegura XSRF-TOKEN y credentials: include)
      const r = await loginRequest({ user: form.user, pass: form.pass });
      if (!r.ok) {
        const data = await r.json().catch(() => ({}));
        throw new Error(data.message || "Error de login");
      }

      // 3) Verificar sesión activa
      const me = await meRequest();
      if (!me.ok) throw new Error("No fue posible obtener la sesión.");

      router.replace(nextPath);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow p-8">
        <div className="text-center mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/LOGO.png" alt="INFOTOUR" className="mx-auto h-16 w-auto mb-2" />
          <h1 className="text-2xl font-semibold text-gray-900">Iniciar sesión</h1>
          <p className="text-sm text-gray-600">Accede al sistema INFOTOUR</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-800 mb-1">Usuario</label>
            <input
              name="user"
              value={form.user}
              onChange={onChange}
              autoComplete="username"
              placeholder="tu.usuario"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-800 mb-1">Contraseña</label>
            <div className="relative">
              <input
                type={form.show ? "text" : "password"}
                name="pass"
                value={form.pass}
                onChange={onChange}
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, show: !f.show }))}
                className="absolute inset-y-0 right-0 px-3 text-gray-500 hover:text-gray-700"
                aria-label={form.show ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {form.show ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60 transition"
          >
            {loading ? "Ingresando…" : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} INFOTOUR
        </p>
      </div>
    </div>
  );
}
