# Portafolio · Rodrigo Martinez

Sitio de una sola página en Angular 22 (standalone, signals, sin Zone.js), prerenderizado, bilingüe (español en `/`, inglés en `/en/`) y con modo oscuro por defecto.

## Comandos

```bash
pnpm install
pnpm start         # http://localhost:4200
pnpm build         # salida en dist/portfolio/browser
```

## Dónde cambiar cosas

- **Todo el contenido** (textos, proyectos, certificados, enlaces): `src/app/content/content.ts`.
- **Textos fijos de la interfaz** (botones, títulos): `src/app/core/ui-strings.ts`.
- **Colores y tipografías** (estilo "Señal"): variables al inicio de `src/styles.scss`.
- **Imágenes**: ponlas en `public/` y escribe la ruta en `content.ts` (`photo`, `thumb`, `shots[].src`, `image`, `cv`).

## Buscadores y vista previa al compartir

- **Título, descripción, URL canónica, imagen y datos estructurados** por idioma: `src/app/core/seo.ts`.
- **Imágenes al compartir** (1200 × 630): `public/og/es.png` y `public/og/en.png`.
- **Mapa del sitio y robots**: `public/sitemap.xml` y `public/robots.txt`.
- **Página de error 404**: `public/404.html`.
- **Redirecciones del portafolio anterior**: `cloudflare/old-paths.js`.
- Un enlace a una sección debe llevar la ruta del idioma (`/en/#proyectos`): con `<base href="/">`, `#proyectos` solo llevaría a la portada en español.
- Todo lo que está en `public/` se publica. Las capturas originales viven en `originales-confidenciales/`, fuera de git.

## Antes de publicar

Busca `pending` en `content.ts`: cada campo pendiente se ve en el sitio con la etiqueta amarilla "Por completar".
El formulario de contacto abre el programa de correo del visitante; falta conectarlo a un servicio de envío.

## Estructura

```
src/app/
  content/   contenido tipado (types.ts, content.ts)
  core/      idioma, tema, textos de interfaz, fragmentos de URL de los modales
  ui/        piezas reutilizables: modal, galería, placeholder, iconos, aparición
  sections/  una sección por archivo, en el orden de la página
```
