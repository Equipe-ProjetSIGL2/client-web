import type { EventInput } from '@fullcalendar/react'
import type { EvenementCalendrier, TypeEvenement } from '../../api/types'
import { ajouterJours } from '../../utils/dates'

export const STYLES_EVENEMENTS: Record<TypeEvenement, { libelle: string; couleur: string }> = {
  ECOLE: { libelle: 'École', couleur: '#1d4ed8' },
  ENTREPRISE: { libelle: 'Entreprise', couleur: '#64748b' },
  EXAMEN: { libelle: 'Examens', couleur: '#dc2626' },
  REUNION: { libelle: 'Réunion', couleur: '#0f766e' },
  JALON: { libelle: 'Jalon', couleur: '#b45309' },
}

/**
 * Convertit les événements de l'API en événements FullCalendar.
 * L'API donne une fin incluse pour les journées entières, FullCalendar attend une fin exclue.
 */
export function versEvenementsCalendrier(evenements: EvenementCalendrier[]): EventInput[] {
  return evenements.map((e) => {
    const style = STYLES_EVENEMENTS[e.type]
    return {
      id: e.id,
      title: e.titre,
      start: e.debut,
      end: e.journeeEntiere ? ajouterJours(e.fin, 1) : e.fin,
      allDay: e.journeeEntiere,
      color: style.couleur,
      contrastColor: '#ffffff',
      extendedProps: { type: e.type },
    }
  })
}
