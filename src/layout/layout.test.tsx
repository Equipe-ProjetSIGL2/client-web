import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { rendreApplication } from '../test/rendu'

describe('Navigation', () => {
  it("n'affiche que les entrées du rôle", () => {
    rendreApplication('/', ['APPRENTI'])
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    expect(within(nav).getByRole('link', { name: 'Mon emploi du temps' })).toBeInTheDocument()
    expect(within(nav).queryByRole('link', { name: 'Apprentis' })).not.toBeInTheDocument()
  })

  it("accueille l'utilisateur avec ses rôles", () => {
    rendreApplication('/', ['RH', 'MAITRE'])
    expect(screen.getByText(/connecté en tant que Responsable RH, Maître d'apprentissage/)).toBeInTheDocument()
  })

  it('prévient quand aucun rôle n’est attribué, après déconnexion en mode démo', async () => {
    rendreApplication('/', ['RH'])
    await userEvent.setup().click(screen.getByRole('button', { name: 'Se déconnecter' }))
    expect(screen.getByText(/Aucun rôle ne vous est attribué/)).toBeInTheDocument()
  })

  it('affiche une page introuvable pour une adresse inconnue', () => {
    rendreApplication('/nimporte-quoi', ['RH'])
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument()
  })
})
