"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ConsultasLayout({ children }) {
  const pathname = usePathname();
  const Tab = ({ href, children }) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`px-3 py-2 rounded-xl text-sm transition ${
          active ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        {children}
      </Link>
    );
  };

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Consultas</h1>
        <p className="text-gray-600">Gestión de consultas médicas</p>
      </div>

      <div className="flex items-center gap-2">
        <Tab href="/consultas">Resumen</Tab>
        <Tab href="/consultas/nueva">Nueva</Tab>
        <Tab href="/historial-medico">Historial</Tab>
      </div>

      <div>{children}</div>
    </section>
  );
}
