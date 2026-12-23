// Secciones del portafolio anterior (/es/about, /en/resume…) y su lugar en el nuevo.
const SECTIONS = {
  about: 'sobre-mi',
  resume: 'experiencia',
  portfolio: 'proyectos',
  blog: 'certificados',
  contact: 'contacto',
};

/** Dirección nueva para un enlace del portafolio anterior, o null si no es uno de ellos. */
export function oldPathTarget(pathname) {
  const match = /^\/(es|en)(?:\/([^/]*))?(?:\/.*)?$/.exec(pathname);
  if (!match) return null;
  const [, lang, page] = match;
  const hash = page && Object.hasOwn(SECTIONS, page) ? `#${SECTIONS[page]}` : '';
  if (lang === 'es') return `/${hash}`;
  // /en/ es ahora la página en inglés: solo se redirigen las secciones viejas.
  return hash ? `/en/${hash}` : null;
}
