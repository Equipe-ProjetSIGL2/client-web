import type { Apprenti, Ecole, Employe, EvenementCalendrier } from '../api/types'
import { ajouterJours } from '../utils/dates'

/** Données de démonstration, utilisées par MSW en développement et dans les tests. */

const ecolesInitiales: Ecole[] = [
  { id: 'e1', nom: 'ESEO', ville: 'Angers' },
  { id: 'e2', nom: 'ESEO', ville: 'Paris-Vélizy' },
]

export const maitres: Employe[] = [
  { id: 'm1', nom: 'Durand', prenom: 'Claire', email: 'claire.durand@entreprise.test', service: 'Direction des systèmes' },
  { id: 'm2', nom: 'Petit', prenom: 'Hugo', email: 'hugo.petit@entreprise.test', service: 'Études et développement' },
]

export let ecoles: Ecole[] = structuredClone(ecolesInitiales)

const apprentisInitiaux: Apprenti[] = [
  {
    id: 'a1',
    nom: 'Martin',
    prenom: 'Camille',
    email: 'camille.martin@entreprise.test',
    dateDebutContrat: '2025-09-01',
    dateFinContrat: '2028-08-31',
    serviceAccueil: 'Études et développement',
    ecole: ecolesInitiales[0],
    maitre: maitres[1],
  },
  {
    id: 'a2',
    nom: 'Bernard',
    prenom: 'Lucas',
    email: 'lucas.bernard@entreprise.test',
    dateDebutContrat: '2026-09-01',
    dateFinContrat: '2029-08-31',
    serviceAccueil: 'Direction des systèmes',
    ecole: ecolesInitiales[1],
    maitre: maitres[0],
  },
]

export let apprentis: Apprenti[] = structuredClone(apprentisInitiaux)
let compteur = apprentis.length

export function reinitialiserDonnees() {
  ecoles = structuredClone(ecolesInitiales)
  apprentis = structuredClone(apprentisInitiaux)
  compteur = apprentis.length
}

export function ajouterEcole(e: Omit<Ecole, 'id'>): Ecole {
  const creee = { ...e, id: `e${ecoles.length + 1}` }
  ecoles = [...ecoles, creee]
  return creee
}

export function ajouterApprenti(a: Omit<Apprenti, 'id'>): Apprenti {
  compteur += 1
  const cree = { ...a, id: `a${compteur}` }
  apprentis = [...apprentis, cree]
  return cree
}

/** Périodes de deux semaines en alternance école puis entreprise, à partir du 7 septembre 2026. */
const DEPART = '2026-09-07'

const evenementsFixes: EvenementCalendrier[] = [
  { id: 'x1', type: 'EXAMEN', titre: 'Examens du semestre', debut: '2027-01-18', fin: '2027-01-22', journeeEntiere: true },
  { id: 'j1', type: 'JALON', titre: 'Recette V1', debut: '2027-01-22', fin: '2027-01-22', journeeEntiere: true },
  { id: 'r1', type: 'REUNION', titre: 'Point projet Refonte intranet', debut: '2027-01-11T10:00:00', fin: '2027-01-11T11:00:00', journeeEntiere: false },
]

export function calendrierDemo(debut: string, fin: string): EvenementCalendrier[] {
  const periodes: EvenementCalendrier[] = []
  for (let i = 0, d = DEPART; d < fin && i < 200; i += 1, d = ajouterJours(d, 14)) {
    const finPeriode = ajouterJours(d, 11)
    if (finPeriode < debut) continue
    const ecole = i % 2 === 0
    periodes.push({
      id: `p${i}`,
      type: ecole ? 'ECOLE' : 'ENTREPRISE',
      titre: ecole ? 'Cours à l’école' : 'En entreprise',
      debut: d,
      fin: finPeriode,
      journeeEntiere: true,
    })
  }
  const dansLaPeriode = evenementsFixes.filter((e) => e.fin.slice(0, 10) >= debut && e.debut.slice(0, 10) < fin)
  return [...periodes, ...dansLaPeriode]
}
