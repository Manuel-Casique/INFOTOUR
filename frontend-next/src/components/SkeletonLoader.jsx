// src/components/SkeletonLoader.jsx
"use client";

export default function SkeletonLoader({ type = "card", count = 1 }) {
  const skeletons = Array.from({ length: count });

  if (type === "table") {
    return (
      <div className="animate-pulse space-y-3">
        {skeletons.map((_, i) => (
          <div key={i} className="flex gap-4 p-4 bg-white rounded-lg">
            <div className="w-12 h-12 bg-gray-200 rounded"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "card") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skeletons.map((_, i) => (
          <div key={i} className="animate-pulse bg-white p-6 rounded-lg shadow">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "list") {
    return (
      <div className="animate-pulse space-y-2">
        {skeletons.map((_, i) => (
          <div key={i} className="h-12 bg-gray-200 rounded"></div>
        ))}
      </div>
    );
  }

  // Default: simple lines
  return (
    <div className="animate-pulse space-y-3">
      {skeletons.map((_, i) => (
        <div key={i} className="h-4 bg-gray-200 rounded"></div>
      ))}
    </div>
  );
}

// Skeleton específico para tabla de pacientes
export function PacienteTableSkeleton() {
  return <SkeletonLoader type="table" count={5} />;
}

// Skeleton específico para cards
export function CardSkeleton({ count = 3 }) {
  return <SkeletonLoader type="card" count={count} />;
}
