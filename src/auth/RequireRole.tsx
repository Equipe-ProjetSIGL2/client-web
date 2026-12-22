import type { ReactNode } from 'react'
import { Alert } from '@mui/material'
import { useSession } from './contexte'
import { aUnRole, LIBELLES_ROLES, type Role } from './roles'

/**
 * Masque un écran aux utilisateurs qui n'ont pas le rôle.
 * Simple confort d'affichage : le contrôle qui protège les données est fait côté serveur.
 */
export function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const session = useSession()
  if (aUnRole(session.roles, ...roles)) return <>{children}</>
  return (
    <Alert severity="warning">
      Écran réservé aux rôles : {roles.map((r) => LIBELLES_ROLES[r]).join(', ')}.
    </Alert>
  )
}
