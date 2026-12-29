import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AuthProvider, hasAuthParams, useAuth } from 'react-oidc-context'
import { Alert, Box, CircularProgress, Typography } from '@mui/material'
import { definirFournisseurJeton } from '../api/client'
import { config, modeAuth } from '../config'
import { SessionContext, type Session } from './contexte'
import { filtrerRoles, rolesDepuisJeton, type Role } from './roles'

/** Session sans Keycloak, pour développer avant que la passerelle soit prête. */
export function DemoSessionProvider({
  rolesInitiaux,
  children,
}: {
  rolesInitiaux?: Role[]
  children: ReactNode
}) {
  const [roles, setRoles] = useState<Role[]>(rolesInitiaux ?? filtrerRoles(config.demoRoles))
  const session = useMemo<Session>(
    () => ({
      mode: 'demo',
      nom: 'Utilisateur de démonstration',
      roles,
      deconnecter: () => setRoles([]),
      changerRoles: setRoles,
    }),
    [roles],
  )
  useEffect(() => definirFournisseurJeton(() => undefined), [])
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>
}

function Attente({ message }: { message: string }) {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '60vh', gap: 2 }}>
      <CircularProgress />
      <Typography>{message}</Typography>
    </Box>
  )
}

function PontKeycloak({ children }: { children: ReactNode }) {
  const auth = useAuth()
  const jeton = auth.user?.access_token
  const redirection = useRef(false)

  useEffect(() => definirFournisseurJeton(() => auth.user?.access_token), [auth.user])

  useEffect(() => {
    if (!hasAuthParams() && !auth.isAuthenticated && !auth.activeNavigator && !auth.isLoading && !redirection.current) {
      redirection.current = true
      void auth.signinRedirect()
    }
  }, [auth])

  const session = useMemo<Session | null>(() => {
    if (!auth.isAuthenticated || !auth.user) return null
    const profil = auth.user.profile
    const nom = [profil.given_name, profil.family_name].filter(Boolean).join(' ') || profil.preferred_username || 'Utilisateur'
    return {
      mode: 'keycloak',
      nom,
      roles: rolesDepuisJeton(jeton),
      deconnecter: () => void auth.signoutRedirect(),
    }
  }, [auth, jeton])

  if (auth.error) {
    return (
      <Alert severity="error" sx={{ m: 4 }}>
        Connexion impossible : {auth.error.message}
      </Alert>
    )
  }
  if (!session) return <Attente message="Connexion en cours…" />
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>
}

/** Choisit Keycloak ou le mode démo selon la configuration (VITE_KEYCLOAK_URL). */
export function SessionProvider({ children }: { children: ReactNode }) {
  if (modeAuth === 'demo') return <DemoSessionProvider>{children}</DemoSessionProvider>
  const origine = window.location.origin
  return (
    <AuthProvider
      authority={`${config.keycloakUrl}/realms/${config.keycloakRealm}`}
      client_id={config.keycloakClientId}
      redirect_uri={`${origine}/`}
      post_logout_redirect_uri={`${origine}/`}
      automaticSilentRenew
      onSigninCallback={() => window.history.replaceState({}, document.title, window.location.pathname)}
    >
      <PontKeycloak>{children}</PontKeycloak>
    </AuthProvider>
  )
}
