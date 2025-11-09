"use client";

import { useEffect, useState, useCallback } from "react";

const API_URL = "http://localhost:8000";

export function useUser() {
  const [user, setUser] = useState(null);   // { id, username, nombre, rol }
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const fetchMe = useCallback(async () => {
    try {
      setLoading(true);
      setErr("");

      const r = await fetch(`${API_URL}/api/me`, {
        credentials: "include",       // envía la cookie de sesión
        cache: "no-store",            // evita respuestas cacheadas
        headers: { Accept: "application/json" },
      });

      if (r.status === 401) {
        setUser(null);
        return;
      }

      const data = await r.json().catch(() => null);

      if (!r.ok) {
        throw new Error((data && data.message) || "Error al obtener sesión");
      }

      setUser(data);
      // Debug opcional en consola del navegador
      if (typeof window !== "undefined") {
        window.__userDebug = data;
      }
    } catch (e) {
      setErr(e.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMe(); }, [fetchMe]);

  return { user, loading, error: err, refresh: fetchMe };
}
