import type { NouvelApprenti } from '../../api/types'

/** Valeur du sélecteur d'école quand la RH saisit une nouvelle école (R02). */
export const NOUVELLE_ECOLE = '__nouvelle__'

export interface ValeursFormulaire {
  nom: string
  prenom: string
  email: string
  dateDebutContrat: string
  dateFinContrat: string
  serviceAccueil: string
  ecoleId: string
  nouvelleEcoleNom: string
  nouvelleEcoleVille: string
  maitreId: string
}

export type ErreursFormulaire = Partial<Record<keyof ValeursFormulaire, string>>

export const valeursVides: ValeursFormulaire = {
  nom: '',
  prenom: '',
  email: '',
  dateDebutContrat: '',
  dateFinContrat: '',
  serviceAccueil: '',
  ecoleId: '',
  nouvelleEcoleNom: '',
  nouvelleEcoleVille: '',
  maitreId: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Règles de saisie de R01 à R04. Le service Apprentis refait les mêmes contrôles. */
export function validerApprenti(v: ValeursFormulaire): ErreursFormulaire {
  const e: ErreursFormulaire = {}
  if (!v.nom.trim()) e.nom = 'Le nom est obligatoire'
  if (!v.prenom.trim()) e.prenom = 'Le prénom est obligatoire'
  if (!v.email.trim()) e.email = "L'adresse e-mail est obligatoire"
  else if (!EMAIL.test(v.email.trim())) e.email = "L'adresse e-mail n'est pas valide"
  if (!v.dateDebutContrat) e.dateDebutContrat = 'La date de début est obligatoire'
  if (!v.dateFinContrat) e.dateFinContrat = 'La date de fin est obligatoire'
  else if (v.dateDebutContrat && v.dateFinContrat <= v.dateDebutContrat)
    e.dateFinContrat = 'La fin du contrat doit être après son début'
  if (!v.serviceAccueil.trim()) e.serviceAccueil = "Le service d'accueil est obligatoire"
  if (!v.ecoleId) e.ecoleId = "Choisissez l'école ou ajoutez-en une"
  if (v.ecoleId === NOUVELLE_ECOLE) {
    if (!v.nouvelleEcoleNom.trim()) e.nouvelleEcoleNom = "Le nom de l'école est obligatoire"
    if (!v.nouvelleEcoleVille.trim()) e.nouvelleEcoleVille = 'La ville est obligatoire'
  }
  if (!v.maitreId) e.maitreId = "Choisissez le maître d'apprentissage"
  return e
}

/** Construit le corps de POST /api/apprentis à partir d'un formulaire valide. */
export function versNouvelApprenti(v: ValeursFormulaire): NouvelApprenti {
  const base = {
    nom: v.nom.trim(),
    prenom: v.prenom.trim(),
    email: v.email.trim().toLowerCase(),
    dateDebutContrat: v.dateDebutContrat,
    dateFinContrat: v.dateFinContrat,
    serviceAccueil: v.serviceAccueil.trim(),
    maitreId: v.maitreId,
  }
  return v.ecoleId === NOUVELLE_ECOLE
    ? { ...base, nouvelleEcole: { nom: v.nouvelleEcoleNom.trim(), ville: v.nouvelleEcoleVille.trim() } }
    : { ...base, ecoleId: v.ecoleId }
}
