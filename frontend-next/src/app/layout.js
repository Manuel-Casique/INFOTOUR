import "./globals.css";
import AppShell from "@/components/AppShell";
import ErrorBoundary from "@/components/ErrorBoundary";
import { LoadingProvider } from "@/contexts/LoadingContext";
import GlobalLoadingScreen from "@/components/GlobalLoadingScreen";

export const metadata = { 
  title: "INFOTOUR - Sistema de Gestión Médica",
  description: "Sistema de gestión de servicio médico"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white text-gray-900">
        <LoadingProvider>
          <GlobalLoadingScreen />
          <ErrorBoundary>
            <AppShell>{children}</AppShell>
          </ErrorBoundary>
        </LoadingProvider>
      </body>
    </html>
  );
}
