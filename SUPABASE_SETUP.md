# 🔧 GUÍA DE CONFIGURACIÓN DE SUPABASE

**Fecha:** 19 de Enero, 2026  
**Fase:** FASE 1 - Conectividad Supabase + Auth Básica

---

## 📋 PASO 1: Crear Proyecto en Supabase

1. Ve a [https://app.supabase.com](https://app.supabase.com)
2. Click en "New Project"
3. Configura:
   - **Organization:** Selecciona o crea una organización
   - **Name:** `sentinel-academia` (o el nombre que prefieras)
   - **Database Password:** Genera una contraseña segura (guárdala!)
   - **Region:** Selecciona la más cercana a México (ej: `us-west-1` o `us-east-1`)
   - **Pricing Plan:** Free tier está bien para desarrollo
4. Click en "Create new project"
5. **Espera 2-3 minutos** mientras Supabase crea tu proyecto

---

## 📋 PASO 2: Obtener Credenciales

Una vez que el proyecto esté listo:

1. Ve a **Settings** (⚙️ en el sidebar izquierdo)
2. Click en **API** en el menú de Settings
3. Copia las siguientes credenciales:

### Project URL
```
sb_publishable_X4nAr8BQNiKsw2IbJEMG8g_Odi0SVLF
```

### API Keys

#### anon/public key (safe to use in browser)
```
https://xauosrttzwllwgauavya.supabas
```

#### service_role key (NEVER expose in browser!)
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📋 PASO 3: Configurar Variables de Entorno

1. En tu proyecto local, crea el archivo `.env.local`:

```bash
# En la raíz del proyecto
cp .env.example .env.local
```

2. Edita `.env.local` y pega tus credenciales:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

3. **Guarda el archivo**

---

## 📋 PASO 4: Ejecutar Migrations SQL

### Opción A: Desde Supabase Dashboard (Recomendado)

1. En Supabase Dashboard, ve a **SQL Editor** (icono de base de datos en sidebar)
2. Click en "New query"
3. Copia y pega el contenido COMPLETO de `scripts/001-create-schema.sql`
4. Click en "Run" (o presiona Ctrl+Enter)
5. **Espera** a que termine (puede tomar 10-20 segundos)
6. Verifica que no haya errores en la consola

7. Repite el proceso con `scripts/002-seed-data.sql`:
   - New query
   - Copia y pega el contenido
   - Run
   - Verifica que no haya errores

### Opción B: Desde Terminal (Avanzado)

Si tienes `psql` instalado:

```bash
# Reemplaza con tus credenciales
psql -h db.xxxxxxxxxxxxx.supabase.co -U postgres -d postgres -f scripts/001-create-schema.sql
psql -h db.xxxxxxxxxxxxx.supabase.co -U postgres -d postgres -f scripts/002-seed-data.sql
```

Cuando te pida password, usa la **Database Password** que configuraste al crear el proyecto.

---

## 📋 PASO 5: Verificar que las Tablas se Crearon

1. En Supabase Dashboard, ve a **Table Editor** (icono de tabla en sidebar)
2. Deberías ver las siguientes tablas:
   - ✅ `profiles`
   - ✅ `risk_assessments`
   - ✅ `courses`
   - ✅ `lessons`
   - ✅ `user_progress`
   - ✅ `certificates`
   - ✅ `fiscal_alerts`
   - ✅ `user_alert_reads`
   - ✅ `vault_documents`
   - ✅ `user_downloads`

3. Click en `courses` y verifica que haya 5 cursos de ejemplo
4. Click en `fiscal_alerts` y verifica que haya 5 alertas

---

## 📋 PASO 6: Configurar Authentication

1. En Supabase Dashboard, ve a **Authentication** > **Settings**
2. Configura lo siguiente:

### Site URL
```
http://localhost:3000
```

### Redirect URLs
Agrega las siguientes URLs (una por línea):
```
http://localhost:3000/auth/callback
http://localhost:3000/**
```

### Email Templates (Opcional pero recomendado)

Ve a **Authentication** > **Email Templates** y personaliza:
- **Confirm signup** - Email de confirmación de registro
- **Reset password** - Email de recuperación de contraseña

---

## 📋 PASO 7: Verificar Conexión desde Next.js

1. Reinicia tu servidor de desarrollo:

```bash
# Detén el servidor (Ctrl+C)
# Inicia de nuevo
pnpm dev
```

2. Abre [http://localhost:3000](http://localhost:3000)

3. Intenta registrarte:
   - Ve a `/auth/register`
   - Completa el formulario
   - Deberías recibir un email de confirmación
   - Click en el link del email
   - Deberías ser redirigido al dashboard

4. Si todo funciona, **¡Supabase está conectado! ✅**

---

## 🐛 Troubleshooting

### Error: "Invalid API key"
- Verifica que copiaste correctamente las keys de Supabase
- Asegúrate de que `.env.local` existe y tiene las variables correctas
- Reinicia el servidor de desarrollo

### Error: "relation 'profiles' does not exist"
- Las migrations no se ejecutaron correctamente
- Ve al SQL Editor y ejecuta `001-create-schema.sql` de nuevo
- Verifica que no haya errores en la consola

### Error: "Failed to fetch"
- Verifica tu conexión a internet
- Verifica que el Project URL sea correcto
- Verifica que el proyecto de Supabase esté activo (no pausado)

### No recibo emails de confirmación
- Verifica tu carpeta de spam
- En desarrollo, Supabase usa un servicio de email limitado
- Puedes desactivar la confirmación de email temporalmente:
  - Ve a **Authentication** > **Settings**
  - Desactiva "Enable email confirmations"

---

## ✅ Checklist de Verificación

Antes de continuar a la siguiente fase, verifica:

- [ ] Proyecto de Supabase creado
- [ ] Credenciales copiadas a `.env.local`
- [ ] Script `001-create-schema.sql` ejecutado sin errores
- [ ] Script `002-seed-data.sql` ejecutado sin errores
- [ ] 10 tablas visibles en Table Editor
- [ ] 5 cursos de ejemplo en tabla `courses`
- [ ] Site URL configurado en Authentication Settings
- [ ] Redirect URLs configuradas
- [ ] Servidor de desarrollo reiniciado
- [ ] Registro de usuario funciona
- [ ] Email de confirmación recibido

---

## 📞 Siguiente Paso

Una vez completados todos los pasos anteriores, continúa con:

**FASE 1.2:** Implementación de Middleware de Autenticación

Ver `ROADMAP_IMPLEMENTACION.md` para más detalles.

---

**Última actualización:** 19 de Enero, 2026
