import { describe, expect, it } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { rendreApplication } from '../../test/rendu'
import { serveur } from '../../test/setup'

describe('Liste des projets (L01)', () => {
  it('affiche les projets visibles, sans le projet confidentiel', async () => {
    rendreApplication('/projets', ['COLLABORATEUR'])
    const tableau = await screen.findByRole('table', { name: 'Liste des projets' })
    expect(within(tableau).getByRole('link', { name: "Refonte de l'intranet" })).toBeInTheDocument()
    expect(within(tableau).getByRole('link', { name: 'Portail client' })).toBeInTheDocument()
    expect(within(tableau).queryByText('Migration ERP')).not.toBeInTheDocument()
  })

  it('filtre par nom, client ou chef de projet', async () => {
    const u = userEvent.setup()
    rendreApplication('/projets', ['COLLABORATEUR'])
    await screen.findByRole('table')
    await u.type(screen.getByLabelText('Rechercher un projet'), 'garnier')
    await waitFor(() => expect(screen.queryByRole('link', { name: "Refonte de l'intranet" })).not.toBeInTheDocument())
    expect(screen.getByRole('link', { name: 'Portail client' })).toBeInTheDocument()
  })

  it("n'est pas accessible à l'école", () => {
    rendreApplication('/projets', ['ECOLE'])
    expect(screen.getByText(/Écran réservé aux rôles/)).toBeInTheDocument()
  })
})

describe('Page projet (P04)', () => {
  it("montre en un clic le chef de projet, les équipes, les tâches, les jalons, l'architecture et les ressources", async () => {
    const u = userEvent.setup()
    rendreApplication('/projets', ['APPRENTI'])
    await u.click(await screen.findByRole('link', { name: "Refonte de l'intranet" }))

    expect(await screen.findByRole('heading', { name: "Refonte de l'intranet", level: 1 })).toBeInTheDocument()
    expect(screen.getByText(/chef de projet Julie Moreau/)).toBeInTheDocument()

    const equipes = screen.getByRole('region', { name: 'Équipes' })
    expect(within(equipes).getByText('Camille Martin')).toBeInTheDocument()
    expect(within(equipes).getAllByText('Apprenti')).toHaveLength(2)

    const taches = screen.getByRole('region', { name: 'Tâches' })
    expect(await within(taches).findByText('40 %')).toBeInTheDocument()

    const jalons = screen.getByRole('region', { name: 'Jalons' })
    expect(await within(jalons).findByText('Recette V1')).toBeInTheDocument()

    const schema = await screen.findByRole('img', { name: "Schéma de l'architecture" })
    expect(within(schema).getByText('API Gateway')).toBeInTheDocument()
    await u.click(within(schema).getByRole('button', { name: /Annuaire/ }))
    expect(screen.getByText(/Annuaire : Spring Boot, fiches des collaborateurs/)).toBeInTheDocument()

    const ressources = await screen.findByRole('table', { name: 'Ressources du projet' })
    expect(within(ressources).getByText('Recette Azure')).toBeInTheDocument()
  })

  it('affiche le reste de la page quand le service Ressources est en panne', async () => {
    serveur.use(
      http.get('*/api/ressources/projets/:id/architecture', () => HttpResponse.json({ message: 'Service indisponible' }, { status: 503 })),
      http.get('*/api/ressources/projets/:id', () => HttpResponse.json({ message: 'Service indisponible' }, { status: 503 })),
    )
    rendreApplication('/projets/p1', ['CHEF_PROJET'])
    const architecture = await screen.findByRole('region', { name: 'Architecture en cours' })
    expect(await within(architecture).findByText(/Indisponible pour le moment/)).toBeInTheDocument()
    expect(await screen.findByText('Recette V1')).toBeInTheDocument()
    expect(screen.getByText('Camille Martin')).toBeInTheDocument()
  })

  it('explique le refus pour un projet confidentiel', async () => {
    rendreApplication('/projets/p3', ['COLLABORATEUR'])
    expect(await screen.findByText(/restreint ou confidentiel/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Retour aux projets' })).toBeInTheDocument()
  })

  it('affiche les messages des blocs vides pour un projet qui démarre', async () => {
    rendreApplication('/projets/p2', ['DIRECTION'])
    expect(await screen.findByText('Aucune équipe pour le moment.')).toBeInTheDocument()
    expect(await screen.findByText('Aucune tâche pour le moment.')).toBeInTheDocument()
    expect(await screen.findByText("L'architecture n'a pas encore été décrite.")).toBeInTheDocument()
    expect(await screen.findByText('Aucune ressource déclarée.')).toBeInTheDocument()
  })

  it('signale un projet introuvable', async () => {
    rendreApplication('/projets/inconnu', ['DIRECTION'])
    expect(await screen.findByText(/Projet introuvable/)).toBeInTheDocument()
  })
})
