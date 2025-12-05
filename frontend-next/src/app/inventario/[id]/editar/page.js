"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Swal from "sweetalert2";
import { getInsumo, updateInsumo } from "@/lib/api";

function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export default function EditarInsumoPage() {
  const router = useRouter();
  const params = useParams(); // 👈 AQUÍ se obtienen los params en client components

  // Tomamos el primer valor de los params (sea id, insumoId, etc.)
  const id =
    params && Object.values(params).length > 0
      ? Object.values(params)[0]
      : null;

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    cantidad_actual: 0,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    console.log("EditarInsumoPage params →", params);
    console.log("EditarInsumoPage id →", id);
  }, [params, id]);

  useEffect(() => {
    if (!id) {
      Swal.fire({
        icon: "error",
        title: "ID inválido",
        text: "No se pudo determinar el insumo a editar.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/inventario");
      });
      return;
    }

    let mounted = true;

    const load = async () => {
      try {
        const data = await getInsumo(id); // 👈 ya debe llamar /api/insumos/3

        if (!mounted) return;

        setForm({
          nombre: data.nombre || "",
          descripcion: data.descripcion || "",
          cantidad_actual: data.cantidad_actual ?? 0,
        });
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: err.message || "No se pudo cargar el insumo.",
          confirmButtonColor: "#d33",
        }).then(() => {
          router.push("/inventario");
        });
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [id, router]);

  const onChange = (e) => {
    const { name, value } = e.target;

    if (name === "cantidad_actual") {
      const num = value === "" ? "" : parseInt(value, 10);
      setForm((prev) => ({ ...prev, [name]: isNaN(num) ? "" : num }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre) {
      Swal.fire({
        icon: "warning",
        title: "Campo requerido",
        text: "El nombre del insumo es obligatorio.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    if (form.cantidad_actual === "" || form.cantidad_actual < 0) {
      Swal.fire({
        icon: "warning",
        title: "Dato inválido",
        text: "La cantidad debe ser un número mayor o igual a 0.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    try {
      setSaving(true);

      await updateInsumo(id, {
        nombre: form.nombre,
        descripcion: form.descripcion || null,
        cantidad_actual: form.cantidad_actual ?? 0,
      });

      Swal.fire({
        icon: "success",
        title: "Insumo actualizado",
        text: "Los cambios se guardaron correctamente.",
        confirmButtonColor: "#d33",
      }).then(() => {
        router.push("/inventario");
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Ocurrió un error al actualizar el insumo.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="max-w-3xl mx-auto">
        <p className="text-gray-600">Cargando insumo…</p>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Editar insumo</h1>
        <p className="text-gray-600">
          Modifica la información del insumo seleccionado.
        </p>
      </div>

      <Card className="p-5">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Nombre del insumo *
            </label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={onChange}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={onChange}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div className="max-w-xs">
            <label className="block text-sm text-gray-700 mb-1">
              Cantidad actual *
            </label>
            <input
              type="number"
              name="cantidad_actual"
              value={form.cantidad_actual}
              onChange={onChange}
              min={0}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 text-right"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => router.push("/inventario")}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 text-sm"
            >
              {saving ? "Guardando…" : "Guardar cambios"}
            </button>
          </div>
        </form>
      </Card>
    </section>
  );
}
