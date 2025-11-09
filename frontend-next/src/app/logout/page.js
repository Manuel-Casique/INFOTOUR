"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { logoutRequest, ensureCsrfCookie } from "../../lib/api";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        // Asegura XSRF y lanza el POST /logout
        await ensureCsrfCookie();
        await logoutRequest();
      } catch (_) {
        // ignoramos errores; igual redirigimos
      } finally {
        // Limpia UI y vuelve al login
        router.replace("/login");
        router.refresh();
      }
    })();
  }, [router]);

  return (
    <div className="w-screen h-screen grid place-items-center">
      <p className="text-gray-600">Cerrando sesión…</p>
    </div>
  );
}
