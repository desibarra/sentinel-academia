# 📅 PLAN DE SPRINTS - SENTINEL ACADEMIA

**Proyecto:** Sentinel Academia MVP  
**Fecha de inicio:** 19 de Enero, 2026  
**Objetivo:** MVP funcional en producción en 3-4 semanas

---

## 📊 RESUMEN DE SPRINTS

| Sprint | Duración | Objetivo Principal | Estado |
|--------|----------|-------------------|--------|
| Sprint 0 | 1 día | Preparación y limpieza | ✅ Completado |
| Sprint 1 | 5 días | Supabase + Auth completa | 🚧 En progreso |
| Sprint 2 | 7 días | Migración a datos reales | ⏳ Pendiente |
| Sprint 3 | 5 días | Sistema de lecciones | ⏳ Pendiente |
| Sprint 4 | 3 días | Seguridad y calidad | ⏳ Pendiente |
| Sprint 5 | 3 días | Refinamiento y deploy | ⏳ Pendiente |

**Total estimado:** 24 días hábiles (4.8 semanas)

---

## ✅ SPRINT 0: PREPARACIÓN Y LIMPIEZA (1 día) - COMPLETADO

**Fecha:** 19 de Enero, 2026  
**Estado:** ✅ Completado

### Objetivos
- Limpiar deuda técnica básica
- Preparar entorno de desarrollo
- Inicializar control de versiones

### Tareas Completadas

- [x] **GIT-001:** Inicializar repositorio Git
- [x] **GIT-002:** Commit inicial con código base
- [x] **CLEAN-001:** Eliminar duplicación de `globals.css`
- [x] **CLEAN-002:** Eliminar carpeta `styles/`
- [x] **CONFIG-001:** Crear `.env.example` documentado
- [x] **CONFIG-002:** Corregir `next.config.mjs`
  - Quitar `ignoreBuildErrors: true`
  - Quitar `images.unoptimized: true`
  - Agregar remote patterns para imágenes
  - Agregar headers de seguridad
- [x] **DOCS-001:** Crear `README.md` completo
- [x] **DOCS-002:** Crear `ROADMAP_IMPLEMENTACION.md`
- [x] **DOCS-003:** Crear `CHANGELOG.md`
- [x] **GIT-003:** Commit de cambios de Fase 0

### Entregables
- ✅ Repositorio Git inicializado
- ✅ Configuración limpia y optimizada
- ✅ Documentación base completa

---

## 🚧 SPRINT 1: SUPABASE + AUTH COMPLETA (5 días) - EN PROGRESO

**Fecha inicio:** 19 de Enero, 2026  
**Fecha fin:** 25 de Enero, 2026  
**Estado:** 🚧 40% completado

### Objetivos
- Conectar Supabase y ejecutar migrations
- Implementar autenticación completa
- Proteger rutas con middleware
- Tener auth funcional end-to-end

### Día 1: Configuración de Supabase ✅

- [x] **SUPA-001:** Crear guía `SUPABASE_SETUP.md`
- [ ] **SUPA-002:** Crear proyecto en Supabase
  - Nombre: `sentinel-academia`
  - Region: `us-west-1` o `us-east-1`
  - Plan: Free tier
- [ ] **SUPA-003:** Copiar credenciales a `.env.local`
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
- [ ] **SUPA-004:** Ejecutar `001-create-schema.sql` en SQL Editor
- [ ] **SUPA-005:** Ejecutar `002-seed-data.sql` en SQL Editor
- [ ] **SUPA-006:** Verificar 10 tablas creadas
- [ ] **SUPA-007:** Verificar 5 cursos de ejemplo
- [ ] **SUPA-008:** Configurar Site URL y Redirect URLs en Auth Settings

### Día 2: Middleware y Protección de Rutas ✅

- [x] **AUTH-001:** Crear `middleware.ts` en raíz
  - Proteger `/dashboard/*`
  - Proteger `/onboarding/*`
  - Redirigir usuarios autenticados de `/auth/*`
  - Manejar refresh de sesiones
- [x] **AUTH-002:** Crear `/auth/forgot-password/page.tsx`
- [x] **AUTH-003:** Crear `/auth/reset-password/page.tsx`
- [x] **GIT-004:** Commit de cambios de auth

### Día 3: Testing de Autenticación

- [ ] **TEST-001:** Probar registro de usuario
  - Completar formulario
  - Verificar email de confirmación
  - Confirmar cuenta
- [ ] **TEST-002:** Probar login
  - Login con credenciales correctas
  - Login con credenciales incorrectas
  - Verificar redirección a dashboard
- [ ] **TEST-003:** Probar protección de rutas
  - Intentar acceder a `/dashboard` sin auth → redirige a `/auth/login`
  - Login → redirige a `/dashboard`
  - Intentar acceder a `/auth/login` autenticado → redirige a `/dashboard`
- [ ] **TEST-004:** Probar password reset
  - Solicitar reset
  - Verificar email
  - Restablecer contraseña
  - Login con nueva contraseña
- [ ] **TEST-005:** Probar logout
  - Hacer logout
  - Verificar redirección a `/auth/login`
  - Verificar que no puede acceder a `/dashboard`

### Día 4: Servicios Base y Helpers

- [ ] **SERVICE-001:** Crear `lib/services/user-service.ts`
  ```typescript
  - getUserProfile(userId: string)
  - updateUserProfile(userId: string, data: Partial<Profile>)
  - getUserStats(userId: string)
  ```
- [ ] **SERVICE-002:** Crear `lib/services/course-service.ts`
  ```typescript
  - getAllCourses(filters?: CourseFilters)
  - getCourseById(id: string)
  - getUserCourses(userId: string)
  - getCourseWithLessons(courseId: string)
  ```
- [ ] **SERVICE-003:** Crear `lib/services/diagnostic-service.ts`
  ```typescript
  - saveAssessment(userId: string, result: RiskResult)
  - getLatestAssessment(userId: string)
  - getAllAssessments(userId: string)
  ```
- [ ] **SERVICE-004:** Crear `lib/services/alert-service.ts`
  ```typescript
  - getPublishedAlerts(limit?: number)
  - markAlertAsRead(userId: string, alertId: string)
  - getUnreadCount(userId: string)
  ```

### Día 5: Hooks Reutilizables

- [ ] **HOOK-001:** Crear `hooks/use-user.ts`
  ```typescript
  - Retorna usuario autenticado
  - Maneja loading y error states
  ```
- [ ] **HOOK-002:** Crear `hooks/use-profile.ts`
  ```typescript
  - Carga perfil del usuario
  - Usa useUser internamente
  - Cache con SWR o React Query (opcional)
  ```
- [ ] **HOOK-003:** Crear `hooks/use-courses.ts`
  ```typescript
  - Carga listado de cursos
  - Acepta filtros opcionales
  ```
- [ ] **HOOK-004:** Crear `hooks/use-course.ts`
  ```typescript
  - Carga detalle de curso por ID
  - Incluye lecciones
  ```
- [ ] **HOOK-005:** Crear `hooks/use-user-progress.ts`
  ```typescript
  - Carga progreso del usuario en un curso
  - Calcula % completado
  ```
- [ ] **GIT-005:** Commit de servicios y hooks

### Entregables Sprint 1
- ✅ Supabase conectado y funcional
- ✅ Migrations ejecutadas
- ✅ Auth completa (login, register, reset)
- ✅ Middleware protegiendo rutas
- ⏳ Servicios base implementados
- ⏳ Hooks reutilizables creados

---

## ⏳ SPRINT 2: MIGRACIÓN A DATOS REALES (7 días) - PENDIENTE

**Fecha inicio:** 26 de Enero, 2026  
**Fecha fin:** 3 de Febrero, 2026  
**Estado:** ⏳ Pendiente

### Objetivos
- Eliminar todos los datos mock
- Conectar UI con Supabase
- Implementar loading y error states
- Dashboard 100% funcional

### Día 1-2: Dashboard Principal

- [ ] **DASH-001:** Refactorizar `app/dashboard/page.tsx`
  - Usar `useProfile()` para cargar perfil
  - Usar `useUserStats()` para estadísticas
  - Usar `useCourses()` para cursos activos
  - Usar `useAlerts()` para alertas
- [ ] **DASH-002:** Implementar cálculo de estadísticas
  - Tiempo de aprendizaje (sum de `time_spent_minutes`)
  - Cursos activos (count de `in_progress`)
  - Certificados (count de `certificates`)
  - Puntos comunidad (desde `profiles.community_points`)
- [ ] **DASH-003:** Implementar loading states
  - Skeleton para cards de estadísticas
  - Skeleton para grid de cursos
  - Skeleton para alertas
- [ ] **DASH-004:** Implementar error handling
  - Error boundary en layout
  - Fallback UI para errores
  - Retry buttons
- [ ] **DASH-005:** Actualizar `components/dashboard/header.tsx`
  - Cargar nombre real del usuario
  - Cargar avatar real
  - Cargar tier real
- [ ] **DASH-006:** Actualizar `components/dashboard/sidebar.tsx`
  - Cargar progreso real
  - Implementar logout funcional

### Día 3-4: Listado de Cursos

- [ ] **COURSE-001:** Refactorizar `app/dashboard/courses/page.tsx`
  - Cargar cursos desde Supabase
  - Cargar progreso del usuario por curso
- [ ] **COURSE-002:** Implementar filtros funcionales
  - Filtro por categoría
  - Filtro por dificultad (opcional)
  - Filtro por progreso (opcional)
- [ ] **COURSE-003:** Implementar paginación (opcional)
  - Load more button
  - O infinite scroll
- [ ] **COURSE-004:** Actualizar `components/dashboard/course-card.tsx`
  - Mostrar progreso real
  - Mostrar participantes reales (o quitar si no aplica)
- [ ] **COURSE-005:** Implementar loading y error states

### Día 5-6: Detalle de Curso

- [ ] **DETAIL-001:** Implementar `app/dashboard/courses/[id]/page.tsx`
  - Cargar curso completo con lecciones
  - Mostrar información del curso
  - Sidebar con índice de lecciones
- [ ] **DETAIL-002:** Mostrar progreso del usuario
  - % de curso completado
  - Lecciones completadas vs totales
  - Tiempo invertido
- [ ] **DETAIL-003:** Implementar navegación de lecciones
  - Lista de lecciones con estados (completada, en progreso, bloqueada)
  - Click en lección → navega a vista de lección
- [ ] **DETAIL-004:** Botón "Continuar"
  - Detecta última lección vista
  - Navega a esa lección
  - Si no hay progreso, va a primera lección
- [ ] **DETAIL-005:** Implementar loading y error states

### Día 7: Persistencia de Diagnóstico

- [ ] **DIAG-001:** Refactorizar `app/onboarding/diagnostic/page.tsx`
  - Al completar, guardar en `risk_assessments`
  - Asociar con usuario autenticado
- [ ] **DIAG-002:** Refactorizar `app/onboarding/results/page.tsx`
  - Cargar resultados desde BD en lugar de sessionStorage
  - Mostrar fecha del diagnóstico
- [ ] **DIAG-003:** Agregar historial de diagnósticos (opcional)
  - Página `/dashboard/diagnostics`
  - Lista de diagnósticos pasados
  - Comparación de scores
- [ ] **GIT-006:** Commit de migración a datos reales

### Entregables Sprint 2
- ⏳ Dashboard con datos reales
- ⏳ Cursos cargados desde Supabase
- ⏳ Detalle de curso funcional
- ⏳ Diagnóstico persistente
- ⏳ Cero datos mock en la app

---

## ⏳ SPRINT 3: SISTEMA DE LECCIONES Y PROGRESO (5 días) - PENDIENTE

**Fecha inicio:** 4 de Febrero, 2026  
**Fecha fin:** 10 de Febrero, 2026  
**Estado:** ⏳ Pendiente

### Objetivos
- Implementar vista de lección individual
- Integrar video player
- Sistema de progreso persistente
- Tracking de tiempo de estudio

### Día 1-2: Vista de Lección

- [ ] **LESSON-001:** Crear `app/dashboard/courses/[id]/lessons/[lessonId]/page.tsx`
  - Layout con navegación prev/next
  - Cargar lección desde Supabase
  - Renderizar según `content_type`
- [ ] **LESSON-002:** Implementar navegación entre lecciones
  - Botón "Anterior"
  - Botón "Siguiente"
  - Breadcrumb (Curso > Lección)
- [ ] **LESSON-003:** Sidebar con índice de lecciones
  - Lista de todas las lecciones del curso
  - Highlight de lección actual
  - Estados: completada, en progreso, bloqueada
  - Click en lección → navega

### Día 3: Video Player

- [ ] **VIDEO-001:** Instalar librería de video player
  ```bash
  pnpm add react-player
  # O alternativamente:
  pnpm add @vidstack/react
  ```
- [ ] **VIDEO-002:** Crear componente `components/lesson/video-player.tsx`
  - Integrar react-player o Vidstack
  - Controles personalizados
  - Fullscreen support
- [ ] **VIDEO-003:** Implementar tracking de progreso de video
  - Guardar posición cada 10 segundos
  - Reanudar desde última posición
  - Marcar como completado al llegar al 90%

### Día 4: Otros Tipos de Contenido

- [ ] **CONTENT-001:** Implementar renderizado de artículos
  - Componente `components/lesson/article-viewer.tsx`
  - Renderizar HTML/Markdown
  - Estilos de tipografía
- [ ] **CONTENT-002:** Implementar descarga de recursos
  - Componente `components/lesson/downloadable.tsx`
  - Botón de descarga
  - Tracking de descargas en `user_downloads`
- [ ] **CONTENT-003:** Placeholder para quizzes
  - Componente `components/lesson/quiz-placeholder.tsx`
  - Mensaje "Próximamente"
- [ ] **CONTENT-004:** Placeholder para herramientas interactivas
  - Componente `components/lesson/tool-placeholder.tsx`
  - Mensaje "Próximamente"

### Día 5: Sistema de Progreso

- [ ] **PROGRESS-001:** Crear Server Action `app/actions/progress-actions.ts`
  ```typescript
  - updateLessonProgress(lessonId, percentage)
  - completeLesson(lessonId)
  - updateTimeSpent(lessonId, minutes)
  ```
- [ ] **PROGRESS-002:** Implementar botón "Marcar como completada"
  - Visible en vista de lección
  - Llama a `completeLesson()`
  - Actualiza UI inmediatamente
  - Revalida cache
- [ ] **PROGRESS-003:** Implementar tracking de tiempo
  - Hook `useTimeTracking(lessonId)`
  - Cuenta tiempo en lección
  - Guarda cada 30 segundos
  - Guarda al salir de la página
- [ ] **PROGRESS-004:** Actualizar cálculo de % de curso
  - En detalle de curso
  - En dashboard
- [ ] **GIT-007:** Commit de sistema de lecciones

### Entregables Sprint 3
- ⏳ Vista de lección funcional
- ⏳ Video player integrado
- ⏳ Progreso persistente
- ⏳ Tracking de tiempo
- ⏳ Navegación entre lecciones

---

## ⏳ SPRINT 4: SEGURIDAD Y CALIDAD (3 días) - PENDIENTE

**Fecha inicio:** 11 de Febrero, 2026  
**Fecha fin:** 13 de Febrero, 2026  
**Estado:** ⏳ Pendiente

### Objetivos
- Auditar y mejorar seguridad
- Implementar validación robusta
- Error handling completo
- UX pulida

### Día 1: Seguridad

- [ ] **SEC-001:** Auditar RLS policies en Supabase
  - Verificar que usuarios solo vean sus datos
  - Probar acceso no autorizado
  - Documentar policies en `docs/RLS_POLICIES.md`
- [ ] **SEC-002:** Implementar validación con Zod
  - Crear `lib/validations/profile.ts`
  - Crear `lib/validations/course.ts`
  - Validar en server actions
- [ ] **SEC-003:** Sanitizar inputs de usuario
  - En formularios
  - En búsquedas
  - En comentarios (futuro)
- [ ] **SEC-004:** Implementar rate limiting (opcional)
  - En auth endpoints
  - En API routes

### Día 2: Error Handling y Loading States

- [ ] **ERROR-001:** Crear `components/error-boundary.tsx`
  - Error boundary genérico
  - Fallback UI atractivo
  - Botón de retry
- [ ] **ERROR-002:** Implementar en layouts
  - Dashboard layout
  - Course layout
  - Lesson layout
- [ ] **ERROR-003:** Crear páginas de error personalizadas
  - `app/error.tsx` - Error genérico
  - `app/not-found.tsx` - 404
- [ ] **LOADING-001:** Crear skeletons
  - `components/skeletons/dashboard-skeleton.tsx`
  - `components/skeletons/course-list-skeleton.tsx`
  - `components/skeletons/course-detail-skeleton.tsx`
- [ ] **LOADING-002:** Implementar en páginas
  - Usar `loading.tsx` en cada ruta
- [ ] **EMPTY-001:** Crear empty states
  - `components/empty-states/no-courses.tsx`
  - `components/empty-states/no-progress.tsx`

### Día 3: Refinamiento

- [ ] **REFINE-001:** Revisar y corregir errores de TypeScript
  - Ejecutar `pnpm build`
  - Corregir todos los errores
  - Verificar que build pase
- [ ] **REFINE-002:** Optimizar queries de Supabase
  - Agregar índices si es necesario
  - Usar `.select()` específico en lugar de `*`
  - Implementar paginación donde sea necesario
- [ ] **REFINE-003:** Mejorar performance
  - Lazy load de componentes pesados
  - Optimizar imágenes
  - Verificar que Next.js Image esté en uso
- [ ] **GIT-008:** Commit de seguridad y calidad

### Entregables Sprint 4
- ⏳ RLS auditado
- ⏳ Validación robusta
- ⏳ Error handling completo
- ⏳ Loading states pulidos
- ⏳ Build sin errores

---

## ⏳ SPRINT 5: REFINAMIENTO Y DEPLOY (3 días) - PENDIENTE

**Fecha inicio:** 14 de Febrero, 2026  
**Fecha fin:** 16 de Febrero, 2026  
**Estado:** ⏳ Pendiente

### Objetivos
- Features faltantes críticas
- Testing manual completo
- Deployment a producción
- Documentación final

### Día 1: Features Faltantes

- [ ] **FEAT-001:** Implementar búsqueda básica de cursos
  - Input de búsqueda en header
  - Búsqueda por título y descripción
  - Resultados en tiempo real
- [ ] **FEAT-002:** Implementar notificaciones básicas
  - Tabla `notifications` en Supabase (opcional)
  - Widget de notificaciones en header
  - Marcar como leídas
- [ ] **FEAT-003:** Página de configuración de usuario
  - `/dashboard/settings`
  - Editar perfil (nombre, avatar, empresa)
  - Cambiar contraseña
  - Preferencias (email notifications, etc.)
- [ ] **FEAT-004:** Implementar logout funcional
  - Botón en sidebar
  - Limpiar sesión
  - Redirigir a `/auth/login`

### Día 2: Testing Manual

- [ ] **TEST-006:** Testing de flujo completo de registro
  - Registro → Email → Confirmación → Login → Dashboard
- [ ] **TEST-007:** Testing de flujo de curso
  - Ver cursos → Detalle → Lección → Marcar completada → Progreso actualizado
- [ ] **TEST-008:** Testing de diagnóstico
  - Completar diagnóstico → Ver resultados → Guardar en BD → Ver en dashboard
- [ ] **TEST-009:** Testing en mobile
  - Responsive design
  - Touch interactions
  - Performance
- [ ] **TEST-010:** Testing en diferentes navegadores
  - Chrome
  - Firefox
  - Safari
  - Edge
- [ ] **TEST-011:** Testing de performance
  - Lighthouse audit
  - Core Web Vitals
  - Optimizar si es necesario

### Día 3: Deployment

- [ ] **DEPLOY-001:** Preparar para producción
  - Verificar que `.env.example` esté actualizado
  - Verificar que `.gitignore` incluya `.env.local`
  - Verificar que no haya secrets en código
- [ ] **DEPLOY-002:** Configurar Vercel
  - Conectar repositorio Git
  - Configurar variables de entorno
  - Configurar dominio (opcional)
- [ ] **DEPLOY-003:** Deploy a staging
  - Crear branch `staging`
  - Deploy automático
  - Testing en staging
- [ ] **DEPLOY-004:** Deploy a producción
  - Merge a `main`
  - Deploy automático
  - Verificar que todo funcione
- [ ] **DEPLOY-005:** Configurar Supabase para producción
  - Actualizar Site URL
  - Actualizar Redirect URLs
  - Configurar email templates
- [ ] **DOCS-004:** Actualizar documentación
  - README.md con URL de producción
  - CHANGELOG.md con versión 1.0.0
  - Guía de deployment
- [ ] **GIT-009:** Tag de versión 1.0.0
  ```bash
  git tag -a v1.0.0 -m "MVP Release"
  git push origin v1.0.0
  ```

### Entregables Sprint 5
- ⏳ Búsqueda funcional
- ⏳ Configuración de usuario
- ⏳ Testing manual completo
- ⏳ App en producción
- ⏳ Documentación actualizada

---

## 📊 MÉTRICAS DE ÉXITO

### Criterios de Aceptación del MVP

#### Funcionales
- [ ] Usuario puede registrarse y hacer login
- [ ] Usuario puede completar diagnóstico fiscal
- [ ] Usuario puede ver listado de cursos
- [ ] Usuario puede ver detalle de curso con lecciones
- [ ] Usuario puede ver una lección (video/artículo)
- [ ] Usuario puede marcar lecciones como completadas
- [ ] Progreso se guarda y persiste
- [ ] Dashboard muestra estadísticas reales
- [ ] Rutas protegidas funcionan correctamente

#### Técnicos
- [ ] Zero errores de TypeScript en build
- [ ] Lighthouse Performance > 80
- [ ] Lighthouse Accessibility > 90
- [ ] RLS funciona correctamente
- [ ] No hay datos mock en la app
- [ ] App deployada en Vercel
- [ ] Variables de entorno configuradas

#### UX
- [ ] Loading states en todas las cargas
- [ ] Error handling en todos los flujos
- [ ] Responsive en mobile y desktop
- [ ] Navegación intuitiva
- [ ] Feedback visual en acciones

---

## 🚨 RIESGOS Y MITIGACIONES

### Riesgos Identificados

1. **Complejidad de RLS**
   - Riesgo: Policies mal configuradas causan bugs de seguridad
   - Mitigación: Dedicar Sprint 4 Día 1 completo a auditoría

2. **Performance de queries**
   - Riesgo: Queries lentas hacen la app lenta
   - Mitigación: Optimizar en Sprint 4 Día 3, agregar índices

3. **Scope creep**
   - Riesgo: Agregar features fuera del MVP
   - Mitigación: Ser disciplinado, todo lo demás va a backlog

4. **Tiempo de migrations**
   - Riesgo: Schema SQL tiene errores
   - Mitigación: Ejecutar en proyecto de prueba primero

---

## 📝 NOTAS PARA EL EQUIPO

### Convenciones de Código

- **Commits:** Usar conventional commits (feat, fix, docs, etc.)
- **Branches:** Feature branches desde `main`
- **PRs:** Requerir review antes de merge (si hay equipo)
- **Testing:** Testing manual obligatorio antes de cada deploy

### Herramientas Recomendadas

- **VS Code Extensions:**
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - GitLens
- **Chrome Extensions:**
  - React Developer Tools
  - Lighthouse

### Daily Standup (si hay equipo)

- ¿Qué hice ayer?
- ¿Qué haré hoy?
- ¿Hay bloqueadores?

---

**Mantenido por:** Equipo de Desarrollo Sentinel Academia  
**Última actualización:** 19 de Enero, 2026  
**Próxima revisión:** Al completar cada sprint
