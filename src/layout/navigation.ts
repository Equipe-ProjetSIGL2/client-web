import { aUnRole, ROLES, type Role } from '../auth/roles'

export interface EntreeNavigation {
  chemin: string
  libelle: string
  roles: Role[]
}

/** Menu principal : chaque entrée n'apparaît qu'aux rôles concernés. */
export const NAVIGATION: EntreeNavigation[] = [
  { chemin: '/emploi-du-temps', libelle: 'Mon emploi du temps', roles: [ROLES.APPRENTI] },
  {
    chemin: '/projets',
    libelle: 'Projets',
    roles: [ROLES.ADMIN, ROLES.RH, ROLES.DIRECTION, ROLES.CHEF_PROJET, ROLES.APPRENTI, ROLES.MAITRE, ROLES.COLLABORATEUR],
  },
  { chemin: '/apprentis', libelle: 'Apprentis', roles: [ROLES.RH, ROLES.MAITRE, ROLES.ECOLE, ROLES.ADMIN] },
]

export function navigationPour(roles: readonly Role[]): EntreeNavigation[] {
  return NAVIGATION.filter((e) => aUnRole(roles, ...e.roles))
}
