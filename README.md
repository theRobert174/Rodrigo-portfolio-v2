# Portafolio · Rodrigo Martinez

Sitio de una sola página en Angular 22 (standalone, signals, sin Zone.js), bilingüe ES/EN y con modo oscuro por defecto.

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
