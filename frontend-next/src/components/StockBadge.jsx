"use client";

const LOW_STOCK_THRESHOLD = 10;

export default function StockBadge({ cantidad }) {
  const cantidadNum = Number(cantidad) || 0;

  if (cantidadNum === 0) {
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
        Agotado
      </span>
    );
  }

  if (cantidadNum <= LOW_STOCK_THRESHOLD) {
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        Stock bajo
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
      En stock
    </span>
  );
}

export function getStockStatus(cantidad) {
  const cantidadNum = Number(cantidad) || 0;
  
  if (cantidadNum === 0) return "out";
  if (cantidadNum <= LOW_STOCK_THRESHOLD) return "low";
  return "ok";
}
