import type { StatutProjet, StatutTache, TypeComposant, TypeRessource, Visibilite } from '../../api/types-projets'

export const VISIBILITES: Record<Visibilite, { libelle: string; couleur: 'success' | 'warning' | 'error' }> = {
  PUBLIC_INTERNE: { libelle: 'Public interne', couleur: 'success' },
  RESTREINT: { libelle: 'Restreint', couleur: 'warning' },
  CONFIDENTIEL: { libelle: 'Confidentiel', couleur: 'error' },
}

export const STATUTS_PROJET: Record<StatutProjet, string> = {
  EN_PREPARATION: 'En préparation',
  EN_COURS: 'En cours',
  CLOTURE: 'Clôturé',
}

export const STATUTS_TACHE: Record<StatutTache, string> = {
  A_FAIRE: 'À faire',
  EN_COURS: 'En cours',
  EN_REVUE: 'En revue',
  TERMINEE: 'Terminée',
}

export const TYPES_COMPOSANT: Record<TypeComposant, string> = {
  FRONT: 'Client',
  PASSERELLE: 'Passerelle',
  SERVICE: 'Service',
  BASE: 'Base de données',
  COURTIER: 'Courtier',
  EXTERNE: 'Service externe',
}

export const TYPES_RESSOURCE: Record<TypeRessource, string> = {
  SERVEUR: 'Serveur',
  ENVIRONNEMENT: 'Environnement',
  CLOUD: 'Service cloud',
  LICENCE: 'Licence',
  DEPOT: 'Dépôt GitHub',
}
