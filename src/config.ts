const env = import.meta.env

const sansSlashFinal = (url: string) => url.replace(/\/+$/, '')

export const config = {
  apiUrl: sansSlashFinal(env.VITE_API_URL ?? ''),
  keycloakUrl: sansSlashFinal(env.VITE_KEYCLOAK_URL ?? ''),
  keycloakRealm: env.VITE_KEYCLOAK_REALM || 'sigl',
  keycloakClientId: env.VITE_KEYCLOAK_CLIENT_ID || 'client-web',
  apiMock: env.VITE_API_MOCK === 'true',
  demoRoles: (env.VITE_DEMO_ROLES || 'RH,APPRENTI')
    .split(',')
    .map((r) => r.trim())
    .filter(Boolean),
}

/** Keycloak si son adresse est configurée, sinon mode démo. */
export const modeAuth: 'keycloak' | 'demo' = config.keycloakUrl ? 'keycloak' : 'demo'
