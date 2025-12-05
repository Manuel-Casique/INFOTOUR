// src/components/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useCallback, useEffect, useMemo } from "react";
import { useUser } from "../hooks/useUser";
import { logout } from "@/lib/api";
import { clearToken } from "@/lib/auth";

/* ICONOS PRINCIPALES */
const IconHome = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

const IconConsultas = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
    />
  </svg>
);

const IconHistorial = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M12 8v4l3 3m6-3a9 9 0 11-9-9 9 9 0 019 9z"
    />
  </svg>
);

const IconInventario = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M3 7l9-4 9 4-9 4-9-4zm0 6l9 4 9-4M3 7v10l9 4 9-4V7"
    />
  </svg>
);

const IconReportes = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M9 17v-6a2 2 0 012-2h8m-4 8V9a2 2 0 00-2-2H5m0 0v10a2 2 0 002 2h6"
    />
  </svg>
);

const IconSoporte = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M18.364 5.636A9 9 0 105.636 18.364 9 9 0 0018.364 5.636z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M9.88 9a3 3 0 014.24 0c.78.78.88 2.01.24 2.91-.46.68-1.12 1.02-1.62 1.59-.3.33-.51.72-.62 1.15M12 17h.01"
    />
  </svg>
);

const IconConfig = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const IconCerrar = () => (
  <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);

const IconArrow = ({ open }) => (
  <svg
    className={`w-4 h-4 ml-auto transition-transform duration-200 flex-shrink-0 ${open ? "rotate-180" : ""}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

/* ICONOS PARA SUBMENÚS (reemplazan emojis) */
const IconResumen = () => (
  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M9 5h6m-6 4h6m-6 4h3m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
    />
  </svg>
);

const IconNueva = () => (
  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M12 4v16m8-8H4"
    />
  </svg>
);

const IconLista = () => (
  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M4 6h16M4 10h16M4 14h10M4 18h8"
    />
  </svg>
);

const IconAgregar = () => (
  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
      d="M12 5v14m7-7H5"
    />
  </svg>
);

const baseItem = "flex items-center p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-150";
const baseSub  = "flex items-center p-2 pl-9 text-sm text-gray-700 hover:bg-gray-300 rounded-lg transition duration-150";

function NavLink({ href, active, children }) {
  return (
    <Link
      href={href}
      className={`${baseItem} ${active ? "bg-gray-300 text-red-600" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

function SubLink({ href, active, children }) {
  return (
    <Link
      href={href}
      className={`${baseSub} ${active ? "bg-gray-300 text-red-600" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useUser();

  const isActive = useCallback(
    (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname]
  );

  const [consultasOpen, setConsultasOpen]   = useState(false);
  const [inventarioOpen, setInventarioOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/consultas")) setConsultasOpen(true);
    if (pathname.startsWith("/inventario")) setInventarioOpen(true);
  }, [pathname]);

  async function handleLogout() {
    try { await logout(); } catch { /* ignore */ }
    clearToken();
    router.push("/auth/login");
  }

  const rolTexto = useMemo(() => {
    if (!user) return "—";
    switch (user.role_id) {
      case 1: return "Administrador";
      case 2: return "Usuario";
      default: return "Usuario";
    }
  }, [user]);

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-gray-200 text-gray-800 flex flex-col shadow-lg z-20" role="complementary" aria-label="Barra lateral de navegación">
      {/* TOP: usuario */}
      <div className="p-4 border-b border-gray-300 flex-shrink-0">
        {loading ? (
          <p className="text-sm text-gray-600">Cargando…</p>
        ) : (
          <>
            <p className="text-lg font-semibold">
              Hola, <span className="text-red-600">{user?.name || user?.username || "Invitado"}</span>
            </p>
            <p className="text-sm text-gray-600">Rol: {rolTexto}</p>
          </>
        )}
      </div>

      {/* NAV */}
      <nav className="flex-grow overflow-y-auto p-4" role="navigation">
        <ul className="space-y-2">
          <li>
            <NavLink href="/" active={isActive("/")}>
              <IconHome /><span>Inicio</span>
            </NavLink>
          </li>

          {/* Dashboard */}
          <li>
            <NavLink href="/dashboard" active={isActive("/dashboard")}>
              <IconReportes /><span>Dashboard</span>
            </NavLink>
          </li>

          {/* Consultas (grupo) */}
          <li>
            <button
              type="button"
              onClick={() => setConsultasOpen(v => !v)}
              className={`w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-150 ${consultasOpen ? "bg-gray-200" : ""}`}
              aria-expanded={consultasOpen}
              aria-controls="submenu-consultas"
            >
              <div className="flex items-center">
                <IconConsultas /><span>Consultas</span>
              </div>
              <IconArrow open={consultasOpen} />
            </button>

            <ul
              id="submenu-consultas"
              className="rounded-lg overflow-hidden"
              style={{
                transition: "grid-template-rows 200ms ease",
                display: "grid",
                gridTemplateRows: consultasOpen ? "1fr" : "0fr",
              }}
            >
              <div className="min-h-0">
                <SubLink href="/consultas" active={isActive("/consultas")}>
                  <IconResumen />
                  <span>Resumen</span>
                </SubLink>

                <SubLink href="/consultas/nueva" active={isActive("/consultas/nueva")}>
                  <IconNueva />
                  <span>Nueva consulta</span>
                </SubLink>
              </div>
            </ul>
          </li>

          {/* Historial */}
          <li>
            <NavLink href="/historial-medico" active={isActive("/historial-medico")}>
              <IconHistorial /><span>Historial médico</span>
            </NavLink>
          </li>

          {/* Inventario (grupo) */}
          <li>
            <button
              type="button"
              onClick={() => setInventarioOpen(v => !v)}
              className={`w-full flex items-center justify-between p-3 text-gray-700 hover:bg-gray-300 rounded-lg transition duration-150 ${inventarioOpen ? "bg-gray-200" : ""}`}
              aria-expanded={inventarioOpen}
              aria-controls="submenu-inventario"
            >
              <div className="flex items-center">
                <IconInventario /><span>Inventario</span>
              </div>
              <IconArrow open={inventarioOpen} />
            </button>

            <ul
              id="submenu-inventario"
              className="rounded-lg overflow-hidden"
              style={{
                transition: "grid-template-rows 200ms ease",
                display: "grid",
                gridTemplateRows: inventarioOpen ? "1fr" : "0fr",
              }}
            >
              <div className="min-h-0">
                <SubLink href="/inventario" active={isActive("/inventario/listado")}>
                  <IconLista />
                  <span>Listado de inventario</span>
                </SubLink>

                <SubLink href="/inventario/agregar" active={isActive("/inventario/agregar")}>
                  <IconAgregar />
                  <span>Agregar al inventario</span>
                </SubLink>

                <SubLink href="/insumos/historial" active={isActive("/insumos/historial")}>
                  <IconHistorial />
                  <span>Historial de movimientos</span>
                </SubLink>
              </div>
            </ul>
          </li>

          {/* Reportes / Soporte */}
          <li>
            <NavLink href="/reportes" active={isActive("/reportes")}>
              <IconReportes /><span>Reportes</span>
            </NavLink>
          </li>
          <li>
            <NavLink href="/soporte" active={isActive("/soporte")}>
              <IconSoporte /><span>Soporte</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* BOTTOM */}
      <div className="p-4 border-t border-gray-300 flex-shrink-0">
        <ul className="space-y-2">
          <li>
            <NavLink href="/perfil" active={isActive("/perfil")}>
              <IconConfig /><span>Configuración de perfil</span>
            </NavLink>
          </li>
          <li>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center p-3 text-red-600 hover:bg-gray-300 rounded-lg transition duration-150"
            >
              <IconCerrar /><span>Cerrar sesión</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
}
