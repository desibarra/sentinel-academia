# 🚀 ROADMAP DE IMPLEMENTACIÓN - SENTINEL ACADEMIA

**Fecha:** 19 de Enero, 2026  
**Objetivo:** Llevar el proyecto desde 45% completitud hasta MVP funcional en producción  
**Arquitecto Lead:** Senior Full-Stack Developer

---

## 📋 RESUMEN EJECUTIVO DEL ESTADO ACTUAL

### Puntos Clave (Top 20)

1. **Frontend 75% completo** - UI shadcn premium, 57 componentes, diseño responsive
2. **Backend 10% completo** - Schema SQL diseñado pero NO ejecutado en Supabase
3. **Sin conexión a BD** - Toda la app usa datos mock hardcodeados
4. **Sin .env.local** - No hay credenciales de Supabase configuradas
5. **Auth 70% completa** - UI funcional, falta middleware y protección de rutas
6. **Diagnóstico 85% completo** - Lógica de scoring implementada, falta persistencia
7. **Dashboard 60%** - UI completa, datos mock, necesita integración con Supabase
8. **Cursos 50%** - Listado funcional, detalle parcial, sin sistema de lecciones
9. **Sin middleware** - Rutas protegidas accesibles sin autenticación
10. **TypeScript errors ignorados** - `ignoreBuildErrors: true` (mala práctica)
11. **Images unoptimized** - No listo para producción
12. **globals.css duplicado** - Existe en app/ y styles/
13. **Sin tests** - Cero cobertura de testing
14. **Sin Git repo** - Proyecto no versionado
15. **Schema SQL profesional** - RLS, triggers, índices bien diseñados
16. **10 tablas diseñadas** - profiles, courses, lessons, user_progress, etc.
17. **Seed data preparado** - 5 cursos, lecciones, alertas fiscales
18. **Stack moderno** - Next.js 16, React 19, Supabase, TypeScript
19. **Sin sistema de pagos** - Tiers definidos pero no funcionales
20. **Sin video player** - Core del LMS no implementado

### Módulos y Dependencias

| Módulo | % Avance | Estado | Depende de | Prioridad |
|--------|----------|--------|------------|-----------|
| UI Components | 100% | ✅ Listo | - | - |
| Supabase Config | 0% | ❌ Bloqueador | - | **P0** |
| Auth Middleware | 0% | ❌ Crítico | Supabase | **P0** |
| Dashboard (datos reales) | 20% | 🚧 Parcial | Supabase, Auth | **P1** |
| Cursos (listado) | 50% | 🚧 Parcial | Supabase, Auth | **P1** |
| Cursos (detalle) | 30% | 🚧 Parcial | Supabase, Auth | **P1** |
| Diagnóstico (persistencia) | 15% | 🚧 Parcial | Supabase, Auth | P2 |
| Sistema de Lecciones | 0% | ❌ No iniciado | Cursos | P2 |
| Video Player | 0% | ❌ No iniciado | Lecciones | P2 |
| Sistema de Progreso | 0% | ❌ No iniciado | Lecciones | P2 |
| Pagos/Suscripciones | 0% | ❌ No iniciado | Auth | P3 |

### Qué está listo solo en UI

**Solo UI (sin backend):**
- ✅ Páginas de login/registro
- ✅ Dashboard principal (cards, gráficos)
- ✅ Listado de cursos
- ✅ Sidebar y header
- ✅ Diagnóstico fiscal (cuestionario y resultados)
- ✅ Alertas fiscales (widget)
- ✅ Acciones rápidas (widget)
- ✅ Tarjetas de estadísticas

**Depende de Supabase/Auth:**
- ❌ Protección de rutas
- ❌ Carga de perfil de usuario
- ❌ Estadísticas reales
- ❌ Cursos desde BD
- ❌ Progreso de usuario
- ❌ Guardado de diagnóstico
- ❌ Alertas fiscales desde BD
- ❌ Sistema de lecciones
- ❌ Tracking de tiempo

---

## 🎯 ESTRATEGIA DE IMPLEMENTACIÓN POR FASES

### FASE 0: PREPARACIÓN Y LIMPIEZA (1-2 días)
**Objetivo:** Limpiar deuda técnica básica y preparar entorno

#### Tareas:
1. ✅ Inicializar repositorio Git
2. ✅ Eliminar duplicación de `globals.css`
3. ✅ Crear `.env.example` documentado
4. ✅ Corregir `next.config.mjs` (quitar ignoreBuildErrors)
5. ✅ Crear estructura de documentación (README.md básico)
6. ✅ Crear CHANGELOG.md

**Entregables:**
- Repo Git inicializado
- Configuración limpia
- Documentación base

---

### FASE 1: CONECTIVIDAD SUPABASE + AUTH BÁSICA (3-4 días)
**Objetivo:** Conectar Supabase y tener autenticación funcional con protección de rutas

#### 1.1 Configuración de Supabase
- [ ] Crear proyecto en Supabase
- [ ] Ejecutar `001-create-schema.sql`
- [ ] Ejecutar `002-seed-data.sql`
- [ ] Verificar tablas y RLS policies
- [ ] Configurar Storage buckets (para futuro)

#### 1.2 Variables de Entorno
- [ ] Crear `.env.local` con credenciales
- [ ] Actualizar `.env.example`
- [ ] Documentar variables necesarias

#### 1.3 Clientes de Supabase
- [ ] Refinar `lib/supabase/client.ts`
- [ ] Refinar `lib/supabase/server.ts`
- [ ] Crear helpers de autenticación

#### 1.4 Middleware de Protección
- [ ] Crear `middleware.ts` en raíz
- [ ] Proteger rutas `/dashboard/*`
- [ ] Redirigir usuarios autenticados de `/auth`
- [ ] Testing de protección

#### 1.5 Flujos de Auth Completos
- [ ] Verificar login/logout
- [ ] Verificar registro + email confirmation
- [ ] Implementar password reset flow
- [ ] Crear página `/auth/forgot-password`
- [ ] Crear página `/auth/reset-password`

**Entregables:**
- ✅ Supabase conectado y funcional
- ✅ Auth completa con protección de rutas
- ✅ Middleware funcionando
- ✅ Variables de entorno configuradas

**Bloqueadores resueltos:**
- ✅ Sin conexión a BD
- ✅ Sin variables de entorno
- ✅ Sin protección de rutas

---

### FASE 2: MIGRACIÓN DE DATOS MOCK A REALES (5-7 días)
**Objetivo:** Reemplazar todos los datos mock con datos de Supabase

#### 2.1 Capa de Servicios
- [ ] Crear `lib/services/user-service.ts`
- [ ] Crear `lib/services/course-service.ts`
- [ ] Crear `lib/services/diagnostic-service.ts`
- [ ] Crear `lib/services/alert-service.ts`

#### 2.2 Hooks Reutilizables
- [ ] `hooks/use-user.ts` - Usuario autenticado
- [ ] `hooks/use-profile.ts` - Perfil del usuario
- [ ] `hooks/use-courses.ts` - Listado de cursos
- [ ] `hooks/use-course.ts` - Detalle de curso
- [ ] `hooks/use-user-progress.ts` - Progreso del usuario
- [ ] `hooks/use-alerts.ts` - Alertas fiscales

#### 2.3 Dashboard con Datos Reales
- [ ] Migrar `app/dashboard/page.tsx`
- [ ] Cargar perfil de usuario
- [ ] Calcular estadísticas reales:
  - Tiempo de aprendizaje (desde user_progress)
  - Cursos activos (count de in_progress)
  - Certificados (count de certificates)
  - Puntos comunidad (desde profiles)
- [ ] Cargar cursos activos del usuario
- [ ] Cargar alertas fiscales publicadas
- [ ] Implementar loading states
- [ ] Implementar error handling

#### 2.4 Listado de Cursos
- [ ] Migrar `app/dashboard/courses/page.tsx`
- [ ] Cargar cursos desde Supabase
- [ ] Implementar filtros funcionales
- [ ] Cargar progreso del usuario por curso
- [ ] Implementar paginación (opcional)

#### 2.5 Detalle de Curso
- [ ] Implementar `app/dashboard/courses/[id]/page.tsx`
- [ ] Cargar curso completo con lecciones
- [ ] Mostrar progreso del usuario
- [ ] Sidebar con índice de lecciones
- [ ] Indicadores de lecciones completadas
- [ ] Botón "Continuar" a última lección

#### 2.6 Persistencia de Diagnóstico
- [ ] Guardar resultados en `risk_assessments`
- [ ] Asociar con usuario autenticado
- [ ] Cargar último diagnóstico en dashboard
- [ ] Historial de diagnósticos (opcional)

**Entregables:**
- ✅ Dashboard 100% funcional con datos reales
- ✅ Cursos cargados desde BD
- ✅ Progreso de usuario persistente
- ✅ Diagnóstico guardado en BD
- ✅ Cero datos mock

**Documento:** `DATA_MODEL_NOTES.md` - Mapeo de pantallas a tablas

---

### FASE 3: SISTEMA DE LECCIONES Y PROGRESO (4-5 días)
**Objetivo:** Implementar el core del LMS - lecciones y tracking

#### 3.1 Vista de Lección
- [ ] Crear `app/dashboard/courses/[id]/lessons/[lessonId]/page.tsx`
- [ ] Layout con navegación entre lecciones
- [ ] Cargar contenido según `content_type`
- [ ] Botón "Marcar como completada"
- [ ] Navegación prev/next

#### 3.2 Tipos de Contenido
- [ ] **Video:** Integrar video player (react-player o Vidstack)
- [ ] **Article:** Renderizar contenido markdown/HTML
- [ ] **Quiz:** UI básica de quiz (futuro)
- [ ] **Downloadable:** Botón de descarga
- [ ] **Interactive Tool:** Placeholder (futuro)

#### 3.3 Sistema de Progreso
- [ ] Server action `updateProgress(lessonId, percentage)`
- [ ] Server action `completeLesson(lessonId)`
- [ ] Actualizar `user_progress` en tiempo real
- [ ] Trigger automático para actualizar `total_learning_time_minutes`
- [ ] Cálculo de % de curso completado

#### 3.4 Tracking de Tiempo
- [ ] Hook `useTimeTracking()` para medir tiempo en lección
- [ ] Guardar tiempo cada 30 segundos
- [ ] Persistir al salir de la lección

**Entregables:**
- ✅ Sistema de lecciones funcional
- ✅ Progreso persistente
- ✅ Tracking de tiempo
- ✅ Video player integrado

---

### FASE 4: SEGURIDAD Y CALIDAD (2-3 días)
**Objetivo:** Endurecer seguridad, RLS y manejo de errores

#### 4.1 Revisión de RLS
- [ ] Auditar policies de Supabase
- [ ] Verificar que usuarios solo vean sus datos
- [ ] Probar acceso no autorizado
- [ ] Documentar políticas

#### 4.2 Validación de Inputs
- [ ] Crear schemas Zod para formularios
- [ ] Validar en server actions
- [ ] Sanitizar inputs de usuario

#### 4.3 Manejo de Errores
- [ ] Crear `components/error-boundary.tsx`
- [ ] Implementar en layouts principales
- [ ] Páginas de error personalizadas
- [ ] Logging de errores (console por ahora)

#### 4.4 Loading States
- [ ] Skeletons para dashboard
- [ ] Skeletons para cursos
- [ ] Spinners en acciones
- [ ] Estados vacíos (empty states)

#### 4.5 Configuración de Producción
- [ ] Corregir `next.config.mjs` final
- [ ] Optimizar imágenes
- [ ] Headers de seguridad
- [ ] CORS si es necesario

**Entregables:**
- ✅ RLS auditado y funcional
- ✅ Validación robusta
- ✅ Error handling completo
- ✅ UX pulida

---

### FASE 5: REFINAMIENTO Y MVP (2-3 días)
**Objetivo:** Pulir detalles y preparar para producción

#### 5.1 Features Faltantes Críticas
- [ ] Búsqueda básica de cursos
- [ ] Notificaciones básicas (en BD)
- [ ] Página de configuración de usuario
- [ ] Edición de perfil

#### 5.2 Documentación
- [ ] README.md completo
- [ ] Guía de deployment
- [ ] Documentación de API/Services
- [ ] Comentarios en código crítico

#### 5.3 Testing Manual
- [ ] Flujo completo de registro
- [ ] Flujo completo de curso
- [ ] Flujo de diagnóstico
- [ ] Testing en mobile
- [ ] Testing en diferentes navegadores

#### 5.4 Performance
- [ ] Lighthouse audit
- [ ] Optimizar queries lentas
- [ ] Lazy loading de componentes pesados
- [ ] Code splitting

#### 5.5 Deployment
- [ ] Configurar Vercel project
- [ ] Variables de entorno en Vercel
- [ ] Deploy a staging
- [ ] Testing en staging
- [ ] Deploy a producción

**Entregables:**
- ✅ MVP funcional en producción
- ✅ Documentación completa
- ✅ Performance optimizado
- ✅ Testing manual completo

---

## 📅 CRONOGRAMA ESTIMADO

### Timeline Agresivo (1 desarrollador)

| Fase | Duración | Días Acumulados |
|------|----------|-----------------|
| Fase 0: Preparación | 1-2 días | 2 |
| Fase 1: Supabase + Auth | 3-4 días | 6 |
| Fase 2: Migración de Datos | 5-7 días | 13 |
| Fase 3: Lecciones y Progreso | 4-5 días | 18 |
| Fase 4: Seguridad y Calidad | 2-3 días | 21 |
| Fase 5: Refinamiento y MVP | 2-3 días | 24 |

**Total: 3-4 semanas (15-20 días hábiles)**

### Timeline Conservador (1 desarrollador)

| Fase | Duración | Días Acumulados |
|------|----------|-----------------|
| Fase 0: Preparación | 2 días | 2 |
| Fase 1: Supabase + Auth | 5 días | 7 |
| Fase 2: Migración de Datos | 8 días | 15 |
| Fase 3: Lecciones y Progreso | 6 días | 21 |
| Fase 4: Seguridad y Calidad | 4 días | 25 |
| Fase 5: Refinamiento y MVP | 4 días | 29 |

**Total: 5-6 semanas (25-30 días hábiles)**

---

## 🎯 CRITERIOS DE ÉXITO DEL MVP

### Funcionales
- [ ] Usuario puede registrarse y hacer login
- [ ] Usuario puede completar diagnóstico fiscal
- [ ] Usuario puede ver sus cursos
- [ ] Usuario puede ver lecciones de un curso
- [ ] Usuario puede marcar lecciones como completadas
- [ ] Progreso se guarda y persiste
- [ ] Dashboard muestra estadísticas reales
- [ ] Rutas protegidas funcionan correctamente

### Técnicos
- [ ] Zero errores de TypeScript en build
- [ ] Lighthouse Performance > 80
- [ ] Lighthouse Accessibility > 90
- [ ] RLS funciona correctamente
- [ ] No hay datos mock en la app
- [ ] App deployada en Vercel
- [ ] Variables de entorno configuradas

### UX
- [ ] Loading states en todas las cargas
- [ ] Error handling en todos los flujos
- [ ] Responsive en mobile y desktop
- [ ] Navegación intuitiva
- [ ] Feedback visual en acciones

---

## 🚀 PRÓXIMOS PASOS INMEDIATOS

### HOY (Día 1)
1. ✅ Inicializar Git repo
2. ✅ Crear `.env.example`
3. ✅ Limpiar `globals.css` duplicado
4. ✅ Corregir `next.config.mjs`
5. ✅ Crear proyecto en Supabase
6. ✅ Ejecutar migrations SQL
7. ✅ Configurar `.env.local`
8. ✅ Verificar conexión a Supabase

### MAÑANA (Día 2)
1. ✅ Implementar middleware de auth
2. ✅ Testing de protección de rutas
3. ✅ Implementar password reset flow
4. ✅ Crear servicios base (user, course)

### ESTA SEMANA (Días 3-5)
1. ✅ Migrar dashboard a datos reales
2. ✅ Migrar listado de cursos
3. ✅ Implementar detalle de curso
4. ✅ Guardar diagnóstico en BD

---

## 📝 NOTAS IMPORTANTES

### Decisiones de Arquitectura

1. **No usar React Query inicialmente** - Empezar con hooks simples y useState/useEffect. Agregar React Query después si es necesario.

2. **Server Actions vs API Routes** - Usar Server Actions de Next.js 16 para mutaciones (más moderno y type-safe).

3. **RLS en Supabase** - Confiar en RLS para seguridad, no duplicar lógica en backend.

4. **Monorepo vs Separado** - Mantener todo en un solo repo por ahora (Next.js + Supabase).

5. **Video Hosting** - Usar URLs externas (Vimeo/YouTube) por ahora, no Supabase Storage.

### Deuda Técnica Aceptada (para después del MVP)

- ❌ Tests automatizados
- ❌ CI/CD pipeline
- ❌ Monitoring y logging avanzado
- ❌ Sistema de pagos
- ❌ Certificados PDF
- ❌ Quizzes interactivos
- ❌ Comunidad/Foros
- ❌ Sistema de notificaciones push
- ❌ Analytics avanzado
- ❌ A/B testing

### Riesgos Identificados

1. **Tiempo de migrations** - Si el schema SQL tiene errores, puede retrasar Fase 1
2. **Complejidad de RLS** - Policies mal configuradas pueden causar bugs de seguridad
3. **Performance de queries** - Queries no optimizadas pueden hacer la app lenta
4. **Scope creep** - Tentación de agregar features fuera del MVP

### Mitigaciones

1. **Testing de migrations** - Ejecutar en proyecto de prueba primero
2. **Auditoría de RLS** - Dedicar tiempo específico a probar policies
3. **Índices en BD** - Ya están definidos en schema, verificar que se crearon
4. **Stick to MVP** - Ser disciplinado con el scope, todo lo demás va a backlog

---

**Última actualización:** 19 de Enero, 2026  
**Próxima revisión:** Al completar Fase 1
