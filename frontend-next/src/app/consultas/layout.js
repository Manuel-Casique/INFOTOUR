// src/app/consultas/layout.js


export const metadata = { title: "Consultas | INFOTOUR" };

export default function ConsultasLayout({ children }) {
  return (
    <main className="p-6">
      <section className="bg-white rounded-2xl p-5 shadow-sm border">
        {children}
      </section>
    </main>
  );
}
