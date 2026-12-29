/**
 * Contrat d'API des services Projets et Ressources, côté client.
 * Proposition à valider avec Stéphane (Projets), Steve (Ressources) et Naulan (routes de la passerelle).
 */

export type Visibilite = 'PUBLIC_INTERNE' | 'RESTREINT' | 'CONFIDENTIEL'
export type StatutProjet = 'EN_PREPARATION' | 'EN_COURS' | 'CLOTURE'

export interface Personne {
  id: string
  nom: string
  prenom: string
}

/** Élément de GET /api/projets?recherche= (service Projets, filtré selon la visibilité). */
export interface ProjetResume {
  id: string
  nom: string
  client: string
  visibilite: Visibilite
  statut: StatutProjet
  chefDeProjet: Personne
  dateDebut: string
  dateFin: string
}

export interface Membre extends Personne {
  role: string
  estApprenti: boolean
}

export interface Equipe {
  id: string
  nom: string
  membres: Membre[]
}

/** GET /api/projets/{id} : 403 si l'utilisateur n'a pas le droit de voir le projet. */
export interface Projet extends ProjetResume {
  description: string
  equipes: Equipe[]
}

export type StatutTache = 'A_FAIRE' | 'EN_COURS' | 'EN_REVUE' | 'TERMINEE'

/** Élément de GET /api/projets/{id}/taches. */
export interface Tache {
  id: string
  titre: string
  statut: StatutTache
  assigne?: Personne
  echeance?: string
}

/** Élément de GET /api/projets/{id}/jalons. */
export interface Jalon {
  id: string
  nom: string
  date: string
  atteint: boolean
}

export type TypeComposant = 'FRONT' | 'PASSERELLE' | 'SERVICE' | 'BASE' | 'COURTIER' | 'EXTERNE'

export interface Composant {
  id: string
  nom: string
  type: TypeComposant
  description: string
  /** Identifiants des composants appelés par celui-ci. */
  dependances: string[]
}

/** GET /api/ressources/projets/{id}/architecture (service Ressources). */
export interface Architecture {
  description: string
  miseAJour: string
  composants: Composant[]
}

export type TypeRessource = 'SERVEUR' | 'ENVIRONNEMENT' | 'CLOUD' | 'LICENCE' | 'DEPOT'

/** Élément de GET /api/ressources/projets/{id} (service Ressources). */
export interface Ressource {
  id: string
  nom: string
  type: TypeRessource
  detail: string
  url?: string
}
