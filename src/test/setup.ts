import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { setupServer } from 'msw/node'
import { handlers } from '../mocks/handlers'
import { reinitialiserDonnees } from '../mocks/donnees'

export const serveur = setupServer(...handlers)

beforeAll(() => serveur.listen({ onUnhandledFrame: 'error' }))
afterEach(() => {
  cleanup()
  serveur.resetHandlers()
  reinitialiserDonnees()
})
afterAll(() => serveur.close())
