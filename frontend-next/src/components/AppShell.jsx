// src/components/AppShell.jsx
"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isAuth = pathname.startsWith("/auth");

  if (isAuth) {
    return <main className="min-h-screen bg-white text-gray-800">{children}</main>;
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menú"
        className="md:hidden fixed top-3 left-3 z-50 rounded-md border px-3 py-2 bg-white"
      >
        ☰
      </button>

      <Sidebar open={open} onClose={() => setOpen(false)} />

      {/* 👉 padding + contenedor centrado */}
      <main className="md:pl-64 min-h-screen bg-white text-gray-900">
        <div className="px-6 md:px-8 py-6">
          <div className="max-w-7xl mx-auto">{children}</div>
        </div>
      </main>
    </>
  );
}
