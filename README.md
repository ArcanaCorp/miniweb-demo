# Lintro Business Demo

Plataforma comercial de demostraciones de miniwebs empresariales de ARCANA CORP. Una aplicación Next.js con catálogo y rutas individuales por empresa.

## Stack
- Next.js 16 App Router
- React 19 / JavaScript (sin TypeScript)
- CSS puro
- Lucide React

## Ejecutar
```bash
npm install
npm run dev
```
Abrir http://localhost:3000. Para producción: `npm run build && npm run start`.

## Rutas
- `/`: catálogo con búsqueda y filtro por categoría.
- `/empresa/[slug]`: propuesta individual.
- Edgar Olivera se mantiene como ficha personal independiente; slug `/empresa/edgar-olivera`.

## Agregar una empresa
Editar `src/data/companies.js` y añadir un objeto a `companies` con slug, name, category, city, region, style, headline, description, eyebrow, image, gallery, services y verification. Las rutas y metadata SEO se generan automáticamente.

## Validación y uso responsable
Todas las páginas individuales llevan el aviso **PROPUESTA CONCEPTUAL NO OFICIAL**. Las imágenes de stock son referencias visuales, nunca deben presentarse como proyectos, instalaciones o trabajos del prospecto. Los datos recopilados, servicios, direcciones y teléfonos deben verificarse y contar con autorización antes de publicar una página como oficial. Los prospectos sin teléfono no muestran botón de WhatsApp. La oferta de S/ 360 y el alojamiento de 12 meses están sujetos a alcance y condiciones comerciales acordadas.

## Configuración comercial
Los enlaces genéricos de contacto de la portada dirigen al sitio de ARCANA CORP mientras se confirma un número comercial oficial. No se ha inventado un contacto corporativo.
