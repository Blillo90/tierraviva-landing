Quiero que añadas a este proyecto ya existente:

https://tierraviva-landing.vercel.app/

un panel de administración completo para gestionar la tienda online.

OBJETIVO
Crear un dashboard admin moderno, responsive y seguro donde pueda gestionar productos de cerámica de la tienda.

STACK
- Mantener el stack actual del proyecto
- Usar Supabase como backend y base de datos
- Usar autenticación de Supabase
- Mantener el diseño visual actual de la web
- Deploy compatible con Vercel

REQUISITO IMPORTANTE
Antes de empezar, pídeme:
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- credenciales o datos adicionales necesarios

No inventes credenciales.

FUNCIONALIDADES DEL DASHBOARD

1. LOGIN ADMIN
Crear login seguro para administrador.

Usuario admin:
- email: admin@tierravivaceramica.com
- password: Test1234!

El dashboard debe estar protegido.
Nadie sin login puede acceder.

2. DASHBOARD ADMIN
Crear ruta tipo:
- /admin
- /admin/login

Diseño moderno, limpio y responsive.

Incluir:
- sidebar
- estadísticas básicas
- listado de productos
- botón “Añadir producto”

3. GESTIÓN DE PRODUCTOS
Permitir:
- crear producto
- editar producto
- eliminar producto
- ocultar/publicar producto

Campos:
- nombre
- descripción
- precio
- categoría
- imágenes
- stock
- descuento (%)
- producto destacado
- slug automático

4. DESCUENTOS VISIBLES
IMPORTANTE:
Si un producto tiene descuento:
- mostrar precio original tachado
- mostrar precio final descontado
- badge visible tipo “-20%”
- calcular automáticamente el precio final

Ejemplo:
Antes: 50€
Ahora: 40€
Badge: -20%

5. CATEGORÍAS
Crear sistema de categorías dinámico.

Ejemplos:
- Tazas
- Cuencos
- Jarrones
- Decoración

Debe poder:
- crear categorías
- editar categorías
- borrar categorías

6. IMÁGENES
Permitir subir imágenes a Supabase Storage.

Funciones:
- subida múltiple
- preview
- eliminar imagen
- imagen principal

Optimizar imágenes para web.

7. BASE DE DATOS
Crear automáticamente:
- tablas SQL
- relaciones
- policies RLS
- storage buckets

Necesito que generes:
- schema SQL
- políticas de seguridad
- instrucciones de configuración

8. FRONTEND TIENDA
Conectar automáticamente la tienda pública al dashboard.

Los productos añadidos desde admin deben aparecer automáticamente en:
- catálogo
- destacados
- páginas de producto

9. UX/UI
Diseño premium tipo:
- Apple
- Aesop
- marcas artesanales minimalistas

Usar:
- buenas animaciones
- estados loading
- toasts
- modales elegantes

10. SEGURIDAD
Implementar:
- rutas protegidas
- validación
- sanitización
- manejo seguro de sesiones
- variables de entorno

11. ENTREGABLES
Quiero:
- código completo
- estructura limpia
- comentarios importantes
- README de instalación
- instrucciones para Vercel
- instrucciones para Supabase

12. IMPORTANTE
No rompas el frontend actual.
Mantén el estilo visual existente.
Haz cambios progresivos y limpios.

Primero analiza la estructura actual del proyecto y explícame:
- stack detectado
- arquitectura actual
- plan de implementación

Después empieza a desarrollar.