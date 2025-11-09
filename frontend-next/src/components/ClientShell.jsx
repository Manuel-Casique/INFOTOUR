"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

export default function ClientShell({ children }) {
  const pathname = usePathname();
  const hideSidebar = pathname === "/login" || pathname === "/logout";

  return (
    <div className="flex">
      {!hideSidebar && <Sidebar />}
      <main className={`flex-1 min-h-screen p-6 ${!hideSidebar ? "pl-72" : "pl-0"}`}>
        {children}
      </main>
    </div>
  );
}
