import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { getLandingContent } from '@modules/company-profile'

import { CtaSection } from './cta-section'
import { FaqSection } from './faq-section'
import { FooterSection } from './footer-section'
import userEvent from '@testing-library/user-event'
import { HeroSection } from './hero-section'
import { HowItWorksSection } from './how-it-works-section'
import { Navigation } from './navigation'
import { ProjectsSection } from './projects-section'
import { ServicesSection } from './services-section'
import { TeamSection } from './team-section'

const content = getLandingContent('es')
const whatsappUrl = 'https://wa.me/50664400832?text=Hola'

function expectWhatsAppLink(link: HTMLElement) {
  expect(link).toHaveAttribute('href', whatsappUrl)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
}

describe('Navigation', () => {
  it('muestra la marca, las anclas, el selector de idioma y WhatsApp', () => {
    render(
      <Navigation
        brand={content.company.name}
        menu={content.menu}
        cta={content.hero.cta}
        whatsappUrl={whatsappUrl}
        locale="es"
      />,
    )
    const nav = screen.getByRole('navigation')

    expect(within(nav).getByText('solutionsPJM')).toBeInTheDocument()
    // El logo es decorativo: el texto de la marca ya nombra el enlace de inicio.
    const home = within(nav).getByRole('link', { name: 'solutionsPJM' })
    expect(home).toHaveAttribute('href', '#inicio')
    const logo = home.querySelector('img')
    expect(logo).toHaveAttribute('alt', '')
    // Siempre está arriba del pliegue: se precarga en vez de cargarse en diferido.
    expect(logo).not.toHaveAttribute('loading', 'lazy')
    expect(decodeURIComponent(logo?.getAttribute('src') ?? '')).toContain(
      '/logo/solutions.svg',
    )
    expect(
      within(nav)
        .getAllByRole('link', { name: 'Servicios' })
        .map((link) => link.getAttribute('href')),
    ).toContain('#servicios')
    for (const [label, href] of [
      ['Cómo trabajamos', '#como-trabajamos'],
      ['Proyectos', '#proyectos'],
      ['Equipo', '#equipo'],
      ['Preguntas', '#preguntas-frecuentes'],
      ['Contacto', '#contacto'],
    ]) {
      expect(screen.getAllByRole('link', { name: label })[0]).toHaveAttribute(
        'href',
        href,
      )
    }
    expect(screen.getAllByRole('link', { name: 'EN' })[0]).toHaveAttribute(
      'href',
      '/en',
    )
    for (const link of screen.getAllByRole('link', {
      name: content.hero.cta,
    })) {
      expectWhatsAppLink(link)
    }
    expect(screen.getByRole('button', { name: 'Menú' })).toBeInTheDocument()
  })

  function renderNavigation(locale: 'es' | 'en' = 'es') {
    render(
      <Navigation
        brand={content.company.name}
        menu={content.menu}
        cta={content.hero.cta}
        whatsappUrl={whatsappUrl}
        locale={locale}
      />,
    )
  }

  it('pinta el nav (con el botón) por encima del overlay móvil', () => {
    renderNavigation()
    // jsdom no calcula apilamiento: las clases protegen contra la regresión.
    expect(screen.getByRole('navigation')).toHaveClass('relative', 'z-50')
  })

  it('el botón abre y cierra el menú móvil', () => {
    renderNavigation()
    const button = screen.getByRole('button', { name: 'Menú' })

    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('Escape cierra el menú móvil abierto', () => {
    renderNavigation()
    const button = screen.getByRole('button', { name: 'Menú' })

    fireEvent.click(button)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('en escritorio el nav solo muestra los enlaces primarios', () => {
    renderNavigation()
    const nav = screen.getByRole('navigation')

    for (const label of ['Servicios', 'Cómo trabajamos', 'Proyectos']) {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(within(nav).getByRole('link', { name: 'Contacto' })).toHaveAttribute(
      'href',
      '#contacto',
    )
    for (const label of ['Equipo', 'Preguntas']) {
      expect(
        within(nav).queryByRole('link', { name: label }),
      ).not.toBeInTheDocument()
    }
  })

  it('el header de escritorio aparece desde lg y el menú móvil por debajo', () => {
    renderNavigation()
    const nav = screen.getByRole('navigation')
    // jsdom no aplica media queries: las clases protegen contra la regresión.
    const desktopBlocks = [
      within(nav).getByRole('link', { name: 'Servicios' }).parentElement,
      within(nav).getByRole('link', { name: 'EN' }).closest('.hidden'),
    ]
    const mobileOnly = [
      screen.getByRole('button', { name: 'Menú' }),
      screen.getByRole('link', { name: 'ES' }).closest('.fixed'),
    ]

    for (const block of desktopBlocks) {
      expect(block).toHaveClass('hidden', 'lg:flex')
      expect(block).not.toHaveClass('md:flex')
    }
    for (const element of mobileOnly) {
      expect(element).toHaveClass('lg:hidden')
      expect(element).not.toHaveClass('md:hidden')
    }
  })

  it('sin scroll, los enlaces primarios y el CTA del nav usan text-base', () => {
    renderNavigation()
    const nav = screen.getByRole('navigation')

    for (const label of [
      'Servicios',
      'Cómo trabajamos',
      'Proyectos',
      'Contacto',
    ]) {
      const link = within(nav).getByRole('link', { name: label })
      expect(link).toHaveClass('text-base')
      expect(link).not.toHaveClass('text-sm')
    }
    expect(nav.querySelector(`a[href="${whatsappUrl}"]`)).toHaveClass(
      'text-base',
    )
  })

  it.each([
    ['es', 'EN', 'ES'],
    ['en', 'ES', 'EN'],
  ] as const)(
    'con locale=%s el nav solo enlaza al otro idioma (%s)',
    (locale, other, current) => {
      renderNavigation(locale)
      const nav = screen.getByRole('navigation')

      expect(within(nav).getByRole('link', { name: other })).toHaveAttribute(
        'href',
        `/${other.toLowerCase()}`,
      )
      expect(
        within(nav).queryByRole('link', { name: current }),
      ).not.toBeInTheDocument()
      // El menú móvil (fuera del nav) conserva ambos idiomas.
      expect(screen.getByRole('link', { name: current })).toBeInTheDocument()
    },
  )
})

describe('HeroSection', () => {
  it('usa la palabra clave como único <h1> y muestra eslogan, subtítulo y botón', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )

    expect(container.querySelectorAll('h1')).toHaveLength(1)
    expect(
      screen.getByRole('heading', { level: 1, name: content.hero.heading }),
    ).toBeInTheDocument()
    expect(screen.getByText(content.hero.slogan)).toBeInTheDocument()
    expect(screen.getByText(content.hero.subtitle)).toBeInTheDocument()
    expect(container.querySelector('section')).toHaveAttribute('id', 'inicio')
    expectWhatsAppLink(screen.getByRole('link', { name: content.hero.cta }))
  })

  it('usa la foto del hero como fondo decorativo en WebP, sin video', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )
    const background = container.querySelector('img')

    expect(container.querySelector('video')).toBeNull()
    expect(background).toHaveAttribute('src', '/hero/hero.webp')
    expect(background).toHaveAttribute(
      'srcset',
      '/hero/hero-960.webp 960w, /hero/hero.webp 1672w',
    )
    expect(background).toHaveAttribute('alt', '')
    expect(background).toHaveAttribute('aria-hidden', 'true')
  })

  it('carga la foto del hero de inmediato y con prioridad alta', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )
    const background = container.querySelector('img')

    expect(background).not.toHaveAttribute('loading', 'lazy')
    expect(background).toHaveAttribute('fetchpriority', 'high')
  })

  it('mantiene cada palabra rotativa del eslogan 3,5 segundos', () => {
    vi.useFakeTimers()
    try {
      const { container } = render(
        <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
      )
      const [first, second] = content.hero.sloganWords
      const visibleWord = () =>
        container.querySelector('[data-rotating-word]')?.textContent

      act(() => vi.advanceTimersByTime(3_499))
      expect(visibleWord()).toBe(first)

      act(() => vi.advanceTimersByTime(1))
      expect(visibleWord()).toBe(second)
    } finally {
      vi.useRealTimers()
    }
  })

  it('hace entrar la palabra rotativa letra por letra, de forma escalonada', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )
    const [first] = content.hero.sloganWords
    const letters = container.querySelectorAll<HTMLElement>(
      '[data-rotating-word] > span',
    )

    expect(letters).toHaveLength(first.length)
    expect(letters[0].style.getPropertyValue('--letter-delay')).toBe('0ms')
    expect(letters[2].style.getPropertyValue('--letter-delay')).toBe('90ms')
  })

  it('anima la entrada del texto deslizándolo, visible desde el primer pintado', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )
    const animated = [
      screen.getByRole('heading', { level: 1 }).parentElement,
      container.querySelector('[data-rotating-word]')?.closest('p'),
      screen.getByText(content.hero.subtitle),
    ]

    for (const element of animated) {
      expect(element).toHaveClass('motion-safe:animate-in')
      expect(element?.className).toMatch(/slide-in-from-bottom-\d+/)
      expect(element).not.toHaveClass('fade-in')
      expect(element).not.toHaveClass('opacity-0')
    }
  })

  it('hace caer solo unos pocos pétalos sobre la foto', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )

    expect(container.querySelectorAll('.animate-hero-petal')).toHaveLength(6)
  })

  it('no parte la palabra rotativa entre letras al saltar de línea', () => {
    const { container } = render(
      <HeroSection hero={content.hero} whatsappUrl={whatsappUrl} />,
    )

    expect(container.querySelector('[data-rotating-word]')).toHaveClass(
      'whitespace-nowrap',
    )
  })
})

describe('ServicesSection', () => {
  it('muestra título, introducción y los cuatro servicios', () => {
    render(
      <ServicesSection label={content.menu.services} {...content.services} />,
    )
    const section = screen.getByRole('region', {
      name: content.services.title,
    })

    expect(section).toHaveAttribute('id', 'servicios')
    expect(within(section).getByText(content.services.intro)).toBeVisible()
    for (const service of content.services.items) {
      expect(
        within(section).getByRole('heading', { name: service.title }),
      ).toBeInTheDocument()
      expect(within(section).getByText(service.description)).toBeVisible()
    }
  })
})

describe('HowItWorksSection', () => {
  it('muestra los cuatro pasos y los diferenciadores', () => {
    render(
      <HowItWorksSection label={content.menu.process} {...content.process} />,
    )
    const section = screen.getByRole('region', { name: content.process.title })

    expect(section).toHaveAttribute('id', 'como-trabajamos')
    for (const step of content.process.steps) {
      expect(
        within(section).getByRole('heading', { name: step.title }),
      ).toBeInTheDocument()
      expect(within(section).getByText(step.description)).toBeVisible()
    }
    expect(
      within(section).getByText(content.process.differentiatorsTitle),
    ).toBeVisible()
    for (const differentiator of content.process.differentiators) {
      expect(within(section).getByText(differentiator)).toBeVisible()
    }
  })
})

describe('HowItWorksSection: accesibilidad', () => {
  function renderProcess() {
    return render(
      <HowItWorksSection label={content.menu.process} {...content.process} />,
    )
  }

  it('no anida encabezados dentro de botones', () => {
    const { container } = renderProcess()

    expect(
      container.querySelectorAll(
        'button h1, button h2, button h3, button h4, button h5, button h6',
      ),
    ).toHaveLength(0)
  })

  it('expone las etapas en orden con su descripción accesible', () => {
    renderProcess()
    const list = screen.getByRole('list', { name: content.menu.process })
    const buttons = within(list).getAllByRole('button')
    expect(buttons).toHaveLength(content.process.steps.length)
    content.process.steps.forEach((step, index) => {
      expect(buttons[index]).toHaveAccessibleName(step.title)
      expect(buttons[index]).toHaveAccessibleDescription(step.description)
    })
  })

  it('no cambia de paso sola: el paso activo cambia solo con un clic', () => {
    vi.useFakeTimers()
    try {
      renderProcess()
      const [first, second] = content.process.steps.map((step) =>
        screen.getByRole('button', { name: step.title }),
      )

      act(() => vi.advanceTimersByTime(20_000))
      expect(first).toHaveAttribute('aria-pressed', 'true')

      fireEvent.click(second as HTMLElement)
      expect(second).toHaveAttribute('aria-pressed', 'true')
      expect(first).toHaveAttribute('aria-pressed', 'false')
    } finally {
      vi.useRealTimers()
    }
  })

  it('ofrece la variante de 640 px al móvil y conserva la carga diferida', () => {
    const { container } = renderProcess()
    const image = container.querySelector(
      'img[src="/ComoTrabajamos/como-trabajamos.webp"]',
    )

    expect(image).toHaveAttribute(
      'srcset',
      '/ComoTrabajamos/como-trabajamos-640.webp 640w, /ComoTrabajamos/como-trabajamos.webp 1212w',
    )
    expect(image).toHaveAttribute('sizes', '(min-width: 1024px) 600px, 300px')
    expect(image).toHaveAttribute('loading', 'lazy')
    expect(image).toHaveAttribute('decoding', 'async')
    expect(image).toHaveAttribute('alt', '')
  })
})

describe('CtaSection', () => {
  const email = 'info@solutionspjm.com'
  const emailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1&to=info%40solutionspjm.com'

  function renderCta() {
    render(
      <CtaSection
        {...content.contact}
        whatsappUrl={whatsappUrl}
        email={email}
        emailUrl={emailUrl}
      />,
    )
    return screen.getByRole('region', { name: content.contact.title })
  }

  it('muestra el contacto con su botón de WhatsApp', () => {
    const section = renderCta()

    expect(section).toHaveAttribute('id', 'contacto')
    expect(within(section).getByText(content.contact.text)).toBeVisible()
    expectWhatsAppLink(
      within(section).getByRole('link', { name: content.contact.cta }),
    )
  })

  it('muestra el correo como una tarjeta-botón que abre Gmail en otra pestaña', () => {
    const section = renderCta()
    const link = within(section).getByRole('link', {
      name: `${content.contact.emailLabel} ${email}`,
    })

    expect(link).toHaveAttribute('href', emailUrl)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    // Los íconos (correo y flecha) son decorativos: no agregan nada al nombre accesible.
    const icons = link.querySelectorAll('svg')
    expect(icons).toHaveLength(2)
    for (const icon of icons) {
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    }
  })
})

describe('FooterSection', () => {
  function renderFooter() {
    render(
      <FooterSection
        company={content.company}
        menu={content.menu}
        footer={content.footer}
        whatsappUrl={whatsappUrl}
        emailUrl="https://mail.google.com/mail/?view=cm&fs=1&to=info%40solutionspjm.com"
        privacy={{ label: 'Privacidad', href: '/es/privacidad' }}
      />,
    )
    return screen.getByRole('contentinfo')
  }

  it('enlaza Preguntas a la sección de preguntas frecuentes', () => {
    const footer = renderFooter()

    expect(
      within(footer).getByRole('link', { name: 'Preguntas' }),
    ).toHaveAttribute('href', '#preguntas-frecuentes')
  })

  it('muestra nombre, texto, ubicación, WhatsApp, correo y derechos', () => {
    const footer = renderFooter()

    expect(
      within(footer).getByRole('link', { name: 'Privacidad' }),
    ).toHaveAttribute('href', '/es/privacidad')
    expect(within(footer).getByText('solutionsPJM')).toBeVisible()
    expect(within(footer).getByText(content.footer.text)).toBeVisible()
    expect(
      within(footer).getByText('Paraíso de Cartago, Costa Rica'),
    ).toBeVisible()
    expectWhatsAppLink(
      within(footer).getByRole('link', { name: 'WhatsApp +506 6440-0832' }),
    )
    const email = within(footer).getByRole('link', {
      name: 'info@solutionspjm.com',
    })
    expect(email).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=info%40solutionspjm.com',
    )
    expect(email).toHaveAttribute('target', '_blank')
    expect(email).toHaveAttribute('rel', 'noopener noreferrer')
    expect(within(footer).getByText('© 2026 solutionsPJM')).toBeVisible()
  })

  it('enlaza Instagram en otra pestaña con su ícono oculto a lectores', () => {
    const footer = renderFooter()

    const instagram = within(footer).getByRole('link', { name: 'Instagram' })
    expect(instagram).toHaveAttribute(
      'href',
      'https://www.instagram.com/solutionspjm',
    )
    expect(instagram).toHaveAttribute('target', '_blank')
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer')
    expect(instagram.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('muestra el horario como texto en la lista de contacto, sin enlace', () => {
    const footer = renderFooter()

    const hours = within(footer).getByText(
      'Lunes a sábado, 7:00 a. m. a 9:00 p. m. Domingos cerrado.',
    )
    expect(hours).toBeVisible()
    expect(hours.closest('a')).toBeNull()
    expect(hours.closest('ul')).toBe(
      within(footer).getByText('Paraíso de Cartago, Costa Rica').closest('ul'),
    )
  })

  it.each([
    ['WhatsApp +506 6440-0832', 'lucide-message-circle', '#25D366'],
    ['info@solutionspjm.com', 'lucide-mail', '#EA4335'],
    ['Instagram', 'lucide-instagram', '#E1306C'],
  ])(
    'muestra en %s su ícono oculto a lectores y su acento',
    (name, icon, accent) => {
      const footer = renderFooter()

      const link = within(footer).getByRole('link', { name })
      const svg = link.querySelector(`svg.${icon}`)
      expect(svg).not.toBeNull()
      expect(svg?.closest('[aria-hidden="true"]')).not.toBeNull()
      const orb = link.querySelector<HTMLElement>('span.contact-orb')
      expect(orb?.style.getPropertyValue('--orb-accent')).toBe(accent)
    },
  )

  it('agrupa los canales en una sola fila de la lista de contacto', () => {
    const footer = renderFooter()

    const rows = [
      'WhatsApp +506 6440-0832',
      'info@solutionspjm.com',
      'Instagram',
      'TikTok',
    ].map((name) => within(footer).getByRole('link', { name }).closest('li'))
    expect(new Set(rows).size).toBe(1)
    expect(rows[0]).toHaveClass('flex', 'items-center', 'gap-3')
  })

  it('la columna de contacto abarca las dos columnas del grid móvil', () => {
    const footer = renderFooter()

    const column = within(footer)
      .getByText(content.menu.contact)
      .closest('div') as HTMLElement
    expect(column.parentElement).toHaveClass('grid-cols-2')
    expect(column).toHaveClass('col-span-2', 'md:col-span-2')
  })

  it('oculta a lectores todos los íconos de la lista de contacto', () => {
    const footer = renderFooter()

    const contact = within(footer).getByText('Paraíso de Cartago, Costa Rica')
      .parentElement as HTMLElement
    const icons = contact.querySelectorAll('svg')
    expect(icons).toHaveLength(4)
    icons.forEach((icon) => expect(icon).toHaveAttribute('aria-hidden', 'true'))
  })
})

describe('ProjectsSection', () => {
  it('permite comparar las soluciones sin seleccionar tarjetas ni cargar fotografías', () => {
    render(<ProjectsSection label="Proyectos" {...content.projects} />)
    const section = screen.getByRole('region', { name: content.projects.title })
    expect(section.querySelector('img, [aria-pressed]')).toBeNull()
    expect(within(section).getAllByRole('article')).toHaveLength(4)
    for (const project of content.projects.items) {
      expect(within(section).getByText(project.description)).toBeVisible()
    }
  })

  it('muestra cada proyecto con su nombre y lo logrado; solo Orgánico CR enlaza', async () => {
    const user = userEvent.setup()
    const { projects } = getLandingContent('en')
    render(<ProjectsSection label="Projects" {...projects} />)
    const section = screen.getByRole('region', { name: projects.title })

    expect(section).toHaveAttribute('id', 'proyectos')
    for (const project of projects.items) {
      expect(
        within(section).getByRole('heading', {
          name: project.shortName ?? project.name,
        }),
      ).toBeInTheDocument()
      if (project.shortName) {
        await user.click(within(section).getByText(project.shortName))
        expect(within(section).getByText(project.name)).toBeVisible()
      }
      expect(within(section).getByText(project.description)).toBeVisible()
    }
    expect(
      within(section).getByText(
        'Centralized Tourism Control and Management System',
      ),
    ).toBeVisible()
    const link = within(section).getByRole('link', { name: 'organicocr.store' })
    expect(link).toHaveAttribute('href', 'https://organicocr.store')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link.closest('article')).toHaveTextContent('Orgánico CR')
    for (const article of within(section).getAllByRole('article')) {
      expect(within(article).queryAllByRole('link')).toHaveLength(
        article === link.closest('article') ? 1 : 0,
      )
    }
  })
})

describe('TeamSection', () => {
  it('muestra a cada integrante con su rol y sus enlaces externos', () => {
    render(<TeamSection label={content.menu.team} {...content.team} />)
    const section = screen.getByRole('region', { name: content.team.title })

    expect(section).toHaveAttribute('id', 'equipo')
    expect(within(section).getByText(content.team.intro)).toBeVisible()
    expect(within(section).queryAllByRole('img')).toHaveLength(0)
    for (const member of content.team.members) {
      const card = within(section)
        .getByRole('heading', { name: member.name })
        .closest('article') as HTMLElement

      expect(within(card).getByText(member.role)).toBeVisible()
      expect(
        within(card)
          .getAllByRole('link')
          .map((link) => [
            link.textContent,
            link.getAttribute('href'),
            link.getAttribute('target'),
            link.getAttribute('rel'),
          ]),
      ).toEqual(
        member.links.map(({ label, url }) => [
          label,
          url,
          '_blank',
          'noopener noreferrer',
        ]),
      )
    }
  })

  it('distingue los perfiles de una misma red por el nombre del integrante', () => {
    render(<TeamSection label={content.menu.team} {...content.team} />)
    const section = screen.getByRole('region', { name: content.team.title })

    for (const member of content.team.members) {
      for (const { label, url } of member.links) {
        const name = `${label}: ${member.name}`
        expect(within(section).getByRole('link', { name })).toHaveAttribute(
          'href',
          url,
        )
      }
    }
  })
})

describe('FaqSection', () => {
  it('muestra cada pregunta como desplegable con su respuesta en el HTML', () => {
    render(<FaqSection label={content.menu.faq} {...content.faq} />)
    const section = screen.getByRole('region', { name: content.faq.title })

    expect(section).toHaveAttribute('id', 'preguntas-frecuentes')
    const items = section.querySelectorAll('details')
    expect(items).toHaveLength(content.faq.items.length)
    content.faq.items.forEach(({ question, answer }, index) => {
      const item = items[index] as HTMLElement
      expect(item.querySelector('summary')).toHaveTextContent(question)
      expect(within(item).getByText(answer)).toBeInTheDocument()
    })
  })

  it('muestra solo las preguntas, sin imagen ni partículas', () => {
    render(<FaqSection label={content.menu.faq} {...content.faq} />)
    const section = screen.getByRole('region', { name: content.faq.title })

    expect(section.querySelector('img, canvas')).toBeNull()
  })
})

describe('Imágenes WebP de la landing', () => {
  it.each([
    [
      'Cómo trabajamos',
      <HowItWorksSection key="how" label="Proceso" {...content.process} />,
      '/ComoTrabajamos/como-trabajamos.webp',
      '1212',
      '1298',
    ],
    [
      'Footer',
      <FooterSection
        key="footer"
        company={content.company}
        menu={content.menu}
        footer={content.footer}
        whatsappUrl={whatsappUrl}
        emailUrl="https://mail.google.com/mail/?view=cm&fs=1&to=info%40solutionspjm.com"
        privacy={{ label: 'Privacidad', href: '/es/privacidad' }}
      />,
      '/footer/footer.webp',
      '1600',
      '533',
    ],
  ])(
    '%s: declara width/height del WebP, carga diferida y el CSS manda el tamaño',
    (_name, section, src, width, height) => {
      const { container } = render(section)
      const image = container.querySelector(`img[src="${src}"]`)

      expect(image).toHaveAttribute('width', width)
      expect(image).toHaveAttribute('height', height)
      expect(image).toHaveClass('w-full', 'h-full')
      expect(image).toHaveAttribute('loading', 'lazy')
      expect(image).toHaveAttribute('decoding', 'async')
    },
  )
})
