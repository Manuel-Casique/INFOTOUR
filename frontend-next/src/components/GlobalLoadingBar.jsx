"use client";
import { useLoading } from "@/contexts/LoadingContext";

export default function GlobalLoadingBar() {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="h-1 bg-red-200">
          <div className="h-full bg-gradient-to-r from-red-600 to-red-700 animate-loading-bar"></div>
        </div>
      </div>
      <style jsx>{`
        @keyframes loading-bar {
          0% {
            width: 0%;
          }
          50% {
            width: 70%;
          }
          100% {
            width: 100%;
          }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
