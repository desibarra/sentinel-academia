# 🛡️ Sentinel Academia

**Plataforma Educativa de Blindaje Fiscal para PyMEs Mexicanas**

Una plataforma LMS (Learning Management System) moderna enfocada en educación fiscal, cumplimiento corporativo y gobierno corporativo para empresas familiares en México.

---

## 🚀 Stack Tecnológico

- **Frontend:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4.x + shadcn/ui
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Deployment:** Vercel
- **Package Manager:** pnpm

---

## 📋 Requisitos Previos

- Node.js 18+ 
- pnpm 8+
- Cuenta de Supabase
- Cuenta de Vercel (para deployment)

---

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd academy-dashboard
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Configurar variables de entorno

```bash
# Copiar el template
cp .env.example .env.local

# Editar .env.local con tus credenciales de Supabase
```

Obtén tus credenciales de Supabase en:
`https://app.supabase.com/project/_/settings/api`

### 4. Configurar Base de Datos

Ejecuta los scripts SQL en tu proyecto de Supabase (en orden):

1. `scripts/001-create-schema.sql` - Crea todas las tablas y políticas RLS
2. `scripts/002-seed-data.sql` - Inserta datos de prueba

Puedes ejecutarlos desde el SQL Editor en Supabase Dashboard.

### 5. Ejecutar en desarrollo

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📁 Estructura del Proyecto

```
academy-dashboard/
├── app/                    # Next.js App Router
│   ├── auth/              # Autenticación (login, register, callback)
│   ├── dashboard/         # Dashboard principal y módulos
│   ├── onboarding/        # Diagnóstico fiscal
│   └── globals.css        # Estilos globales
├── components/
│   ├── dashboard/         # Componentes específicos del dashboard
│   └── ui/                # Componentes shadcn/ui (57 componentes)
├── lib/
│   ├── supabase/          # Clientes de Supabase (client, server)
│   └── utils.ts           # Utilidades
├── types/                 # Tipos de TypeScript
├── hooks/                 # React hooks personalizados
├── scripts/               # Scripts SQL para Supabase
└── public/                # Assets estáticos
```

---

## 🎯 Funcionalidades Principales

### ✅ Implementadas

- **Autenticación:** Login, registro, OAuth callback
- **Dashboard:** Vista general con estadísticas y cursos
- **Diagnóstico Fiscal:** Cuestionario de 11 preguntas con scoring
- **Cursos:** Listado y detalle de cursos
- **UI Premium:** 57 componentes shadcn/ui, dark mode, responsive

### 🚧 En Desarrollo

- Sistema de lecciones y progreso
- Video player integrado
- Sistema de certificados
- Notificaciones en tiempo real
- Búsqueda avanzada

### 📅 Roadmap

Ver `ROADMAP_IMPLEMENTACION.md` para el plan detallado de desarrollo.

---

## 🗄️ Modelo de Datos

### Tablas Principales

- **profiles** - Perfiles de usuario extendidos
- **courses** - Catálogo de cursos
- **lessons** - Lecciones dentro de cursos
- **user_progress** - Progreso de usuarios en lecciones
- **risk_assessments** - Diagnósticos de riesgo fiscal
- **fiscal_alerts** - Alertas fiscales del SAT
- **certificates** - Certificados emitidos
- **vault_documents** - Documentos y templates descargables

Ver `scripts/001-create-schema.sql` para el schema completo.

---

## 🔒 Seguridad

- **Row Level Security (RLS)** habilitado en todas las tablas
- **Políticas granulares** para acceso a datos
- **Headers de seguridad** configurados en Next.js
- **Validación de inputs** con Zod
- **Autenticación** con Supabase Auth

---

## 🚀 Deployment

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en Vercel Dashboard
3. Deploy automático en cada push a `main`

### Variables de Entorno en Vercel

Agrega las siguientes variables en Vercel Dashboard:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_APP_URL
```

---

## 📚 Documentación Adicional

- **Análisis del Proyecto:** `ANALISIS_PROYECTO.md`
- **Roadmap de Implementación:** `ROADMAP_IMPLEMENTACION.md`
- **Changelog:** `CHANGELOG.md`

---

## 🤝 Contribución

Este es un proyecto privado. Para contribuir:

1. Crea una rama feature: `git checkout -b feature/nueva-funcionalidad`
2. Commit tus cambios: `git commit -m 'Add: nueva funcionalidad'`
3. Push a la rama: `git push origin feature/nueva-funcionalidad`
4. Abre un Pull Request

---

## 📄 Licencia

Propietario: Sentinel Academia  
Todos los derechos reservados.

---

## 📞 Soporte

Para soporte técnico o preguntas:
- Email: soporte@sentinelacademia.com
- Documentación: [Docs](https://docs.sentinelacademia.com)

---

**Última actualización:** 19 de Enero, 2026
