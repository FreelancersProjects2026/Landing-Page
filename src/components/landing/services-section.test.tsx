import { render, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { getLandingContent } from '@modules/company-profile'
import { ServicesSection } from './services-section'

it('permite recorrer el ejemplo desde el tiquete y regresar al pedido', async () => {
  const user = userEvent.setup()
  const { services, menu } = getLandingContent('es')
  const view = render(<ServicesSection label={menu.services} {...services} />)
  const click = (name: string) => user.click(view.getByRole('button', { name }))
  const slip = view.getByRole('status')
  await click('Siguiente')
  expect(slip).toHaveTextContent('Listo para retirar')
  await click('Anterior')
  expect(slip).toHaveTextContent('Por cobrar')
  await click('Registrar el pago')
  await click('Siguiente')
  expect(slip).toHaveTextContent('₡97 000')
  expect(slip).not.toHaveTextContent('CR–042')
  await click('Reiniciar')
  expect(slip).toHaveTextContent('CR–042')
  expect(view.getByRole('button', { name: 'Tomar el pedido' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

it('actualiza el comprobante al elegir una etapa con teclado', async () => {
  const user = userEvent.setup()
  const { services, menu } = getLandingContent('es')
  const view = render(<ServicesSection label={menu.services} {...services} />)
  const receipt = view.getByRole('status')
  expect(receipt).toHaveTextContent('Por cobrar')
  const payment = view.getByRole('button', { name: 'Registrar el pago' })
  payment.focus()
  await user.keyboard('{Enter}')
  expect(payment).toHaveAttribute('aria-pressed', 'true')
  expect(receipt).toHaveTextContent('Pagado')
  await user.click(view.getByRole('button', { name: 'Ver el cierre' }))
  expect(receipt).toHaveTextContent('Ventas del día')
})

it.each(['es', 'en'])(
  'identifica cada servicio y su descripción sin JavaScript en %s',
  (lang) => {
    const { services, menu } = getLandingContent(lang)
    const html = renderToStaticMarkup(
      <ServicesSection label={menu.services} {...services} />,
    )
    const { container } = render(
      <div dangerouslySetInnerHTML={{ __html: html }} />,
    )
    for (const service of services.items) {
      const article = within(container).getByRole('article', {
        name: service.title,
      })
      expect(within(article).getByText(service.description)).toBeVisible()
    }
  },
)
