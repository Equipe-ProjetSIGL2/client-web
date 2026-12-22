/** "2027-01-22" → "22/01/2027". Les dates sans heure sont lues sans fuseau. */
export function formaterDate(iso: string): string {
  const [a, m, j] = iso.slice(0, 10).split('-')
  return a && m && j ? `${j}/${m}/${a}` : iso
}

/** Ajoute des jours à une date AAAA-MM-JJ, sans passer par le fuseau local. */
export function ajouterJours(iso: string, jours: number): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + jours)
  return d.toISOString().slice(0, 10)
}
