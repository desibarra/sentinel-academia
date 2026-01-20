# ✅ CONFIGURACIÓN COMPLETADA

## Credenciales Configuradas

Tu archivo `.env.local` ha sido creado con las siguientes credenciales:

- **Project URL:** `https://xauosrttzwllwgauavya.supabase.co`
- **Anon Key:** Configurada ✅
- **Service Role Key:** Configurada ✅

---

## 🚀 PRÓXIMOS PASOS

### 1. Ejecutar Migrations en Supabase (10 minutos)

#### Opción A: Desde Supabase Dashboard (Recomendado)

1. Ve a tu proyecto en Supabase: https://supabase.com/dashboard/project/xauosrttzwllwgauavya

2. Click en **SQL Editor** en el sidebar izquierdo

3. Click en **"New query"**

4. Copia y pega el contenido COMPLETO de:
   ```
   scripts/001-create-schema.sql
   ```

5. Click en **"Run"** (o presiona Ctrl+Enter)

6. Espera 10-20 segundos a que termine

7. Verifica que no haya errores en la consola (debajo del editor)

8. Repite el proceso con:
   ```
   scripts/002-seed-data.sql
   ```

#### Verificación

9. Ve a **Table Editor** en el sidebar

10. Deberías ver 10 tablas:
    - ✅ profiles
    - ✅ risk_assessments
    - ✅ courses
    - ✅ lessons
    - ✅ user_progress
    - ✅ certificates
    - ✅ fiscal_alerts
    - ✅ user_alert_reads
    - ✅ vault_documents
    - ✅ user_downloads

11. Click en la tabla **courses** y verifica que haya 5 cursos

---

### 2. Configurar Authentication Settings (5 minutos)

1. En Supabase Dashboard, ve a **Authentication** > **Settings**

2. En la sección **Site URL**, configura:
   ```
   http://localhost:3000
   ```

3. En la sección **Redirect URLs**, agrega (una por línea):
   ```
   http://localhost:3000/auth/callback
   http://localhost:3000/**
   ```

4. Click en **Save**

---

### 3. Iniciar el Servidor de Desarrollo

```bash
# Si el servidor está corriendo, detenlo (Ctrl+C)
# Luego inicia de nuevo para que cargue las nuevas variables de entorno:

pnpm dev
```

---

### 4. Probar el Registro (5 minutos)

1. Abre tu navegador en: http://localhost:3000

2. Ve a: http://localhost:3000/auth/register

3. Completa el formulario de registro con:
   - Nombre completo
   - Empresa
   - Rol
   - Email (usa un email real que puedas verificar)
   - Contraseña (mínimo 8 caracteres)

4. Click en **"Crear cuenta gratuita"**

5. Deberías ver el mensaje: **"Revisa tu correo"**

6. Ve a tu email y busca el correo de Supabase

7. Click en el enlace de confirmación

8. Deberías ser redirigido al dashboard ✅

---

## 🐛 Troubleshooting

### Si no recibes el email de confirmación:

**Opción 1:** Revisar spam/promociones

**Opción 2:** Desactivar confirmación de email temporalmente:
1. Ve a **Authentication** > **Settings** en Supabase
2. Busca **"Enable email confirmations"**
3. Desactívalo temporalmente
4. Intenta registrarte de nuevo

### Si ves "Invalid API key":

```bash
# Verifica que .env.local existe y tiene las credenciales
cat .env.local

# Reinicia el servidor
# Ctrl+C para detener
pnpm dev
```

### Si ves "relation 'profiles' does not exist":

Las migrations no se ejecutaron. Ve al paso 1 y ejecuta los scripts SQL.

---

## ✅ Checklist de Verificación

Antes de continuar, verifica que:

- [ ] Archivo `.env.local` creado con credenciales
- [ ] Migrations ejecutadas en Supabase (10 tablas creadas)
- [ ] 5 cursos de ejemplo en tabla `courses`
- [ ] Site URL configurado: `http://localhost:3000`
- [ ] Redirect URLs configuradas
- [ ] Servidor de desarrollo reiniciado
- [ ] Puedes registrarte y recibir email de confirmación
- [ ] Puedes confirmar cuenta y ver el dashboard

---

## 🎯 Siguiente Paso

Una vez que hayas completado todos los pasos anteriores y puedas ver el dashboard:

**Continuar con Sprint 1 - Día 4:**
- Crear servicios base (user-service, course-service, etc.)
- Ver `SPRINT_PLAN.md` para detalles

---

**¡Estás muy cerca de tener Supabase 100% funcional!** 🚀
