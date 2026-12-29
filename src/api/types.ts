/**
 * Contrat d'API du service Apprentis, côté client.
 * Proposition à valider avec Steve et Stéphane, puis à aligner sur leur OpenAPI (T05).
 * Dates sans heure au format AAAA-MM-JJ, dates avec heure en ISO 8601.
 */

export interface Ecole {
  id: string
  nom: string
  ville: string
}

export interface Employe {
  id: string
  nom: string
  prenom: string
  email: string
  service: string
}

export interface Apprenti {
  id: string
  nom: string
  prenom: string
  email: string
  dateDebutContrat: string
  dateFinContrat: string
  serviceAccueil: string
  ecole: Ecole
  maitre: Employe
}

/** Corps de POST /api/apprentis : une école existante (ecoleId) ou une nouvelle (nouvelleEcole). */
export interface NouvelApprenti {
  nom: string
  prenom: string
  email: string
  dateDebutContrat: string
  dateFinContrat: string
  serviceAccueil: string
  ecoleId?: string
  nouvelleEcole?: { nom: string; ville: string }
  maitreId: string
}

export type TypeEvenement = 'ECOLE' | 'ENTREPRISE' | 'EXAMEN' | 'REUNION' | 'JALON'

/**
 * Élément de GET /api/apprentis/{id}/calendrier?debut=&fin=.
 * journeeEntiere = true : debut et fin sont des dates AAAA-MM-JJ, fin incluse.
 * journeeEntiere = false : debut et fin sont des dates-heures ISO.
 */
export interface EvenementCalendrier {
  id: string
  type: TypeEvenement
  titre: string
  debut: string
  fin: string
  journeeEntiere: boolean
}
