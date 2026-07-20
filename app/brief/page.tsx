"use client";

import { useEffect, useState } from "react";
import type { AdsBrief } from "@/lib/types";

const FIELDS: { key: keyof AdsBrief; label: string }[] = [
  { key: "ppp", label: "PPP (Promesa Principal del Producto)" },
  { key: "mecanismo_unico", label: "Mecanismo unico" },
  { key: "mapa_errores", label: "Mapa de errores" },
  { key: "mapa_deseos", label: "Mapa de deseos" },
  { key: "mapa_objeciones", label: "Mapa de objeciones" },
  { key: "mapa_creencias_falsas", label: "Mapa de creencias falsas" },
  { key: "testimonios", label: "Testimonios" },
];

export default function BriefPage() {
  const [brief, setBrief] = useState<Partial<AdsBrief>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/brief")
      .then((r) => r.json())
      .then((d) => setBrief(d.brief ?? {}));
  }, []);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/brief", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(brief),
    });
    const data = await res.json();
    setBrief(data.brief);
    setSaving(false);
    setSaved(true);
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold">Brief</h1>
      {FIELDS.map(({ key, label }) => (
        <div key={key} className="flex flex-col gap-1">
          <label className="text-sm font-medium">{label}</label>
          <textarea
            className="border border-black/15 rounded-md p-2 text-sm min-h-24"
            value={(brief[key] as string) ?? ""}
            onChange={(e) => setBrief((b) => ({ ...b, [key]: e.target.value }))}
          />
        </div>
      ))}
      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-black text-white rounded-md py-2 px-4 text-sm font-medium self-start disabled:opacity-50"
      >
        {saving ? "Guardando..." : "Guardar"}
      </button>
      {saved && <p className="text-sm text-green-700">Guardado.</p>}
    </div>
  );
}
