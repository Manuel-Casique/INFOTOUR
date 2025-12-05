"use client";

import { useEffect, useState } from "react";
import { getEstadisticas } from "@/lib/api";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";

// Registrar componentes de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-6 ${className}`}>
      {children}
    </div>
  );
}

function StatCard({ title, value, icon, color = "blue" }) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [periodo, setPeriodo] = useState(30);

  useEffect(() => {
    loadStats();
  }, [periodo]);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await getEstadisticas(periodo);
      setStats(data);
    } catch (error) {
      console.error("Error cargando estadísticas:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600">Cargando estadísticas...</p>
      </section>
    );
  }

  if (!stats) {
    return (
      <section className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-red-600">Error cargando datos</p>
      </section>
    );
  }

  // Datos para gráfico de género
  const generoData = {
    labels: ["Femenino", "Masculino"],
    datasets: [
      {
        label: "Pacientes por Género",
        data: [stats.por_genero?.F || 0, stats.por_genero?.M || 0],
        backgroundColor: ["#ec4899", "#3b82f6"],
        borderWidth: 0,
      },
    ],
  };

  // Datos para gráfico de tipo de paciente
  const tipoData = {
    labels: Object.keys(stats.por_tipo || {}),
    datasets: [
      {
        label: "Pacientes",
        data: Object.values(stats.por_tipo || {}),
        backgroundColor: ["#f59e0b", "#10b981", "#6366f1", "#8b5cf6"],
        borderWidth: 0,
      },
    ],
  };

  // Datos para gráfico de departamentos
  const deptoData = {
    labels: Object.keys(stats.por_departamento || {}).slice(0, 10),
    datasets: [
      {
        label: "Consultas",
        data: Object.values(stats.por_departamento || {}).slice(0, 10),
        backgroundColor: "#3b82f6",
        borderWidth: 0,
      },
    ],
  };

  // Datos para gráfico de consultas por mes
  const mesesData = {
    labels: Object.keys(stats.consultas_por_mes || {}),
    datasets: [
      {
        label: "Consultas",
        data: Object.values(stats.consultas_por_mes || {}),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <section className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Estadísticas del servicio médico</p>
        </div>
        <div>
          <select
            value={periodo}
            onChange={(e) => setPeriodo(Number(e.target.value))}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value={7}>Últimos 7 días</option>
            <option value={30}>Últimos 30 días</option>
            <option value={90}>Últimos 90 días</option>
            <option value={365}>Último año</option>
          </select>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total de Pacientes"
          value={stats.total_pacientes || 0}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <StatCard
          title={`Atendidos (${periodo} días)`}
          value={stats.pacientes_atendidos_periodo || 0}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Mujeres"
          value={stats.por_genero?.F || 0}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
        <StatCard
          title="Hombres"
          value={stats.por_genero?.M || 0}
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        />
      </div>

      {/* Estadísticas de Insumos */}
      {stats.total_insumos > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Insumos"
            value={stats.total_insumos || 0}
            color="blue"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
          />
          <StatCard
            title="Con Stock"
            value={stats.insumos_con_stock || 0}
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatCard
            title="Sin Stock"
            value={stats.insumos_sin_stock || 0}
            color="orange"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            }
          />
        </div>
      )}

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Distribución por Género</h2>
          <div className="h-64">
            <Pie 
              data={generoData} 
              options={{ 
                maintainAspectRatio: false, 
                responsive: true,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                  tooltip: {
                    callbacks: {
                      label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} (${percentage}%)`;
                      }
                    }
                  }
                }
              }} 
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Tipo de Paciente</h2>
          <div className="h-64">
            <Pie 
              data={tipoData} 
              options={{ 
                maintainAspectRatio: false, 
                responsive: true,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                  tooltip: {
                    callbacks: {
                      label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} (${percentage}%)`;
                      }
                    }
                  }
                }
              }} 
            />
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Consultas por Departamento (Top 10)
          </h2>
          <div className="h-80">
            <Bar
              data={deptoData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Consultas por Mes (Últimos 6 meses)
          </h2>
          <div className="h-80">
            <Line
              data={mesesData}
              options={{
                maintainAspectRatio: false,
                responsive: true,
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </Card>
      </div>

      {/* Top Insumos Más Usados */}
      {stats.top_insumos && stats.top_insumos.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Top 5 Insumos Más Usados
          </h2>
          <div className="space-y-3">
            {stats.top_insumos.map((insumo, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-semibold text-sm">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-700">{insumo.nombre}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{insumo.total_usado} unidades</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Top diagnósticos */}
      {stats.top_diagnosticos && stats.top_diagnosticos.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Top 5 Diagnósticos Más Comunes
          </h2>
          <div className="space-y-3">
            {stats.top_diagnosticos.map((diag, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-700">{diag.descripcion}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{diag.total} casos</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </section>
  );
}
