"use client";
import { useLoading } from "@/contexts/LoadingContext";
import LoadingSpinner from "./LoadingSpinner";

export default function GlobalLoadingScreen() {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/80 backdrop-blur-sm transition-all duration-300">
      <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
        <LoadingSpinner size="lg" text="Procesando..." />
      </div>
    </div>
  );
}
