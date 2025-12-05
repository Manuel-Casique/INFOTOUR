"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getPaciente, apiFetch } from "@/lib/api";
import Swal from "sweetalert2";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export default function EditarPacientePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  // Datos del formulario
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    document: "",
    tipo_documento_id: "",
    gender: "",
    birthdate: "",
    profesion: "",
    nivel_universitario: "",
    estado_civil: "",
    direccion: "",
    tipo_paciente_id: "",
  });

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const loadPaciente = async () => {
      try {
        setLoading(true);
        setErr("");
        const data = await getPaciente(id);
        
        if (data && data.persona) {
          setFormData({
            first_name: data.persona.first_name || "",
            last_name: data.persona.last_name || "",
            document: data.persona.document || "",
            tipo_documento_id: data.persona.tipo_documento_id || "",
            gender: data.persona.gender || "",
            birthdate: data.persona.birthdate || "",
            profesion: data.persona.profesion || "",
            nivel_universitario: data.persona.nivel_universitario || "",
            estado_civil: data.persona.estado_civil || "",
            direccion: data.persona.direccion || "",
            tipo_paciente_id: data.tipo_paciente_id || "",
          });
        }
      } catch (e) {
        console.error(e);
        setErr(e.message || "Error cargando datos del paciente.");
      } finally {
        setLoading(false);
      }
    };

    loadPaciente();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await apiFetch(`/api/pacientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          persona: {
            first_name: formData.first_name,
            last_name: formData.last_name,
            document: formData.document,
            tipo_documento_id: formData.tipo_documento_id,
            gender: formData.gender,
            birthdate: formData.birthdate,
            profesion: formData.profesion,
            nivel_universitario: formData.nivel_universitario,
            estado_civil: formData.estado_civil,
            direccion: formData.direccion,
          },
          tipo_paciente_id: formData.tipo_paciente_id,
        }),
      });

      await Swal.fire({
        icon: "success",
        title: "Paciente actualizado",
        text: "Los datos se han guardado correctamente.",
        confirmButtonColor: "#3085d6",
      });

      router.push(`/historial-medico/${id}`);
    } catch (e) {
      console.error(e);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: e.message || "No se pudo actualizar el paciente.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!id) {
    return (
      <section className="max-w-4xl mx-auto py-10">
        <p className="text-center text-red-600 text-sm">
          No se indicó un paciente.
        </p>
        <div className="text-center mt-3">
          <Link
            href="/historial-medico"
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm hover:bg-gray-800"
          >
            ← Volver al listado
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Editar Paciente</h1>
          <p className="text-gray-600 text-sm">
            Modifica los datos del paciente.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/historial-medico/${id}`}
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800"
          >
            ← Volver
          </Link>
        </div>
      </div>

      {err && (
        <Card className="p-4 border-red-200 bg-red-50">
          <p className="text-sm text-red-700">{err}</p>
        </Card>
      )}

      {loading ? (
        <Card className="p-4">
          <p className="text-sm text-gray-600">Cargando datos…</p>
        </Card>
      ) : (
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Datos personales */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Datos Personales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Apellido
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Documento
                  </label>
                  <input
                    type="text"
                    name="document"
                    value={formData.document}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Género
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Seleccionar</option>
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Nacimiento
                  </label>
                  <input
                    type="date"
                    name="birthdate"
                    value={formData.birthdate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Profesión
                  </label>
                  <input
                    type="text"
                    name="profesion"
                    value={formData.profesion}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nivel Educativo
                  </label>
                  <select
                    name="nivel_universitario"
                    value={formData.nivel_universitario}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Seleccionar</option>
                    <option value="Primaria">Primaria</option>
                    <option value="Secundaria">Secundaria</option>
                    <option value="Técnico">Técnico</option>
                    <option value="Universitario">Universitario</option>
                    <option value="Postgrado">Postgrado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado Civil
                  </label>
                  <select
                    name="estado_civil"
                    value={formData.estado_civil}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Seleccionar</option>
                    <option value="Soltero">Soltero</option>
                    <option value="Casado">Casado</option>
                    <option value="Divorciado">Divorciado</option>
                    <option value="Viudo">Viudo</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dirección
                  </label>
                  <textarea
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Botones */}
            <div className="flex justify-end gap-3">
              <Link
                href={`/historial-medico/${id}`}
                className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-300"
              >
                Cancelar
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Guardando…" : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </Card>
      )}
    </section>
  );
}
