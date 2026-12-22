/**
 * Rôles de la plate-forme, tels que définis dans le realm Keycloak.
 * Les noms doivent rester identiques à ceux du realm (à valider avec Naulan).
 */
export const ROLES = {
  ADMIN: 'ADMIN',
  RH: 'RH',
  DIRECTION: 'DIRECTION',
  CHEF_PROJET: 'CHEF_PROJET',
  APPRENTI: 'APPRENTI',
  MAITRE: 'MAITRE',
  COLLABORATEUR: 'COLLABORATEUR',
  ECOLE: 'ECOLE',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

export const LIBELLES_ROLES: Record<Role, string> = {
  ADMIN: 'Administrateur',
  RH: 'Responsable RH',
  DIRECTION: 'Direction',
  CHEF_PROJET: 'Chef de projet',
  APPRENTI: 'Apprenti',
  MAITRE: "Maître d'apprentissage",
  COLLABORATEUR: 'Collaborateur',
  ECOLE: 'École',
}

const tousLesRoles = new Set<string>(Object.values(ROLES))

export function estRole(valeur: string): valeur is Role {
  return tousLesRoles.has(valeur)
}

/** Garde uniquement les rôles connus de la plate-forme (Keycloak en ajoute d'autres). */
export function filtrerRoles(valeurs: readonly string[]): Role[] {
  return [...new Set(valeurs.filter(estRole))]
}

export function aUnRole(roles: readonly Role[], ...attendus: Role[]): boolean {
  return attendus.some((r) => roles.includes(r))
}

/**
 * Lit les rôles du realm dans un jeton d'accès Keycloak (claim realm_access.roles).
 * Le jeton n'est pas vérifié ici : c'est la passerelle qui fait foi.
 */
export function rolesDepuisJeton(jeton: string | undefined): Role[] {
  if (!jeton) return []
  const partie = jeton.split('.')[1]
  if (!partie) return []
  try {
    const base64 = partie.replace(/-/g, '+').replace(/_/g, '/')
    const json = new TextDecoder().decode(Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)))
    const contenu = JSON.parse(json) as { realm_access?: { roles?: string[] } }
    return filtrerRoles(contenu.realm_access?.roles ?? [])
  } catch {
    return []
  }
}
