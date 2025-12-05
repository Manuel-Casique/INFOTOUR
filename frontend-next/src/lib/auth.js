// src/lib/auth.js
const KEY = "infotour_token";

// Leer token (solo en navegador)
export const getToken = () =>
  typeof window === "undefined" ? null : localStorage.getItem(KEY);

// Guardar token
export const setToken = (t) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, t);
};

// Borrar token
export const clearToken = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
};
