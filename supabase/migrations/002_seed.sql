-- Seed inicial: brief de negocio y swipe file de competencia (resumenes de patron,
-- nunca texto literal completo).

INSERT INTO ads_brief (ppp, mecanismo_unico, mapa_errores, mapa_deseos, mapa_objeciones, mapa_creencias_falsas, testimonios)
VALUES (
  'Te traemos entre 20-40 pacientes nuevos con nuestro sistema, agenda llena en 45 dias o no pagan.',
  'El sistema completo ''Agenda Viva'' — landing pages con testeo A/B, CRM propio con seguimiento de cada lead, tracking real de conversiones via Meta Conversions API, y un proceso de escalamiento del paciente en 2-3 visitas partiendo de una consulta diagnostica paga.',
  'Gastan en publicidad sin sistema de seguimiento/CRM; contratan agencias genericas que no entienden el rubro estetico; dependen 100% del boca a boca o de que ellos mismos cierren cada paciente a mano.',
  'Agenda llena de forma predecible; verse profesionales y modernos frente a sus pacientes; dejar de depender de descuentos; un sistema que funcione sin que ellos esten mirando.',
  'Ya probe publicidad y no funciono; no tengo tiempo para meterme en marketing, tengo que atender pacientes; cuanto cuesta y en cuanto tiempo veo resultados; como se que esto no es una promesa vacia como las otras agencias.',
  'Que mas seguidores en Instagram = mas pacientes; que basta con estar en redes sin sistema de conversion detras; que el precio bajo o las promociones son la unica forma de atraer pacientes nuevos; que mas contenido = mas pacientes.',
  ''
);

INSERT INTO ads_swipe_file (marca, formato, angulo, resumen_patron) VALUES
('Sakamedi', 'camara', 'garantia_directa', 'Hook segmentado por facturacion + PPP (resultado+plazo+certeza) + mecanismo nombrado + objeciones en grupo de 3 + prueba social con dato ancla reutilizable.'),
('Sakamedi', 'testimonio', 'caso_estudio', 'Hook con resultado del cliente real + contexto del dolor + mecanismo en 3 pasos numerados y nombrado + fragmentos del cliente intercalados + resultado repetido + CTA.'),
('Sakamedi', 'camara', 'garantia_directa', 'Mismo template que la variante anterior, nombre de mecanismo distinto — testean nombres distintos para el mismo sistema, reutilizan el mismo dato de prueba social.'),
('Aristeia', 'camara', 'garantia_directa', 'Hook + PPP casi identico al nuestro + diferenciador + CTA, sin historia, muy corto (~15seg).'),
('Aristeia', 'testimonio', 'monologo_cliente', 'Mito personal + intento fallido con prueba + giro/insight + sistema descrito + resultado + deseo profundo detras del resultado (autonomia, no solo plata) + CTA.'),
('Aristeia', 'camara', 'mito_creencia', 'Nombra creencia falsa del rubro + valida por que suena logica + refuta con prueba social + reframe + CTA.'),
('Agencia Optima Digital', 'miro', 'diagnostico_patron', 'Dental, adaptar a estetica. Problema con caso concreto + causa real (optimizacion por cantidad no calidad) + solucion (sistema completo con landing + precalificacion + Meta Conversions API).'),
('Agencia Optima Digital', 'camara', 'diagnostico_patron', 'Dental, adaptar a estetica. Sintoma especifico + patron relatable + credibilidad + causa real no obvia + amplificacion de apuestas + CTA (adaptar CTA a landing, el original usa webinar, no replicar eso).'),
('Generico', 'slide', 'diagnostico_patron', 'Slide calificadora con 2 templates (A: calificador+promesa, B: calificador+objecion), criterio adaptado a facturacion/tipo de tratamiento/ubicacion (rotando), no marcas de tecnologia.');
