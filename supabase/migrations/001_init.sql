-- Zeltra Ads · Guionizacion
-- Todas las tablas llevan prefijo ads_ para convivir con las tablas de
-- Cerebro de Contenido en la misma base de datos. No tocar tablas sin ese prefijo.

CREATE TABLE ads_brief (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ppp TEXT,
  mecanismo_unico TEXT,
  mapa_errores TEXT,
  mapa_deseos TEXT,
  mapa_objeciones TEXT,
  mapa_creencias_falsas TEXT,
  testimonios TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE ads_swipe_file (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  marca TEXT NOT NULL,
  formato TEXT,
  angulo TEXT,
  resumen_patron TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE ads_ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  formato TEXT NOT NULL CHECK (formato IN ('camara', 'miro', 'testimonio', 'slide')),
  sub_variante TEXT,
  angulo TEXT NOT NULL CHECK (angulo IN ('garantia_directa', 'caso_estudio', 'monologo_cliente', 'mito_creencia', 'diagnostico_patron')),
  idea_resumen TEXT NOT NULL,
  favorito BOOLEAN DEFAULT FALSE,
  usado BOOLEAN DEFAULT FALSE,
  nota TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE ads_guiones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idea_id UUID REFERENCES ads_ideas(id) ON DELETE CASCADE,
  guion_usuario TEXT NOT NULL,
  revision_ia TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
