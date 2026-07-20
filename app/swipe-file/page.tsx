"use client";

import { useEffect, useState } from "react";
import type { AdsSwipeFile, Formato, Angulo } from "@/lib/types";

const FORMATOS: Formato[] = ["camara", "miro", "testimonio", "slide"];
const ANGULOS: Angulo[] = [
  "garantia_directa",
  "caso_estudio",
  "monologo_cliente",
  "mito_creencia",
  "diagnostico_patron",
];

const emptyForm = {
  marca: "",
  formato: "" as Formato | "",
  angulo: "" as Angulo | "",
  resumen_patron: "",
};

export default function SwipeFilePage() {
  const [items, setItems] = useState<AdsSwipeFile[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  function load() {
    fetch("/api/swipe-file")
      .then((r) => r.json())
      .then((d) => setItems(d.items ?? []));
  }

  useEffect(load, []);

  async function handleSubmit() {
    if (!form.marca || !form.resumen_patron) return;
    if (editingId) {
      await fetch(`/api/swipe-file/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/swipe-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setForm(emptyForm);
    setEditingId(null);
    load();
  }

  function handleEdit(item: AdsSwipeFile) {
    setEditingId(item.id);
    setForm({
      marca: item.marca,
      formato: item.formato ?? "",
      angulo: item.angulo ?? "",
      resumen_patron: item.resumen_patron,
    });
  }

  async function handleDelete(id: string) {
    await fetch(`/api/swipe-file/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold">Swipe File</h1>

      <div className="flex flex-col gap-2 border border-black/15 rounded-md p-3">
        <input
          className="border border-black/15 rounded-md p-2 text-sm"
          placeholder="Marca"
          value={form.marca}
          onChange={(e) => setForm((f) => ({ ...f, marca: e.target.value }))}
        />
        <div className="flex gap-2">
          <select
            className="border border-black/15 rounded-md p-2 text-sm flex-1"
            value={form.formato}
            onChange={(e) =>
              setForm((f) => ({ ...f, formato: e.target.value as Formato }))
            }
          >
            <option value="">Formato</option>
            {FORMATOS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
          <select
            className="border border-black/15 rounded-md p-2 text-sm flex-1"
            value={form.angulo}
            onChange={(e) =>
              setForm((f) => ({ ...f, angulo: e.target.value as Angulo }))
            }
          >
            <option value="">Angulo</option>
            {ANGULOS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
        <textarea
          className="border border-black/15 rounded-md p-2 text-sm min-h-20"
          placeholder="Resumen del patron (no texto literal completo)"
          value={form.resumen_patron}
          onChange={(e) =>
            setForm((f) => ({ ...f, resumen_patron: e.target.value }))
          }
        />
        <div className="flex gap-2">
          <button
            onClick={handleSubmit}
            className="bg-black text-white rounded-md py-2 px-4 text-sm font-medium"
          >
            {editingId ? "Guardar cambios" : "Agregar"}
          </button>
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="text-sm underline"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="border border-black/15 rounded-md p-3 flex flex-col gap-1"
          >
            <div className="flex justify-between items-start gap-2">
              <span className="font-medium text-sm">{item.marca}</span>
              <div className="flex gap-2 text-xs">
                <button onClick={() => handleEdit(item)} className="underline">
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="underline text-red-700"
                >
                  Borrar
                </button>
              </div>
            </div>
            <span className="text-xs text-black/60">
              {item.formato ?? "-"} · {item.angulo ?? "-"}
            </span>
            <p className="text-sm">{item.resumen_patron}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
