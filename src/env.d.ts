interface ImportMetaEnv {
  /** Adresse de la passerelle d'API, sans / final. Vide : même origine que le client. */
  readonly VITE_API_URL?: string
  /** Adresse de Keycloak. Vide : mode démo, sans authentification réelle. */
  readonly VITE_KEYCLOAK_URL?: string
  readonly VITE_KEYCLOAK_REALM?: string
  readonly VITE_KEYCLOAK_CLIENT_ID?: string
  /** "true" : les appels d'API sont servis par les données simulées (MSW). */
  readonly VITE_API_MOCK?: string
  /** Rôles de l'utilisateur en mode démo, séparés par des virgules. */
  readonly VITE_DEMO_ROLES?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
