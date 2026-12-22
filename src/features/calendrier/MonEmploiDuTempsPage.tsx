import { Alert, Stack, Typography } from '@mui/material'
import { useMonDossier } from '../../api/apprentis'
import { Chargement } from '../../layout/Chargement'
import { CalendrierAlternance } from './CalendrierAlternance'

/** P01 : l'apprenti consulte ses cours, examens, périodes en entreprise, réunions et jalons. */
export function MonEmploiDuTempsPage() {
  const { data, isPending, error } = useMonDossier()

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Mon emploi du temps
      </Typography>
      {isPending && <Chargement />}
      {error && <Alert severity="error">Impossible de charger votre dossier : {error.message}</Alert>}
      {data && <CalendrierAlternance apprentiId={data.id} />}
    </Stack>
  )
}
