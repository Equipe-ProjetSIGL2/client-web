import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DemoSessionProvider } from '../auth/session'
import type { Role } from '../auth/roles'
import { routes } from '../router'

/** Affiche l'application à une adresse donnée, avec les rôles voulus et l'API simulée. */
export function rendreApplication(chemin: string, roles: Role[]) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const router = createMemoryRouter(routes, { initialEntries: [chemin] })
  const rendu = render(
    <DemoSessionProvider rolesInitiaux={roles}>
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </DemoSessionProvider>,
  )
  return { ...rendu, router }
}
