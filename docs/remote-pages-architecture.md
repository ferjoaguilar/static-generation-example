# Arquitectura de páginas remotas

## Flujo

El repositorio simulado tipado contiene dos documentos conceptuales y cuatro traducciones publicadas. Los casos de uso dependen de `RemotePageRepository`, no de HTTP. Los Route Handlers y las páginas Server Component reutilizan esos casos de uso. `generateStaticParams` enumera las cuatro traducciones y `dynamicParams = false` rechaza cualquier ruta no registrada.

Durante el render, HTML y CSS se descargan en paralelo con caché de 24 horas. El cliente exige HTTPS, hostname permitido, content type correcto, timeout y límites de 2 MB/1 MB. Cheerio extrae el `<main>` real, elimina elementos ejecutables y normaliza URLs contra el documento. `sanitize-html` aplica una allowlist y PostCSS elimina `@import` y antepone un selector único a cada regla. Los formularios conservan su aspecto pero no una acción remota funcional.

## API simulada

- `GET /api/content/pages?locale=es&status=published`
- `GET /api/content/pages/resolve?locale=es&pathname=licencias-turisticas/madrid`
- `GET /api/content/pages/license-madrid`
- `POST /api/content/revalidate`, con `Authorization: Bearer <CONTENT_REVALIDATION_SECRET>` y body `{ "pageId": "...", "translationId": "...", "pathname": "/..." }`.

## Añadir o modificar contenido

Para agregar una ubicación, añade un `RemoteContentPage` validado en `mock-pages.repository.ts`. Para una traducción, agrega una `PageTranslation` al mismo documento con su pathname localizado, SEO y recursos HTML/CSS. Cambiar recursos solo requiere actualizar `htmlUrl` o `cssUrl`; los hosts deben estar en la allowlist. El sitemap, hreflang, selector de idioma y parámetros estáticos se derivan automáticamente de las traducciones publicadas.

## API externa futura

Implementa `HttpRemotePageRepository` con la misma interfaz e inyéctalo donde hoy se exporta `remotePageRepository`. Los casos de uso, Route Handlers y componentes no cambian. La respuesta externa debe validarse con los esquemas Zod antes de entrar al dominio.

## Seguridad y limitaciones

La CSP es una segunda barrera; la protección principal es la sanitización. `unsafe-inline` en estilos permite el CSS procesado y en scripts permite los scripts inline que Next.js necesita para hidratación. Los `@import` se eliminan. No hay keyframes en los recursos inspeccionados; si se incorporan páginas con animaciones, debe añadirse namespacing de keyframes. Las imágenes permanecen como `<img>` y podrían migrarse a componentes estructurados. Los formularios remotos son visuales; su funcionalidad debe implementarse con React controlado.
