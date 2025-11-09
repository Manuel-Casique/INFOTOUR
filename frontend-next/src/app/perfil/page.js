"use client";
import { useEffect, useState } from "react";

/**
 * Configuración de Perfil
 * - Edita nombre, usuario, email, teléfono
 * - Cambia contraseña (actual / nueva / confirmar)
 * - (Opcional) avatar
 * 
 * TODO integrar con backend:
 *  - GET  /me                -> precargar datos
 *  - PUT  /me                -> actualizar perfil
 *  - PUT  /me/password       -> cambiar contraseña
 */

export default function PerfilPage() {
  // Datos del usuario (mock inicial; luego se hace fetch a /me)
  const [loading, setLoading] = useState(true);
  const [perfil, setPerfil] = useState({
    nombre: "",
    usuario: "",
    email: "",
    telefono: "",
    avatarUrl: "", // opcional
    rol: "Administrador", // solo lectura en UI
  });

  // Password form (se envía por separado)
  const [pwd, setPwd] = useState({
    actual: "",
    nueva: "",
    confirmar: "",
  });

  useEffect(() => {
    // Simula carga inicial (reemplazar por fetch a backend)
    setTimeout(() => {
      setPerfil({
        nombre: "Nombre Apellido",
        usuario: "usuario.demo",
        email: "usuario@empresa.com",
        telefono: "0414-0000000",
        avatarUrl: "",
        rol: "Administrador",
      });
      setLoading(false);
    }, 200);
  }, []);

  const onChangePerfil = (e) =>
    setPerfil({ ...perfil, [e.target.name]: e.target.value });

  const onSubmitPerfil = async (e) => {
    e.preventDefault();
    // Ejemplo de validaciones simples
    if (!perfil.nombre.trim()) return alert("El nombre es requerido.");
    if (!perfil.usuario.trim()) return alert("El usuario es requerido.");
    if (!perfil.email.trim()) return alert("El email es requerido.");

    // TODO: fetch PUT /me con { nombre, usuario, email, telefono, avatar(optional) }
    console.log("ACTUALIZAR PERFIL ->", perfil);
    alert("Perfil actualizado (pendiente de backend).");
  };

  const onSubmitPassword = async (e) => {
    e.preventDefault();
    if (!pwd.actual || !pwd.nueva || !pwd.confirmar)
      return alert("Completa todos los campos de contraseña.");
    if (pwd.nueva.length < 8)
      return alert("La nueva contraseña debe tener al menos 8 caracteres.");
    if (pwd.nueva !== pwd.confirmar)
      return alert("La confirmación no coincide.");

    // TODO: fetch PUT /me/password con { actual, nueva }
    console.log("CAMBIO PASSWORD ->", { ...pwd, confirmar: undefined });
    alert("Contraseña actualizada (pendiente de backend).");
    setPwd({ actual: "", nueva: "", confirmar: "" });
  };

  const onAvatarSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Vista previa local (opcional). Luego subirás a backend o S3.
    const url = URL.createObjectURL(file);
    setPerfil((p) => ({ ...p, avatarUrl: url }));
    // TODO: subir archivo (FormData) a /me/avatar si corresponde
  };

  if (loading) {
    return (
      <section className="max-w-4xl mx-auto">
        <p className="text-gray-600">Cargando…</p>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Configuración de Perfil</h1>
        <p className="text-gray-600">Actualiza tus datos personales y credenciales de acceso.</p>
      </div>

      {/* Tarjeta: Datos personales */}
      <form onSubmit={onSubmitPerfil} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Datos personales</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Nombre completo *</label>
            <input
              name="nombre"
              value={perfil.nombre}
              onChange={onChangePerfil}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Usuario *</label>
            <input
              name="usuario"
              value={perfil.usuario}
              onChange={onChangePerfil}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="usuario.sistema"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              name="email"
              value={perfil.email}
              onChange={onChangePerfil}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="correo@empresa.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Rol</label>
            <input
              value={perfil.rol}
              disabled
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-600"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="reset"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800"
          >
            Guardar cambios
          </button>
        </div>
      </form>

      {/* Tarjeta: Seguridad (cambiar contraseña) */}
      <form onSubmit={onSubmitPassword} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Seguridad</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Contraseña actual *</label>
            <input
              type="password"
              value={pwd.actual}
              onChange={(e) => setPwd({ ...pwd, actual: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Nueva contraseña *</label>
            <input
              type="password"
              value={pwd.nueva}
              onChange={(e) => setPwd({ ...pwd, nueva: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Mín. 8 caracteres"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Confirmar nueva *</label>
            <input
              type="password"
              value={pwd.confirmar}
              onChange={(e) => setPwd({ ...pwd, confirmar: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
              placeholder="Repite la nueva"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="reset"
            onClick={() => setPwd({ actual: "", nueva: "", confirmar: "" })}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Limpiar
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Actualizar contraseña
          </button>
        </div>

        <p className="text-xs text-gray-500">
          Consejo: usa al menos 8 caracteres, combina mayúsculas, minúsculas, números y símbolos.
        </p>
      </form>
    </section>
  );
}
