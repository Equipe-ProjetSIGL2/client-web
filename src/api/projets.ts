import { useQuery } from '@tanstack/react-query'
import { apiFetch } from './client'
import type { Architecture, Jalon, Projet, ProjetResume, Ressource, Tache } from './types-projets'

const id$ = (id: string) => encodeURIComponent(id)

export const clesProjets = {
  liste: (recherche: string) => ['projets', 'liste', recherche] as const,
  projet: (id: string) => ['projets', id] as const,
  taches: (id: string) => ['projets', id, 'taches'] as const,
  jalons: (id: string) => ['projets', id, 'jalons'] as const,
  architecture: (id: string) => ['ressources', id, 'architecture'] as const,
  ressources: (id: string) => ['ressources', id] as const,
}

export function useProjets(recherche: string) {
  return useQuery({
    queryKey: clesProjets.liste(recherche),
    queryFn: () => {
      const params = recherche ? `?${new URLSearchParams({ recherche })}` : ''
      return apiFetch<ProjetResume[]>(`/api/projets${params}`)
    },
    placeholderData: (precedent) => precedent,
  })
}

export function useProjet(id: string) {
  return useQuery({ queryKey: clesProjets.projet(id), queryFn: () => apiFetch<Projet>(`/api/projets/${id$(id)}`) })
}

/**
 * Les parties de la page viennent de deux services. Chacune a sa propre requête :
 * si le service Ressources est en panne, le reste de la page s'affiche quand même.
 */
export function useTaches(id: string, actif: boolean) {
  return useQuery({
    queryKey: clesProjets.taches(id),
    queryFn: () => apiFetch<Tache[]>(`/api/projets/${id$(id)}/taches`),
    enabled: actif,
  })
}

export function useJalons(id: string, actif: boolean) {
  return useQuery({
    queryKey: clesProjets.jalons(id),
    queryFn: () => apiFetch<Jalon[]>(`/api/projets/${id$(id)}/jalons`),
    enabled: actif,
  })
}

export function useArchitecture(id: string, actif: boolean) {
  return useQuery({
    queryKey: clesProjets.architecture(id),
    queryFn: () => apiFetch<Architecture>(`/api/ressources/projets/${id$(id)}/architecture`),
    enabled: actif,
  })
}

export function useRessources(id: string, actif: boolean) {
  return useQuery({
    queryKey: clesProjets.ressources(id),
    queryFn: () => apiFetch<Ressource[]>(`/api/ressources/projets/${id$(id)}`),
    enabled: actif,
  })
}
