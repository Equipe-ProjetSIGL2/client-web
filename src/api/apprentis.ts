import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './client'
import type { Apprenti, Ecole, Employe, EvenementCalendrier, NouvelApprenti } from './types'

export const cles = {
  apprentis: ['apprentis'] as const,
  apprenti: (id: string) => ['apprentis', id] as const,
  moi: ['apprentis', 'moi'] as const,
  calendrier: (id: string, debut: string, fin: string) => ['apprentis', id, 'calendrier', debut, fin] as const,
  ecoles: ['ecoles'] as const,
  maitres: ['maitres'] as const,
}

export function useApprentis() {
  return useQuery({ queryKey: cles.apprentis, queryFn: () => apiFetch<Apprenti[]>('/api/apprentis') })
}

export function useApprenti(id: string) {
  return useQuery({
    queryKey: cles.apprenti(id),
    queryFn: () => apiFetch<Apprenti>(`/api/apprentis/${encodeURIComponent(id)}`),
  })
}

/** Dossier de l'apprenti connecté (identifié par son jeton). */
export function useMonDossier() {
  return useQuery({ queryKey: cles.moi, queryFn: () => apiFetch<Apprenti>('/api/apprentis/moi') })
}

export function useCalendrier(id: string | undefined, debut: string, fin: string) {
  return useQuery({
    queryKey: cles.calendrier(id ?? '', debut, fin),
    queryFn: () => {
      const params = new URLSearchParams({ debut, fin })
      return apiFetch<EvenementCalendrier[]>(`/api/apprentis/${encodeURIComponent(id ?? '')}/calendrier?${params}`)
    },
    enabled: Boolean(id && debut && fin),
    placeholderData: (precedent) => precedent,
  })
}

export function useEcoles() {
  return useQuery({ queryKey: cles.ecoles, queryFn: () => apiFetch<Ecole[]>('/api/ecoles') })
}

export function useMaitres() {
  return useQuery({ queryKey: cles.maitres, queryFn: () => apiFetch<Employe[]>('/api/employes') })
}

export function useCreerApprenti() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (apprenti: NouvelApprenti) =>
      apiFetch<Apprenti>('/api/apprentis', { method: 'POST', body: JSON.stringify(apprenti) }),
    onSuccess: () => client.invalidateQueries({ queryKey: cles.apprentis }),
  })
}
