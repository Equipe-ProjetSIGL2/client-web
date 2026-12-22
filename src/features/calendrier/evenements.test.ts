import { describe, expect, it } from 'vitest'
import { calendrierDemo } from '../../mocks/donnees'
import { versEvenementsCalendrier } from './evenements'

describe('versEvenementsCalendrier', () => {
  it('rend la fin exclue pour les journées entières (fin incluse côté API)', () => {
    const [examens] = versEvenementsCalendrier([
      { id: 'x1', type: 'EXAMEN', titre: 'Examens', debut: '2027-01-18', fin: '2027-01-22', journeeEntiere: true },
    ])
    expect(examens).toMatchObject({ start: '2027-01-18', end: '2027-01-23', allDay: true, color: '#dc2626' })
  })

  it('garde les heures des réunions telles quelles', () => {
    const [reunion] = versEvenementsCalendrier([
      { id: 'r1', type: 'REUNION', titre: 'Point', debut: '2027-01-11T10:00:00', fin: '2027-01-11T11:00:00', journeeEntiere: false },
    ])
    expect(reunion).toMatchObject({ end: '2027-01-11T11:00:00', allDay: false })
  })

  it('passe le changement de mois sans erreur de fuseau', () => {
    const [e] = versEvenementsCalendrier([
      { id: 'p', type: 'ECOLE', titre: 'École', debut: '2027-01-25', fin: '2027-01-31', journeeEntiere: true },
    ])
    expect(e.end).toBe('2027-02-01')
  })
})

describe('calendrierDemo', () => {
  it('alterne école et entreprise et place les examens de janvier', () => {
    const evts = calendrierDemo('2027-01-01', '2027-02-01')
    expect(evts.some((e) => e.type === 'ECOLE')).toBe(true)
    expect(evts.some((e) => e.type === 'ENTREPRISE')).toBe(true)
    expect(evts.find((e) => e.type === 'EXAMEN')?.debut).toBe('2027-01-18')
  })
})
