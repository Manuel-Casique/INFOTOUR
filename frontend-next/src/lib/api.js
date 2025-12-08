// src/lib/api.js
import { getToken, clearToken } from "./auth";
import { loadingEmitter } from "./loadingEmitter";

// Ej: NEXT_PUBLIC_API = "http://127.0.0.1:8000"
const RAW_API = process.env.NEXT_PUBLIC_API ?? "http://127.0.0.1:8000";
const API = RAW_API.replace(/\/+$/, "");

// -------------------------------------
// Función base genérica para la API
// -------------------------------------
export async function apiFetch(path, opts = {}) {
  const token = getToken?.();

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(opts.headers || {}),
  };

  const safePath = path.startsWith("/") ? path : `/${path}`;
  const url = `${API}${safePath}`;

  console.log("apiFetch →", url, opts);

  // Emitir evento de inicio de carga si no se especifica lo contrario
  if (!opts.skipLoading) {
    loadingEmitter.emit(true);
  }

  let res;
  try {
    res = await fetch(url, {
      ...opts,
      headers,
      cache: "no-store",
    });
  } catch (e) {
    console.error("Error de red llamando a", url, e);
    throw new Error("No se pudo conectar con el servidor. Verifica tu conexión.");
  } finally {
    // Emitir evento de fin de carga
    if (!opts.skipLoading) {
      loadingEmitter.emit(false);
    }
  }

  const ct = res.headers.get("content-type") || "";
  const data = ct.includes("application/json")
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    // Manejo específico de errores
    if (res.status === 401) {
      // Token inválido o expirado
      clearToken();
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
      throw new Error('Sesión expirada. Por favor, inicia sesión nuevamente.');
    }

    if (res.status === 422) {
      // Error de validación
      const errors = data?.errors || data?.message;
      throw new Error(errors || 'Error de validación');
    }

    if (res.status === 404) {
      throw new Error('Recurso no encontrado');
    }

    if (res.status === 403) {
      throw new Error('No tienes permisos para realizar esta acción');
    }

    if (res.status >= 500) {
      throw new Error('Error del servidor. Intenta nuevamente más tarde.');
    }

    const msg =
      (data && (data.message || data.error)) ||
      `Error HTTP ${res.status}`;

    throw new Error(msg);
  }

  return data;
}

// =========================
// 🔐 AUTENTICACIÓN
// =========================

export const login = (username, password) =>
  apiFetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const me = () => apiFetch("/api/me");

export const logout = () =>
  apiFetch("/api/logout", {
    method: "POST",
  });

// =========================
// 👥 PACIENTES
// =========================

export const getPacientes = (page = 1, filters = {}) => {
  const params = new URLSearchParams();
  params.set('page', page);
  
  // Agregar filtros si existen
  if (filters.q) params.set('q', filters.q);
  if (filters.tipo_paciente) params.set('tipo_paciente', filters.tipo_paciente);
  if (filters.tipo_documento) params.set('tipo_documento', filters.tipo_documento);
  if (filters.genero) params.set('genero', filters.genero);
  if (filters.edad_min) params.set('edad_min', filters.edad_min);
  if (filters.edad_max) params.set('edad_max', filters.edad_max);
  
  return apiFetch(`/api/pacientes?${params.toString()}`);
};


export const getPaciente = (id) =>
  apiFetch(`/api/pacientes/${id}`);

export const getPacienteSelect = () =>
  apiFetch("/api/pacientes/select");

export const createPaciente = (body) =>
  apiFetch("/api/pacientes", {
    method: "POST",
    body: JSON.stringify(body),
  });

// =========================
// 📄 TIPOS DE DOCUMENTO
// =========================

export const getTiposDocumento = () =>
  apiFetch("/api/tipos-documento");

// =========================
// 🩺 CHEQUEOS
// =========================

// GET /api/chequeos?paciente_id=&page=&filtros...
export const getChequeos = ({ pacienteId = null, page = 1, filters = {} } = {}) => {
  const params = new URLSearchParams();

  if (pacienteId) {
    params.set("paciente_id", pacienteId);
  }

  if (page) {
    params.set("page", page);
  }

  // Agregar filtros si existen
  if (filters.q) params.set("q", filters.q);
  if (filters.tipo_paciente) params.set("tipo_paciente", filters.tipo_paciente);
  if (filters.tipo_documento) params.set("tipo_documento", filters.tipo_documento);
  if (filters.tipo_chequeo) params.set("tipo_chequeo", filters.tipo_chequeo);
  if (filters.fecha_desde) params.set("fecha_desde", filters.fecha_desde);
  if (filters.fecha_hasta) params.set("fecha_hasta", filters.fecha_hasta);

  const qs = params.toString() ? `?${params.toString()}` : "";

  return apiFetch(`/api/chequeos${qs}`);
};


export const getChequeo = (id) =>
  apiFetch(`/api/chequeos/${id}`);

export const createChequeo = (body) =>
  apiFetch("/api/chequeos", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const getHistorialPaciente = (id, page = 1) =>
  apiFetch(`/api/pacientes/${id}/historial?page=${page}`);


// PUT /api/chequeos/{id}
export const updateChequeo = (id, body) =>
  apiFetch(`/api/chequeos/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });


// =========================
// 💊 INSUMOS
// =========================

export const getInsumos = ({ q = "", page = 1 } = {}) => {
  const params = new URLSearchParams();
  if (q) params.append("q", q);
  if (page) params.append("page", page);

  const qs = params.toString();
  return apiFetch(`/api/insumos${qs ? `?${qs}` : ""}`);
};

export const getInsumo = (id) =>
  apiFetch(`/api/insumos/${id}`);

export const createInsumo = (body) =>
  apiFetch("/api/insumos", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateInsumo = (id, body) =>
  apiFetch(`/api/insumos/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteInsumo = (id) =>
  apiFetch(`/api/insumos/${id}`, {
    method: "DELETE",
  });

  // GET /api/insumos/all → lista simple para combos
export const getInsumosAll = () => apiFetch("/api/insumos/all");

// =========================
// 📦 MOVIMIENTOS DE INSUMOS
// =========================

export const getMovimientosInsumos = (page = 1) =>
  apiFetch(`/api/movimientos-insumos?page=${page}`);

export const getMovimientosPorInsumo = (insumoId, page = 1) =>
  apiFetch(`/api/movimientos-insumos/insumo/${insumoId}?page=${page}`);



// =========================
// 🏢 DEPARTAMENTOS
// =========================

export const getDepartamentos = () => apiFetch("/api/departamentos");


// =========================
// 📊 REPORTES
// =========================

export const getReporteMorbilidad = (params) => {
  const qs = new URLSearchParams(params).toString();
  return apiFetch(`/api/reportes/morbilidad?${qs}`);
};

export const getEstadisticas = (dias = 30) =>
  apiFetch(`/api/reportes/estadisticas?dias=${dias}`);



export const getReporteInsumos = ({ desde, hasta }) =>
  apiFetch(
    `/api/reportes/insumos?desde=${encodeURIComponent(
      desde
    )}&hasta=${encodeURIComponent(hasta)}`
  );
