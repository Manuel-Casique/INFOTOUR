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

export default function SoportePage() {
  const [respaldos, setRespaldos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creandoRespaldo, setCreandoRespaldo] = useState(false);

  useEffect(() => {
    cargarRespaldos();
  }, []);

  const cargarRespaldos = async () => {
    try {
      setLoading(true);
      const data = await apiFetch("/api/soporte/respaldos");
      setRespaldos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando respaldos:", error);
    } finally {
      setLoading(false);
    }
  };

  const crearRespaldo = async () => {
    try {
      setCreandoRespaldo(true);
      
      const result = await Swal.fire({
        title: "¿Crear respaldo?",
        text: "Se creará un respaldo completo de la base de datos",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, crear",
        cancelButtonText: "Cancelar",
      });

      if (!result.isConfirmed) return;

      const data = await apiFetch("/api/soporte/respaldo", {
        method: "POST",
      });

      if (data.success) {
        Swal.fire({
          icon: "success",
          title: "¡Respaldo creado!",
          text: `Archivo: ${data.filename}`,
          confirmButtonColor: "#3085d6",
        });
        cargarRespaldos();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo crear el respaldo",
        confirmButtonColor: "#d33",
      });
    } finally {
      setCreandoRespaldo(false);
    }
  };

  const descargarRespaldo = (filename) => {
    const token = localStorage.getItem("token");
    const url = `${process.env.NEXT_PUBLIC_API}/api/soporte/respaldos/${filename}`;
    
    // Crear un enlace temporal para descargar
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    link.style.display = "none";
    
    // Agregar headers de autorización
    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo descargar el archivo",
          confirmButtonColor: "#d33",
        });
      });
  };

  const descargarManual = () => {
    // Crear enlace para descargar el PDF del manual
    const link = document.createElement("a");
    link.href = "/docs/manual_usuario.pdf";
    link.download = "Manual_Usuario_INFOTOUR.pdf";
    link.click();
    
    Swal.fire({
      icon: "info",
      title: "Descargando manual",
      text: "El manual de usuario se está descargando...",
      timer: 2000,
      showConfirmButton: false,
    });
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <section className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Soporte</h1>
        <p className="text-gray-600">Respaldos de base de datos y documentación</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Respaldos de Base de Datos */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Respaldos de Base de Datos</h2>
            <button
              onClick={crearRespaldo}
              disabled={creandoRespaldo}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center gap-2"
            >
              {creandoRespaldo ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creando...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Crear Respaldo
                </>
              )}
            </button>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {loading ? (
              <p className="text-gray-500 text-center py-4">Cargando respaldos...</p>
            ) : respaldos.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No hay respaldos disponibles</p>
            ) : (
              respaldos.map((respaldo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{respaldo.filename}</p>
                    <p className="text-xs text-gray-500">
                      {respaldo.date} • {formatBytes(respaldo.size)}
                    </p>
                  </div>
                  <button
                    onClick={() => descargarRespaldo(respaldo.filename)}
                    className="ml-4 px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    Descargar
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Documentación */}
        <Card>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Documentación</h2>
          
          <div className="space-y-4">
            {/* Manual de Usuario */}
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer" onClick={descargarManual}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">Manual de Usuario</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Guía completa para utilizar el sistema INFOTOUR
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Formato: PDF</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Descargar
                </button>
              </div>
            </div>

            {/* Información del Sistema */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Información del Sistema</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Versión:</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Última actualización:</span>
                  <span className="font-medium">Noviembre 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Desarrollado por:</span>
                  <span className="font-medium">Manuel Casique</span>
                </div>
              </div>
            </div>

            {/* Soporte Técnico */}
            <div className="border border-gray-200 rounded-lg p-4 bg-blue-50">
              <h3 className="font-semibold text-gray-800 mb-2">Soporte Técnico</h3>
              <p className="text-sm text-gray-600 mb-3">
                ¿Necesitas ayuda? Contáctanos:
              </p>
              <div className="space-y-1 text-sm">
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span> soporte@infotour.com
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Teléfono:</span> +58 (123) 456-7890
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
