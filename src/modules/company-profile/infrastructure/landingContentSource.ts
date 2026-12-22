import type { LandingContentSource } from '../application/landingContent.ts'
import {
  validateLandingContent,
  type Contact,
  type ExternalLink,
} from '../domain/landingContent.ts'
import { validateEmail } from '../domain/email.ts'
import { validateSiteUrl } from '../domain/siteUrl.ts'

// Textos copiados literalmente de docs/specs/003-generarContenido/contenido.md (aprobado).
// Preguntas frecuentes: docs/specs/008-faq/contenido.md (aprobado).

// Único correo del sitio (spec 021): lo usan el contenido y la política de privacidad.
export const contactEmail = validateEmail('info@solutionspjm.com')

const company: Contact = {
  name: 'solutionsPJM',
  alternateName: 'solutions PJM',
  location: 'Paraíso de Cartago, Costa Rica',
  address: { locality: 'Paraíso', region: 'Cartago', country: 'CR' },
  areaServed: 'Worldwide',
  phone: '+506 6440-0832',
  email: contactEmail,
  logo: '/logo/icono/LOGOsolutionsPJM.jpeg',
  // URL canónica del perfil, sin los parámetros de seguimiento que envió el cliente (spec 016).
  socialProfiles: [
    { label: 'Instagram', url: 'https://www.instagram.com/solutionspjm' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@solutionspjm' },
  ],
  // Horario confirmado por el cliente (spec 021). Si cambia, cambiar también footer.hours.
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '21:00',
  },
}

// Origen canónico del sitio (spec 004): sin www; www.solutionspjm.com redirige aquí con 308.
export const siteUrl = validateSiteUrl('https://solutionspjm.com')

const linkedIn = (url: string): ExternalLink => ({ label: 'LinkedIn', url })
const gitHub = (url: string): ExternalLink => ({ label: 'GitHub', url })

const team = {
  patrick: {
    name: 'Patrick Jackson Gómez',
    links: [gitHub('https://github.com/Jackson11p')],
  },
  jason: {
    name: 'Jason Moya Brenes',
    links: [
      linkedIn('https://www.linkedin.com/in/jason-moya-brns/'),
      gitHub('https://github.com/jasonmoyaB'),
    ],
  },
  michael: {
    name: 'Michael Brenes Chaves',
    links: [linkedIn('https://www.linkedin.com/in/michaelbreneschaves/')],
  },
}

const projectNames = {
  agro: 'Agromonitoreo',
  tourism: 'Sistema Centralizado para el Control y Manejo de Turismo',
  payments: 'Seguimiento de Cuentas mediante Lectura de Correos Electrónicos',
}

const organicoCr = {
  name: 'Orgánico CR',
  link: { label: 'organicocr.store', url: 'https://organicocr.store' },
}

const rights = '© 2026 solutionsPJM'

const es = validateLandingContent({
  locale: 'es',
  company,
  seo: {
    title: 'Desarrollo de software a medida Costa Rica | solutionsPJM',
    description:
      'Desarrollo de software a medida desde Costa Rica para negocios de cualquier país: sistemas de gestión, control y métricas. Cotiza tu proyecto por WhatsApp.',
  },
  whatsappMessage:
    'Hola solutionsPJM, quiero cotizar un software a la medida para mi negocio.',
  whatsapp: {
    label: 'Escríbenos por WhatsApp',
    options: [
      {
        label: 'Cotizar un proyecto',
        message: 'Hola solutionsPJM, quiero cotizar un proyecto de software.',
      },
      {
        label: 'Soporte de un sistema existente',
        message:
          'Hola solutionsPJM, necesito soporte para un sistema existente.',
      },
      {
        label: 'Otra consulta',
        message: 'Hola solutionsPJM, tengo una consulta.',
      },
    ],
  },
  menu: {
    services: 'Servicios',
    process: 'Cómo trabajamos',
    projects: 'Proyectos',
    team: 'Equipo',
    faq: 'Preguntas',
    contact: 'Contacto',
    toggleLabel: 'Menú',
  },
  hero: {
    heading: 'Desarrollo de software a medida en Costa Rica',
    slogan: 'Diseñamos aplicaciones web para tu negocio',
    sloganWords: ['negocio', 'empresa', 'operación', 'proceso', 'idea'],
    subtitle: 'Automatiza tareas, organiza tus datos y controla tu operación.',
    cta: 'Hablemos',
  },
  services: {
    title: 'Del pedido al cobro.',
    ticket: {
      order: 'Pedido CR–042',
      closing: 'Cierre de caja',
      previous: 'Anterior',
      next: 'Siguiente',
      restart: 'Reiniciar',
    },
    intro:
      'Así conectamos ventas, equipo y caja en un solo sistema. Prueba cada paso con este pedido de café de ejemplo.',
    items: [
      {
        title: 'Tomar el pedido',
        description:
          'Un mensaje de WhatsApp se convierte en un pedido con cantidades y precios.',
        receipt: {
          time: '08:12',
          status: 'Por cobrar',
          kind: 'order',
          lines: [
            ['2 × Tarrazú', '₡9 000'],
            ['1 × Orosí', '₡4 000'],
            ['Total', '₡13 000'],
          ],
        },
      },
      {
        title: 'Preparar la entrega',
        description:
          'Ana empaca el café. El equipo ve quién lo preparó y a qué hora quedó listo.',
        receipt: {
          time: '08:25',
          status: 'Listo para retirar',
          kind: 'pickup',
          lines: [
            ['Responsable', 'Ana'],
            ['Tarrazú', '2 × 250 g'],
            ['Orosí', '1 × 250 g'],
          ],
        },
      },
      {
        title: 'Registrar el pago',
        description:
          'El pago por SINPE queda vinculado al pedido y la cuenta queda en cero.',
        receipt: {
          time: '09:05',
          status: 'Pagado',
          kind: 'payment',
          lines: [
            ['Total', '₡13 000'],
            ['SINPE', '₡13 000'],
            ['Saldo', '₡0'],
          ],
        },
      },
      {
        title: 'Ver el cierre',
        description:
          'La venta se suma al cierre del día sin volver a digitar el monto.',
        receipt: {
          time: '18:00',
          status: 'Ventas del día',
          kind: 'closing',
          lines: [
            ['Otros pedidos', '₡84 000'],
            ['Este pedido', '₡13 000'],
            ['Total', '₡97 000'],
          ],
        },
      },
    ],
  },
  process: {
    title: 'Primero entendemos tu negocio, después programamos',
    steps: [
      {
        title: 'Entender',
        description:
          'Conversamos contigo para conocer tu operación, tus procesos y tus problemas.',
      },
      {
        title: 'Diseñar',
        description:
          'Convertimos lo que aprendimos en un modelo claro del sistema que necesitas.',
      },
      {
        title: 'Construir',
        description:
          'Desarrollamos tu software con avances que puedes revisar.',
      },
      {
        title: 'Acompañar',
        description:
          'Entregamos el sistema funcionando y te acompañamos en su puesta en marcha.',
      },
    ],
    differentiatorsTitle: 'Diferenciadores',
    differentiators: [
      'Trato directo con quienes construyen tu software, sin intermediarios.',
      'Software hecho para tu operación real, no plantillas genéricas.',
    ],
  },
  projects: {
    title: 'Proyectos que ya resuelven problemas reales',
    items: [
      {
        name: projectNames.agro,
        description:
          'Software agrícola que centraliza las métricas de los agricultores: control de cosechas con su historial, tramos trabajados y registro de producción por trabajador mediante plantillas.',
      },
      {
        name: projectNames.tourism,
        shortName: 'Transporte turístico',
        description:
          'Software para empresas de turismo que reúne el control de transporte privado en un solo sistema: gestión de viajes, cuentas y cobros.',
      },
      {
        name: projectNames.payments,
        shortName: 'Registro de pagos',
        description:
          'Plataforma que registra automáticamente cada pago recibido: lee únicamente los correos de los bancos autorizados y los presenta en un dashboard claro y siempre actualizado.',
      },
      {
        ...organicoCr,
        description:
          'Tienda en línea de productos orgánicos de productores locales de Costa Rica: catálogo, carrito, cuenta de usuario y pedidos por WhatsApp con entrega a domicilio.',
      },
    ],
  },
  team: {
    title: 'Tres desarrolladores, un mismo equipo',
    intro:
      'Somos una empresa de desarrollo de software de Costa Rica. Hablas directamente con las personas que construyen tu sistema.',
    members: [
      {
        ...team.patrick,
        role: 'Desarrollador full-stack y análisis de datos. Es el enlace con los clientes: entiende tu negocio y lo traduce en tareas para el equipo.',
      },
      {
        ...team.jason,
        role: 'Desarrollador full-stack, enfocado en inteligencia artificial, agentes y modelos de lenguaje (LLM).',
      },
      { ...team.michael, role: 'Desarrollador full-stack.' },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Cuánto cuesta un software a medida?',
        answer:
          'Depende del alcance de tu sistema. Cuéntanos qué necesitas y te enviamos una cotización sin compromiso.',
      },
      {
        question: '¿Cuánto tiempo tarda el desarrollo?',
        answer:
          'Depende del tamaño del proyecto: puede tomar desde unos días hasta varios meses.',
      },
      {
        question: '¿De quién es el código fuente?',
        answer:
          'El código fuente es de solutionsPJM. Tú usas el sistema y nosotros nos encargamos de mantenerlo.',
      },
      {
        question: '¿Qué pasa después de la entrega?',
        answer:
          'Te entregamos el sistema con garantía y le damos mantenimiento.',
      },
      {
        question: '¿Trabajan con clientes fuera de Costa Rica?',
        answer: 'Sí. Atendemos clientes de todos los países.',
      },
      {
        question: '¿Cómo se paga?',
        answer:
          'Como mejor te venga: al contado, a pagos o con una suscripción mensual, por SINPE o transferencia bancaria.',
      },
      {
        question: '¿Necesito saber de tecnología?',
        answer:
          'No. Tú nos cuentas cómo funciona tu negocio y nosotros nos encargamos de la parte técnica.',
      },
    ],
  },
  contact: {
    title: '¿Listo para crear software a la medida?',
    text: 'Cuéntanos qué problema quieres resolver y cotiza tu proyecto sin compromiso.',
    cta: 'Escríbenos por WhatsApp',
    emailLabel: 'O escríbenos al correo',
  },
  footer: {
    text: 'solutionsPJM — desarrollo de software en Cartago para negocios de Costa Rica y del mundo.',
    hours: 'Lunes a sábado, 7:00 a. m. a 9:00 p. m. Domingos cerrado.',
    rights,
  },
  notFound: {
    title: 'Esta página se perdió entre las raíces',
    text: 'El enlace que seguiste no existe o cambió de lugar. Volvamos al camino.',
    cta: 'Volver al inicio',
    imageAlt: 'Error 404: la página no existe',
  },
})

const en = validateLandingContent({
  locale: 'en',
  company,
  seo: {
    title: 'Custom Software Development Costa Rica | solutionsPJM',
    description:
      'Custom software development from Costa Rica for businesses anywhere: management, tracking and metrics systems. Get a quote for your project on WhatsApp.',
  },
  whatsappMessage:
    "Hi solutionsPJM, I'd like a quote for custom software for my business.",
  whatsapp: {
    label: 'Message us on WhatsApp',
    options: [
      {
        label: 'Get a project quote',
        message: "Hi solutionsPJM, I'd like a quote for a software project.",
      },
      {
        label: 'Support for an existing system',
        message: 'Hi solutionsPJM, I need support for an existing system.',
      },
      {
        label: 'Other inquiry',
        message: 'Hi solutionsPJM, I have a question.',
      },
    ],
  },
  menu: {
    services: 'Services',
    process: 'How we work',
    projects: 'Projects',
    team: 'Team',
    faq: 'FAQ',
    contact: 'Contact',
    toggleLabel: 'Menu',
  },
  hero: {
    heading: 'Custom software development in Costa Rica',
    slogan: 'We build web applications for your business',
    sloganWords: ['business', 'company', 'operation', 'process', 'idea'],
    subtitle: 'Automate tasks, organize your data and manage your operations.',
    cta: 'Let’s talk',
  },
  services: {
    title: 'From order to payment.',
    ticket: {
      order: 'Order CR–042',
      closing: 'Daily close',
      previous: 'Previous',
      next: 'Next',
      restart: 'Restart',
    },
    intro:
      'See how one system connects sales, staff and payments. Try each step with this sample coffee order.',
    items: [
      {
        title: 'Take the order',
        description:
          'A WhatsApp message becomes an order with quantities and prices.',
        receipt: {
          time: '08:12',
          status: 'Payment due',
          kind: 'order',
          lines: [
            ['2 × Tarrazú', '₡9 000'],
            ['1 × Orosí', '₡4 000'],
            ['Total', '₡13 000'],
          ],
        },
      },
      {
        title: 'Pack the order',
        description:
          'Ana packs the coffee. Everyone can see who prepared it and when it was ready.',
        receipt: {
          time: '08:25',
          status: 'Ready for pickup',
          kind: 'pickup',
          lines: [
            ['Packed by', 'Ana'],
            ['Tarrazú', '2 × 250 g'],
            ['Orosí', '1 × 250 g'],
          ],
        },
      },
      {
        title: 'Record payment',
        description:
          'The SINPE payment is linked to the order and the balance drops to zero.',
        receipt: {
          time: '09:05',
          status: 'Paid',
          kind: 'payment',
          lines: [
            ['Total', '₡13 000'],
            ['SINPE', '₡13 000'],
            ['Balance', '₡0'],
          ],
        },
      },
      {
        title: 'Close the day',
        description:
          'The sale appears in the daily total without entering the amount again.',
        receipt: {
          time: '18:00',
          status: 'Daily sales',
          kind: 'closing',
          lines: [
            ['Other orders', '₡84 000'],
            ['This order', '₡13 000'],
            ['Total', '₡97 000'],
          ],
        },
      },
    ],
  },
  process: {
    title: 'We understand your business first, then we code',
    steps: [
      {
        title: 'Understand',
        description:
          'We talk with you to learn your operation, processes and problems.',
      },
      {
        title: 'Design',
        description:
          'We turn what we learned into a clear model of the system you need.',
      },
      {
        title: 'Build',
        description: 'We develop your software with progress you can review.',
      },
      {
        title: 'Support',
        description:
          'We deliver a working system and support you while you put it into use.',
      },
    ],
    differentiatorsTitle: 'What sets us apart',
    differentiators: [
      'Direct contact with the people who build your software, no middlemen.',
      'Software made for your real operation, not generic templates.',
    ],
  },
  projects: {
    title: 'Projects already solving real problems',
    items: [
      {
        name: projectNames.agro,
        description:
          "Agricultural software that centralizes farmers' metrics: harvest tracking with full history, worked sections and production records per worker using templates.",
      },
      {
        name: projectNames.tourism,
        shortName: 'Tourist transportation',
        nameTranslation: 'Centralized Tourism Control and Management System',
        description:
          'Tourism management software that brings private transport into one system — a private transport management system for trips, accounts and payments.',
      },
      {
        name: projectNames.payments,
        shortName: 'Payment tracking',
        nameTranslation: 'Account Tracking through Email Reading',
        description:
          'A platform that automatically records every payment received: it reads only emails from authorized bank senders and presents them in a clear, always up-to-date dashboard.',
      },
      {
        ...organicoCr,
        description:
          'Online store for organic produce from local Costa Rican growers: catalog, shopping cart, user accounts and WhatsApp ordering with home delivery.',
      },
    ],
  },
  team: {
    title: 'Three developers, one team',
    intro:
      'We are a software development company based in Paraíso de Cartago. You talk directly with the people who build your system. Looking to hire software developers in Costa Rica? Meet us.',
    members: [
      {
        ...team.patrick,
        role: "Full-stack developer and data analyst. The team's link with clients: understands your business and turns it into tasks for the team.",
      },
      {
        ...team.jason,
        role: 'Full-stack developer focused on artificial intelligence, agents and large language models (LLMs).',
      },
      { ...team.michael, role: 'Full-stack developer.' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'How much does custom software cost?',
        answer:
          "It depends on the scope of your system. Tell us what you need and we'll send you a quote, no strings attached.",
      },
      {
        question: 'How long does development take?',
        answer:
          'It depends on the size of the project: anywhere from a few days to several months.',
      },
      {
        question: 'Who owns the source code?',
        answer:
          'The source code belongs to solutionsPJM. You use the system and we take care of maintaining it.',
      },
      {
        question: 'What happens after delivery?',
        answer:
          'We deliver your system with a warranty and provide maintenance.',
      },
      {
        question: 'Do you work with clients outside Costa Rica?',
        answer: 'Yes. We serve clients in every country.',
      },
      {
        question: 'How do I pay?',
        answer:
          'Whatever works best for you: upfront, in installments or with a monthly subscription, via SINPE or bank transfer.',
      },
      {
        question: 'Do I need to know about technology?',
        answer:
          'No. You tell us how your business works and we handle the technical side.',
      },
    ],
  },
  contact: {
    title: 'Ready to build custom software?',
    text: 'Tell us what problem you want to solve and get a custom software quote, no strings attached.',
    cta: 'Message us on WhatsApp',
    emailLabel: 'Or email us',
  },
  footer: {
    text: 'solutionsPJM — software development in Cartago for businesses in Costa Rica and around the world.',
    hours: 'Monday to Saturday, 7:00 a.m. to 9:00 p.m. Closed on Sundays.',
    rights,
  },
  notFound: {
    title: 'This page got lost among the roots',
    text: "The link you followed doesn't exist or has moved. Let's get you back on the path.",
    cta: 'Back to home',
    imageAlt: 'Error 404: page not found',
  },
})

export const landingContentSource: LandingContentSource = { es, en }
