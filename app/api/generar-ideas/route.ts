import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { getAnthropic, CLAUDE_MODEL } from "@/lib/anthropic";
import { buildGenerarIdeasPrompt } from "@/lib/prompts";
import type { AdsIdea } from "@/lib/types";

function extractJson(text: string) {
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("La respuesta de Claude no contenia un array JSON.");
  return JSON.parse(match[0]);
}

export async function POST() {
  const supabaseAdmin = getSupabaseAdmin();

  const [{ data: brief }, { data: swipeFile, error: swipeError }] = await Promise.all([
    supabaseAdmin
      .from("ads_brief")
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabaseAdmin.from("ads_swipe_file").select("*"),
  ]);

  if (swipeError) {
    return NextResponse.json({ error: swipeError.message }, { status: 500 });
  }

  const prompt = buildGenerarIdeasPrompt(brief ?? {}, swipeFile ?? []);

  const anthropic = getAnthropic();
  const message = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 2048,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    return NextResponse.json({ error: "Claude no devolvio texto." }, { status: 500 });
  }

  let ideas: Pick<AdsIdea, "formato" | "sub_variante" | "angulo" | "idea_resumen">[];
  try {
    ideas = extractJson(textBlock.text);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Error parseando la respuesta." },
      { status: 500 }
    );
  }

  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("ads_ideas")
    .insert(ideas.map((i) => ({ ...i, favorito: false, usado: false })))
    .select();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ ideas: inserted });
}
