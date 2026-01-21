# Ejemplos de Prompts Generados para Sentinel AI

## Escenario 1: Usuario Explorador + Alerta EFOS (Warning)
**Contexto:**
- **Usuario:** Juan (Explorador)
- **Cursos:** Ninguno completado.
- **Alertas:** [WARNING] [EFOS] Nueva lista negra SAT: Se agregaron 50 empresas.
- **Bóveda:** Solo Checklists gratuitos disponibles.

**Prompt Resultante:**
\`\`\`text
Eres Sentinel AI...
PERFIL DEL USUARIO:
- Nivel de Suscripción: explorador
- Cursos Completados: Ninguno...
- Fecha Actual: 2026-01-20

ALERTAS FISCALES ACTIVAS (Prioridad Absoluta):
- [WARNING] [EFOS] Nueva lista negra SAT: Se agregaron 50 empresas.

DOCUMENTOS DISPONIBLES EN SU BÓVEDA (Recomendar solo si tiene acceso):
- [CHECKLISTS] Checklist de Materialidad Básica (Tier: explorador)

... (Instrucciones estándar) ...
\`\`\`

**Respuesta Esperada:**
\`\`\`json
{
  "analysis": "Se detectó actividad reciente en listas negras del SAT (69-B). Al no tener cursos de blindaje previos, su operación podría estar expuesta si trabaja con proveedores de riesgo.",
  "recommendations": [
    {
      "type": "vault",
      "title": "Descargar Checklist de Materialidad",
      "description": "Herramienta gratuita disponible para validar proveedores actuales.",
      "priority": "high"
    },
    {
      "type": "course",
      "title": "Introducción al Blindaje (Gratuito)",
      "description": "Aprenda los conceptos básicos para detectar EFOS antes de contratar.",
      "priority": "medium"
    },
    {
      "type": "upgrade",
      "title": "Subir a Nivel Protector",
      "description": "Para acceder al curso avanzado 'Blindaje Fiscal 360' y plantillas de contratos.",
      "priority": "low"
    }
  ],
  "diagnosticQuestions": [
    "¿Solicita la Opinión de Cumplimiento positiva antes de pagar a nuevos proveedores?",
    "¿Cuenta con expedientes físicos de 'entregables' para servicios intangibles?"
  ]
}
\`\`\`

---

## Escenario 2: Usuario Protector + Alerta Carta Porte (Critical)
**Contexto:**
- **Usuario:** Ana (Protector)
- **Cursos:** Blindaje Fiscal 360 (Completado).
- **Alertas:** [CRITICAL] [REFORMA] Carta Porte 3.1 Obligatoria: Sanciones activas.
- **Bóveda:** Contratos, Checklists, Guías avanzadas.

**Prompt Resultante:**
\`\`\`text
Eres Sentinel AI...
PERFIL DEL USUARIO:
- Nivel de Suscripción: protector
- Cursos Completados: blindaje-fiscal-360...

ALERTAS FISCALES ACTIVAS (Prioridad Absoluta):
- [CRITICAL] [REFORMA] Carta Porte 3.1 Obligatoria: Sanciones activas.

DOCUMENTOS DISPONIBLES EN SU BÓVEDA...
- [CONTRATOS] Cláusula Transporte Mercancías (Tier: protector)
...
\`\`\`

**Respuesta Esperada:**
\`\`\`json
{
  "analysis": "A pesar de tener un buen blindaje fiscal general, la nueva normativa de Carta Porte representa un riesgo operativo inmediato para el traslado de mercancías.",
  "recommendations": [
    {
      "type": "action",
      "title": "Auditoría de CFDI de Traslado",
      "description": "Verifique que sus facturas incluyan los nodos de georeferencia obligatorios.",
      "priority": "high"
    },
    {
      "type": "vault",
      "title": "Cláusula de Responsabilidad Carta Porte",
      "description": "Incorpore esta cláusula en sus contratos logísticos para deslindar responsabilidades.",
      "priority": "high"
    }
  ],
  "diagnosticQuestions": [
    "¿Su empresa utiliza transporte propio o contrata fleteros externos?",
    "¿Ya actualizó su sistema de facturación a la versión 3.1 del complemento?"
  ]
}
\`\`\`

---

## Escenario 3: Pérdidas Recurrentes + Usuario Estratega
**Contexto:**
- **Usuario:** Carlos (Estratega - VIP)
- **Alertas:** [WARNING] [SAT] Programa de vigilancia profunda: Pérdidas fiscales > 3 años.
- **Cursos:** Razón de Negocios (En Progreso).
- **Bóveda:** Todo disponible (Estudios de precios, Actas de asamblea).

**Prompt Resultante:**
\`\`\`text
Eres Sentinel AI...
PERFIL DEL USUARIO:
- Nivel de Suscripción: estratega
- Cursos En Progreso: razon-negocios-sat...

ALERTAS FISCALES ACTIVAS...
- [WARNING] [SAT] Programa de vigilancia profunda: Pérdidas fiscales > 3 años.

DOCUMENTOS DISPONIBLES...
- [FORMATOS] Estudio de Razón de Negocios (Tier: estratega)
- [ACTAS] Acta de Aportaciones para Futuros Aumentos (Tier: estratega)
...
\`\`\`

**Respuesta Esperada:**
\`\`\`json
{
  "analysis": "El SAT está fiscalizando agresivamente discrepancias entre ingresos y gastos. Al tener pérdidas recurrentes, debe sustentar la 'Razón de Negocios' de dicha inversión.",
  "recommendations": [
    {
      "type": "course",
      "title": "Finalizar Curso: Razón de Negocios",
      "description": "Es crítico que termine este módulo para entender cómo defender sus deducciones.",
      "priority": "high"
    },
    {
      "type": "vault",
      "title": "Plantilla: Estudio de Razón de Negocios",
      "description": "Documente la proyección de rentabilidad futura para justificar las pérdidas actuales.",
      "priority": "high"
    }
  ],
  "diagnosticQuestions": [
    "¿Sus pérdidas provienen de inversiones en activos fijos (Capex) o gastos operativos?",
    "¿Cuenta con un acta de asamblea que reconozca estas pérdidas y el plan de recuperación?"
  ]
}
\`\`\`
