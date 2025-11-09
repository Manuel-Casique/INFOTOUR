// src/components/Sidebar.jsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { useUser } from "../hooks/useUser"; // ← NUEVO IMPORT
/* ICONOS (tus mismos SVGs) */

const IconHome = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>;
const IconConsultas = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>;
const IconHistorial = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>;
const IconInventario = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>;
const IconReportes = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>;
const IconSoporte = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 0A9 9 0 0112 15a9 9 0 01-4.95-1.464M12 17a5 5 0 01-5-5h-2a7 7 0 007 7v-2zm0-10a5 5 0 015 5h2a7 7 0 00-7-7v2zm0 0h.01"/></svg>;
const IconConfig = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;
const IconCerrar = () => <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>;
const IconArrow = () => <svg className="w-4 h-4 transition-transform duration-200 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>;
const IconNueva = () => <svg className="w-4 h-4 flex-shrink-0 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
const IconListado = () => <svg className="w-4 h-4 flex-shrink-0 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>;

const baseItem = "flex items-center p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200";

export default function Sidebar() {
  const { user, loading } = useUser(); // ← USA EL HOOK
  const [consultasOpen, setConsultasOpen] = useState(false);
  const [inventarioOpen, setInventarioOpen] = useState(false);

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-gray-200 text-gray-800 flex flex-col shadow-lg z-20">
      {/* Top: user */}
      <div className="p-4 border-b border-gray-300 flex-shrink-0">
        {loading ? (
          <p className="text-sm text-gray-600">Cargando…</p>
        ) : user ? (
          <>
            <p className="text-lg font-semibold">
              Hola, <span className="text-red-600">{user.nombre || user.username}</span>
            </p>
            <p className="text-sm text-gray-600">Rol: {user.rol || "—"}</p>
          </>
        ) : (
          <>
            <p className="text-lg font-semibold">
              Hola, <span className="text-red-600">Invitado</span>
            </p>
            <p className="text-sm text-gray-600">Rol: —</p>
          </>
        )}
      </div>

      {/* Middle: nav */}
      <nav className="flex-grow overflow-y-auto p-4">
        <ul>
          <li className="mb-2">
            <Link href="/" className={baseItem}>
              <IconHome /><span>Inicio</span>
            </Link>
          </li>

          <li className="mb-2">
            <button
              onClick={() => setConsultasOpen(!consultasOpen)}
              className="w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200"
            >
              <div className="flex items-center">
                <IconConsultas /><span>Consultas</span>
              </div>
              <div className={`${consultasOpen ? "rotate-180" : ""}`}><IconArrow /></div>
            </button>
            <ul className={`ml-6 my-0 py-0 px-2 bg-gray-200 rounded-lg transition-all duration-300 overflow-hidden ${consultasOpen ? "max-h-screen" : "max-h-0"}`}>
              <li>
                <Link href="/consultas/nueva" className="flex items-center p-2 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200">
                  <IconNueva /><span>Nueva Consulta</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="mb-2">
            <Link href="/historial-medico" className={baseItem}>
              <IconHistorial /><span>Historial Médico</span>
            </Link>
          </li>

          <li className="mb-2">
            <button
              onClick={() => setInventarioOpen(!inventarioOpen)}
              className="w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200"
            >
              <div className="flex items-center">
                <IconInventario /><span>Inventario</span>
              </div>
              <div className={`${inventarioOpen ? "rotate-180" : ""}`}><IconArrow /></div>
            </button>
            <ul className={`ml-6 my-0 py-0 px-2 bg-gray-200 rounded-lg transition-all duration-300 overflow-hidden ${inventarioOpen ? "max-h-screen" : "max-h-0"}`}>
              <li>
                <Link href="/inventario/listado" className="flex items-center p-2 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200">
                  <IconListado /><span>Listado de Inventario</span>
                </Link>
              </li>
              <li className="mt-1">
                <Link href="/inventario/agregar" className="flex items-center p-2 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-200">
                  <IconNueva /><span>Agregar al Inventario</span>
                </Link>
              </li>
            </ul>
          </li>

          <li className="mb-2">
            <Link href="/reportes" className={baseItem}>
              <IconReportes /><span>Reportes</span>
            </Link>
          </li>

          <li className="mb-2">
            <Link href="/soporte" className={baseItem}>
              <IconSoporte /><span>Soporte</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-gray-300 flex-shrink-0">
        <ul>
          <li className="mb-2">
            <Link href="/perfil" className={baseItem}>
              <IconConfig /><span>Configuración de Perfil</span>
            </Link>
          </li>
          <li>
            <Link href="/logout" className="flex items-center p-3 text-red-600 hover:bg-gray-300 rounded-lg transition duration-200">
              <IconCerrar /><span>Cerrar Sesión</span>
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}