"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { AdsIdea } from "@/lib/types";

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<AdsIdea[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function load() {
    fetch("/api/ideas")
      .then((r) => r.json())
      .then((d) => setIdeas(d.ideas ?? []));
  }

  useEffect(load, []);

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    const res = await fetch("/api/generar-ideas", { method: "POST" });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Error generando ideas.");
      setGenerating(false);
      return;
    }
    setGenerating(false);
    load();
  }

  async function toggleFavorito(idea: AdsIdea) {
    await fetch(`/api/ideas/${idea.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorito: !idea.favorito }),
    });
    load();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center gap-2">
        <h1 className="text-xl font-semibold">Ideas</h1>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="bg-black text-white rounded-md py-2 px-4 text-sm font-medium disabled:opacity-50"
        >
          {generating ? "Generando..." : "Generar 6 ideas"}
        </button>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex flex-col gap-3">
        {ideas.map((idea) => (
          <div
            key={idea.id}
            className="border border-black/15 rounded-md p-3 flex flex-col gap-2"
          >
            <div className="flex justify-between items-start gap-2">
              <span className="text-xs text-black/60">
                {idea.formato}
                {idea.sub_variante ? ` · ${idea.sub_variante}` : ""} · {idea.angulo}
              </span>
              <button
                onClick={() => toggleFavorito(idea)}
                className="text-lg leading-none"
                aria-label="Favorito"
              >
                {idea.favorito ? "★" : "☆"}
              </button>
            </div>
            <p className="text-sm">{idea.idea_resumen}</p>
            <Link
              href={`/ideas/${idea.id}`}
              className="text-sm underline self-start"
            >
              Profundizar
            </Link>
          </div>
        ))}
        {ideas.length === 0 && (
          <p className="text-sm text-black/60">
            Todavia no hay ideas generadas.
          </p>
        )}
      </div>
    </div>
  );
}
