import "./globals.css";
import ClientShell from "../components/ClientShell";

export const metadata = {
  title: "INFOTOUR",
  description: "Panel principal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-900">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
