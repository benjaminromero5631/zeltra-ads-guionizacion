import type { AdsBrief, AdsSwipeFile, AdsIdea } from "@/lib/types";

const REGLAS_FIJAS = `
Reglas fijas para CUALQUIER anuncio, sin excepcion:
- Maximo 1:30 de duracion.
- El gancho debe funcionar en los primeros 3 segundos.
- El CTA es siempre a la landing page — nunca WhatsApp, nunca DM, nunca webinar, aunque el swipe file de competencia muestre otras variantes.
- Voz de marca ("nosotros", "nuestro sistema"), nunca primera persona personal.
- Si se nombra el mecanismo unico en cualquier formato, describirlo en pasos numerados (2 a 4 pasos).
`.trim();

const REGLAS_FORMATO = `
Reglas por formato:
- camara: caminando o estatico, arco libre pero debe tocar dolor -> oferta -> convencimiento -> CTA. Texto en pantalla obligatorio. El argumento de convencimiento es flexible (urgencia, prueba social, garantia).
- miro: arco fijo Problema -> Causa -> Solucion -> CTA. Formato split screen fijo (video arriba + Miro/pizarra abajo).
- testimonio: elegir sub_variante segun la idea: "entrevista", "caso_de_estudio_narrado" o "monologo_del_cliente".
- slide: usar uno de dos templates calificadores, indicando el template usado como sub_variante ("template_a" o "template_b"):
  A: "Clinicas de [criterio] que [detalle]. Queremos llevarte mas [resultado]"
  B: "Si [criterio], pero has tenido [objecion], queremos ayudarte"
  El criterio debe rotar entre facturacion, tipo de tratamiento y ubicacion. Pensar en 3-4 variantes automaticas posibles cambiando solo el dato especifico (no hace falta generarlas todas, pero la idea_resumen debe dejarlo claro).
`.trim();

const FORMATOS = ["camara", "miro", "testimonio", "slide"] as const;
const ANGULOS = [
  "garantia_directa",
  "caso_estudio",
  "monologo_cliente",
  "mito_creencia",
  "diagnostico_patron",
] as const;

function briefToText(brief: Partial<AdsBrief>) {
  return `
PPP: ${brief.ppp ?? "(vacio)"}
Mecanismo unico: ${brief.mecanismo_unico ?? "(vacio)"}
Mapa de errores: ${brief.mapa_errores ?? "(vacio)"}
Mapa de deseos: ${brief.mapa_deseos ?? "(vacio)"}
Mapa de objeciones: ${brief.mapa_objeciones ?? "(vacio)"}
Mapa de creencias falsas: ${brief.mapa_creencias_falsas ?? "(vacio)"}
Testimonios: ${brief.testimonios ?? "(vacio, no inventar datos ni cifras si esta vacio)"}
`.trim();
}

function swipeFileToText(items: AdsSwipeFile[]) {
  if (items.length === 0) return "(sin swipe file cargado)";
  return items
    .map(
      (i) =>
        `- [${i.marca}] formato: ${i.formato ?? "-"}, angulo: ${i.angulo ?? "-"} — ${i.resumen_patron}`
    )
    .join("\n");
}

export function buildGenerarIdeasPrompt(brief: Partial<AdsBrief>, swipeFile: AdsSwipeFile[]) {
  return `
Eres estratega de guiones de anuncios de Meta Ads para Zeltra (@zeltra.ia), agencia B2B que vende su sistema a clinicas esteticas.

BRIEF DEL NEGOCIO:
${briefToText(brief)}

SWIPE FILE DE COMPETENCIA (resumenes de patron, no copiar texto literal, usar solo como inspiracion estructural):
${swipeFileToText(swipeFile)}

${REGLAS_FIJAS}

${REGLAS_FORMATO}

Formatos validos: ${FORMATOS.join(", ")}
Angulos validos: ${ANGULOS.join(", ")}
Hay 20 combinaciones posibles (4 formatos x 5 angulos).

Genera exactamente 6 ideas de anuncios, mezclando formato x angulo. Evita repetir la misma combinacion formato+angulo dentro de esta tanda de 6 si es posible.

Responde EXCLUSIVAMENTE con un array JSON valido, sin texto antes ni despues, con este formato exacto:
[{"formato": "...", "sub_variante": "..." o null, "angulo": "...", "idea_resumen": "..."}]

"idea_resumen" debe ser un resumen concreto y accionable de la idea (3-5 lineas), no un titulo generico.
`.trim();
}

export function buildGenerarRevisionPrompt(
  guionUsuario: string,
  idea: Pick<AdsIdea, "formato" | "sub_variante" | "angulo" | "idea_resumen">,
  brief: Partial<AdsBrief>
) {
  return `
Eres asesor de guiones de anuncios de Meta Ads para Zeltra (@zeltra.ia), agencia B2B que vende su sistema a clinicas esteticas.

BRIEF DEL NEGOCIO:
${briefToText(brief)}

IDEA ORIGINAL SOBRE LA QUE SE ESCRIBIO EL GUION:
- Formato: ${idea.formato}${idea.sub_variante ? ` (${idea.sub_variante})` : ""}
- Angulo: ${idea.angulo}
- Resumen: ${idea.idea_resumen}

${REGLAS_FIJAS}

${REGLAS_FORMATO}

GUION ESCRITO POR EL USUARIO:
"""
${guionUsuario}
"""

Tu tarea es asesorar punto por punto sobre este guion. NO reescribas el guion completo ni entregues una version alternativa completa. Responde en este formato, en espanol:

**Que sirve:**
(lista breve de lo que funciona y por que — evalua especificamente si el gancho funciona en 3 segundos, si la oferta esta nombrada, si el CTA es a landing, y si respeta el arco del angulo elegido)

**Que no sirve:**
(lista breve de lo que falla o esta debil, siendo especifico sobre que parte del guion)

**Sugerencia concreta:**
(una sugerencia puntual y accionable para mejorar la parte mas debil, sin reescribir el guion completo)
`.trim();
}
