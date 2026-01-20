-- Script de limpieza para Supabase
-- Ejecuta esto PRIMERO para limpiar cualquier tabla existente

-- Eliminar tablas en orden inverso (por las foreign keys)
DROP TABLE IF EXISTS user_downloads CASCADE;
DROP TABLE IF EXISTS vault_documents CASCADE;
DROP TABLE IF EXISTS user_alert_reads CASCADE;
DROP TABLE IF EXISTS fiscal_alerts CASCADE;
DROP TABLE IF EXISTS certificates CASCADE;
DROP TABLE IF EXISTS user_progress CASCADE;
DROP TABLE IF EXISTS lessons CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS risk_assessments CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Eliminar funciones
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.update_learning_time() CASCADE;

-- Mensaje de confirmación
SELECT 'Base de datos limpiada exitosamente' as status;
