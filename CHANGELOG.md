# Changelog - Sentinel Academia

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/).

---

## [Unreleased]

### 🚀 En Desarrollo
- Sistema de lecciones con video player
- Tracking de progreso en tiempo real
- Sistema de certificados PDF
- Notificaciones en tiempo real

---

## [0.3.0] - 2026-01-20

### ✨ Added - FASE DE INTELIGENCIA FISCAL Y BÓVEDA

- **Dashboard AI Widget:**
  - Panel "Centro de Comando" en Dashboard.
  - Lógica híbrida: Alertas críticas (Reglas) + Análisis de IA (Mock).
  - Estados: Idle, Loading, Ready con feedback visual premium.

- **Tutor Contextual de Curso:**
  - Nuevo widget vertical `CourseAIWidget` en vista de lecciones.
  - Detecta contexto del curso y cruza con alertas activas del usuario.
  - Modo "Antes de completar": Ayuda a entender conceptos.
  - Modo "Después de completar": Sugiere pasos de implementación.

- **Bóveda Inteligente (Smart Vault):**
  - Nueva arquitectura en `/dashboard/vault`.
  - Componente `VaultLayout` unificado con lista y asistente lateral.
  - Filtrado instantáneo por nivel de suscripción y categoría.
  - Asistente: Explica utilidad y riesgos cubiertos por cada documento.

- **Sistema de Progreso:**
  - Server Action `toggleLessonCompletion` con revalidación de caché.
  - UI Optimista en botón de "Marcar como Completada".

- **Servicios:**
  - `recommendation-service.ts`: Centraliza la lógica de sugerencias.
  - `vault-service.ts`: Abstracción limpia para fetch de documentos.
  - `mock-service.ts`: Simulación realista de LLM con latencia y respuestas contextuales.

---

## [0.2.0] - 2026-01-19

### ✨ Added - FASE 0: PREPARACIÓN Y LIMPIEZA

- **Git Repository:** Inicializado repositorio Git con commit inicial
- **Configuración:**
  - Creado `.env.example` con documentación completa de variables
  - Corregido `next.config.mjs` eliminando malas prácticas
  - Agregados headers de seguridad (HSTS, X-Frame-Options, CSP, etc.)
  - Configurada optimización de imágenes con remote patterns
- **Documentación:**
  - Creado `README.md` completo con instrucciones de setup
  - Creado `ROADMAP_IMPLEMENTACION.md` con estrategia de 5 fases
  - Creado `CHANGELOG.md` (este archivo)
- **Limpieza:**
  - Eliminada duplicación de `globals.css` en carpeta `styles/`
  - Removida carpeta `styles/` completa

### 🔧 Changed

- **next.config.mjs:**
  - `typescript.ignoreBuildErrors`: `true` → `false` ✅
  - `images.unoptimized`: `true` → `false` ✅
  - Agregados `remotePatterns` para Unsplash y Supabase
  - Agregada función `headers()` con 6 headers de seguridad

### 📝 Documentation

- Análisis exhaustivo del proyecto en `ANALISIS_PROYECTO.md`
- Roadmap de implementación en 5 fases
- README con instrucciones completas de setup y deployment

---

## [0.1.0] - 2026-01-19

### ✨ Initial Release - Estado Base del Proyecto

#### Frontend (75% completo)

- **UI Components:** 57 componentes shadcn/ui implementados
- **Autenticación UI:**
  - Página de login (`/auth/login`)
  - Página de registro (`/auth/register`)
  - Callback handler OAuth (`/auth/callback`)
- **Dashboard:**
  - Layout con sidebar y header
  - Página principal con 4 tarjetas de estadísticas
  - Grid de cursos activos
  - Widget de alertas fiscales
  - Widget de acciones rápidas
- **Cursos:**
  - Listado de cursos (`/dashboard/courses`)
  - Filtros por categoría (UI)
  - Vista detalle de curso (parcial)
- **Onboarding:**
  - Diagnóstico fiscal de 11 preguntas (`/onboarding/diagnostic`)
  - Página de resultados con scoring (`/onboarding/results`)
  - Algoritmo de scoring por 4 dimensiones
  - Generación de recomendaciones personalizadas

#### Backend (10% completo)

- **Database Schema:**
  - 10 tablas diseñadas en PostgreSQL
  - Row Level Security (RLS) en todas las tablas
  - Triggers automáticos para perfiles y tiempo de aprendizaje
  - Índices de performance
  - Foreign keys con CASCADE
- **Seed Data:**
  - 5 cursos de ejemplo
  - Lecciones para cada curso
  - 5 alertas fiscales
  - 5 documentos de vault
- **Supabase Clients:**
  - Cliente browser (`lib/supabase/client.ts`)
  - Cliente server (`lib/supabase/server.ts`)
  - Proxy middleware (`lib/supabase/proxy.ts`)

#### Stack Tecnológico

- Next.js 16.0.10 (App Router)
- React 19.2.0
- TypeScript ^5
- Tailwind CSS 4.1.9
- Supabase (SSR 0.8.0)
- shadcn/ui components
- Framer Motion 12.27.0
- React Hook Form 7.60.0 + Zod 3.25.76
- Recharts 2.15.4

#### Conocidos Issues

- ❌ Sin conexión a Supabase (schema no ejecutado)
- ❌ Sin variables de entorno configuradas
- ❌ Sin middleware de autenticación
- ❌ Rutas no protegidas
- ❌ Todos los datos son mock (no persistentes)
- ❌ TypeScript build errors ignorados (corregido en v0.2.0)
- ❌ Imágenes sin optimizar (corregido en v0.2.0)

---

## Próximos Pasos

### FASE 1: Conectividad Supabase + Auth Básica (3-4 días)
- [ ] Crear proyecto en Supabase
- [ ] Ejecutar migrations SQL
- [ ] Configurar `.env.local`
- [ ] Implementar middleware de autenticación
- [ ] Proteger rutas `/dashboard/*`
- [ ] Implementar password reset flow

### FASE 2: Migración de Datos Mock a Reales (5-7 días)
- [ ] Crear servicios de acceso a datos
- [ ] Crear hooks reutilizables
- [ ] Migrar dashboard a datos reales
- [ ] Migrar cursos a datos reales
- [ ] Implementar persistencia de diagnóstico

### FASE 3: Sistema de Lecciones y Progreso (4-5 días)
- [ ] Vista de lección individual
- [ ] Video player integrado
- [ ] Sistema de progreso persistente
- [ ] Tracking de tiempo de estudio

### FASE 4: Seguridad y Calidad (2-3 días)
- [ ] Auditoría de RLS
- [ ] Validación de inputs con Zod
- [ ] Error boundaries
- [ ] Loading states y skeletons

### FASE 5: Refinamiento y MVP (2-3 días)
- [ ] Búsqueda de cursos
- [ ] Notificaciones básicas
- [ ] Configuración de usuario
- [ ] Testing manual completo
- [ ] Deployment a producción

---

## Convenciones de Commits

- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de formato (no afectan código)
- `refactor:` Refactorización de código
- `test:` Agregar o modificar tests
- `chore:` Tareas de mantenimiento

---

**Mantenido por:** Equipo de Desarrollo Sentinel Academia  
**Última actualización:** 19 de Enero, 2026
