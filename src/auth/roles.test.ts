import { describe, expect, it } from 'vitest'
import { aUnRole, filtrerRoles, rolesDepuisJeton } from './roles'

const jeton = (contenu: object) =>
  ['e30', btoa(JSON.stringify(contenu)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), 'signature'].join('.')

describe('rôles', () => {
  it('lit les rôles du realm Keycloak et ignore ceux de Keycloak lui-même', () => {
    const j = jeton({ realm_access: { roles: ['RH', 'offline_access', 'uma_authorization', 'MAITRE'] } })
    expect(rolesDepuisJeton(j)).toEqual(['RH', 'MAITRE'])
  })

  it('renvoie une liste vide pour un jeton absent ou illisible', () => {
    expect(rolesDepuisJeton(undefined)).toEqual([])
    expect(rolesDepuisJeton('pas-un-jeton')).toEqual([])
    expect(rolesDepuisJeton('a.%%%.b')).toEqual([])
    expect(rolesDepuisJeton(jeton({ sub: 'x' }))).toEqual([])
  })

  it('dédoublonne et filtre les rôles inconnus', () => {
    expect(filtrerRoles(['RH', 'RH', 'INCONNU'])).toEqual(['RH'])
  })

  it('aUnRole est vrai si au moins un rôle correspond', () => {
    expect(aUnRole(['APPRENTI'], 'RH', 'APPRENTI')).toBe(true)
    expect(aUnRole(['APPRENTI'], 'RH')).toBe(false)
  })
})
