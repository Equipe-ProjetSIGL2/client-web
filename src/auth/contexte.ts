import { createContext, useContext } from 'react'
import type { Role } from './roles'

export interface Session {
  mode: 'keycloak' | 'demo'
  nom: string
  roles: Role[]
  deconnecter: () => void
  /** Mode démo uniquement : change les rôles pour tester les écrans. */
  changerRoles?: (roles: Role[]) => void
}

export const SessionContext = createContext<Session | null>(null)

export function useSession(): Session {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession doit être utilisé sous SessionProvider')
  return session
}
