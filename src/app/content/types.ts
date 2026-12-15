/** Texto bilingüe. Si `en` falta en la fuente, se repite `es`. */
export interface L {
  es: string;
  en: string;
}

export type Lang = keyof L;

/** Crea un texto bilingüe. Sin segundo argumento, el texto es igual en ambos idiomas. */
export const b = (es: string, en: string = es): L => ({ es, en });

/**
 * Marca de contenido pendiente. Todo campo con `pending` se muestra en el sitio
 * con la etiqueta "Por completar", para que nada se publique sin revisar.
 */
export interface Pendable {
  /** Campos que faltan, en el idioma del autor (solo se muestran como aviso). */
  pending?: string[];
}

export interface Profile extends Pendable {
  name: string;
  headline: L;
  tagline: L;
  location: L;
  availability: L;
  modality: L;
  yearsOfExperience: number;
  bio: L;
  languages: { name: L; level: L }[];
  /** Ruta dentro de /public. Vacío = placeholder. */
  photo?: string;
  /** Ruta dentro de /public. Vacío = el botón se muestra como "pronto". */
  cv?: string;
  cvPlannedName: string;
}

export type StackLevel = 'advanced' | 'intermediate' | 'basic';

export interface StackItem {
  name: string;
  category: L;
  level: StackLevel;
  featured?: boolean;
  years?: number;
}

export interface Job extends Pendable {
  company: string;
  companyUrl?: string;
  role: L;
  type: L;
  place: L;
  /** Formato AAAA-MM */
  start: string;
  /** Formato AAAA-MM, o `null` si es el puesto actual */
  end: string | null;
  summary: L;
  achievements: L[];
  tech: string[];
}

export interface Shot {
  /** Ruta dentro de /public. Vacío = placeholder. */
  src?: string;
  caption?: L;
}

interface ProjectBase extends Pendable {
  slug: string;
  name: string;
  platform: string;
  year?: string;
  summary: L;
  problem?: L;
  role?: L;
  stack: string[];
}

export interface LiveProject extends ProjectBase {
  kind: 'live';
  url: string;
  repo?: string;
  /** Ruta dentro de /public (1200 × 750). Vacío = placeholder. */
  thumb?: string;
}

export interface PrivateProject extends ProjectBase {
  kind: 'private';
  company: L;
  impact?: L;
  shots: Shot[];
}

export type Project = LiveProject | PrivateProject;

export interface Study extends Pendable {
  title: L;
  school: L;
  city: string;
  start: string;
  end: string;
  status: L;
  detail?: L;
}

export interface Certificate extends Pendable {
  slug: string;
  /** Tal como aparece en Udemy; no se traduce. */
  title: string;
  issuer: string;
  instructor: string;
  year?: string;
  hours?: number;
  verifyUrl?: string;
  /** Ruta dentro de /public. Vacío = placeholder. */
  image?: string;
  status: 'done' | 'progress';
  /** 0 a 100, solo para cursos en curso */
  progress?: number;
  learned?: L;
}

export interface ContactLink extends Pendable {
  kind: 'email' | 'linkedin' | 'github' | 'whatsapp';
  label: string;
  href: string;
}

export interface Contact {
  email: string;
  links: ContactLink[];
  invite: L;
  responseTime: L;
}
