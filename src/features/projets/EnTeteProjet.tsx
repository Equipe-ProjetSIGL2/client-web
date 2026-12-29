import { Chip, Stack, Typography } from '@mui/material'
import type { Projet } from '../../api/types-projets'
import { formaterDate } from '../../utils/dates'
import { STATUTS_PROJET, VISIBILITES } from './libelles'

export function EnTeteProjet({ projet }: { projet: Projet }) {
  const v = VISIBILITES[projet.visibilite]
  return (
    <Stack spacing={1.5}>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" sx={{ mr: 1 }}>
          {projet.nom}
        </Typography>
        <Chip label={v.libelle} color={v.couleur} size="small" variant="outlined" />
        <Chip label={STATUTS_PROJET[projet.statut]} size="small" />
      </Stack>
      <Typography color="text.secondary">
        Client {projet.client} · chef de projet {projet.chefDeProjet.prenom} {projet.chefDeProjet.nom} · du{' '}
        {formaterDate(projet.dateDebut)} au {formaterDate(projet.dateFin)}
      </Typography>
      {projet.description && <Typography sx={{ maxWidth: 760 }}>{projet.description}</Typography>}
    </Stack>
  )
}
