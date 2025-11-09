"use client";
import Image from "next/image";
import { useUser } from "../hooks/useUser"; // ← NUEVO IMPORT

export default function Home() {
  const { user, loading } = useUser();
  const nombre = loading ? "…" : (user?.nombre || user?.username || "*Inserte nombre*");

  return (
    <section className="min-h-[calc(100vh-3rem)] grid place-items-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-red-600 mb-6">
          BIENVENID@ <span className="text-gray-800">{nombre}</span>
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
