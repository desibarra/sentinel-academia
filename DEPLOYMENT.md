# 🚀 Guía de Despliegue a Producción - Sentinel Academia

Esta guía detalla los pasos para llevar **Sentinel Academia** a producción usando **Vercel** como host y **Supabase** como backend.

---

## 1. Requisitos Previos

- Cuenta en [Vercel](https://vercel.com).
- Cuenta en [Supabase](https://supabase.com).
- Código subido a un repositorio Git (GitHub/GitLab/Bitbucket).

---

## 2. Configuración de Base de Datos (Supabase)

Si estás desplegando en un proyecto nuevo de Supabase, debes ejecutar los scripts SQL en el siguiente orden desde el **SQL Editor**:

1.  **Esquema Base:** Copia y ejecuta `scripts/001-create-schema-safe.sql`.
2.  **Datos Semilla:** Copia y ejecuta `scripts/002-seed-data.sql` (Opcional, si quieres cursos/usuarios de prueba).
3.  **Analytics:** Copia y ejecuta `scripts/003-create-analytics.sql`.

> **Nota:** Si usas el mismo proyecto que en desarrollo (`uxbrioqlqdkjhowhyjmz`), asegúrate de que estos scripts ya estén ejecutados.

---

## 3. Configuración de Entorno (Vercel)

Al crear el proyecto en Vercel, deberás configurar las siguientes **Environment Variables**:

| Variable | Descripción | Valor (Ejemplo) |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL de tu proyecto Supabase | `https://xyz.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública (API Key) | `eyJxhHg...` |
| `NEXT_PUBLIC_SITE_URL` | URL de producción (para auth redirects) | `https://sentinel-academia.vercel.app` |

**Corrección de Auth Redirects:**
En tu dashboard de Supabase -> **Authentication** -> **URL Configuration**:
- Asegúrate de agregar tu dominio de Vercel (ej: `https://sentinel-academia.vercel.app/**`) en **Redirect URLs**.

---

## 4. Despliegue

1.  Conecta tu repositorio en Vercel.
2.  Vercel detectará automáticamente que es un proyecto **Next.js**.
3.  Ingresa las variables de entorno del paso 3.
4.  Haz clic en **Deploy**.

El build debería pasar sin problemas (verificado localmente con `pnpm build`).

---

## 5. Verificación Post-Deploy

Una vez en línea:
1.  **Login:** Intenta iniciar sesión.
2.  **Dashboard:** Verifica que cargue el widget de Inteligencia Fiscal.
3.  **Bóveda:** Ve a `/dashboard/vault` y descarga un documento para probar el storage.
4.  **Analytics:** Verifica en Supabase que se cree un evento en `analytics_events`.

¡Listo para escalar! 🛡️
