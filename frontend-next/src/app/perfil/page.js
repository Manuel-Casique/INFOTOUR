"use client";

import { useState, useEffect } from "react";
import { apiFetch } from "@/lib/api";
import Swal from "sweetalert2";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-6 ${className}`}>
      {children}
    </div>
  );
}

export default function PerfilPage() {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guardando, setGuardando] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    password_confirmation: "",
  });

  useEffect(() => {
    cargarUsuario();
  }, []);

  const cargarUsuario = async () => {
    try {
      setLoading(true);
      const data = await apiFetch("/api/me");
      setUsuario(data);
      setFormData({
        name: data.name || "",
        username: data.username || "",
        password: "",
        password_confirmation: "",
      });
    } catch (error) {
      console.error("Error cargando usuario:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar contraseñas si se están cambiando
    if (formData.password || formData.password_confirmation) {
      if (formData.password !== formData.password_confirmation) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Las contraseñas no coinciden",
          confirmButtonColor: "#d33",
        });
        return;
      }

      if (formData.password.length < 6) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "La contraseña debe tener al menos 6 caracteres",
          confirmButtonColor: "#d33",
        });
        return;
      }
    }

    try {
      setGuardando(true);

      // Preparar datos a enviar (solo los que cambiaron)
      const dataToSend = {};
      
      if (formData.name !== usuario.name) {
        dataToSend.name = formData.name;
      }
      
      if (formData.username !== usuario.username) {
        dataToSend.username = formData.username;
      }
      
      if (formData.password) {
        dataToSend.password = formData.password;
      }

      // Si no hay cambios
      if (Object.keys(dataToSend).length === 0) {
        Swal.fire({
          icon: "info",
          title: "Sin cambios",
          text: "No se detectaron cambios en el perfil",
          confirmButtonColor: "#3085d6",
        });
        return;
      }

      const result = await apiFetch("/api/perfil", {
        method: "PUT",
        body: JSON.stringify(dataToSend),
      });

      Swal.fire({
        icon: "success",
        title: "¡Perfil actualizado!",
        text: result.message,
        confirmButtonColor: "#3085d6",
      });

      // Limpiar campos de contraseña
      setFormData((prev) => ({
        ...prev,
        password: "",
        password_confirmation: "",
      }));

      // Recargar datos del usuario
      cargarUsuario();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo actualizar el perfil",
        confirmButtonColor: "#d33",
      });
    } finally {
      setGuardando(false);
    }
  };

  if (loading) {
    return (
      <section className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Mi Perfil</h1>
        <Card>
          <p className="text-gray-600 text-center py-8">Cargando...</p>
        </Card>
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Mi Perfil</h1>
        <p className="text-gray-600">Actualiza tu información personal</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información Actual */}
          <div className="pb-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Información Actual</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Rol:</span>
                <p className="font-medium text-gray-800">
                  {usuario?.role_id === 1 ? "Administrador" : "Usuario"}
                </p>
              </div>
              <div>
              </div>
            </div>
          </div>

          {/* Nombre Completo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre Completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej: Juan Pérez"
            />
          </div>

          {/* Nombre de Usuario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de Usuario
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Ej: jperez"
            />
            <p className="text-xs text-gray-500 mt-1">
              Este será tu nombre de usuario para iniciar sesión
            </p>
          </div>

          {/* Cambiar Contraseña */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-md font-semibold text-gray-800 mb-3">Cambiar Contraseña</h3>
            <p className="text-sm text-gray-600 mb-4">
              Deja estos campos vacíos si no deseas cambiar tu contraseña
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nueva Contraseña
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar Nueva Contraseña
                </label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Repite la contraseña"
                />
              </div>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={guardando}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium"
            >
              {guardando ? "Guardando..." : "Guardar Cambios"}
            </button>
            <button
              type="button"
              onClick={cargarUsuario}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
            >
              Cancelar
            </button>
          </div>
        </form>
      </Card>

      {/* Nota de Seguridad */}
      <Card className="bg-yellow-50 border-yellow-200">
        <div className="flex gap-3">
          <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <h4 className="font-semibold text-yellow-800 mb-1">Nota de Seguridad</h4>
            <p className="text-sm text-yellow-700">
              Tu rol de usuario no puede ser modificado desde esta pantalla. Si necesitas cambiar permisos, contacta al administrador del sistema.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
}
