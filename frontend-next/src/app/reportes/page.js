"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import { getReporteMorbilidad } from "@/lib/api";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-200 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

// Iconos SVG simples y estéticos
function IconTotal() {
  return (
    <svg
      className="h-6 w-6 text-red-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="7" r="3" />
      <path d="M2 20c0-3.3137 2.6863-6 6-6" />
      <circle cx="17" cy="7" r="3" />
      <path d="M15 14c3.3137 0 6 2.6863 6 6" />
    </svg>
  );
}

function IconFemale() {
  return (
    <svg
      className="h-6 w-6 text-pink-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="6.5" r="3" />
      <path d="M12 9.5v4" />
      <path d="M9.5 13.5h5" />
      <path d="M9 21h6" />
      <path d="M12 13.5v7.5" />
    </svg>
  );
}

function IconMale() {
  return (
    <svg
      className="h-6 w-6 text-blue-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="10" r="3" />
      <path d="M10 13v6" />
      <path d="M8 21h4" />
      <path d="M14 4h6v6" />
      <path d="M14.5 5.5L20 11" />
    </svg>
  );
}

function IconEmpleado() {
  return (
    <svg
      className="h-6 w-6 text-amber-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="7" r="3" />
      <path d="M6 19c0-3.3137 2.6863-6 6-6s6 2.6863 6 6" />
      <path d="M8 21h8" />
      <rect x="4" y="3" width="4" height="3" rx="0.5" />
      <rect x="16" y="3" width="4" height="3" rx="0.5" />
    </svg>
  );
}

function IconHuesped() {
  return (
    <svg
      className="h-6 w-6 text-emerald-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 20V10L12 4l9 6v10" />
      <path d="M9 20v-6h6v6" />
      <circle cx="7" cy="12" r="1" />
      <circle cx="17" cy="12" r="1" />
    </svg>
  );
}

function IconExterno() {
  return (
    <svg
      className="h-6 w-6 text-slate-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="10" r="3" />
      <path d="M4 20c0-3 2.2386-5 5-5" />
      <circle cx="18" cy="6" r="2" />
      <path d="M16.5 8.5 14 11" />
      <path d="M19.5 8.5 22 11" />
    </svg>
  );
}

function IconPasante() {
  return (
    <svg
      className="h-6 w-6 text-violet-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 7 12 3l9 4-9 4z" />
      <path d="M7 10.5v3.5l5 2 5-2v-3.5" />
      <path d="M5 19h14" />
    </svg>
  );
}

export default function ReportesPage() {
  const [modo, setModo] = useState("semana"); // "dia" | "semana" | "mes"
  const [fechaDia, setFechaDia] = useState("");
  const [fechaSemana, setFechaSemana] = useState("");
  const [mes, setMes] = useState(""); // YYYY-MM
  const [loading, setLoading] = useState(false);

  const [resumen, setResumen] = useState(null);

  const formatearFecha = (d) => {
    if (!d) return "";
    const [year, month, day] = d.split("-");
    return `${day}/${month}/${year}`;
  };

  const calcularRango = () => {
    if (modo === "dia") {
      if (!fechaDia) return null;
      return {
        desde: fechaDia,
        hasta: fechaDia,
        etiqueta: formatearFecha(fechaDia),
      };
    }

    if (modo === "semana") {
      if (!fechaSemana) return null;
      const d = new Date(fechaSemana + "T00:00:00");
      if (isNaN(d.getTime())) return null;

      const desde = fechaSemana;
      const fin = new Date(d);
      fin.setDate(fin.getDate() + 6);
      const hasta = fin.toISOString().slice(0, 10);

      return {
        desde,
        hasta,
        etiqueta: `${formatearFecha(desde)} al ${formatearFecha(hasta)}`,
      };
    }

    // mes
    if (!mes) return null;
    const [year, month] = mes.split("-");
    if (!year || !month) return null;

    const desde = `${year}-${month}-01`;
    const ultimoDia = new Date(parseInt(year), parseInt(month), 0).getDate();
    const hasta = `${year}-${month}-${String(ultimoDia).padStart(2, "0")}`;

    const etiquetaMes = `${month}/${year}`;

    return {
      desde,
      hasta,
      etiqueta: `Mes ${etiquetaMes}`,
    };
  };

  const consultarMorbilidad = async () => {
    const rango = calcularRango();

    if (!rango) {
      Swal.fire({
        icon: "warning",
        title: "Faltan datos",
        text: "Selecciona una fecha válida según el modo de consulta.",
        confirmButtonColor: "#b91c1c",
      });
      return;
    }

    try {
      setLoading(true);

      const data = await getReporteMorbilidad({
        desde: rango.desde,
        hasta: rango.hasta,
      });

      const porTipo = data?.por_tipo || {};

      setResumen({
        etiquetaPeriodo: rango.etiqueta,
        totalPacientes: data?.total_pacientes ?? 0,
        femenino: data?.total_mujeres ?? 0,
        masculino: data?.total_hombres ?? 0,
        empleados: porTipo.Empleado ?? porTipo.empleado ?? 0,
        huespedes: porTipo.Huesped ?? porTipo.huesped ?? 0,
        externos: porTipo.Externo ?? porTipo.externo ?? 0,
        pasantes: porTipo.Pasante ?? porTipo.pasante ?? 0,
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error al generar reporte",
        text: err?.message || "Ocurrió un error inesperado.",
        confirmButtonColor: "#b91c1c",
      });
    } finally {
      setLoading(false);
    }
  };

  const limpiar = () => {
    setFechaDia("");
    setFechaSemana("");
    setMes("");
    setResumen(null);
  };

  const exportToPDF = async () => {
    if (!resumen) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const centerX = pageWidth / 2;
    
    // Cargar y agregar logo
    try {
      const logo = new Image();
      logo.src = '/img/LOGO.png';
      await new Promise((resolve, reject) => {
        logo.onload = resolve;
        logo.onerror = reject;
      });
      
      // Agregar logo centrado manteniendo proporción original (791x364)
      // Ajustamos el ancho y calculamos la altura proporcionalmente
      const logoWidth = 60; // Ancho deseado en mm
      const aspectRatio = 364 / 791; // Proporción original del logo
      const logoHeight = logoWidth * aspectRatio; // Altura proporcional
      doc.addImage(logo, 'PNG', centerX - logoWidth/2, 10, logoWidth, logoHeight);
    } catch (error) {
      console.error('Error cargando logo:', error);
    }
    
    let yPos = 55;
    
    // Título centrado
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("SERVICIO MÉDICO", centerX, yPos, { align: "center" });
    yPos += 8;
    
    doc.setFontSize(14);
    doc.text("REPORTE DE MORBILIDAD", centerX, yPos, { align: "center" });
    yPos += 8;
    
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(resumen.etiquetaPeriodo || "", centerX, yPos, { align: "center" });
    yPos += 5;
    
    // Línea separadora centrada
    doc.setLineWidth(0.5);
    const lineMargin = 40;
    doc.line(lineMargin, yPos, pageWidth - lineMargin, yPos);
    yPos += 10;
    
    // Total de pacientes - centrado
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("TOTAL DE PACIENTES:", centerX - 20, yPos);
    doc.setFont("helvetica", "normal");
    doc.text(String(resumen.totalPacientes ?? 0), centerX + 35, yPos);
    yPos += 15;
    
    // Distribución por género - centrado
    doc.setFont("helvetica", "bold");
    doc.text("DISTRIBUCIÓN POR GÉNERO", centerX, yPos, { align: "center" });
    yPos += 8;
    
    doc.setFont("helvetica", "normal");
    doc.text("Femenino:", centerX - 20, yPos);
    doc.text(String(resumen.femenino ?? 0), centerX + 15, yPos);
    yPos += 6;
    
    doc.text("Masculino:", centerX - 20, yPos);
    doc.text(String(resumen.masculino ?? 0), centerX + 15, yPos);
    yPos += 15;
    
    // Distribución por tipo de paciente - centrado
    doc.setFont("helvetica", "bold");
    doc.text("DISTRIBUCIÓN POR TIPO DE PACIENTE", centerX, yPos, { align: "center" });
    yPos += 8;
    
    doc.setFont("helvetica", "normal");
    doc.text("Empleados:", centerX - 20, yPos);
    doc.text(String(resumen.empleados ?? 0), centerX + 15, yPos);
    yPos += 6;
    
    doc.text("Huéspedes:", centerX - 20, yPos);
    doc.text(String(resumen.huespedes ?? 0), centerX + 15, yPos);
    yPos += 6;
    
    doc.text("Externos:", centerX - 20, yPos);
    doc.text(String(resumen.externos ?? 0), centerX + 15, yPos);
    yPos += 6;
    
    doc.text("Pasantes:", centerX - 20, yPos);
    doc.text(String(resumen.pasantes ?? 0), centerX + 15, yPos);
    yPos += 20;
    
    // Línea separadora
    doc.line(lineMargin, yPos, pageWidth - lineMargin, yPos);
    yPos += 10;
    
    // Firmas - centradas
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    
    const firmaStartX = centerX - 70;
    doc.text("REALIZADO POR:", firmaStartX, yPos);
    doc.text("FIRMA:", firmaStartX + 60, yPos);
    doc.text("SELLO:", firmaStartX + 110, yPos);
    
    yPos += 15;
    doc.setFont("helvetica", "normal");
    doc.line(firmaStartX, yPos, firmaStartX + 50, yPos); // Línea para nombre
    doc.line(firmaStartX + 60, yPos, firmaStartX + 105, yPos); // Línea para firma
    doc.rect(firmaStartX + 110, yPos - 10, 35, 15); // Rectángulo para sello
    
    // Pie de página centrado
    doc.setFontSize(8);
    doc.setTextColor(128);
    doc.text(
      `Generado el ${new Date().toLocaleDateString('es-ES')} a las ${new Date().toLocaleTimeString('es-ES')}`, 
      centerX, 
      280, 
      { align: "center" }
    );
    
    // Guardar PDF
    const fileName = `Reporte_Morbilidad_${resumen.etiquetaPeriodo.replace(/\s+/g, '_')}.pdf`;
    doc.save(fileName);
    
    Swal.fire({
      icon: "success",
      title: "PDF generado",
      text: "El reporte se ha descargado correctamente.",
      confirmButtonColor: "#3085d6",
    });
  };


  return (
    <section className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* Encabezado sin gradiente, más simple */}
      <div className="bg-white rounded-3xl px-6 py-5 border border-gray-200 shadow-sm flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 text-center md:text-left">
          Reportes del Servicio Médico
        </h1>
        <p className="text-sm md:text-base text-gray-600 text-center md:text-left">
          Genera el reporte de morbilidad por día, semana o mes, similar al
          formato utilizado en VENETUR.
        </p>
        <div className="flex justify-between items-center text-xs md:text-sm mt-2">
          <span className="uppercase tracking-widest text-gray-500">
            MORBILIDAD
          </span>
          <span className="font-semibold text-gray-800">Servicio Médico</span>
        </div>
      </div>

      {/* Filtros de período */}
      <Card className="p-5 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Parámetros del reporte de morbilidad
        </h2>

        {/* Selector de modo */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "dia", label: "Por día" },
            { id: "semana", label: "Por semana" },
            { id: "mes", label: "Por mes" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModo(m.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition
                ${
                  modo === m.id
                    ? "bg-red-600 text-white border-red-600 shadow-sm"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Controles según modo */}
        <div className="grid grid-cols-1 gap-4 mt-2">
          {modo === "dia" && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Fecha del reporte
              </label>
              <input
                type="date"
                value={fechaDia}
                onChange={(e) => setFechaDia(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <p className="text-xs text-gray-400 mt-1">
                Se considerarán todos los pacientes atendidos en esa fecha.
              </p>
            </div>
          )}

          {modo === "semana" && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Fecha de inicio de la semana
              </label>
              <input
                type="date"
                value={fechaSemana}
                onChange={(e) => setFechaSemana(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <p className="text-xs text-gray-400 mt-1">
                El sistema calculará automáticamente una semana completa (7
                días) a partir de esta fecha.
              </p>
            </div>
          )}

          {modo === "mes" && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Mes del reporte
              </label>
              <input
                type="month"
                value={mes}
                onChange={(e) => setMes(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <p className="text-xs text-gray-400 mt-1">
                Se contará la morbilidad de todo el mes seleccionado.
              </p>
            </div>
          )}
        </div>

        {/* Botones */}
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <button
            type="button"
            onClick={consultarMorbilidad}
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold shadow-sm hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Generando reporte…" : "Generar reporte"}
          </button>
          <button
            type="button"
            onClick={limpiar}
            className="px-4 py-2 rounded-lg bg-gray-100 text-sm text-gray-700 hover:bg-gray-200 border border-gray-300"
          >
            Limpiar
          </button>

          {resumen && (
            <button
              type="button"
              onClick={exportToPDF}
              className="ml-auto px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Exportar a PDF
            </button>
          )}
        </div>
      </Card>

      {/* Resultado estilo “morbilidad” - FORMATO VERTICAL PARA IMPRESIÓN */}
      {resumen && (
        <Card className="p-6 print:shadow-none print:border-0">
          <div className="border border-gray-300 rounded-xl px-6 py-6 space-y-6 bg-gray-50 print:bg-white max-w-xl mx-auto">
            {/* Encabezado tipo hoja */}
            <div className="text-center space-y-1">
              <p className="text-xs tracking-wide text-gray-500">
                SERVICIO MÉDICO
              </p>
              <h2 className="text-lg font-semibold text-gray-800">
                MORBILIDAD
              </h2>
              <p className="text-sm text-gray-600">
                {resumen.etiquetaPeriodo || "—"}
              </p>
            </div>

            <div className="h-px bg-gray-300" />

            {/* Total de pacientes */}
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 rounded-full bg-red-50 p-2 border border-red-100">
                <IconTotal />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Total de pacientes
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {resumen.totalPacientes ?? 0}
                </p>
              </div>
            </div>

            {/* Bloque género */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">
                Distribución por género
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-pink-50 p-2 border border-pink-100">
                    <IconFemale />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Femenino
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.femenino ?? 0}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-blue-50 p-2 border border-blue-100">
                    <IconMale />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Masculino
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.masculino ?? 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloque tipo de paciente */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">
                Distribución por tipo de paciente
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-amber-50 p-2 border border-amber-100">
                    <IconEmpleado />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Empleados
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.empleados ?? 0}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-emerald-50 p-2 border border-emerald-100">
                    <IconHuesped />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Huéspedes
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.huespedes ?? 0}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-slate-50 p-2 border border-slate-100">
                    <IconExterno />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Externos
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.externos ?? 0}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 rounded-full bg-violet-50 p-2 border border-violet-100">
                    <IconPasante />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      Pasantes
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      {resumen.pasantes ?? 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Separador y bloque de firmas */}
            <div className="h-px bg-gray-300" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-600">
              <div>
                <p className="font-semibold mb-1">REALIZADO POR:</p>
                <div className="h-8 border-b border-gray-400" />
              </div>
              <div>
                <p className="font-semibold mb-1">FIRMA:</p>
                <div className="h-8 border-b border-gray-400" />
              </div>
              <div>
                <p className="font-semibold mb-1">SELLO:</p>
                <div className="h-16 border border-dashed border-gray-400 rounded-md" />
              </div>
            </div>
          </div>
        </Card>
      )}

      {!resumen && (
        <p className="text-sm text-gray-500 text-center">
          Genera un reporte para visualizar la morbilidad del período
          seleccionado.
        </p>
      )}
    </section>
  );
}
