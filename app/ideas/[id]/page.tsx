"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import type { AdsIdea, AdsGuion } from "@/lib/types";

export default function IdeaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [idea, setIdea] = useState<AdsIdea | null>(null);
  const [guionId, setGuionId] = useState<string | null>(null);
  const [guionUsuario, setGuionUsuario] = useState("");
  const [revision, setRevision] = useState<string | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/ideas/${id}`)
      .then((r) => r.json())
      .then((d) => setIdea(d.idea ?? null));

    fetch(`/api/guiones?idea_id=${id}`)
      .then((r) => r.json())
      .then((d) => {
        const guion: AdsGuion | null = d.guion ?? null;
        if (guion) {
          setGuionId(guion.id);
          setGuionUsuario(guion.guion_usuario);
          setRevision(guion.revision_ia);
        }
      });
  }, [id]);

  async function handleReview() {
    if (!guionUsuario.trim()) return;
    setReviewing(true);
    setError(null);
    const res = await fetch("/api/generar-revision", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idea_id: id,
        guion_usuario: guionUsuario,
        guion_id: guionId,
      }),
    });
    const data = await res.json();
    setReviewing(false);
    if (!res.ok) {
      setError(data.error ?? "Error revisando el guion.");
      return;
    }
    setGuionId(data.guion.id);
    setRevision(data.guion.revision_ia);
  }

  if (!idea) return <p className="text-sm text-black/60">Cargando...</p>;

  return (
    <div className="flex flex-col gap-6">
      <Link href="/" className="text-sm underline self-start">
        ← Volver a ideas
      </Link>

      <div className="border border-black/15 rounded-md p-3 flex flex-col gap-1">
        <span className="text-xs text-black/60">
          {idea.formato}
          {idea.sub_variante ? ` · ${idea.sub_variante}` : ""} · {idea.angulo}
        </span>
        <p className="text-sm">{idea.idea_resumen}</p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Tu guion</label>
        <textarea
          className="border border-black/15 rounded-md p-2 text-sm min-h-48"
          value={guionUsuario}
          onChange={(e) => setGuionUsuario(e.target.value)}
          placeholder="Escribe aqui tu guion..."
        />
        <button
          onClick={handleReview}
          disabled={reviewing}
          className="bg-black text-white rounded-md py-2 px-4 text-sm font-medium self-start disabled:opacity-50"
        >
          {reviewing ? "Revisando..." : "Revisar"}
        </button>
        {error && <p className="text-sm text-red-700">{error}</p>}
      </div>

      {revision && (
        <div className="border border-black/15 rounded-md p-3 flex flex-col gap-2 whitespace-pre-wrap text-sm bg-black/[.02]">
          {revision}
        </div>
      )}
    </div>
  );
}
