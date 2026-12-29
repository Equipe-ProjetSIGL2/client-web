import { describe, expect, it } from 'vitest'
import type { Composant, Tache } from '../../api/types-projets'
import { aujourdhuiLocal, avancement, compterTaches, disposerArchitecture, etatJalon, positionSurFrise } from './calculs'

describe('positionSurFrise', () => {
  it('place une date au prorata de la durée du projet', () => {
    expect(positionSurFrise('2027-01-01', '2027-01-01', '2027-01-11')).toBe(0)
    expect(positionSurFrise('2027-01-06', '2027-01-01', '2027-01-11')).toBe(50)
    expect(positionSurFrise('2027-01-11', '2027-01-01', '2027-01-11')).toBe(100)
  })

  it('borne les dates hors du projet et les projets sans durée', () => {
    expect(positionSurFrise('2026-12-01', '2027-01-01', '2027-01-11')).toBe(0)
    expect(positionSurFrise('2027-03-01', '2027-01-01', '2027-01-11')).toBe(100)
    expect(positionSurFrise('2027-01-01', '2027-01-01', '2027-01-01')).toBe(0)
  })
})

describe('etatJalon', () => {
  const jalon = { id: 'j', nom: 'Recette', date: '2027-01-22', atteint: false }
  it('distingue atteint, en retard et à venir', () => {
    expect(etatJalon({ ...jalon, atteint: true }, '2027-02-01')).toBe('atteint')
    expect(etatJalon(jalon, '2027-01-23')).toBe('en-retard')
    expect(etatJalon(jalon, '2027-01-22')).toBe('a-venir')
  })

  it('donne la date locale du jour', () => {
    expect(aujourdhuiLocal(new Date(2027, 0, 5, 23, 30))).toBe('2027-01-05')
  })
})

describe('avancement des tâches', () => {
  const t = (statut: Tache['statut']): Tache => ({ id: statut + Math.random(), titre: 't', statut })
  it('compte par statut et calcule le pourcentage terminé', () => {
    const taches = [t('TERMINEE'), t('TERMINEE'), t('EN_COURS'), t('A_FAIRE')]
    expect(compterTaches(taches)).toEqual({ A_FAIRE: 1, EN_COURS: 1, EN_REVUE: 0, TERMINEE: 2 })
    expect(avancement(taches)).toBe(50)
    expect(avancement([])).toBe(0)
  })
})

describe('disposerArchitecture', () => {
  const c = (id: string, type: Composant['type'], dependances: string[] = []): Composant => ({ id, nom: id, type, description: '', dependances })

  it('range les composants en colonnes, du client vers les données', () => {
    const { boites } = disposerArchitecture([c('db', 'BASE'), c('web', 'FRONT', ['gw']), c('gw', 'PASSERELLE', ['svc']), c('svc', 'SERVICE', ['db'])])
    const x = Object.fromEntries(boites.map((b) => [b.composant.id, b.x]))
    expect(x.web).toBeLessThan(x.gw)
    expect(x.gw).toBeLessThan(x.svc)
    expect(x.svc).toBeLessThan(x.db)
  })

  it('crée une flèche par dépendance connue et ignore les autres', () => {
    const { liens } = disposerArchitecture([c('web', 'FRONT', ['gw', 'inconnu']), c('gw', 'PASSERELLE')])
    expect(liens.map((l) => `${l.de.composant.id}>${l.vers.composant.id}`)).toEqual(['web>gw'])
  })
})
