"use client";
import { useEffect } from "react";
import { clearToken } from "@/lib/auth";
import { logout } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();
  useEffect(() => {
    // Opcional: avisar al backend
    logout().catch(()=>{}).finally(() => {
      clearToken();
      router.replace("/auth/login");
    });
  }, [router]);
  return <main className="min-h-screen grid place-items-center">Cerrando sesión…</main>;
}
