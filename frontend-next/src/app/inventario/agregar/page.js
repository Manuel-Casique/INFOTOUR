"use client";
import { useState } from "react";
import Link from "next/link";

export default function InventarioAgregar() {
  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    categoria: "Equipos",
    um: "unid",
    stock: "",
    ubicacion: "",
    estado: "",
    descripcion: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("AGREGAR INVENTARIO →", form);
    alert("Ítem preparado (pendiente de guardar en backend).");
  };

  return (
    <section className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Agregar ítem</h1>
        <Link href="/inventario/listado" className="text-sm text-gray-700 underline">Volver al listado</Link>
      </div>

      <form onSubmit={onSubmit} className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-700 mb-1">Nombre *</label>
            <input name="nombre" value={form.nombre} onChange={onChange} required className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900"/>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">U.M.</label>
            <input name="um" value={form.um} onChange={onChange} placeholder="unid, ml, tabs, pares…" className="w-full rounded-lg border border-gray-300 px-3 py-2"/>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Stock inicial</label>
            <input type="number" name="stock" value={form.stock} onChange={onChange} className="w-full rounded-lg border border-gray-300 px-3 py-2"/>
          </div>
          <div className="md:col-span-3">
            <label className="block text-sm text-gray-700 mb-1">Descripción</label>
            <textarea name="descripcion" value={form.descripcion} onChange={onChange} rows={3} className="w-full rounded-lg border border-gray-300 px-3 py-2"/>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link href="/inventario/listado" className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">Cancelar</Link>
          <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Guardar</button>
        </div>
      </form>
    </section>
  );
}
