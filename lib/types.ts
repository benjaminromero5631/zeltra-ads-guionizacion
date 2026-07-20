export type Formato = "camara" | "miro" | "testimonio" | "slide";

export type Angulo =
  | "garantia_directa"
  | "caso_estudio"
  | "monologo_cliente"
  | "mito_creencia"
  | "diagnostico_patron";

export interface AdsBrief {
  id: string;
  ppp: string | null;
  mecanismo_unico: string | null;
  mapa_errores: string | null;
  mapa_deseos: string | null;
  mapa_objeciones: string | null;
  mapa_creencias_falsas: string | null;
  testimonios: string | null;
  updated_at: string;
}

export interface AdsSwipeFile {
  id: string;
  marca: string;
  formato: Formato | null;
  angulo: Angulo | null;
  resumen_patron: string;
  created_at: string;
}

export interface AdsIdea {
  id: string;
  formato: Formato;
  sub_variante: string | null;
  angulo: Angulo;
  idea_resumen: string;
  favorito: boolean;
  usado: boolean;
  nota: string | null;
  created_at: string;
}

export interface AdsGuion {
  id: string;
  idea_id: string;
  guion_usuario: string;
  revision_ia: string | null;
  created_at: string;
}
