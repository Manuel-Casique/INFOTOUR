"use client";

export default function Pagination({ currentPage, totalPages, onPageChange, className = "" }) {
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  if (!totalPages || totalPages <= 1) {
    return null;
  }

  return (
    <div className={`flex items-center justify-between px-4 py-3 border-t border-gray-200 ${className}`}>
      <button
        type="button"
        disabled={!canGoPrevious}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
      >
        ← Anterior
      </button>

      <span className="text-sm text-gray-600 font-medium">
        Página {currentPage} de {totalPages}
      </span>

      <button
        type="button"
        disabled={!canGoNext}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
      >
        Siguiente →
      </button>
    </div>
  );
}
