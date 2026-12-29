import { Link as RouterLink, useParams } from 'react-router'
import { Alert, Box, Button, Stack } from '@mui/material'
import { ApiError } from '../../api/client'
import { useArchitecture, useJalons, useProjet, useRessources, useTaches } from '../../api/projets'
import { Chargement } from '../../layout/Chargement'
import { EnTeteProjet } from './EnTeteProjet'
import { FriseJalons } from './FriseJalons'
import { ListeEquipes } from './ListeEquipes'
import { ResumeTaches } from './ResumeTaches'
import { SchemaArchitecture } from './SchemaArchitecture'
import { Section } from './Section'
import { TableauRessources } from './TableauRessources'

/**
 * P04 : en un clic, les équipes, le chef de projet, l'architecture, les ressources,
 * les tâches et les jalons d'un projet.
 */
export function PageProjet() {
  const { id = '' } = useParams()
  const projet = useProjet(id)
  const ok = projet.isSuccess
  const taches = useTaches(id, ok)
  const jalons = useJalons(id, ok)
  const architecture = useArchitecture(id, ok)
  const ressources = useRessources(id, ok)

  if (projet.isPending) return <Chargement />
  if (projet.error) {
    const interdit = projet.error instanceof ApiError && projet.error.status === 403
    return (
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Alert severity={interdit ? 'warning' : 'error'}>
          {interdit
            ? "Ce projet est restreint ou confidentiel : vous n'en faites pas partie."
            : `Projet introuvable : ${projet.error.message}`}
        </Alert>
        <Button component={RouterLink} to="/projets">
          Retour aux projets
        </Button>
      </Stack>
    )
  }

  const p = projet.data
  return (
    <Stack spacing={3}>
      <EnTeteProjet projet={p} />
      <Section titre="Équipes" chargement={false} vide={p.equipes.length === 0} messageVide="Aucune équipe pour le moment.">
        <ListeEquipes equipes={p.equipes} />
      </Section>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Section
          titre="Tâches"
          chargement={taches.isPending}
          erreur={taches.error}
          vide={taches.data?.length === 0}
          messageVide="Aucune tâche pour le moment."
        >
          {taches.data && <ResumeTaches taches={taches.data} />}
        </Section>
        <Section
          titre="Jalons"
          chargement={jalons.isPending}
          erreur={jalons.error}
          vide={jalons.data?.length === 0}
          messageVide="Aucun jalon défini."
        >
          {jalons.data && <FriseJalons jalons={jalons.data} debut={p.dateDebut} fin={p.dateFin} />}
        </Section>
      </Box>
      <Section
        titre="Architecture en cours"
        chargement={architecture.isPending}
        erreur={architecture.error}
        vide={architecture.data?.composants.length === 0}
        messageVide="L'architecture n'a pas encore été décrite."
      >
        {architecture.data && <SchemaArchitecture architecture={architecture.data} />}
      </Section>
      <Section
        titre="Ressources"
        chargement={ressources.isPending}
        erreur={ressources.error}
        vide={ressources.data?.length === 0}
        messageVide="Aucune ressource déclarée."
      >
        {ressources.data && <TableauRessources ressources={ressources.data} />}
      </Section>
    </Stack>
  )
}
