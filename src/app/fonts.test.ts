import { expect, it, vi } from 'vitest'
import { fontVariables } from './fonts'

vi.mock('geist/font/sans', () => ({ GeistSans: { variable: 'geist' } }))

it('comparte Geist entre idiomas y páginas de error', () => {
  expect(fontVariables).toBe('geist')
})
