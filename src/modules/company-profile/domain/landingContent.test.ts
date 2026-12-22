import { describe, expect, it } from 'vitest'

import {
  InvalidLandingContentError,
  validateLandingContent,
  type LandingContent,
} from './landingContent.ts'

function validContent(): LandingContent {
  return {
    locale: 'es',
    company: {
      name: 'solutionsPJM',
      alternateName: 'solutions PJM',
      location: 'Paraíso de Cartago, Costa Rica',
      address: { locality: 'Paraíso', region: 'Cartago', country: 'CR' },
      areaServed: 'Costa Rica',
      phone: '+506 6440-0832',
      email: 'solutionspjm@gmail.com',
      logo: '/logo/icono/LOGOsolutionsPJM.jpeg',
      socialProfiles: [
        { label: 'Instagram', url: 'https://www.instagram.com/solutionspjm' },
      ],
      openingHours: {
        days: ['Monday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
    seo: {
      title: 'Desarrollo de software a medida Costa Rica | solutionsPJM',
      description: 'Desarrollo de software a medida en Costa Rica.',
    },
    whatsappMessage: 'Hola solutionsPJM',
    whatsapp: {
      label: 'Escríbenos por WhatsApp',
      options: [
        { label: 'Otra consulta', message: 'Hola, tengo una consulta.' },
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
      slogan: 'Software que comienza por entender tu negocio',
      sloganWords: ['negocio', 'empresa'],
      subtitle: 'Desarrollamos software a medida.',
      cta: 'Cotiza por WhatsApp',
    },
    services: {
      title: 'Aplicaciones web a medida',
      ticket: {
        order: 'Pedido',
        closing: 'Cierre',
        previous: 'Anterior',
        next: 'Siguiente',
        restart: 'Reiniciar',
      },
      intro: 'Construimos la herramienta que necesitas.',
      items: [
        {
          title: 'Sistemas de gestión',
          description: 'Centraliza.',
          receipt: {
            time: '08:00',
            kind: 'order',
            status: 'Pedido',
            lines: [['Total', '₡500']],
          },
        },
      ],
    },
    process: {
      title: 'Primero entendemos tu negocio',
      steps: [{ title: 'Entender', description: 'Conversamos contigo.' }],
      differentiatorsTitle: 'Diferenciadores',
      differentiators: ['Trato directo.'],
    },
    projects: {
      title: 'Proyectos',
      items: [{ name: 'Agromonitoreo', description: 'Software agrícola.' }],
    },
    team: {
      title: 'Equipo',
      intro: 'Somos tres.',
      members: [
        {
          name: 'Jason Moya Brenes',
          role: 'Desarrollador full-stack.',
          links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/x/' }],
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [{ question: '¿Cuánto cuesta?', answer: 'Depende del alcance.' }],
    },
    contact: {
      title: '¿Listo?',
      text: 'Cuéntanos.',
      cta: 'Escríbenos por WhatsApp',
      emailLabel: 'O escríbenos al correo',
    },
    footer: {
      text: 'solutionsPJM — desarrollo.',
      hours: 'Atención 24/7',
      rights: '© 2026 PJM',
    },
    notFound: {
      title: 'Esta página se perdió',
      text: 'El enlace no existe.',
      cta: 'Volver al inicio',
      imageAlt: 'Error 404',
    },
  }
}

describe('validateLandingContent', () => {
  it('acepta un contenido válido', () => {
    const content = validContent()

    expect(validateLandingContent(content)).toBe(content)
  })

  it('rechaza un título de más de 60 caracteres', () => {
    const content = validContent()
    const seo = {
      ...content.seo,
      title: `${content.seo.title} ${'x'.repeat(10)}`,
    }

    expect(() => validateLandingContent({ ...content, seo })).toThrow(/título/)
  })

  it('rechaza una meta description de más de 160 caracteres', () => {
    const content = validContent()
    const description = `${content.seo.description} ${'x'.repeat(120)}`

    expect(() =>
      validateLandingContent({
        ...content,
        seo: { ...content.seo, description },
      }),
    ).toThrow(/descripción/)
  })

  it.each([
    ['título', 'title'],
    ['descripción', 'description'],
  ] as const)('exige la palabra clave y «Costa Rica» en el %s', (_, field) => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        seo: { ...content.seo, [field]: 'Software en Costa Rica' },
      }),
    ).toThrow(InvalidLandingContentError)
    expect(() =>
      validateLandingContent({
        ...content,
        seo: {
          ...content.seo,
          [field]: 'Desarrollo de software a medida | PJM',
        },
      }),
    ).toThrow(InvalidLandingContentError)
  })

  it('exige la palabra clave en el H1 sin distinguir mayúsculas', () => {
    const content = validContent()
    const hero = {
      ...content.hero,
      heading: 'DESARROLLO DE SOFTWARE A MEDIDA EN COSTA RICA',
    }

    expect(() => validateLandingContent({ ...content, hero })).not.toThrow()
    expect(() =>
      validateLandingContent({
        ...content,
        hero: { ...content.hero, heading: 'Software para tu negocio' },
      }),
    ).toThrow(/H1/)
  })

  it('usa la palabra clave en inglés para el contenido en inglés', () => {
    const content = validContent()

    expect(() => validateLandingContent({ ...content, locale: 'en' })).toThrow(
      InvalidLandingContentError,
    )
  })

  it('rechaza textos vacíos en cualquier sección', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        projects: {
          ...content.projects,
          items: [{ name: 'Agromonitoreo', description: '  ' }],
        },
      }),
    ).toThrow(/vacío/)
  })

  it('rechaza textos marcados como [PENDIENTE]', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        footer: { ...content.footer, text: '[PENDIENTE]' },
      }),
    ).toThrow(/PENDIENTE/)
  })

  it('exige al menos una pregunta frecuente', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        faq: { ...content.faq, items: [] },
      }),
    ).toThrow(/pregunta frecuente/)
  })

  it('rechaza preguntas frecuentes repetidas', () => {
    const content = validContent()
    const [item] = content.faq.items

    expect(() =>
      validateLandingContent({
        ...content,
        faq: { ...content.faq, items: [item, item] },
      }),
    ).toThrow(/pregunta frecuente.*repetida/)
  })

  it('exige que el eslogan contenga la primera palabra rotativa', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        hero: { ...content.hero, sloganWords: ['empresa', 'negocio'] },
      }),
    ).toThrow(/palabra rotativa/)
  })

  it.each([
    ['vacío', '  '],
    ['marcado como [PENDIENTE]', '[PENDIENTE]'],
  ])('rechaza una opción de WhatsApp con mensaje %s', (_, message) => {
    const content = validContent()
    const whatsapp = {
      ...content.whatsapp,
      options: [{ label: 'Otra consulta', message }],
    }

    let error: unknown
    try {
      validateLandingContent({ ...content, whatsapp })
    } catch (caught) {
      error = caught
    }

    expect(error).toBeInstanceOf(InvalidLandingContentError)
    expect((error as InvalidLandingContentError).problems).toEqual(
      expect.arrayContaining([
        expect.stringContaining('whatsapp.options.0.message'),
      ]),
    )
  })

  it.each([
    'http://organicocr.store',
    'organicocr.store',
    'javascript:alert(1)',
    'https:',
  ])(
    'rechaza el enlace de un proyecto que no es una URL https válida: %s',
    (url) => {
      const content = validContent()

      expect(() =>
        validateLandingContent({
          ...content,
          projects: {
            ...content.projects,
            items: [
              {
                name: 'Orgánico CR',
                description: 'Tienda en línea.',
                link: { label: 'organicocr.store', url },
              },
            ],
          },
        }),
      ).toThrow('projects.items.0.link.url no es una URL https válida')
    },
  )

  it.each(['http://www.instagram.com/solutionspjm', 'instagram.com/x'])(
    'rechaza un perfil social que no es una URL https válida: %s',
    (url) => {
      const content = validContent()

      expect(() =>
        validateLandingContent({
          ...content,
          company: {
            ...content.company,
            socialProfiles: [{ label: 'Instagram', url }],
          },
        }),
      ).toThrow('company.socialProfiles.0.url no es una URL https válida')
    },
  )

  it('rechaza un logo que no empieza con «/»', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        company: { ...content.company, logo: 'logo/icono/LOGO.jpeg' },
      }),
    ).toThrow('company.logo no empieza con «/»')
  })

  it.each([
    ['opens', '24:00'],
    ['opens', '9:00'],
    ['closes', '23:60'],
    ['closes', '23:59:00'],
  ] as const)('rechaza el horario con %s = %s', (field, time) => {
    const content = validContent()
    const { openingHours } = content.company

    expect(() =>
      validateLandingContent({
        ...content,
        company: {
          ...content.company,
          openingHours: { ...openingHours, [field]: time },
        },
      }),
    ).toThrow(`company.openingHours.${field} no tiene el formato HH:MM`)
  })

  it('rechaza un horario sin días', () => {
    const content = validContent()
    const { openingHours } = content.company

    expect(() =>
      validateLandingContent({
        ...content,
        company: {
          ...content.company,
          openingHours: { ...openingHours, days: [] },
        },
      }),
    ).toThrow('company.openingHours no tiene días')
  })

  it('acepta un proyecto con enlace https', () => {
    const content = validContent()
    const withLink = {
      ...content,
      projects: {
        ...content.projects,
        items: [
          ...content.projects.items,
          {
            name: 'Orgánico CR',
            description: 'Tienda en línea.',
            link: {
              label: 'organicocr.store',
              url: 'https://organicocr.store',
            },
          },
        ],
      },
    }

    expect(validateLandingContent(withLink)).toBe(withLink)
  })

  it('exige al menos una opción de WhatsApp', () => {
    const content = validContent()

    expect(() =>
      validateLandingContent({
        ...content,
        whatsapp: { ...content.whatsapp, options: [] },
      }),
    ).toThrow(/opción de WhatsApp/)
  })

  it.each(['title', 'text', 'cta', 'imageAlt'] as const)(
    'rechaza la 404 con %s vacío',
    (field) => {
      const content = validContent()

      expect(() =>
        validateLandingContent({
          ...content,
          notFound: { ...content.notFound, [field]: ' ' },
        }),
      ).toThrow(`notFound.${field} está vacío`)
    },
  )
})
