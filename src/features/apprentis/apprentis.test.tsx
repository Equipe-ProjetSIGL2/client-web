import { describe, expect, it } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { rendreApplication } from '../../test/rendu'
import { serveur } from '../../test/setup'

async function choisir(utilisateur: ReturnType<typeof userEvent.setup>, label: RegExp, option: RegExp) {
  await utilisateur.click(screen.getByRole('combobox', { name: label }))
  await utilisateur.click(await screen.findByRole('option', { name: option }))
}

describe('Apprentis', () => {
  it('liste les apprentis pour la RH, avec le bouton de création', async () => {
    rendreApplication('/apprentis', ['RH'])
    const tableau = await screen.findByRole('table', { name: 'Liste des apprentis' })
    expect(within(tableau).getByText('Camille Martin')).toBeInTheDocument()
    expect(within(tableau).getByText('Lucas Bernard')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Nouvel apprenti' })).toBeInTheDocument()
  })

  it("ne montre pas le bouton de création au maître d'apprentissage", async () => {
    rendreApplication('/apprentis', ['MAITRE'])
    await screen.findByRole('table')
    expect(screen.queryByRole('link', { name: 'Nouvel apprenti' })).not.toBeInTheDocument()
  })

  it("masque la liste à un rôle qui n'y a pas accès", () => {
    rendreApplication('/apprentis', ['APPRENTI'])
    expect(screen.getByText(/Écran réservé aux rôles/)).toBeInTheDocument()
  })

  it("affiche une erreur si l'API ne répond pas", async () => {
    serveur.use(http.get('*/api/apprentis', () => HttpResponse.json({ message: 'Service indisponible' }, { status: 503 })))
    rendreApplication('/apprentis', ['RH'])
    expect(await screen.findByText(/Service indisponible/)).toBeInTheDocument()
  })

  it('la RH enregistre un apprenti puis arrive sur sa fiche (R01, R02, R04)', async () => {
    const u = userEvent.setup()
    const { router } = rendreApplication('/apprentis/nouveau', ['RH'])
    await screen.findByRole('button', { name: "Enregistrer l'apprenti" })

    await u.type(screen.getByLabelText('Prénom'), 'Inès')
    await u.type(screen.getByLabelText('Nom'), 'Leroy')
    await u.type(screen.getByLabelText('Adresse e-mail'), 'ines.leroy@entreprise.test')
    await u.type(screen.getByLabelText('Début du contrat'), '2026-09-01')
    await u.type(screen.getByLabelText('Fin du contrat'), '2029-08-31')
    await u.type(screen.getByLabelText("Service d'accueil"), 'Études')
    await choisir(u, /^École/, /Ajouter une nouvelle école/)
    await u.type(screen.getByLabelText("Nom de l'école"), 'IMT Atlantique')
    await u.type(screen.getByLabelText('Ville'), 'Nantes')
    await choisir(u, /Maître d'apprentissage/, /Claire Durand/)
    await u.click(screen.getByRole('button', { name: "Enregistrer l'apprenti" }))

    await waitFor(() => expect(router.state.location.pathname).toBe('/apprentis/a3'))
  })

  it("bloque l'envoi et explique les champs manquants", async () => {
    const u = userEvent.setup()
    const { router } = rendreApplication('/apprentis/nouveau', ['RH'])
    await u.click(await screen.findByRole('button', { name: "Enregistrer l'apprenti" }))
    expect(screen.getByText('Le nom est obligatoire')).toBeInTheDocument()
    expect(screen.getByText("Choisissez le maître d'apprentissage")).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/apprentis/nouveau')
  })

  it("affiche l'erreur renvoyée par le serveur", async () => {
    const u = userEvent.setup()
    rendreApplication('/apprentis/nouveau', ['RH'])
    await screen.findByRole('button', { name: "Enregistrer l'apprenti" })
    await u.type(screen.getByLabelText('Prénom'), 'Camille')
    await u.type(screen.getByLabelText('Nom'), 'Martin')
    await u.type(screen.getByLabelText('Adresse e-mail'), 'camille.martin@entreprise.test')
    await u.type(screen.getByLabelText('Début du contrat'), '2026-09-01')
    await u.type(screen.getByLabelText('Fin du contrat'), '2029-08-31')
    await u.type(screen.getByLabelText("Service d'accueil"), 'Études')
    await choisir(u, /^École/, /Angers/)
    await choisir(u, /Maître d'apprentissage/, /Hugo Petit/)
    await u.click(screen.getByRole('button', { name: "Enregistrer l'apprenti" }))
    expect(await screen.findByText(/existe déjà/)).toBeInTheDocument()
  })
})
