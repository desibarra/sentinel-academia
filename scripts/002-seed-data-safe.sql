-- Seed Data for Sentinel Academia - SAFE VERSION
-- Este script elimina datos existentes antes de insertarlos

-- ===========================================
-- LIMPIAR DATOS EXISTENTES
-- ===========================================

-- Eliminar en orden inverso por las foreign keys
DELETE FROM user_downloads;
DELETE FROM vault_documents;
DELETE FROM user_alert_reads;
DELETE FROM fiscal_alerts;
DELETE FROM certificates;
DELETE FROM user_progress;
DELETE FROM lessons;
DELETE FROM courses;
DELETE FROM risk_assessments;
-- NO eliminamos profiles porque pueden tener usuarios reales

-- ===========================================
-- CURSOS
-- ===========================================
INSERT INTO courses (slug, title, description, short_description, category, difficulty, estimated_hours, is_premium, required_tier, order_index, is_published, thumbnail_url)
VALUES
  (
    'blindaje-fiscal-360',
    'Blindaje Fiscal 360: Documentacion de Materialidad',
    'Aprende a estructurar y documentar la materialidad de tus operaciones para proteger tu empresa ante cualquier revision del SAT. Este curso cubre desde los fundamentos hasta casos practicos avanzados.',
    'Documenta la materialidad de tus operaciones y protege tu empresa.',
    'blindaje_fiscal',
    'advanced',
    12,
    true,
    'protector',
    1,
    true,
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop'
  ),
  (
    'gobierno-corporativo-pymes',
    'Gobierno Corporativo Estrategico para PyMEs',
    'Implementa estructuras de gobierno corporativo que fortalezcan tu empresa familiar. Desde asambleas hasta comites de auditoria, todo lo que necesitas para profesionalizar tu negocio.',
    'Profesionaliza tu empresa con gobierno corporativo efectivo.',
    'gobierno_corporativo',
    'intermediate',
    8,
    true,
    'protector',
    2,
    true,
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop'
  ),
  (
    'compliance-oficial-cumplimiento',
    'Compliance Corporativo y Oficial de Cumplimiento',
    'Descubre como implementar un programa de compliance efectivo y las funciones del oficial de cumplimiento en empresas mexicanas.',
    'Implementa compliance y evita sanciones regulatorias.',
    'compliance',
    'beginner',
    6,
    false,
    'explorador',
    3,
    true,
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop'
  ),
  (
    'razon-negocios-sat',
    'Razon de Negocios ante el SAT',
    'Entiende que es la razon de negocios y como documentarla correctamente para que tus operaciones sean inobjetables ante la autoridad fiscal.',
    'Fundamenta tus operaciones con razon de negocios solida.',
    'blindaje_fiscal',
    'intermediate',
    5,
    true,
    'protector',
    4,
    true,
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop'
  ),
  (
    'introduccion-blindaje',
    'Introduccion al Blindaje Fiscal',
    'Curso introductorio gratuito sobre los conceptos basicos del blindaje fiscal para PyMEs mexicanas.',
    'Conoce los fundamentos del blindaje fiscal.',
    'blindaje_fiscal',
    'beginner',
    3,
    false,
    'explorador',
    5,
    true,
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop'
  );

-- ===========================================
-- LECCIONES para "Blindaje Fiscal 360"
-- ===========================================
INSERT INTO lessons (course_id, slug, title, description, content_type, duration_minutes, order_index, is_premium)
SELECT 
  c.id,
  l.slug,
  l.title,
  l.description,
  l.content_type,
  l.duration_minutes,
  l.order_index,
  l.is_premium
FROM courses c
CROSS JOIN (
  VALUES 
    ('que-es-materialidad', 'Que es la Materialidad Fiscal', 'Definicion y marco legal de la materialidad en Mexico.', 'video', 15, 1, false),
    ('documentos-base', 'Documentos Base para Demostrar Materialidad', 'Los 12 documentos esenciales que toda operacion debe tener.', 'video', 25, 2, true),
    ('checklist-operaciones', 'Checklist de Operaciones', 'Herramienta interactiva para evaluar tus operaciones.', 'interactive_tool', 10, 3, true),
    ('casos-exito', 'Casos de Exito: Empresas Blindadas', 'Analisis de empresas que superaron revisiones del SAT.', 'case_study', 30, 4, true),
    ('plantillas-materialidad', 'Plantillas de Documentacion', 'Descarga plantillas listas para usar.', 'downloadable', 5, 5, true),
    ('examen-modulo-1', 'Evaluacion: Materialidad', 'Evalua tu comprension del modulo.', 'quiz', 20, 6, true)
) AS l(slug, title, description, content_type, duration_minutes, order_index, is_premium)
WHERE c.slug = 'blindaje-fiscal-360';

-- ===========================================
-- LECCIONES para "Gobierno Corporativo"
-- ===========================================
INSERT INTO lessons (course_id, slug, title, description, content_type, duration_minutes, order_index, is_premium)
SELECT 
  c.id,
  l.slug,
  l.title,
  l.description,
  l.content_type,
  l.duration_minutes,
  l.order_index,
  l.is_premium
FROM courses c
CROSS JOIN (
  VALUES 
    ('fundamentos-gc', 'Fundamentos del Gobierno Corporativo', 'Por que las PyMEs necesitan gobierno corporativo.', 'video', 20, 1, false),
    ('estructura-asambleas', 'Estructura de Asambleas de Accionistas', 'Como organizar y documentar asambleas efectivas.', 'video', 30, 2, true),
    ('consejo-administracion', 'El Consejo de Administracion', 'Funciones, composicion y mejores practicas.', 'video', 25, 3, true),
    ('comite-auditoria', 'Comite de Auditoria', 'Implementacion y funcionamiento del comite.', 'video', 20, 4, true),
    ('plantillas-gc', 'Plantillas de Actas y Documentos', 'Formatos listos para implementar.', 'downloadable', 5, 5, true)
) AS l(slug, title, description, content_type, duration_minutes, order_index, is_premium)
WHERE c.slug = 'gobierno-corporativo-pymes';

-- ===========================================
-- LECCIONES para "Compliance Corporativo"
-- ===========================================
INSERT INTO lessons (course_id, slug, title, description, content_type, duration_minutes, order_index, is_premium)
SELECT 
  c.id,
  l.slug,
  l.title,
  l.description,
  l.content_type,
  l.duration_minutes,
  l.order_index,
  l.is_premium
FROM courses c
CROSS JOIN (
  VALUES 
    ('que-es-compliance', 'Que es Compliance', 'Introduccion al cumplimiento normativo empresarial.', 'video', 15, 1, false),
    ('oficial-cumplimiento', 'El Oficial de Cumplimiento', 'Funciones y responsabilidades del oficial.', 'video', 20, 2, false),
    ('programa-compliance', 'Diseño del Programa de Compliance', 'Como crear un programa efectivo para tu empresa.', 'article', 25, 3, false),
    ('evaluacion-riesgos', 'Evaluacion de Riesgos', 'Metodologia para identificar y mitigar riesgos.', 'interactive_tool', 15, 4, false)
) AS l(slug, title, description, content_type, duration_minutes, order_index, is_premium)
WHERE c.slug = 'compliance-oficial-cumplimiento';

-- ===========================================
-- ALERTAS FISCALES
-- ===========================================
INSERT INTO fiscal_alerts (title, description, content, severity, category, is_published, published_at, is_premium)
VALUES
  (
    'Nueva lista EFOS publicada - 43 empresas agregadas',
    'El SAT ha actualizado la lista de empresas que emiten facturas de operaciones simuladas.',
    'El Servicio de Administracion Tributaria publico el 15 de enero la actualizacion de la lista definitiva del articulo 69-B del Codigo Fiscal. Se agregaron 43 nuevas empresas. Verifica que ninguno de tus proveedores aparezca en esta lista.',
    'warning',
    'efos',
    true,
    NOW() - INTERVAL '2 hours',
    false
  ),
  (
    'Miscelanea 2026 - Cambios en Carta Porte obligatorios',
    'Nuevos requisitos para el complemento Carta Porte entran en vigor.',
    'A partir del 1 de marzo de 2026, todos los contribuyentes que transporten mercancias deberan incluir informacion adicional en el complemento Carta Porte. Los nuevos campos incluyen datos del operador y georeferenciacion exacta.',
    'critical',
    'reforma',
    true,
    NOW() - INTERVAL '1 day',
    false
  ),
  (
    'SCJN resuelve amparo sobre Art. 69-B favorable a contribuyentes',
    'Jurisprudencia importante sobre el procedimiento de presuncion de operaciones inexistentes.',
    'La Segunda Sala de la Suprema Corte de Justicia de la Nacion resolvio que la autoridad fiscal debe notificar personalmente al contribuyente antes de incluirlo en la lista del 69-B. Este precedente puede ser utilizado para impugnar inclusiones sin debida notificacion.',
    'info',
    'jurisprudencia',
    true,
    NOW() - INTERVAL '3 days',
    false
  ),
  (
    'SAT intensifica revisiones a empresas con perdidas fiscales recurrentes',
    'Programa especial de revision para contribuyentes con perdidas en 3 o mas ejercicios.',
    'El SAT anuncio un programa de revision enfocado en empresas que han declarado perdidas fiscales consecutivas. Si tu empresa esta en esta situacion, es momento de revisar tu documentacion de materialidad y razon de negocios.',
    'warning',
    'sat',
    true,
    NOW() - INTERVAL '5 days',
    true
  ),
  (
    'Actualizacion de tasas de recargos para 2026',
    'Nuevas tasas de recargos aplicables a partir de enero 2026.',
    'La tasa de recargos por mora para 2026 se fijo en 1.47% mensual. Considera esto al calcular el costo de cualquier diferencia fiscal pendiente de regularizar.',
    'info',
    'general',
    true,
    NOW() - INTERVAL '1 week',
    false
  );

-- ===========================================
-- DOCUMENTOS DE VAULT
-- ===========================================
INSERT INTO vault_documents (title, description, category, file_url, file_type, is_premium, required_tier)
VALUES
  (
    'Acta de Asamblea Ordinaria',
    'Formato profesional de acta de asamblea ordinaria de accionistas con todos los requisitos legales.',
    'actas',
    '/templates/acta-asamblea-ordinaria.docx',
    'docx',
    true,
    'protector'
  ),
  (
    'Contrato de Prestacion de Servicios Profesionales',
    'Modelo de contrato para servicios profesionales con clausulas de materialidad y razon de negocios.',
    'contratos',
    '/templates/contrato-servicios.docx',
    'docx',
    true,
    'protector'
  ),
  (
    'Politica de Precios de Transferencia',
    'Documento de politica interna para operaciones entre partes relacionadas.',
    'politicas',
    '/templates/politica-precios-transferencia.pdf',
    'pdf',
    true,
    'estratega'
  ),
  (
    'Checklist de Documentacion de Materialidad',
    'Lista de verificacion de los documentos necesarios para demostrar materialidad.',
    'checklists',
    '/templates/checklist-materialidad.xlsx',
    'xlsx',
    false,
    'explorador'
  ),
  (
    'Formato de Estudio de Razon de Negocios',
    'Plantilla para documentar la razon de negocios de operaciones relevantes.',
    'formatos',
    '/templates/estudio-razon-negocios.docx',
    'docx',
    true,
    'protector'
  );
