// src/app/page.js
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import Image from "next/image";

export default function Home() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      // No hay sesión → redirigir al login
      router.replace("/auth/login");
    }
    // Si hay usuario, quedarse en esta página (Inicio)
  }, [user, loading, router]);

  if (loading) {
    // Pantalla de carga mientras verifica sesión
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-50">
        <div className="text-center">
          <div className="mb-4">
            <svg className="animate-spin h-12 w-12 text-red-600 mx-auto" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Ya está redirigiendo
  }

  // Página de Inicio
  return (
    <section className="min-h-[calc(100vh-3rem)] grid place-items-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-red-600 mb-6">
          BIENVENID@{" "}
          <span className="text-gray-800">
            {user?.name || user?.username || "Invitado"}
          </span>
        </h1>

        <div className="mb-6">
          <Image
            src="/img/LOGO.png"
            alt="Logo Servicio Médico"
            width={791}
            height={364}
            priority
            className="h-48 w-auto mx-auto"
          />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-red-600">
          SISTEMA DE GESTIÓN DE SERVICIO MÉDICO
        </h2>
      </div>
    </section>
  );
}
