/**
 * Todo el contenido del sitio vive aquí. Para cambiar un texto no hace falta
 * tocar ningún componente.
 *
 * Lo que aún falta lleva `pending: [...]` y se ve en el sitio con la etiqueta
 * "Por completar". Antes de publicar, busca `pending` en este archivo.
 */
import {
  b,
  Certificate,
  Contact,
  Job,
  Profile,
  Project,
  StackItem,
  Study,
} from './types';

export const PROFILE: Profile = {
  name: 'Rodrigo Martinez',
  headline: b('Desarrollador Front-end Angular', 'Angular Front-end Developer'),
  tagline: b(
    'Hago paneles administrativos, portales de cliente y tiendas en línea con Angular, y llevo apps viejas a la versión actual',
    'I build admin dashboards, customer portals and online stores in Angular, and bring older apps up to the current version',
  ),
  location: b('Guadalupe, México', 'Guadalupe, Mexico'),
  availability: b('Abierto a empleo', 'Open to job opportunities'),
  modality: b('Remoto', 'Remote'),
  yearsOfExperience: 2,
  bio: b(
    'Desarrollador Angular. He construido un ERP interno y un portal de clientes, y estoy abierto a experimentar con otros stacks.',
    "Angular developer. I've built an internal ERP and a customer portal, and I'm open to exploring other stacks.",
  ),
  languages: [
    { name: b('Español', 'Spanish'), level: b('Nativo', 'Native') },
    { name: b('Inglés', 'English'), level: b('Básico', 'Basic') },
  ],
  photo: 'img/avatar.png',
  cv: 'files/RAMM_CV_2027.pdf',
  cvPlannedName: 'RAMM_CV_2027.pdf',
};

export const STACK: StackItem[] = [
  { name: 'Angular', category: b('Front-end'), level: 'advanced', featured: true, years: 3 },
  { name: 'TypeScript', category: b('Lenguaje', 'Language'), level: 'advanced', featured: true, years: 3 },
  { name: 'HTML · CSS · SCSS', category: b('Front-end'), level: 'advanced' },
  { name: 'RxJS', category: b('Front-end'), level: 'intermediate' },
  { name: 'Angular Signals', category: b('Front-end'), level: 'intermediate' },
  { name: 'NgRx', category: b('Estado', 'State'), level: 'basic' },
  { name: 'Jest · Jasmine · Cypress', category: b('Pruebas', 'Testing'), level: 'basic' },
  { name: 'Node.js', category: b('Back-end'), level: 'basic' },
  { name: 'Git · GitHub', category: b('Herramientas', 'Tools'), level: 'intermediate' },
];

export const JOBS: Job[] = [
  {
    company: 'Citro Internet',
    role: b('Desarrollador Front-end', 'Front-end Developer'),
    type: b('Tiempo completo', 'Full-time'),
    place: b('Presencial · Monterrey', 'On-site · Monterrey'),
    start: '2025-03',
    end: '2026-09',
    summary: b(
      'Desarrollo de un ERP interno y un portal del cliente.',
      'Developed an internal ERP and a customer portal.',
    ),
    achievements: [],
    tech: ['Angular', 'Carbon Design System', 'Spartan UI', 'Go', 'PostgreSQL', 'Stripe', 'RabbitMQ', 'STP'],
  },
  {
    company: 'Citro Internet',
    role: b('NOC Empresarial', 'Enterprise NOC'),
    type: b('Tiempo completo', 'Full-time'),
    place: b('Presencial · Monterrey', 'On-site · Monterrey'),
    start: '2025-01',
    end: '2025-03',
    summary: b('Monitoreo de servicios de internet.', 'Internet service monitoring.'),
    achievements: [],
    tech: [],
  },
];

export const PROJECTS: Project[] = [
  {
    kind: 'live',
    slug: 'lsr-store',
    name: 'LSR Store',
    platform: 'Web',
    summary: b('Catálogo de libros en línea.', 'Online book catalog.'),
    stack: ['Angular 22', 'TypeScript 6', 'Tailwind 4'],
    url: 'https://lsr-store.rodrigomartinez.dev',
    role: b('Desarrollo completo', 'End-to-end development'),
    year: '2023',
    problem: b(
      'Web que funciona como punto de venta de una librería física y digitaliza su proceso de venta.',
      'A web app that works as the point of sale for a brick-and-mortar bookstore and digitizes its sales process.',
    ),
    thumb: 'thumbnails/lsr-store.png',
  },
  {
    kind: 'live',
    slug: 'admin-platform',
    name: 'Admin Platform',
    platform: 'Web',
    year: '2026',
    summary: b(
      'Plantilla de plataforma empresarial migrada de Angular 11 a Angular 21.',
      'Enterprise platform template migrated from Angular 11 to Angular 21.',
    ),
    problem: b(
      'Diez versiones mayores de diferencia, con refactorización del código y adopción de las prácticas actuales del framework.',
      'Ten major versions apart, with code refactoring and adoption of current framework practices.',
    ),
    role: b('Refactorización y desarrollo completo', 'Refactoring and end-to-end development'),
    stack: ['Angular 21', 'TypeScript 5', 'Tailwind 4', 'Carbon Design System'],
    url: 'https://admin-platform.rodrigomartinez.dev',
    thumb:'thumbnails/admin-platform.png',
  },
  {
    kind: 'private',
    slug: 'citro-hub',
    name: 'Citro Hub',
    platform: 'PWA',
    company: b('Citro Internet'),
    summary: b(
      'ERP y CRM para la administración interna de la empresa.',
      "ERP and CRM for the company's internal operations.",
    ),
    problem: b(
      'Administrar los dispositivos de la infraestructura de forma remota y centralizada, con acceso limitado según el rol, manejo interno de pasarelas de pago, organización y programación de cuadrillas para instalaciones, y soporte a clientes.',
      'Remote, centralized management of infrastructure devices, with role-based access, in-house payment gateway handling, crew organization and scheduling for installations, and customer support.',
    ),
    stack: ['Angular 18', 'TypeScript 5', 'Tailwind 3'],
    shots: [
      { src: 'shots/citro-hub/01-dashboard.webp', caption: b('Tablero contable con ingresos, egresos y márgenes', 'Accounting dashboard with income, expenses and margins') },
      { src: 'shots/citro-hub/02-crm-kanban.webp', caption: b('CRM: oportunidades en tablero kanban por etapa', 'CRM: opportunities on a kanban board by stage') },
      { src: 'shots/citro-hub/03-modo-oscuro.webp', caption: b('Modo oscuro y panel de usuario', 'Dark mode and user panel') },
      { src: 'shots/citro-hub/04-crm-listado.webp', caption: b('CRM: listado de oportunidades', 'CRM: opportunity list') },
      { src: 'shots/citro-hub/05-login.webp', caption: b('Inicio de sesión', 'Sign-in screen') },
    ],
    year: '2025',
  },
  {
    kind: 'private',
    slug: 'citro-client',
    name: 'Citro Client',
    platform: 'PWA',
    company: b('Citro Internet'),
    summary: b('Portal del cliente.', 'Customer portal.'),
    problem: b(
      'Acceso para el cliente donde puede consultar sus facturas y el estado de sus servicios, solicitar soporte y administrar sus medios de pago.',
      'A portal where customers can check their invoices and service status, request support and manage their payment methods.',
    ),
    stack: ['Angular 21', 'TypeScript 5', 'Tailwind 4'],
    shots: [
      { src: 'shots/citro-client/01-resumen.webp', caption: b('Resumen de la cuenta del cliente', 'Customer account overview') },
      { src: 'shots/citro-client/02-suscripciones.webp', caption: b('Suscripciones con estado, plan y próximo cobro', 'Subscriptions with status, plan and next charge') },
      { src: 'shots/citro-client/03-facturacion.webp', caption: b('Historial de facturas con filtros por estado', 'Invoice history with status filters') },
      { src: 'shots/citro-client/04-modo-claro.webp', caption: b('Modo claro', 'Light mode') },
      { src: 'shots/citro-client/05-recuperar-acceso.webp', caption: b('Recuperación de acceso', 'Account recovery') },
    ],
    role: b('Desarrollo completo', 'End-to-end development'),
    year: '2025',
  },
  {
    kind: 'private',
    slug: 'citro-coverage',
    name: 'Citro Coverage',
    platform: 'Web',
    company: b('Citro Internet'),
    summary: b('Mapa de cobertura.', 'Coverage map.'),
    problem: b(
      'Delimitar en un mapa interactivo las áreas de cobertura, los tipos de conexión y la topología real de la distribución de dispositivos.',
      'Outline coverage areas, connection types and the actual device distribution topology on an interactive map.',
    ),
    stack: ['Angular 21', 'TypeScript 5', 'Tailwind 4'],
    shots: [
      { src: 'shots/citro-coverage/01-mapa-general.webp', caption: b('Mapa general de cobertura por zona', 'Coverage map by area') },
      { src: 'shots/citro-coverage/02-detalle-zona.webp', caption: b('Detalle de una zona con sus puntos de servicio', 'Area detail with its service points') },
    ],
    role: b('Desarrollo ocasional, concepto', 'Occasional development, concept'),
    year: '2026',
  },
];

export const STUDIES: Study[] = [
  {
    title: b('Licenciatura en Sistemas Computacionales', 'B.S. in Computer Systems'),
    school: b(
      'Facultad de Ciencias Físico Matemáticas, UANL',
      'School of Physical and Mathematical Sciences (FCFM), UANL',
    ),
    city: 'San Nicolás de los Garza',
    start: '2020',
    end: '2024',
    status: b('Titulado', 'Graduated'),
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    slug: 'typescript',
    title: 'TypeScript: Tu Guía y Manual de Mano',
    issuer: 'Udemy',
    instructor: 'Fernando Herrera (DevTalles)',
    year: '2024',
    status: 'done',
    learned: b(
      'Tipado, genéricos y patrones de TypeScript aplicados a proyectos.',
      'TypeScript typing, generics and patterns applied to projects.',
    ),
    hours: 9,
    verifyUrl: 'https://www.udemy.com/certificate/UC-8af73920-ba9e-4ca4-a0ec-f52bd44c74ac',
    image: 'certificates/UC-8af73920-ba9e-4ca4-a0ec-f52bd44c74ac.jpg',
  },
  {
    slug: 'angular',
    title: 'Angular: De Cero a Experto — Edición 2023',
    issuer: 'Udemy',
    instructor: 'Fernando Herrera (DevTalles)',
    year: '2023',
    status: 'done',
    learned: b(
      'Desarrollo de aplicaciones Angular desde fundamentos hasta temas avanzados.',
      'Building Angular applications from the fundamentals to advanced topics.',
    ),
    verifyUrl: 'https://www.udemy.com/certificate/UC-cb588012-ea9b-4aee-a909-c4b6fa1262a6/',
    hours: 45,
    image: 'certificates/UC-cb588012-ea9b-4aee-a909-c4b6fa1262a6.jpg',
  },
  {
    slug: 'vue',
    title: 'Vue.js: De Cero a Experto',
    issuer: 'Udemy',
    instructor: 'Fernando Herrera (DevTalles)',
    year: '2023',
    status: 'done',
    learned: b(
      'Fundamentos y desarrollo de aplicaciones con Vue.js.',
      'Fundamentals and application development with Vue.js.',
    ),
    verifyUrl: 'https://www.udemy.com/certificate/UC-921c0f41-1575-4c38-9eb6-8b8beb56aa62',
    hours: 43.5,
    image: 'certificates/UC-921c0f41-1575-4c38-9eb6-8b8beb56aa62.jpg',
  },
  {
    slug: 'ionic',
    title: 'Ionic 6+: Apps iOS, Android y PWAs con Angular',
    issuer: 'Udemy',
    instructor: 'Fernando Herrera',
    year: '2022',
    status: 'done',
    learned: b(
      'Creación de aplicaciones móviles híbridas y PWAs con Ionic y Angular.',
      'Building hybrid mobile apps and PWAs with Ionic and Angular.',
    ),
    verifyUrl: 'https://www.udemy.com/certificate/UC-77bdcdd3-251a-41d8-aee5-fff002465d13',
    hours: 31,
    image: 'certificates/UC-77bdcdd3-251a-41d8-aee5-fff002465d13.jpg',
  },
  {
    slug: 'react',
    title: 'React: De cero a experto',
    issuer: 'Udemy',
    instructor: 'Fernando Herrera',
    status: 'progress',
    hours: 46,
    learned: b(
      'Context API, MERN, Hooks, Firestore, JWT, pruebas, autenticación, despliegues, IA, CRUD, logs, MUI, múltiples routers',
      'Context API, MERN, Hooks, Firestore, JWT, testing, authentication, deployments, AI, CRUD, logging, MUI, multiple routers',
    ),
    year: '2027',
  },
];

export const CONTACT: Contact = {
  email: 'contact@rodrigomartinez.dev',
  links: [
    { kind: 'email', label: 'contact@rodrigomartinez.dev', href: 'mailto:contact@rodrigomartinez.dev' },
    { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rodrigo-antonio-martinez-macias/'},
    { kind: 'github', label: 'GitHub', href: 'https://github.com/theRobert174' },
    { kind: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/525645496413?text=Hola%2C%20me%20gustar%C3%ADa%20ponerme%20en%20contacto%20acerca%20de%20...' },
  ],
  invite: b(
    '¿Tienes un proyecto o una vacante? Escríbeme.',
    'Have a project or an opening? Write to me.',
  ),
  responseTime: b('Respondo en menos de 48 horas.', 'I reply within 48 hours.'),
};
