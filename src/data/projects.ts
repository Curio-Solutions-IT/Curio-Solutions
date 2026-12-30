/**
 * Completed projects shown on the Home and Projects pages.
 *
 * To add a project, copy one of the entries below, give it a unique `id`,
 * and fill in your details. Projects appear in the order listed here.
 *
 * `image` is optional: drop a file into `public/img/` and set
 * `image: '/img/your-file.jpg'`. Without an image, a branded gradient
 * card is shown instead.
 */
export type ProjectCategory = 'Automation' | 'Website' | 'Application'

export interface BilingualText {
  en: string
  es: string
}

export interface Project {
  id: string
  title: BilingualText
  client: BilingualText
  category: ProjectCategory
  year: number
  summary: BilingualText
  results: Array<BilingualText>
  tags: Array<string>
  image?: string
  link?: string
  featured?: boolean
}

const projects: Array<Project> = [
  {
    id: 'invoice-autopilot',
    title: { en: 'Invoice Autopilot', es: 'Recibos Automatizados' },
    client: { en: 'Regional Logistics Co.', es: 'Compañía Logística Local' },
    category: 'Automation',
    year: 2026,
    summary: {
      en: 'Connected the order system, accounting software, and email so invoices are generated, sent, and reconciled automatically.',
      es: 'Sistema de órdenes conectado, software de contabilidad y generación de recibos por email automática.',
    },
    results: [
      { en: '15+ hours saved per week', es: 'Más de 15 horas ahorradas por semana' },
      { en: 'Invoice errors cut to near zero', es: 'Errores de contabilidad reducidos a cero' },
    ],
    tags: ['Workflow', 'Integrations', 'Accounting'],
    featured: true,
  },
    {
    id: 'Psychology App',
    title: { en: 'Psychologist Practice Management Tool', es: 'Herramienta de gestión para psicólogos privados' },
    client: { en: 'Private Professional', es: 'Profesional Privado' },
    category: 'Application',
    year: 2026,
    summary: {
      en: 'Connected the order system, accounting software, and email so invoices are generated, sent, and reconciled automatically.',
      es: 'Sistema de órdenes conectado, software de contabilidad y generación de recibos por email automática.',
    },
    results: [
      { en: '15+ hours saved per week', es: 'Más de 15 horas ahorradas por semana' },
      { en: 'Invoice errors cut to near zero', es: 'Errores de contabilidad reducidos a cero' },
    ],
    tags: ['Workflow', 'Integrations', 'Accounting'],
    image: '/img/curio-solutions-qr.png',
    featured: true,
  },
  {
    id: 'harbor-studio-site',
    title: { en: 'Harbor Studio Website', es: 'Sitio Web Harbor Studio' },
    client: { en: 'Example: Harbor Design Studio', es: 'Ejemplo: Harbor Design Studio' },
    category: 'Website',
    year: 2026,
    summary: {
      en: 'A portfolio-forward website redesign with a self-managed blog, booking form, and lightning-fast load times.',
      es: 'Rediseño web enfocado en portafolio con blog autogestionado, formulario de reservas y tiempos de carga ultrarrápidos.',
    },
    results: [
      { en: '2× more inquiry form submissions', es: 'El doble de consultas recibidas' },
      { en: '98 Lighthouse performance', es: '98 de rendimiento en Lighthouse' },
    ],
    tags: ['Design', 'CMS', 'SEO'],
    image: '/img/1c6a065c014b1e20f803956b5b889492.jpg',
    featured: true,
  },
  {
    id: 'field-crew-app',
    title: { en: 'Field Crew Companion', es: 'App para Equipos en Campo' },
    client: { en: 'Example: Summit Home Services', es: 'Ejemplo: Summit Home Services' },
    category: 'Application',
    year: 2025,
    summary: {
      en: 'A mobile-friendly app for technicians to view jobs, capture photos, collect signatures, and sync everything back to the office.',
      es: 'Una aplicación móvil para que los técnicos vean trabajos, tomen fotos, recolecten firmas y sincronicen todo con la oficina.',
    },
    results: [
      { en: 'Paperwork eliminated in the field', es: 'Papeleo eliminado en el campo' },
      { en: 'Same-day job closeout', es: 'Cierre de trabajos en el mismo día' },
    ],
    tags: ['Mobile', 'Dashboards', 'Offline-ready'],
    featured: true,
  },
]

export default projects
