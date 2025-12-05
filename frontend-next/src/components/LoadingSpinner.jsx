// src/components/LoadingSpinner.jsx
"use client";

export default function LoadingSpinner({ size = "md", text = "Cargando..." }) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const spinnerSize = sizes[size] || sizes.md;

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div
        className={`${spinnerSize} border-4 border-gray-200 border-t-red-600 rounded-full animate-spin`}
      ></div>
      {text && (
        <p className="mt-4 text-sm text-gray-600 animate-pulse">{text}</p>
      )}
    </div>
  );
}

// Variante para pantalla completa
export function LoadingScreen({ text = "Cargando..." }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <LoadingSpinner size="xl" text={text} />
    </div>
  );
}

// Variante inline
export function LoadingInline({ text }) {
  return (
    <div className="flex items-center gap-2 text-gray-600">
      <div className="w-4 h-4 border-2 border-gray-300 border-t-red-600 rounded-full animate-spin"></div>
      {text && <span className="text-sm">{text}</span>}
    </div>
  );
}
