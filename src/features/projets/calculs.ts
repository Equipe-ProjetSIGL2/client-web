import type { Composant, Jalon, StatutTache, Tache, TypeComposant } from '../../api/types-projets'

const jour = (iso: string) => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) / 864e5

/** Position d'une date entre le début et la fin du projet, en pourcentage borné à [0, 100]. */
export function positionSurFrise(date: string, debut: string, fin: string): number {
  const total = jour(fin) - jour(debut)
  if (total <= 0) return 0
  return Math.min(100, Math.max(0, ((jour(date) - jour(debut)) / total) * 100))
}

export type EtatJalon = 'atteint' | 'en-retard' | 'a-venir'

/** Un jalon non atteint dont la date est passée est en retard. */
export function etatJalon(jalon: Jalon, aujourdhui: string): EtatJalon {
  if (jalon.atteint) return 'atteint'
  return jalon.date.slice(0, 10) < aujourdhui ? 'en-retard' : 'a-venir'
}

/** Date locale du jour au format AAAA-MM-JJ. */
export function aujourdhuiLocal(maintenant = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${maintenant.getFullYear()}-${p(maintenant.getMonth() + 1)}-${p(maintenant.getDate())}`
}

export const ORDRE_STATUTS: StatutTache[] = ['A_FAIRE', 'EN_COURS', 'EN_REVUE', 'TERMINEE']

export function compterTaches(taches: Tache[]): Record<StatutTache, number> {
  const compte: Record<StatutTache, number> = { A_FAIRE: 0, EN_COURS: 0, EN_REVUE: 0, TERMINEE: 0 }
  for (const t of taches) compte[t.statut] += 1
  return compte
}

export function avancement(taches: Tache[]): number {
  return taches.length === 0 ? 0 : Math.round((compterTaches(taches).TERMINEE / taches.length) * 100)
}

/** Colonnes du schéma d'architecture, de l'utilisateur vers les données. */
export const COLONNES_ARCHITECTURE: TypeComposant[][] = [
  ['FRONT'],
  ['PASSERELLE'],
  ['SERVICE'],
  ['BASE', 'COURTIER', 'EXTERNE'],
]

export interface BoiteSchema {
  composant: Composant
  x: number
  y: number
}

export interface LienSchema {
  de: BoiteSchema
  vers: BoiteSchema
}

export const LARGEUR_BOITE = 168
export const HAUTEUR_BOITE = 48
const ECART_X = 64
const ECART_Y = 20

/** Place les composants en colonnes et calcule les flèches de dépendance. */
export function disposerArchitecture(composants: Composant[]) {
  const colonnes = COLONNES_ARCHITECTURE.map((types) => composants.filter((c) => types.includes(c.type)))
  const hauteurMax = Math.max(1, ...colonnes.map((c) => c.length))
  const hauteur = hauteurMax * (HAUTEUR_BOITE + ECART_Y) + ECART_Y
  const boites: BoiteSchema[] = []
  colonnes.forEach((colonne, i) => {
    const decalage = (hauteur - colonne.length * (HAUTEUR_BOITE + ECART_Y) + ECART_Y) / 2
    colonne.forEach((composant, j) => {
      boites.push({ composant, x: ECART_X / 2 + i * (LARGEUR_BOITE + ECART_X), y: decalage + j * (HAUTEUR_BOITE + ECART_Y) })
    })
  })
  const parId = new Map(boites.map((b) => [b.composant.id, b]))
  const liens: LienSchema[] = boites.flatMap((de) =>
    de.composant.dependances.flatMap((id) => {
      const vers = parId.get(id)
      return vers ? [{ de, vers }] : []
    }),
  )
  const largeur = COLONNES_ARCHITECTURE.length * (LARGEUR_BOITE + ECART_X)
  return { boites, liens, largeur, hauteur }
}
