import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { getAnthropic, CLAUDE_MODEL } from "@/lib/anthropic";
import { buildGenerarRevisionPrompt } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  const { idea_id, guion_usuario, guion_id } = await req.json();

  if (!idea_id || !guion_usuario) {
    return NextResponse.json(
      { error: "idea_id y guion_usuario son requeridos." },
      { status: 400 }
    );
  }

  const supabaseAdmin = getSupabaseAdmin();

  const [{ data: idea, error: ideaError }, { data: brief }] = await Promise.all([
    supabaseAdmin.from("ads_ideas").select("*").eq("id", idea_id).single(),
    supabaseAdmin
      .from("ads_brief")
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  if (ideaError) return NextResponse.json({ error: ideaError.message }, { status: 500 });

  const prompt = buildGenerarRevisionPrompt(guion_usuario, idea, brief ?? {});

  const anthropic = getAnthropic();
  const message = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    return NextResponse.json({ error: "Claude no devolvio texto." }, { status: 500 });
  }

  const revision_ia = textBlock.text;

  const { data: guion, error: guionError } = guion_id
    ? await supabaseAdmin
        .from("ads_guiones")
        .update({ guion_usuario, revision_ia })
        .eq("id", guion_id)
        .select()
        .single()
    : await supabaseAdmin
        .from("ads_guiones")
        .insert({ idea_id, guion_usuario, revision_ia })
        .select()
        .single();

  if (guionError) return NextResponse.json({ error: guionError.message }, { status: 500 });

  return NextResponse.json({ guion });
}
