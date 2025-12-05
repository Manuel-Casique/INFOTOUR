"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { loadingEmitter } from "@/lib/loadingEmitter";

const LoadingContext = createContext();

export function LoadingProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let activeRequests = 0;

    const handleLoading = (isLoadingEvent) => {
      if (isLoadingEvent) {
        activeRequests++;
      } else {
        activeRequests = Math.max(0, activeRequests - 1);
      }
      setIsLoading(activeRequests > 0);
    };

    loadingEmitter.on(handleLoading);

    return () => {
      loadingEmitter.off(handleLoading);
    };
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within LoadingProvider");
  }
  return context;
}
