# Belle Motors — Web conectada a LB Business

## Iniciar

Extraer el ZIP en una carpeta nueva y abrir PowerShell allí:

```powershell
npm install
npm run dev
```

Abrir http://127.0.0.1:5180. Para Vercel:

```powershell
npm run build
npx vercel --prod
```

Vercel: framework Vite, comando npm run build, salida dist.

## Datos e imágenes

Consulta exclusivamente https://api.lbcodeworks.com.ar/api/public/belle-motors/products.
No incluye catálogo JSON ni requiere credenciales administrativas.
La portada utiliza la foto fija public/brand/scirocco.jpg. Los destacados, filtros, fichas y galerías se generan a partir de la respuesta pública.
El precio 0 se presenta como Consultar precio. Los precios positivos muestran la moneda del producto.
Las imágenes se descargan desde las URLs del backend/Cloudinary cuando se muestran.
Cloudinary sirve tamaños limitados y calidad/formato automáticos.
El logo se toma de business.logoUrl. Si no está configurado, guardar el original en public/brand/logo.png.
Se conserva el diseño y las páginas de contacto, nosotros y consignaciones.
El formulario de consignación prepara un mensaje para Instagram; no crea registros en el backend.

## Publicación de vehículos

Este endpoint solo devuelve publicados con status published e isPublished true.
Los borradores no aparecen. La sección Vendidos estará vacía mientras la API no publique vendidos.
Los cambios en LB Business se obtienen al abrir o recargar la web, sin volver a desplegar.
Las fichas usan /vehiculos/SLUG. Los slugs deben ser únicos dentro de Belle Motors.

## Si falla la conexión

El backend debe permitir los orígenes EXACTOS de la web en enableCors de src/main.ts:
http://127.0.0.1:5180 para desarrollo y https://TU-PROYECTO.vercel.app para la demo.
Después de cambiar esa configuración, compilar y desplegar el backend con su procedimiento habitual.
Una API accesible en la barra del navegador puede igualmente rechazar fetch por CORS.
No hace falta habilitar credenciales ni exponer tokens.

## Validación

Compilación TypeScript/Vite completada. Pruebas de navegador con respuestas simuladas:
catálogo, ficha, portada y orden, logo remoto, precio pendiente, móvil/escritorio,
catálogo vacío, error de API y vehículo sin imágenes.
No se pudo comprobar la API de producción desde este entorno por bloqueo de red/DNS.
No se publicó la web ni se modificó el backend.
La demo conserva noindex/nofollow.
